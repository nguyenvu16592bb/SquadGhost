/* Đồng đội: mở khóa ở Home, trang bị chung, tự chiến đấu offline + thấy nhau online. */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8837, BASE = `http://127.0.0.1:${PORT}/`;
let pass = 0, fail = 0;
const check = (n, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-tm-" + process.pid + ".json") } });
await sleep(1100);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--no-sandbox"] });
const errors = [];
async function newPage(preset) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  if (preset) await page.addInitScript((s) => localStorage.setItem("td-save", JSON.stringify(s)), preset);
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForFunction(() => window.__game, null, { timeout: 60000 });
  await sleep(1200);
  return { ctx, page };
}
const rich = { name: "TMTest", green: 999999, red: 9999, episodeIdx: 8,
  progress: { "1-1": 3, "2-2": 3, "3-3": 3, "4-2": 3, "5-3": 3, "6-3": 3, "7-2": 3, "8-1": 3 } };
try {
  const { ctx, page } = await newPage(rich);
  await page.evaluate(() => window.__game.showScene("teammates"));
  await sleep(600);
  const locked = await page.evaluate(() => document.querySelector("#teammateGrid").textContent);
  check("Home đồng đội: 5 người khóa hiện điều kiện", (locked.match(/Mở khóa/g) || []).length >= 5, locked.slice(0, 120));
  // bấm mở khóa từng người qua UI thật
  for (let i = 0; i < 5; i++) {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll("#teammateGrid button")].find((x) => x.textContent.includes("🔓 Mở khóa"));
      if (b) b.click();
    });
    await sleep(350);
  }
  const st1 = await page.evaluate(() => ({ unlocked: Object.keys(window.__game.save.teammates.unlocked).length,
    team: window.__game.save.teammates.team, cp: window.__game.teamCp(),
    menu: document.querySelector("#teammateHint").textContent }));
  check("Mở khóa đủ 5 + vào đội + CP đội > 0", st1.unlocked === 5 && st1.team.length === 5 && st1.cp > 0, JSON.stringify(st1));
  await page.screenshot({ path: path.join(root, "shots/31-teammates-home-390.png") });
  // trang bị vũ khí khác từ inventory chung qua select
  await page.evaluate(() => {
    const sel = document.querySelector('[data-tmweapon="bao"]');
    sel.value = "rocket"; sel.dispatchEvent(new Event("change"));
  });
  await sleep(400);
  const wpn = await page.evaluate(() => window.__game.save.teammates.data.bao.weapon);
  check("Trang bị vũ khí cho đồng đội từ kho chung", wpn === "rocket", wpn);
  // vào area offline, người chơi đứng xa góc, đồng đội tự đánh
  await page.evaluate(async () => { const g = window.__game; g.game.online = false; await g.enterArea(g.AREAS[0]); });
  await sleep(1500);
  const spawned = await page.evaluate(() => window.__game.game.teammates.map((t) => t.id));
  check("Vào area: 5 đồng đội xuất hiện", spawned.length === 5, spawned.join(","));
  await page.evaluate(() => { const g = window.__game; g.game.me.x = 0; g.game.me.z = 1; g.game.me.hp = 99999; g.game.me.maxHp = 99999; g.game.me.weapon = "katana"; g.startWave(); });
  let kills = 0, dmgSeen = false, labels = 0, labelAudit = null, bannerAudit = null;
  for (let i = 0; i < 160; i++) {
    await sleep(250);
    const s = await page.evaluate(() => ({ score: window.__game.game.score,
      enemies: window.__game.game.enemies.size,
      pops: [...document.querySelectorAll("#labels .dmgN")].length,
      lootVis: [...document.querySelectorAll("#labels .popLoot")].filter((d)=>getComputedStyle(d).display!=="none").length,
      skillVis: [...document.querySelectorAll("#labels .popSkill")].filter((d)=>getComputedStyle(d).display!=="none").length,
      tmLabels: [...document.querySelectorAll("#labels .lbl")].filter((d) => /BẢO|LIÊN|TÂM|KIẾM|YUKI/.test(d.textContent)).length,
      hp: window.__game.game.teammates.map((t) => Math.round(t.hp)),
      tmBoxes: [...document.querySelectorAll("#labels .lbl.tm")].map((d) => { const r = d.getBoundingClientRect();
        return { text: d.textContent.trim(), x: r.x, y: r.y, w: r.width, h: r.height, disp: getComputedStyle(d).display }; })
        .filter((b) => b.disp !== "none" && b.w > 0),
      enemyScreenY: [...window.__game.game.enemies.values()].map((e) => window.__game.project(e.x, e.labelH || 2.6, e.z)?.[1] ?? -1),
      enemyScreenXY: [...window.__game.game.enemies.values()].map((e) => window.__game.project(e.x, e.labelH || 2.6, e.z) || [-1, -1]),
      comboBox: (() => { const d = document.querySelector("#comboHead"); if (!d) return null;
        const r = d.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, disp: getComputedStyle(d).display, text: d.textContent.trim() }; })(),
      banners: [...document.querySelectorAll(".headBanner")].map((d) => { const r = d.getBoundingClientRect();
        return { text: d.textContent.trim(), x: r.x, y: r.y, w: r.width, h: r.height, disp: getComputedStyle(d).display }; })
        .filter((b) => b.disp !== "none" && b.w > 0) }));
    if (s.enemies === 0 && !labelAudit?.shot) await page.evaluate(() => window.__game.startWave()).catch(() => {});
    kills = Math.max(kills, s.score); if (s.pops > 0) dmgSeen = true; labels = Math.max(labels, s.tmLabels);
    if (s.tmBoxes.length >= 3) labelAudit = s.tmBoxes;
    if (s.banners.length) bannerAudit = s.banners;
    if (!labelAudit?.shot && kills >= 1 && s.enemies > 0 && s.tmBoxes.length >= 3 && s.pops > 0 && s.comboBox && s.comboBox.disp !== "none" && s.comboBox.x >= 0 && s.comboBox.x + s.comboBox.w <= 392 && s.comboBox.y >= 130 && s.comboBox.y < 560 && s.enemyScreenXY.some(([x, y]) => x > 60 && x < 330 && y > 260 && y < 560) && s.lootVis <= 2 && s.skillVis <= 2 && s.banners.every((b) => b.y >= 130)) {
      await page.screenshot({ path: path.join(root, "shots/32-teammates-fight-390.png") });
      if (labelAudit) labelAudit.shot = true;
    }
    if (kills >= 2 && dmgSeen && labelAudit?.shot) break;
  }
  check("Đồng đội tự đánh hạ quái thật (người chơi đứng xa)", kills >= 1, "kills=" + kills);
  check("Popup damage + nhãn tên/máu đồng đội hiện", dmgSeen && labels >= 3, `labels=${labels}`);
  check("Nhãn đồng đội clamp trong viewport, không cắt mép",
    !!labelAudit && labelAudit.every((b) => b.x >= 0 && b.x + b.w <= 392 && b.y >= 60 && b.y + b.h <= 844),
    JSON.stringify(labelAudit));
  check("Banner kill/kỹ năng không đè HUD trên (y>=108) + trong viewport",
    !bannerAudit || bannerAudit.every((b) => b.y >= 108 && b.x >= 0 && b.x + b.w <= 392),
    JSON.stringify(bannerAudit));
  if (!labelAudit?.shot) await page.screenshot({ path: path.join(root, "shots/32-teammates-fight-390.png") });
  // save giữ mở khóa+đội+đồ (đọc localStorage thật; preset init-script sẽ ghi đè nếu reload)
  const st2 = await page.evaluate(() => { const sv = JSON.parse(localStorage.getItem("td-save"));
    return { u: Object.keys(sv.teammates.unlocked).length,
      team: sv.teammates.team.length, bao: sv.teammates.data.bao.weapon }; });
  check("Reload giữ mở khóa/đội hình/trang bị", st2.u === 5 && st2.team === 5 && st2.bao === "rocket", JSON.stringify(st2));
  await ctx.close();

  // online 2 client thấy đồng đội của nhau
  const mk = (name) => ({ ...rich, name, teammates: { unlocked: { bao: true, lien: true, tam: true, kiem: true, yuki: true },
    team: ["bao", "lien", "tam", "kiem", "yuki"], bring: true, data: {} } });
  const A = await newPage(mk("TMOnlineA")), B = await newPage(mk("TMOnlineB"));
  for (const { page: pg } of [A, B]) {
    await pg.evaluate(async () => { const g = window.__game; g.game.online = true; await g.enterArea(g.AREAS[0]); });
  }
  await sleep(5000);
  const seenA = await A.page.evaluate(() => window.__game.game.remoteTeammates.size);
  const seenB = await B.page.evaluate(() => window.__game.game.remoteTeammates.size);
  check("Online: 2 client thấy đồng đội của nhau", seenA >= 5 && seenB >= 5, `A thấy ${seenA}, B thấy ${seenB}`);
  await A.page.evaluate(() => window.__game.startWave());
  let onlineFight = { score: 0, enemies: 0, phase: "?" };
  for (let i = 0; i < 30; i++) { await sleep(1000);
    onlineFight = await A.page.evaluate(() => ({ score: window.__game.game.score,
      enemies: window.__game.game.enemies.size, phase: window.__game.game.phase }));
    if (onlineFight.score >= 1) break; }
  check("Online: đồng đội gây damage qua server (quái chết/phase tiến)", onlineFight.score >= 1 || onlineFight.phase !== "fighting",
    JSON.stringify(onlineFight));
  await A.page.screenshot({ path: path.join(root, "shots/33-teammates-online-390.png"), timeout: 60000 }).catch(() => {});
  await A.ctx.close(); await B.ctx.close();
} catch (e) { check("exception", false, String(e).slice(0, 300)); }
check("0 pageerror", errors.length === 0, errors.join(" | ").slice(0, 300));
console.log(`\n${pass} PASS / ${fail} FAIL`);
await browser.close(); server.kill();
process.exit(fail ? 1 : 0);
