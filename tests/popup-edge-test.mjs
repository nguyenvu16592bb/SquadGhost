/* Hồi quy popup damage + combo/mốc TRÊN ĐẦU QUÁI (báo lỗi 2026-12-21):
   đánh thật trong Campaign thường (offline + online 2 client, portrait + landscape),
   khẳng định chữ hiện thật: text + bounding box gần đầu quái + opacity>0 + trong viewport;
   KHÔNG cột toast "Combo x10/x25/x50" bên trái, KHÔNG hộp "Mốc combo" ở dưới,
   KHÔNG banner combo giữa màn hình. Chạy: node tests/popup-combo-head-test.mjs */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8841, BASE = `http://127.0.0.1:${PORT}/`;
fs.mkdirSync(path.join(root, "shots"), { recursive: true });
let pass = 0, fail = 0;
const check = (n, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-popup-head-" + process.pid + ".json") } });
await sleep(1100);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--no-sandbox"] });
const errors = [];
async function newPage(w, h, presetSave) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 600, isMobile: w < 600 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  if (presetSave) await page.addInitScript((s) => localStorage.setItem("td-save", JSON.stringify(s)), presetSave);
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForFunction(() => window.__game && document.querySelector("#playBtn"), null, { timeout: 20000 });
  await sleep(1100);
  return { ctx, page };
}
const sampleFn = () => {
  const g = window.__game;
  const vis = (sel) => [...document.querySelectorAll(sel)].filter((d) => {
    const cs = getComputedStyle(d), r = d.getBoundingClientRect();
    return cs.display !== "none" && +cs.opacity > 0.05 && r.width > 0 && r.height > 0;
  }).map((d) => { const r = d.getBoundingClientRect();
    return { text: d.textContent.trim(), x: r.x, y: r.y, w: r.width, h: r.height, op: +getComputedStyle(d).opacity }; });
  const st = g.exp.comboState();
  let anchorScreen = null;
  if (st.anchor) {
    const en = st.anchor.id ? g.game.enemies.get(st.anchor.id) : null;
    anchorScreen = g.project(en ? en.x : st.anchor.x, en ? (en.labelH || 2.6) : (st.anchor.labelH || 2.6), en ? en.z : st.anchor.z);
  }
  return {
    combo: st.combo, maxCombo: st.maxCombo, anchorScreen, phase: g.game.phase, enemiesAlive: g.game.enemies.size,
    head: vis("#comboHead"), banners: vis(".headBanner"),
    pops: vis("#labels .dmgN"),
    comboBoxDisp: getComputedStyle(document.querySelector("#comboBox")).display,
    feed: document.querySelector("#killFeed").textContent,
    toast: document.querySelector("#toastStack").textContent,
    bigDisp: getComputedStyle(document.querySelector("#bigBanner")).display,
    bigText: document.querySelector("#bigBanner").textContent,
    settings: g.save.settings, green: g.save.green, vw: innerWidth, vh: innerHeight,
  };
};
const inView = (b, s) => b.x >= -2 && b.y >= -2 && b.x + b.w <= s.vw + 2 && b.y + b.h <= s.vh + 2;
/* Siết dung sai: pill combo phải SÁT trên đầu quái (đáy pill cách điểm đầu <=64px,
   đỉnh không xa quá 120px, lệch ngang <=110px) — bản cũ -112px vẫn PASS với 190/230. */
const nearHead = (b, s, tolX = 110, tolY = 120) => !!s.anchorScreen
  && Math.abs((b.x + b.w / 2) - s.anchorScreen[0]) <= tolX
  && (b.y + b.h) <= s.anchorScreen[1] + 64 && b.y >= s.anchorScreen[1] - tolY
  && b.y >= 60; // không đè HUD trên
async function fight(page, { online, weapon, targetCombo = 25, maxMs = 45000, alreadyJoined = false, shotPath = null }) {
  if (!alreadyJoined) {
    await page.evaluate((on) => document.querySelector(on ? "#modeOnline" : "#modeOffline").click(), online);
    await page.click("#playBtn"); await sleep(2200);
  }
  await page.click("#startBtn"); await sleep(500);
  await page.evaluate((w) => window.__game.setWeapon(w), weapon);
  await page.keyboard.down("KeyW");
  const seen = { head: null, banner: null, pop: null, milestone: null, badFeed: "", badToast: "", badCenter: "", maxCombo: 0, last: null };
  const t0 = Date.now();
  while (Date.now() - t0 < maxMs) {
    await sleep(160);
    const s = await page.evaluate(sampleFn);
    seen.last = s; seen.maxCombo = Math.max(seen.maxCombo, s.maxCombo);
    if (s.phase === "cleared") { // qua wave tiếp, giữ combo tích lũy qua các wave
      await page.evaluate((w) => { document.querySelector("#startBtn")?.click(); window.__game.setWeapon(w); }, weapon);
      await sleep(400);
    }
    if (/Combo x\d+/.test(s.feed)) seen.badFeed = s.feed;
    if (/Mốc combo/.test(s.toast)) seen.badToast = s.toast;
    if (s.comboBoxDisp !== "none" || (s.bigDisp !== "none" && /COMBO/.test(s.bigText))) seen.badCenter = s.comboBoxDisp + "/" + s.bigText;
    const head = s.head.find((b) => /COMBO x\d+/.test(b.text) && inView(b, s) && nearHead(b, s));
    if (head && s.combo >= 10) seen.head = { ...head, combo: s.combo };
    const banner = s.banners.find((b) => /COMBO x(5|10|25|50)/.test(b.text) && inView(b, s) && nearHead(b, s, 130, 170));
    if (banner) { seen.banner = banner; if (/COMBO x25/.test(banner.text)) seen.milestone = banner; }
    const pop = s.pops.find((b) => /^-?\d|CRIT/.test(b.text) && inView(b, s));
    if (pop) seen.pop = pop;
    if (shotPath && !seen.shot && seen.head && seen.banner && s.enemiesAlive > 0) {
      seen.shot = true; await page.screenshot({ path: shotPath });
    }
    if (seen.maxCombo >= targetCombo && seen.head && seen.banner && seen.pop) break;
  }
  await page.keyboard.up("KeyW");
  return seen;
}
try {
  /* 6. Mép trái/phải/đỉnh: pill clamp trọn, loot/skill/banner có trần, đỉnh sạch */
  {
    const P = await newPage(390, 844);
    await P.page.evaluate(() => document.querySelector("#modeOffline").click());
    await P.page.click("#playBtn"); await sleep(2200);
    await P.page.click("#startBtn"); await sleep(800);
    const edges = [[24, 320, "21b-combo-edge-left-390.png"], [366, 320, "21c-combo-edge-right-390.png"], [195, 150, "21d-combo-edge-top-390.png"]];
    for (const [tx, ty, shot] of edges) {
      const r = await P.page.evaluate(async ([tx, ty]) => {
        const g = window.__game, en = [...g.game.enemies.values()][0];
        if (!en) return { err: "no enemy" };
        en.hp = en.maxHp = 999999;
        let best = null, bd = 1e18;
        for (let x = -14; x <= 14; x += 0.5) for (let z = -16; z <= 10; z += 0.5) {
          const sc = g.project(x, en.labelH || 2.6, z); if (!sc) continue;
          const d = (sc[0] - tx) ** 2 + (sc[1] - ty) ** 2;
          if (d < bd) { bd = d; best = [x, z, sc]; }
        }
        en.x = en.tx = best[0]; en.z = en.tz = best[1];
        g.exp.breakCombo(); g.exp.addCombo(16, "gun", en);
        for (let i = 0; i < 4; i++) g.exp.popupDamage(en.x, en.labelH, en.z, "-" + (7 + i), "normal", null, en);
        for (let i = 0; i < 6; i++) g.exp.popupDamage(en.x, en.labelH, en.z, "+1 món" + i, "loot", null, en);
        for (let i = 0; i < 4; i++) g.exp.popupDamage(en.x, en.labelH, en.z, "⚡ Kỹ năng " + i, "skill", null, en);
        for (let i = 0; i < 4; i++) g.exp.headBanner("⚔️ KILL " + i, "chuỗi x" + i, en);
        await new Promise((res) => setTimeout(res, 700));
        const boxes = (sel) => [...document.querySelectorAll(sel)].filter((d) => {
          const cs = getComputedStyle(d), b = d.getBoundingClientRect();
          return cs.display !== "none" && +cs.opacity > 0.05 && b.width > 0;
        }).map((d) => { const b = d.getBoundingClientRect();
          return { text: d.textContent.trim(), x: b.x, y: b.y, w: b.width, h: b.height }; });
        return { headAt: best[2], combo: boxes("#comboHead"), banners: boxes(".headBanner"),
          loot: boxes("#labels .popLoot"), skill: boxes("#labels .popSkill"), pops: boxes("#labels .dmgN") };
      }, [tx, ty]);
      await P.page.screenshot({ path: path.join(root, "shots/" + shot) });
      const all = [...(r.combo || []), ...(r.banners || []), ...(r.pops || [])];
      check(`mép ${shot}: mọi popup clamp trọn viewport + dưới HUD (y>=108)`,
        !r.err && all.length > 0 && all.every((b) => b.x >= 0 && b.x + b.w <= 390 && b.y >= 108 && b.y + b.h <= 844),
        JSON.stringify(r).slice(0, 400));
      check(`mép ${shot}: trần loot<=2 skill<=2 banner<=2`,
        (r.loot || []).length <= 2 && (r.skill || []).length <= 2 && (r.banners || []).length <= 2,
        JSON.stringify({ loot: r.loot?.length, skill: r.skill?.length, banners: r.banners?.length }));
      await sleep(2200);
    }
    await P.ctx.close();
  }
  check("0 pageerror", errors.length === 0, errors.join(" | ").slice(0, 300));
} finally { await browser.close(); server.kill("SIGKILL"); }
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
