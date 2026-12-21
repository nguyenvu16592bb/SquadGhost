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
const PORT = 8831, BASE = `http://127.0.0.1:${PORT}/`;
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
    enemyScreens: [...g.game.enemies.values()].map((en) => g.project(en.x, en.labelH || 2.6, en.z)).filter(Boolean),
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
    const banner = s.banners.find((b) => /COMBO x(5|10|25|50)/.test(b.text) && inView(b, s)
      && (nearHead(b, s, 130, 170) || (s.enemyScreens || []).some((pt) =>
        Math.abs((b.x + b.w / 2) - pt[0]) <= 150 && (b.y + b.h) <= pt[1] + 80 && b.y >= pt[1] - 190 && b.y >= 60)));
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
  /* 1. Offline portrait 390: đánh thật đạt mốc x25, chữ trên đầu quái */
  const A = await newPage(390, 844);
  const a = await fight(A.page, { online: false, weapon: "minigun", shotPath: path.join(root, "shots/21-popup-combo-head-390.png") });
  check("offline 390 đánh thật đạt combo>=25", a.maxCombo >= 25, "maxCombo=" + a.maxCombo);
  check("offline 390 chữ COMBO xN trên đầu quái (bbox/opacity/viewport)", !!a.head, JSON.stringify(a.head));
  check("offline 390 mốc COMBO x5/x10/x25 trên đầu quái", !!a.banner, JSON.stringify(a.banner));
  check("offline 390 popup damage hiện thật trong viewport", !!a.pop, JSON.stringify(a.pop));
  check("offline 390 KHÔNG cột Combo trái / hộp Mốc combo dưới / banner combo giữa",
    !a.badFeed && !a.badToast && !a.badCenter, JSON.stringify({ f: a.badFeed, t: a.badToast, c: a.badCenter }));
  await A.ctx.close();

  /* 2. Offline landscape 844 shotgun (mỗi viên tính combo) */
  const B = await newPage(844, 390);
  const b = await fight(B.page, { online: false, weapon: "pumpShotgun", targetCombo: 10, maxMs: 40000, shotPath: path.join(root, "shots/22-popup-combo-head-844.png") });
  check("landscape 844 shotgun đạt combo>=10 + chữ combo trên đầu quái", b.maxCombo >= 10 && !!b.head,
    "maxCombo=" + b.maxCombo + " head=" + JSON.stringify(b.head));
  check("landscape 844 mốc trên đầu quái, không toast trùng", !!b.banner && !b.badFeed && !b.badToast && !b.badCenter,
    JSON.stringify(b.banner));
  await B.ctx.close();

  /* 3. Online 2 client cùng phòng: A đánh, B thấy mốc đồng đội trên đầu quái, không cột trái */
  const C = await newPage(390, 844), D = await newPage(390, 844);
  // Cả hai vào cùng phòng TRƯỚC khi A đánh để B nhận mốc x5/x10 của đồng đội
  for (const P of [C, D]) {
    await P.page.evaluate(() => document.querySelector("#modeOnline").click());
    await P.page.click("#playBtn");
    await P.page.waitForFunction(() => window.__game.game.mode === "game"
      && window.__game.game.ws && window.__game.game.ws.readyState === 1, null, { timeout: 30000 }).catch(() => {});
  }
  for (let i = 0; i < 60; i++) { // chờ 2 client thấy nhau thật mới đánh
    const [pc, pd] = await Promise.all([C, D].map((P) =>
      P.page.evaluate(() => window.__game.game.players.size).catch(() => 0)));
    if (pc >= 1 && pd >= 1) break;
    await sleep(500);
  }
  await D.page.evaluate(() => window.__game.setWeapon("katana"));
  await D.page.keyboard.down("KeyS"); await D.page.keyboard.down("KeyA");
  setTimeout(() => { D.page.keyboard.up("KeyS"); D.page.keyboard.up("KeyA"); }, 3500);
  await D.page.evaluate(() => {
    window.__seenBanners = [];
    const record = () => document.querySelectorAll(".headBanner").forEach((d) => {
      const r = d.getBoundingClientRect(), cs = getComputedStyle(d);
      if (cs.display !== "none" && +cs.opacity > 0.05 && r.width > 0)
        window.__seenBanners.push({ text: d.textContent.trim(), x: r.x, y: r.y, w: r.width, h: r.height, op: +cs.opacity });
    });
    new MutationObserver(record).observe(document.getElementById("labels"),
      { childList: true, subtree: true, characterData: true, attributes: true });
    setInterval(record, 120);
  });
  let dSeen = { banner: null, badFeed: "", maxCombo: 0, phase: "", players: -1, enemies: -1 };
  const dLoop = (async () => {
    const t0 = Date.now();
    while (Date.now() - t0 < 70000) {
      await sleep(200);
      const s = await D.page.evaluate(sampleFn).catch(() => null);
      if (!s) continue;
      if (/Combo x\d+/.test(s.feed)) dSeen.badFeed = s.feed;
      dSeen.phase = s.phase; dSeen.enemies = s.enemiesAlive;
      dSeen.players = await D.page.evaluate(() => window.__game.game.players.size).catch(() => -1);
      const recorded = await D.page.evaluate(() => window.__seenBanners || []).catch(() => []);
      const banner = [...s.banners, ...recorded].find((x) => /COMBO x(5|10|25|50)/.test(x.text) && inView(x, s));
      if (banner) dSeen.banner = banner;
      if (dSeen.banner) break;
    }
  })();
  // Online headless 2 client FPS thấp: mốc x10 bằng shotgun thật (x25 đã chứng minh offline)
  const fightC = fight(C.page, { online: true, weapon: "pumpShotgun", targetCombo: 10, maxMs: 70000, alreadyJoined: true });
  const c = await fightC;
  await C.page.screenshot({ path: path.join(root, "shots/23-popup-combo-head-online-390.png") });
  await Promise.race([dLoop, sleep(6000)]);
  await D.page.screenshot({ path: path.join(root, "shots/24-popup-combo-head-teammate-390.png") });
  check("online A đánh thật đạt combo>=10 + combo/mốc trên đầu quái",
    c.maxCombo >= 10 && !!c.head && !!c.banner, "maxCombo=" + c.maxCombo + " head=" + JSON.stringify(c.head));
  check("online B thấy mốc đồng đội trên đầu quái, không cột Combo trái",
    !!dSeen.banner && !dSeen.badFeed, JSON.stringify(dSeen));
  check("online không toast mốc trùng phía A", !c.badFeed && !c.badToast && !c.badCenter,
    JSON.stringify({ f: c.badFeed, t: c.badToast, c: c.badCenter }));
  await C.ctx.close(); await D.ctx.close();

  /* 4. Save cũ bị tắt popup/combo: bản sửa bật lại một lần, cỡ chữ >=115 */
  const E = await newPage(390, 844, { green: 500, settings: { popup: false, combo: false, popupSize: 70 } });
  const es = await E.page.evaluate(() => window.__game.save.settings);
  check("save cũ tắt popup/combo -> bật lại + popupSize>=115",
    es.popup === true && es.combo === true && es.popupSize >= 115, JSON.stringify(es));
  const e = await fight(E.page, { online: false, weapon: "minigun", targetCombo: 10, maxMs: 40000 });
  check("save cũ sau bật lại: combo trên đầu quái hiện thật", e.maxCombo >= 10 && !!e.head && !!e.banner,
    "maxCombo=" + e.maxCombo);
  await E.ctx.close();

  /* 5. Audit 320/360/390/412: combo trên đầu quái không tràn viewport */
  for (const w of [320, 360, 390, 412]) {
    const P = await newPage(w, 800);
    await P.page.evaluate(() => document.querySelector("#modeOffline").click());
    await P.page.click("#playBtn"); await sleep(2000);
    await P.page.click("#startBtn"); await sleep(600);
    await P.page.evaluate(() => { const g = window.__game; g.setWeapon("minigun"); });
    await P.page.keyboard.down("KeyW"); await sleep(6000); await P.page.keyboard.up("KeyW");
    const s = await P.page.evaluate(sampleFn);
    const ok = s.head.every((x) => inView(x, s)) && s.banners.every((x) => inView(x, s))
      && s.comboBoxDisp === "none";
    check(`audit ${w}: combo/mốc trong viewport, không combo giữa màn hình`, ok,
      JSON.stringify({ head: s.head, banners: s.banners }));
    await P.ctx.close();
  }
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
} finally {
  await browser.close(); server.kill("SIGKILL");
}
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
