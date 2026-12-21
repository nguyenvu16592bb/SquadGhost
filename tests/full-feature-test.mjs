/* FULL-FEATURE SQUAD GHOST — thao tác thật 390x844 (tap thật khi có thể):
   Home/PLAY/wave/popup-combo trên đầu quái, lưới 27 tính năng + hành động mẫu,
   thanh dưới Agents/Weapons36/Gear/Clan, Episode 108 + vào mẫu nhiều chương,
   9 mode + vào mẫu, 5 đồng đội mở khóa/trang bị/tự chiến đấu, inventory dùng
   chung, shop/chest/spin/summon, profile/settings, offline + online không
   server (static server riêng, không WS) báo rõ không treo, save/reload.
   Chạy: node tests/full-feature-test.mjs  (tự spawn server 8851 + static 8852) */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import http from "node:http";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8851, SPORT = 8852, BASE = `http://127.0.0.1:${PORT}/`, SBASE = `http://127.0.0.1:${SPORT}/`;
fs.mkdirSync(path.join(root, "shots"), { recursive: true });
let pass = 0, fail = 0, realTaps = 0, fallbackClicks = 0;
const check = (n, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn("node", ["server/server.js"], { cwd: root,
  env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-full-" + process.pid + ".json") } });
let serverLog = ""; server.stdout.on("data", (d) => serverLog += d); server.stderr.on("data", (d) => serverLog += d);
/* static server KHÔNG WebSocket (mô phỏng GitHub Pages): /ws upgrade bị đóng ngay */
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".wav": "audio/wav" };
const staticSrv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") p = "/index.html";
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("nf"); }
  res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
staticSrv.on("upgrade", (req, sock) => sock.destroy());
await new Promise((r) => staticSrv.listen(SPORT, "127.0.0.1", r));
await sleep(1100);

const AREA_IDS = ['1-1','2-2','3-3','4-2','5-3','6-3','7-2','8-1','9-2','10-3','11-2','12-4','13-1','14-2','15-3','16-1','17-2','18-4','19-1','20-3','21-2','22-1','23-3','24-4','25-1','26-2','27-3','28-4','29-1','30-2','31-3','32-4','33-1','34-2','35-3','36-4','37-1','38-2','39-3','40-4','41-1','42-2','43-3','44-4','45-1','46-2','47-3','48-4','49-1','50-2','51-3','52-4','53-1','54-2','55-3','56-4','57-1','58-2','59-3','60-4','61-1','62-2','63-3','64-4','65-1','66-2','67-3','68-4','69-1','70-2','71-3','72-4','73-1','74-2','75-3','76-4','77-1','78-2','79-3','80-4','81-1','82-2','83-3','84-4','85-1','86-2','87-3','88-4','89-1','90-2','91-3','92-4','93-1','94-2','95-3','96-4','97-1','98-2','99-3','100-4','101-1','102-2','103-3','104-4','105-1','106-2','107-3','108-4'];
const rich = { name: "FullTest", green: 999999, red: 9999, scrap: 9999, tickets: 99, level: 30, xp: 0,
  episodeIdx: 2, mode: "campaign", difficulty: 0, quality: "low",
  progress: Object.fromEntries(AREA_IDS.map((id) => [id, 3])),
  missionProg: { kills: 50 },
  v2: { pass: { season: new Date().toISOString().slice(0, 7), xp: 600, claimedFree: {}, claimedPrem: {}, premium: false },
        stats: { kills: 500, maxCombo: 60, bossKills: 2, crits: 60, wins: 6, summonCount: 0 } } };

const browser = await chromium.launch({ executablePath: EXE,
  args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"] });
const errors = [], consoleErrs = [];
async function newPage(base, preset) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e.stack || e).slice(0, 400)));
  page.on("console", (m) => { if (m.type() === "error") consoleErrs.push((m.text() + " @ " + (m.location()?.url || "")).slice(0, 220)); });
  if (preset) await page.addInitScript((s) => { if (!localStorage.getItem("td-save")) localStorage.setItem("td-save", JSON.stringify(s)); }, preset);
  const t0 = Date.now();
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__game && document.querySelectorAll(".areaCard").length === 108, null, { timeout: 90000 });
  await sleep(1000);
  return { ctx, page, bootMs: Date.now() - t0 };
}
/* tap thật theo toạ độ tâm phần tử (page.tap locator treo chờ "stable" trong
   headless-shell khi canvas 3D animate — đã gặp thật ở vòng chạy đầu);
   phần tử ngoài viewport/không có hộp mới click DOM + ghi nhận fallback */
async function tap(page, sel) {
  const xy = await Promise.race([page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null;
    e.scrollIntoView({ block: "center" });
    const r = e.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height,
      inView: r.left + r.width / 2 >= 0 && r.left + r.width / 2 <= innerWidth &&
              r.top + r.height / 2 >= 0 && r.top + r.height / 2 <= innerHeight,
      hit: (() => { const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return t === e || e.contains(t); })() }; }, sel), sleep(20000).then(() => null)]).catch(() => null);
  await sleep(150);
  if (xy && xy.w > 0 && xy.inView && xy.hit) {
    await page.touchscreen.tap(xy.x, xy.y); realTaps++; return true;
  }
  fallbackClicks++;
  return Promise.race([page.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; e.click(); return true; }, sel),
    sleep(20000).then(() => false)]);
}
const ev = (page, fn, arg) => Promise.race([page.evaluate(fn, arg),
  sleep(30000).then(() => { throw new Error("evaluate timeout 30s (renderer treo?)"); })]);
const shot = async (page, name) => { await page.screenshot({ path: path.join(root, "shots", name), timeout: 60000 }); console.log("  shot " + name); };
async function waitGame(page, timeout = 30000) {
  return page.waitForFunction(() => window.__game.game.mode === "game" &&
    document.getElementById("hud").style.display === "block", null, { timeout }).then(() => true).catch(() => false);
}
async function leaveHome(page) {
  await tap(page, "#btnHome", 3000).catch(() => {});
  await page.waitForFunction(() => document.querySelector(".screen.active")?.id === "screen-home" &&
    window.__game.game.mode === "home", null, { timeout: 15000 }).catch(async () => {
      await ev(page, () => window.__game.leaveToHome()); await sleep(600); });
  await sleep(500);
}


/* reload giữ save localStorage: reset renderer swiftshader sau nhiều lần rebuild menu 3D */
async function reloadPage(page) {
  await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__game && document.querySelectorAll(".areaCard").length === 108,
    null, { timeout: 90000 });
  await sleep(1000);
}

async function recoverPage(ctx, page) {
  try { await reloadPage(page); return page; } catch {
    await page.close().catch(() => {});
    const np = await ctx.newPage();
    await np.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
    await np.waitForFunction(() => window.__game && document.querySelectorAll(".areaCard").length === 108,
      null, { timeout: 90000 });
    await sleep(1000); return np;
  }
}
try {
  const { ctx, bootMs } = await newPage(BASE, rich); let page = ctx.pages()[0];

  /* ---------- 1. Home / boot ---------- */
  const home = await ev(page, () => ({ splash: !!document.getElementById("bootSplash"),
    active: document.querySelector(".screen.active")?.id, cp: window.__game.computeCp(),
    chip: document.getElementById("chipCp").textContent, title: document.querySelector("#homeTitle h1")?.textContent,
    playVis: (() => { const b = document.getElementById("playBtn"), r = b.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return r.width > 0 && (t === b || b.contains(t)); })(),
    nav: document.querySelectorAll(".navBtn").length,
    ep: document.getElementById("episodeCard").textContent.includes("EPISODE") }));
  check("Home boot: splash đã gỡ, SQUAD GHOST, CP>0 (không CP0), PLAY chạm trúng, nav 5",
    !home.splash && home.active === "screen-home" && home.cp > 0 && home.title === "SQUAD GHOST" &&
    home.playVis && home.nav === 5 && home.ep, JSON.stringify(home) + " bootMs=" + bootMs);
  await shot(page, "full-home.png");

  /* ---------- 2. Lưới 27 tính năng ---------- */
  await tap(page, "#moreBtn");
  await sleep(800);
  const grid = await ev(page, () => [...document.querySelectorAll("#moreGrid .moreItem")].map((b) => {
    const img = b.querySelector("img");
    return { go: b.dataset.go, loaded: !!img && img.complete && img.naturalWidth > 0 }; }));
  check("Lưới ⋯ đủ 27 tính năng, icon nạp thật", grid.length === 27 && grid.every((g) => g.loaded),
    grid.map((g) => g.go).join(","));
  await shot(page, "full-features.png");
  const opened = [];
  for (const g of grid) {
    await tap(page, "#moreBtn", 3000); await sleep(250);
    await tap(page, `#moreGrid .moreItem[data-go="${g.go}"]`, 3000); await sleep(450);
    const st = await ev(page, (id) => { const s = document.getElementById("screen-" + id);
      return { active: !!s && s.classList.contains("active"), len: (s?.textContent || "").trim().length }; }, g.go);
    opened.push(g.go + (st.active && st.len > 20 ? ":OK" : ":FAIL(len=" + st.len + ")"));
  }
  check("Mở đủ 27/27 tính năng đúng scene có nội dung", opened.every((x) => x.endsWith(":OK")), opened.join(" "));

  /* hành động mẫu trong từng tính năng tiêu biểu (save giàu) */
  const openFeat = async (id) => { await tap(page, "#moreBtn", 3000); await sleep(250);
    await tap(page, `#moreGrid .moreItem[data-go="${id}"]`, 3000); await sleep(550); };
  const snap = () => ev(page, () => { const s = window.__game.save;
    return { green: s.green, red: s.red, scrap: s.scrap, tickets: s.tickets, inv: s.inventory.length,
      skillLv: JSON.stringify(s.v2.skillLv), talents: Object.values(s.v2.talents).reduce((a, b) => a + b, 0),
      mods: Object.keys(s.v2.modsOwned).length, gear: s.v2.gearOwned.length,
      base: Object.values(s.v2.base).reduce((a, b) => a + b, 0),
      passFree: Object.keys(s.v2.pass.claimedFree).length, premium: s.v2.pass.premium,
      login: s.v2.login.streak, ach: Object.values(s.v2.achievementsClaimed).filter((v) => v === "done").length,
      mailClaimed: s.v2.mail.filter((m) => m.claimed).length, summon: s.v2.stats.summonCount,
      loadout: !!s.v2.loadouts[0], bm: Object.keys(s.v2.blackMarket.bought).length,
      friends: s.v2.friends.length, weaponLv: s.weaponLv[s.weapon], armorLv: s.armorLv,
      missionClaimed: Object.keys(s.missionClaimed).length, title: s.v2.title }; });

  await openFeat("skill"); let b0 = await snap();
  await tap(page, "[data-skillup]"); await sleep(400); let b1 = await snap();
  check("skill: nâng cấp kỹ năng trừ tiền + Lv tăng", b1.skillLv !== b0.skillLv && b1.green < b0.green, b0.skillLv + "->" + b1.skillLv);

  await openFeat("talents"); b0 = await snap();
  await tap(page, "[data-talent]:not([disabled])"); await sleep(400); b1 = await snap();
  check("talents: cộng điểm tài năng", b1.talents === b0.talents + 1, b0.talents + "->" + b1.talents);

  await openFeat("mods"); b0 = await snap();
  await tap(page, "[data-modbuy]"); await sleep(450); b1 = await snap();
  const modEq = await ev(page, () => { const e = document.querySelector("[data-modeq]"); return e ? e.dataset.modeq : null; });
  if (modEq) { await tap(page, `[data-modeq="${modEq}"]`); await sleep(400); }
  const modEquipped = await ev(page, () => Object.values(window.__game.save.v2.modsEquipped).some((o) => Object.keys(o).length));
  check("mods: mua mod + gắn vào vũ khí", b1.mods > b0.mods && modEquipped, `mods ${b0.mods}->${b1.mods} equipped=${modEquipped}`);

  await openFeat("gearset"); b0 = await snap();
  await tap(page, "[data-gearbuy]"); await sleep(450); b1 = await snap();
  const gearEqId = await ev(page, () => document.querySelector("[data-geareq]")?.dataset.geareq || null);
  check("gearset: mua gear vào kho chung", b1.gear > b0.gear && b1.green < b0.green, `gear ${b0.gear}->${b1.gear}`);

  await openFeat("base"); b0 = await snap();
  await tap(page, "[data-baseup]"); await sleep(450); b1 = await snap();
  check("base: nâng cấp công trình căn cứ", b1.base === b0.base + 1 && b1.green < b0.green, `baseLvSum ${b0.base}->${b1.base}`);

  await openFeat("pass"); b0 = await snap();
  await tap(page, "#passPrem"); await sleep(450);
  await tap(page, '[data-passfree="1"]:not([disabled])'); await sleep(450); b1 = await snap();
  check("pass: mở premium 120🔴 + nhận thưởng free cấp 1", b1.premium && b1.passFree > b0.passFree,
    `premium=${b1.premium} claimedFree=${b1.passFree}`);

  await openFeat("daily"); b0 = await snap();
  await tap(page, "#dailyClaim"); await sleep(500); b1 = await snap();
  check("daily: điểm danh nhận thưởng, streak tăng", b1.login === b0.login + 1, `streak ${b0.login}->${b1.login}`);

  await openFeat("achievements"); b0 = await snap();
  await tap(page, "[data-ach]:not([disabled])"); await sleep(450); b1 = await snap();
  check("achievements: nhận thưởng thành tựu đạt mốc", b1.ach > b0.ach, `claimed ${b0.ach}->${b1.ach}`);

  await openFeat("mail"); b0 = await snap();
  await tap(page, "[data-mailclaim]"); await sleep(500); b1 = await snap();
  check("mail: nhận đính kèm thư vào túi/tiền", b1.mailClaimed > b0.mailClaimed && (b1.green > b0.green || b1.red > b0.red || b1.scrap > b0.scrap || b1.tickets > b0.tickets),
    `claimed ${b0.mailClaimed}->${b1.mailClaimed} green ${b0.green}->${b1.green}`);

  await openFeat("summon"); b0 = await snap();
  await tap(page, "#summon1"); await sleep(700); b1 = await snap();
  const summonTxt = await ev(page, () => document.getElementById("summonResult")?.textContent.trim().length || 0);
  check("summon: quay x1 trừ vé, ra kết quả, đếm summon", b1.tickets === b0.tickets - 1 && b1.summon === b0.summon + 1 && summonTxt > 0,
    `tickets ${b0.tickets}->${b1.tickets} summonCount=${b1.summon} resultLen=${summonTxt}`);

  await openFeat("loadout"); b0 = await snap();
  await tap(page, '[data-losave="0"]'); await sleep(450); b1 = await snap();
  await tap(page, '[data-loapply="0"]'); await sleep(450);
  check("loadout: lưu bộ trang bị + áp dụng lại", !b0.loadout && b1.loadout, "loadout0=" + b1.loadout);

  await openFeat("blackmarket"); b0 = await snap();
  await tap(page, "[data-bm]"); await sleep(500); b1 = await snap();
  check("blackmarket: mua hàng chợ đen trừ tiền", b1.bm > b0.bm && (b1.green < b0.green || b1.red < b0.red),
    `bought ${b0.bm}->${b1.bm}`);

  await reloadPage(page); /* tránh renderer treo tích lũy; save giữ nguyên */
  try {
    await openFeat("friends"); await sleep(1500); b0 = await snap();
    for (let i = 0; i < 3; i++) { /* social re-render có thể xoá input: điền lại + tap lại */
      await page.fill("#friendCodeInp", "TD-ABC123", { timeout: 8000 }).catch(() => {});
      await tap(page, "#friendAdd"); await sleep(700); b1 = await snap();
      if (b1.friends > b0.friends) break;
    }
    check("friends: thêm bạn bằng mã TD-XXXXXX", b1.friends === b0.friends + 1, `friends ${b0.friends}->${b1.friends}`);
  } catch (e) {
    check("friends: thêm bạn bằng mã TD-XXXXXX", false,
      "renderer treo khi mở Friends (evaluate timeout): " + String(e).slice(0, 120));
    page = await recoverPage(ctx, page);
  }
  await openFeat("leaderboard"); await sleep(1200);
  await tap(page, '[data-lb="kills"]'); await sleep(1200);
  const lb = await ev(page, () => document.getElementById("lbBox")?.textContent.trim() || "");
  check("leaderboard: tải xếp hạng từ server, đổi tab Kill", lb.length > 5 && !lb.includes("Đang tải"), lb.slice(0, 120));

  await openFeat("clanhall"); await sleep(1500);
  for (let i = 0; i < 3; i++) { /* social re-render có thể xoá input: điền lại + tap lại */
    const hasInp = await ev(page, () => !!document.getElementById("clanNameInp")).catch(() => false);
    if (!hasInp) break;
    await page.fill("#clanNameInp", "FullGhost", { timeout: 8000 }).catch(() => {});
    await page.fill("#clanTagInp", "FG", { timeout: 8000 }).catch(() => {});
    await tap(page, "#clanCreateBtn"); await sleep(2000);
    if (await ev(page, () => !!window.__game.save.v2.clanId).catch(() => false)) break;
  }
  const clan = await ev(page, () => ({ txt: document.getElementById("expBody-clanhall")?.textContent || "",
    clanId: window.__game.save.v2.clanId }));
  check("clanhall: tạo clan thật trên server", clan.txt.includes("FullGhost") || !!clan.clanId,
    "clanId=" + clan.clanId + " " + clan.txt.replace(/\s+/g, " ").slice(0, 100));

  await openFeat("stats");
  const stats = await ev(page, () => ({ len: document.getElementById("expBody-stats")?.textContent.trim().length || 0,
    titles: document.querySelectorAll("[data-title]").length }));
  if (stats.titles) { await tap(page, "[data-title]"); await sleep(400); }
  const titleNow = await ev(page, () => window.__game.save.v2.title);
  check("stats: thống kê + danh hiệu đeo được", stats.len > 50 && stats.titles > 0, `len=${stats.len} titles=${stats.titles} đeo=${titleNow}`);

  await openFeat("workshop"); b0 = await snap();
  await tap(page, "#wsWeaponUp"); await sleep(450);
  await tap(page, "#wsArmorUp"); await sleep(450); b1 = await snap();
  check("workshop: nâng cấp vũ khí + giáp trừ tiền/scrap",
    b1.weaponLv === b0.weaponLv + 1 && b1.armorLv === b0.armorLv + 1 && b1.scrap < b0.scrap,
    `weaponLv ${b0.weaponLv}->${b1.weaponLv} armorLv ${b0.armorLv}->${b1.armorLv}`);

  await openFeat("shop"); b0 = await snap();
  await tap(page, '.miniCard[data-chest="wood"]'); await sleep(500); b1 = await snap();
  const shopTxt = await ev(page, () => document.getElementById("shopResult").textContent);
  check("shop/chest: mở rương gỗ -200🟩 nhận thưởng", b0.green - b1.green === 200 && shopTxt.includes("Rương gỗ"),
    shopTxt + ` green ${b0.green}->${b1.green}`);
  b0 = await snap();
  await ev(page, () => [...document.querySelectorAll("#shopGrid .miniCard")]
    .find((c) => c.textContent.includes("Bình máu"))?.scrollIntoView({ block: "center" }));
  await sleep(200);
  const potionXY = await ev(page, () => { const c = [...document.querySelectorAll("#shopGrid .miniCard")]
    .find((x) => x.textContent.includes("Bình máu")); const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  await page.touchscreen.tap(potionXY.x, potionXY.y); realTaps++; await sleep(500); b1 = await snap();
  check("shop: mua Bình máu -120🟩 vào inventory chung", b0.green - b1.green === 120 && b1.inv === b0.inv + 1,
    `green ${b0.green}->${b1.green} inv ${b0.inv}->${b1.inv}`);

  await openFeat("missions"); b0 = await snap();
  await ev(page, () => [...document.querySelectorAll("#missionList button")]
    .find((x) => x.textContent === "Nhận thưởng")?.scrollIntoView({ block: "center" }));
  await sleep(200);
  const misXY = await ev(page, () => { const c = [...document.querySelectorAll("#missionList button")]
    .find((x) => x.textContent === "Nhận thưởng"); const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  await page.touchscreen.tap(misXY.x, misXY.y); realTaps++; await sleep(500); b1 = await snap();
  check("missions: đủ tiến độ nhận thưởng +300🟩", b1.green - b0.green === 300 && b1.missionClaimed > b0.missionClaimed,
    `green +${b1.green - b0.green}`);

  await openFeat("spin"); b0 = await snap();
  await tap(page, "#spinBtn");
  const spun = await page.waitForFunction(() => document.getElementById("spinResult").textContent.includes("Trúng"),
    null, { timeout: 12000 }).then(() => true).catch(() => false);
  b1 = await snap();
  const spinTxt = await ev(page, () => document.getElementById("spinResult").textContent);
  const ticketPrize = +(spinTxt.match(/(\d+) vé quay/) || [0, 0])[1]; // trúng vé thì cộng lại
  check("spin: quay thật trừ 1 vé, trúng thưởng", spun && b1.tickets === b0.tickets - 1 + ticketPrize, spinTxt);

  for (const id of ["training", "pvp", "raid", "tower"]) {
    await openFeat(id);
    const has = await ev(page, (i) => !!document.querySelector(
      { training: "#trainGo", pvp: "#pvpGo", raid: "#raidGo", tower: "#towerGo" }[i]), id);
    check(`scene ${id}: có nút vào trận thật`, has);
  }

  /* ---------- 3. Thanh dưới: Agents / Weapons 36 / Gear / Clan ---------- */
  await tap(page, '.navBtn[data-go="agents"]'); await sleep(600);
  const agents = await ev(page, () => document.querySelectorAll("#agentGrid .miniCard").length);
  await tap(page, '.miniCard[data-agent="nova"]'); await sleep(400);
  await tap(page, '.segBtn[data-skin="1"]'); await sleep(400);
  const agentSt = await ev(page, () => ({ a: window.__game.save.agent, skin: window.__game.save.skin }));
  check("Agents: 6 agent, đổi NOVA + skin", agents === 6 && agentSt.a === "nova" && agentSt.skin === 1, JSON.stringify(agentSt));

  await tap(page, '.navBtn[data-go="weapons"]'); await sleep(600);
  const weapons = await ev(page, () => ({ cards: document.querySelectorAll("#weaponGrid .miniCard").length,
    ids: window.__game.WEAPON_IDS.length,
    groups: window.__game.WEAPON_GROUPS.map((g) => window.__game.WEAPON_IDS.filter((id) => window.__game.WEAPONS[id].g === g.id).length) }));
  await tap(page, '#weaponGrid .miniCard[data-weapon="katana"]'); await sleep(450);
  const weapSt = await ev(page, () => window.__game.save.weapon);
  check("Weapons: đủ 36 (6 nhóm×6), chạm katana cầm ngay",
    weapons.cards === 36 && weapons.ids === 36 && weapons.groups.every((x) => x === 6) && weapSt === "katana",
    JSON.stringify(weapons) + " cầm=" + weapSt);
  /* đổi lại súng bắn cho trận popup */
  await tap(page, '#weaponGrid .miniCard[data-weapon="minigun"]'); await sleep(400);

  await tap(page, '.navBtn[data-go="gear"]'); await sleep(600);
  const gear = await ev(page, () => ({ cards: document.querySelectorAll("#gearGrid .miniCard").length,
    txt: document.getElementById("gearGrid").textContent }));
  check("Gear: giáp/scrap/vé + item inventory chung hiện đủ",
    gear.cards >= 6 && gear.txt.includes("Scrap") && gear.txt.includes("Giáp"), "cards=" + gear.cards);
  await tap(page, "#gearInvBtn"); await sleep(900);
  const inv = await ev(page, () => ({ open: document.getElementById("invSheet").style.display === "block",
    items: document.querySelectorAll("#invGrid > *").length, invLen: window.__game.save.inventory.length,
    armorUid: window.__game.save.inventory.find((i) => i.kind === "armor")?.uid || null }));
  check("Inventory sheet: mở túi chi tiết đủ món", inv.open && inv.items >= inv.invLen, JSON.stringify(inv));
  if (inv.armorUid) {
    await ev(page, async (uid) => { await window.__game.selectInv(uid); }, inv.armorUid);
    await sleep(400);
    await tap(page, "#invUse"); await sleep(500);
  }
  const armorOn = await ev(page, () => window.__game.save.armor);
  check("Inventory dùng chung: trang bị giáp từ túi", !!armorOn && armorOn === inv.armorUid, "armor=" + armorOn);
  await tap(page, '#invSheet .x[data-close="invSheet"]', 3000); await sleep(400);

  await tap(page, '.navBtn[data-go="clan"]'); await sleep(1500);
  const clanRoom = await ev(page, () => document.getElementById("roomList").textContent.trim());
  await tap(page, "#clanRefresh"); await sleep(1200);
  const clanRoom2 = await ev(page, () => document.getElementById("roomList").textContent.trim());
  check("Clan thanh dưới: danh sách phòng + làm mới", clanRoom.length > 10 && clanRoom2.length > 10,
    clanRoom2.replace(/\s+/g, " ").slice(0, 110));
  await tap(page, '.navBtn[data-go="home"]'); await sleep(500);

  /* ---------- 4. Đồng đội: mở khóa / trang bị ---------- */
  await ev(page, () => window.__game.showScene("teammates")); await sleep(700);
  const tmLocked = await ev(page, () => (document.querySelector("#teammateGrid").textContent.match(/Mở khóa/g) || []).length);
  for (let i = 0; i < 10; i++) {
    const marked = await ev(page, () => { const btn = [...document.querySelectorAll("#teammateGrid button")]
      .find((x) => x.textContent.includes("🔓 Mở khóa") && !x.disabled);
      if (!btn) return false; btn.id = "tmUnlockNext"; return true; });
    if (!marked) break;
    await tap(page, "#tmUnlockNext"); await sleep(500);
    if (await ev(page, () => Object.keys(window.__game.save.teammates.unlocked).length) >= 5) break;
  }
  const tm = await ev(page, () => ({ unlocked: Object.keys(window.__game.save.teammates.unlocked).length,
    team: window.__game.save.teammates.team, cp: window.__game.teamCp(),
    hint: document.getElementById("teammateHint").textContent }));
  check("Đồng đội: 5 người khóa -> mở khóa đủ 5 vào đội, CP đội>0",
    tmLocked >= 5 && tm.unlocked === 5 && tm.team.length === 5 && tm.cp > 0, JSON.stringify(tm));
  await page.selectOption('[data-tmweapon="bao"]', "rocket").catch(async () => {
    await ev(page, () => { const s = document.querySelector('[data-tmweapon="bao"]');
      s.value = "rocket"; s.dispatchEvent(new Event("change")); }); });
  await sleep(450);
  const tmGearOpts = await ev(page, () => [...document.querySelector('[data-tmgear="lien"]')?.options || []].map((o) => o.value).filter(Boolean));
  if (tmGearOpts.length) {
    await page.selectOption('[data-tmgear="lien"]', tmGearOpts[0]).catch(async () => {
      await ev(page, (v) => { const s = document.querySelector('[data-tmgear="lien"]');
        s.value = v; s.dispatchEvent(new Event("change")); }, tmGearOpts[0]); });
    await sleep(450);
  }
  const tmEquip = await ev(page, () => ({ bao: window.__game.save.teammates.data.bao.weapon,
    lienGear: window.__game.save.teammates.data.lien.gear,
    distinct: new Set(Object.values(window.__game.save.teammates.data).map((d) => d.weapon)).size }));
  check("Đồng đội trang bị từ kho chung: BẢO rocket, LIÊN gear, 5 vũ khí đồng đội không trùng nhau",
    tmEquip.bao === "rocket" && Object.keys(tmEquip.lienGear).length > 0 && tmEquip.distinct === 5,
    JSON.stringify(tmEquip));
  await ev(page, () => window.__game.showScene("home")); await sleep(500);

  /* ---------- 5. PLAY offline + Wave + popup/combo trên đầu quái ---------- */
  await tap(page, "#modeOffline"); await sleep(300);
  await tap(page, "#playBtn");
  const inGame = await waitGame(page);
  const g0 = await ev(page, () => ({ mode: window.__game.game.mode, online: window.__game.game.online,
    area: window.__game.game.area.id, tm: window.__game.game.teammates.map((t) => t.id),
    startTxt: document.getElementById("startBtn").textContent }));
  check("PLAY vào area offline, HUD + nút Bắt đầu Wave, 5 đồng đội vào trận",
    inGame && !g0.online && g0.tm.length === 5 && /Wave/.test(g0.startTxt), JSON.stringify(g0));
  await tap(page, "#startBtn");
  const spawned = await page.waitForFunction(() => window.__game.game.enemies.size > 0,
    null, { timeout: 20000 }).then(() => true).catch(() => false);
  check("Bấm Bắt đầu Wave: quái spawn thật", spawned,
    await ev(page, () => "enemies=" + window.__game.game.enemies.size + " phase=" + window.__game.game.phase));
  /* áp sát để tự ngắm bắn + đồng đội tự đánh; theo dõi popup/combo/kill */
  await ev(page, () => { const g = window.__game.game; g.me.x = 0; g.me.z = -2; g.me.hp = 99999; g.me.maxHp = 99999; });
  let popSeen = 0, comboSeen = 0, comboTxt = "", score = 0, dmgHpDrop = false, shotDone = false;
  const hp0 = await ev(page, () => [...window.__game.game.enemies.values()].reduce((a, e) => a + e.hp, 0));
  for (let i = 0; i < 120; i++) {
    await sleep(300);
    const s = await ev(page, () => ({ score: window.__game.game.score,
      pops: [...document.querySelectorAll("#labels .dmgN")].filter((d) => {
        const r = d.getBoundingClientRect(), cs = getComputedStyle(d);
        return cs.display !== "none" && +cs.opacity > 0 && r.width > 0 && r.x >= 0 && r.x + r.width <= 392 && r.y >= 0 && r.y <= 844;
      }).map((d) => d.textContent.trim()),
      combo: (() => { const d = document.getElementById("comboHead"); if (!d) return null;
        const r = d.getBoundingClientRect();
        return { disp: getComputedStyle(d).display, txt: d.textContent.trim(), x: r.x, w: r.width, y: r.y }; })(),
      comboState: window.__game.exp ? window.__game.exp.comboState() : null,
      hpSum: [...window.__game.game.enemies.values()].reduce((a, e) => a + e.hp, 0),
      enemies: window.__game.game.enemies.size, phase: window.__game.game.phase }));
    popSeen = Math.max(popSeen, s.pops.length);
    if (s.combo && s.combo.disp !== "none" && s.combo.x >= 0 && s.combo.x + s.combo.w <= 392) {
      comboSeen = Math.max(comboSeen, s.comboState?.maxCombo || 0); comboTxt = s.combo.txt; }
    score = Math.max(score, s.score);
    if (s.hpSum < hp0 || s.score > 0) dmgHpDrop = true;
    if (!shotDone && popSeen > 0 && comboSeen >= 2) { await shot(page, "full-combat.png"); shotDone = true; }
    if (s.enemies === 0 && s.phase !== "fighting") await tap(page, "#startBtn", 2000).catch(() => {});
    if (score >= 2 && popSeen > 0 && comboSeen >= 5 && shotDone) break;
  }
  if (!shotDone) await shot(page, "full-combat.png");
  check("Bắn quái: popup damage hiện trên đầu quái trong viewport", popSeen > 0, "popups=" + popSeen);
  check("Combo trên đầu quái hiện + maxCombo tăng", comboSeen >= 5, `maxCombo=${comboSeen} txt="${comboTxt}"`);
  check("Đồng đội + người chơi gây damage thật (HP quái giảm/kill)", dmgHpDrop && score >= 1, `score=${score} hp0=${Math.round(hp0)}`);
  /* skill button + đổi vũ khí trong trận qua picker */
  await tap(page, "#skillBtn", 3000); await sleep(600);
  const skillSt = await ev(page, () => ({ cd: document.getElementById("skillCdTxt")?.textContent,
    uses: window.__game.save.v2.stats.skillUses }));
  check("Nút kỹ năng ⚡ trong trận kích hoạt (cooldown/đếm dùng)", skillSt.uses > 0 || /\d/.test(skillSt.cd || ""),
    JSON.stringify(skillSt));
  await tap(page, "#curWeap", 3000); await sleep(600);
  const picker = await ev(page, () => ({ open: document.getElementById("weapSheet").style.display === "block",
    cards: document.querySelectorAll(".wcard").length }));
  await tap(page, '.wcard[data-weapon="katana"]', 3000); await sleep(500);
  const held = await ev(page, () => ({ me: window.__game.game.me.weapon, save: window.__game.save.weapon,
    quick: window.__game.save.quickSlots }));
  check("Picker vũ khí trong trận đủ 36, đổi katana cầm ngay + lưu save",
    picker.open && picker.cards === 36 && held.me === "katana" && held.save === "katana",
    JSON.stringify(picker) + " " + JSON.stringify(held));
  await leaveHome(page);
  check("Thoát trận về Home", await ev(page, () => document.querySelector(".screen.active")?.id) === "screen-home");

  /* ---------- 6. Episode 108 + vào mẫu nhiều chương ---------- */
  await tap(page, "#episodeCard"); await sleep(700);
  const ep = await ev(page, () => ({ cards: document.querySelectorAll(".areaCard").length,
    chapters: document.querySelectorAll("#areaChapter option").length,
    diffs: document.querySelectorAll("#diffRow .segBtn").length }));
  check("Episode: đủ 108 area, 9 chương + tất cả, 3 độ khó",
    ep.cards === 108 && ep.chapters === 10 && ep.diffs === 3, JSON.stringify(ep));
  await page.fill("#areaSearch", "108"); await sleep(500);
  const filtered = await ev(page, () => document.querySelectorAll(".areaCard").length);
  await page.fill("#areaSearch", ""); await sleep(500);
  const unfiltered = await ev(page, () => document.querySelectorAll(".areaCard").length);
  check("Episode: tìm kiếm lọc area rồi xoá khôi phục 108", filtered >= 1 && filtered < 108 && unfiltered === 108,
    `lọc=${filtered} khôi phục=${unfiltered}`);
  for (const idx of [0, 36, 71, 107]) {
    let areaSt = null, okIn = false;
    for (let attempt = 0; attempt < 2; attempt++) {
      await ev(page, () => window.__game.showScene("episodes")); await sleep(500);
      await ev(page, (i) => { const c = document.querySelectorAll(".areaCard")[i];
        if (c) c.id = "areaCardNext"; }, idx);
      await tap(page, "#areaCardNext");
      okIn = await waitGame(page);
      areaSt = await ev(page, () => ({ id: window.__game.game.area.id, online: window.__game.game.online,
        chapter: Math.floor(window.__game.AREAS.indexOf(window.__game.game.area) / 12) + 1 }));
      if (areaSt.id === AREA_IDS[idx]) break;
      await leaveHome(page);
    }
    check(`Vào mẫu area idx${idx} (chương ${Math.floor(idx / 12) + 1}) offline`, okIn && areaSt.id === AREA_IDS[idx] && !areaSt.online,
      JSON.stringify(areaSt));
    await leaveHome(page);
  }

  /* ---------- 7. Modes 9 + vào mẫu ---------- */
  await openFeat("modes"); await sleep(300);
  const modes = await ev(page, () => [...document.querySelectorAll("#modeGrid .miniCard")].map((c) => c.dataset.mode));
  check("Modes: hiện đủ 9 mode", modes.length === 9, modes.join(","));
  for (const mode of ["hunt", "training", "operations", "tower"]) {
    await ev(page, () => window.__game.showScene("modes")); await sleep(500);
    await tap(page, `#modeGrid .miniCard[data-mode="${mode}"]`, 3000);
    const okIn = await waitGame(page);
    await tap(page, "#startBtn", 3000).catch(() => {});
    const fought = await page.waitForFunction(() => window.__game.game.enemies.size > 0 ||
      window.__game.game.phase === "fighting", null, { timeout: 20000 }).then(() => true).catch(() => false);
    const mSt = await ev(page, () => ({ mode: window.__game.game.modeType, maxWave: window.__game.game.maxWave,
      enemies: window.__game.game.enemies.size, phase: window.__game.game.phase,
      objectives: window.__game.game.objectivesLeft }));
    check(`Mode ${mode}: vào trận + bắt đầu wave có quái/phase fighting`,
      okIn && mSt.mode === mode && fought, JSON.stringify(mSt));
    await leaveHome(page);
  }
  await ev(page, () => { window.__game.save.mode = "campaign"; window.__game.showScene("home"); });
  await sleep(500);

  /* ---------- 8. Online có server ---------- */
  await tap(page, "#modeOnline"); await sleep(300);
  await tap(page, "#playBtn");
  const okOnline = await waitGame(page);
  await sleep(800);
  const onSt = await ev(page, () => ({ online: window.__game.game.online, area: window.__game.game.area.id,
    ws: window.__game.game.ws?.readyState }));
  check("Online có server: vào phòng WS thật", okOnline && onSt.online && onSt.ws === 1, JSON.stringify(onSt));
  await leaveHome(page);

  /* ---------- 9. Profile / settings + save/reload ---------- */
  await openFeat("profile");
  await page.fill("#nameInp", "GhostFull");
  await ev(page, () => document.getElementById("nameInp").dispatchEvent(new Event("change")));
  await page.selectOption("#qualitySel", "mid").catch(() => {});
  await ev(page, () => { const j = document.getElementById("joySize"); j.value = 128;
    j.dispatchEvent(new Event("input")); });
  await tap(page, "#soundToggle", 3000); await sleep(300);
  await tap(page, "#soundToggle", 3000); await sleep(300); /* bật lại */
  const prof = await ev(page, () => ({ name: window.__game.save.name, quality: window.__game.save.quality,
    joy: window.__game.save.settings.joySize, sound: window.__game.save.settings.sound,
    chip: document.getElementById("chipName").textContent }));
  check("Profile/settings: đổi tên + chất lượng + cỡ joystick + âm thanh lưu save",
    prof.name === "GhostFull" && prof.quality === "mid" && prof.joy === 128 && prof.sound === true,
    JSON.stringify(prof));
  const beforeReload = await ev(page, () => { const s = window.__game.save;
    return { name: s.name, green: s.green, weapon: s.weapon, agent: s.agent,
      tm: Object.keys(s.teammates.unlocked).length, bao: s.teammates.data.bao.weapon,
      progress: Object.keys(s.progress).length, ach: Object.values(s.v2.achievementsClaimed).filter((v) => v === "done").length,
      stored: JSON.parse(localStorage.getItem("td-save")).name }; });
  await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__game && document.querySelectorAll(".areaCard").length === 108,
    null, { timeout: 90000 });
  await sleep(1000);
  const afterReload = await ev(page, () => { const s = window.__game.save;
    return { name: s.name, green: s.green, weapon: s.weapon, agent: s.agent,
      tm: Object.keys(s.teammates.unlocked).length, bao: s.teammates.data.bao.weapon,
      progress: Object.keys(s.progress).length, ach: Object.values(s.v2.achievementsClaimed).filter((v) => v === "done").length,
      cp: window.__game.computeCp(), chip: document.getElementById("chipName").textContent }; });
  check("Save/reload giữ tiến độ (tên/tiền/vũ khí/agent/đồng đội/progress)",
    afterReload.name === beforeReload.name && afterReload.green === beforeReload.green &&
    afterReload.weapon === beforeReload.weapon && afterReload.agent === beforeReload.agent &&
    afterReload.tm === 5 && afterReload.bao === "rocket" && afterReload.progress === 108 && afterReload.cp > 0,
    JSON.stringify({ beforeReload, afterReload }));
  await ctx.close();

  /* ---------- 10. Online KHÔNG server (static như Pages) ---------- */
  const S = await newPage(SBASE, { name: "StaticTest", green: 5000, red: 100, episodeIdx: 2 });
  const sHome = await ev(S.page, () => ({ cp: window.__game.computeCp(),
    onlineBtn: document.getElementById("modeOnline").className,
    offlineBtn: document.getElementById("modeOffline").className,
    active: document.querySelector(".screen.active")?.id }));
  const t0 = Date.now();
  await tap(S.page, "#playBtn");
  const sIn = await waitGame(S.page, 25000);
  const enterMs = Date.now() - t0;
  await sleep(600);
  const sSt = await ev(S.page, () => ({ online: window.__game.game.online, mode: window.__game.game.mode,
    toast: document.getElementById("toast").textContent,
    toastVis: document.getElementById("toast").style.display }));
  check("Online không server: PLAY không treo, fallback offline, toast báo rõ cần server",
    sIn && enterMs < 20000 && sSt.online === false && /server|Offline/i.test(sSt.toast),
    `enterMs=${enterMs} home=${JSON.stringify(sHome)} state=${JSON.stringify(sSt)}`);
  await tap(S.page, "#startBtn", 3000);
  const sSpawn = await S.page.waitForFunction(() => window.__game.game.enemies.size > 0,
    null, { timeout: 20000 }).then(() => true).catch(() => false);
  check("Static/offline fallback: vẫn bắt đầu wave bắn quái được", sSpawn,
    await ev(S.page, () => "enemies=" + window.__game.game.enemies.size));
  await shot(S.page, "full-static-offline.png");
  await S.ctx.close();

  check("0 pageerror toàn bộ full-feature", errors.length === 0, errors.slice(0, 3).join(" | "));
  console.log(`  tap thật=${realTaps} fallbackClick=${fallbackClicks} consoleErrors=${consoleErrs.length}` +
    (consoleErrs.length ? " :: " + [...new Set(consoleErrs)].slice(0, 5).join(" | ") : ""));
} catch (e) {
  check("harness hoàn thành không exception", false, String(e && e.stack ? e.stack : e).slice(0, 500));
} finally {
  console.log(`\n${pass} PASS / ${fail} FAIL`);
  if (serverLog) console.log("--- server log ---\n" + serverLog.slice(0, 400));
  await browser.close().catch(() => {});
  staticSrv.close(); server.kill();
  process.exit(fail ? 1 : 0);
}
