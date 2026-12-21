/* Kiểm chứng thật: server + 2 client trình duyệt cùng room, gameplay, inventory, audit responsive.
   Chạy: node tests/browser-test.mjs  (tự spawn server cổng 8791) */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8791, BASE = `http://127.0.0.1:${PORT}/`;
fs.mkdirSync(path.join(root, "shots"), { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + name + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT) } });
let serverLog = "";
server.stdout.on("data", (d) => serverLog += d); server.stderr.on("data", (d) => serverLog += d);
await sleep(900);

const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"] });
const errors = [];
async function newPage(w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 600, isMobile: w < 600 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__game && document.querySelectorAll(".areaCard").length === 108, null, { timeout: 90000 });
  await sleep(1200);
  return { ctx, page };
}
const shot = async (page, name) => { await page.screenshot({ path: path.join(root, "shots", name), timeout: 90000 }); console.log("  shot " + name); };

try {
  /* ---- 1. màn hình chính 12 area ---- */
  const A = await newPage(390, 844);
  check("home: 108 area cards", await A.page.evaluate(() => document.querySelectorAll(".areaCard").length) === 108);
  await shot(A.page, "01-home-390.png");
  await shot(A.page, "12-home-scene-390.png");
  const homeState = await A.page.evaluate(() => ({
    scene: document.querySelector(".screen.active")?.id,
    cp: window.__game.computeCp(),
    nav: document.querySelectorAll(".navBtn").length,
    play: !!document.getElementById("playBtn"),
    ep: document.getElementById("episodeCard").textContent.includes("EPISODE"),
  }));
  check("HOME scene: agent/CP/episode/PLAY/nav 5 nút", homeState.scene === "screen-home" && homeState.cp > 0 && homeState.nav === 5 && homeState.play && homeState.ep, JSON.stringify(homeState));
  /* tour mọi scene bằng chạm thật */
  await A.page.tap('.navBtn[data-go="agents"]'); await sleep(600);
  check("Agents scene: 6 agent", await A.page.evaluate(() => document.querySelectorAll("#agentGrid .miniCard").length) === 6);
  await A.page.tap('.miniCard[data-agent="nova"]'); await sleep(400);
  await A.page.tap('.segBtn[data-skin="1"]'); await sleep(400);
  check("đổi agent NOVA + skin vàng kim", await A.page.evaluate(() => window.__game.save.agent === "nova" && window.__game.save.skin === 1));
  await shot(A.page, "13-agents-390.png");
  await A.page.tap('.navBtn[data-go="weapons"]'); await sleep(600);
  check("Weapons scene: đủ 36 vũ khí", await A.page.evaluate(() => document.querySelectorAll("#weaponGrid .miniCard").length) === 36);
  await shot(A.page, "14-weapons-scene-390.png");
  await A.page.tap('.navBtn[data-go="gear"]'); await sleep(500);
  check("Gear scene hiện giáp/scrap/túi", await A.page.evaluate(() => document.getElementById("gearGrid").textContent.includes("Scrap")));
  await A.page.tap('.navBtn[data-go="clan"]'); await sleep(900);
  check("Clan lobby scene hiện danh sách phòng", await A.page.evaluate(() => document.getElementById("roomList").textContent.length > 10));
  await shot(A.page, "15-clan-390.png");
  await A.page.tap('.navBtn[data-go="home"]'); await sleep(500);
  await A.page.tap("#episodeCard"); await sleep(600);
  const epState = await A.page.evaluate(() => ({ cards: document.querySelectorAll(".areaCard").length, diffs: document.querySelectorAll("#diffRow .segBtn").length }));
  check("Episode scene: 108 màn + 3 độ khó", epState.cards === 108 && epState.diffs === 3, JSON.stringify(epState));
  await shot(A.page, "16-episodes-390.png");
  await A.page.evaluate(() => window.__game.showScene("modes")); await sleep(500);
  check("Modes scene: 9 mode (5 cũ + training/pvp/raid/tower)", await A.page.evaluate(() => document.querySelectorAll("#modeGrid .miniCard").length) === 9);
  await shot(A.page, "17-modes-390.png");
  await A.page.evaluate(() => window.__game.showScene("shop")); await sleep(500);
  const shopRes = await A.page.evaluate(() => {
    const g0 = window.__game.save.green, inv0 = window.__game.save.inventory.length, sc0 = window.__game.save.scrap, tk0 = window.__game.save.tickets;
    document.querySelector('.miniCard[data-chest="wood"]').click();
    return { spent: g0 - window.__game.save.green, gained: (window.__game.save.inventory.length - inv0) + (window.__game.save.scrap - sc0) + (window.__game.save.tickets - tk0), txt: document.getElementById("shopResult").textContent };
  });
  check("Shop mở rương gỗ trừ tiền + nhận thưởng", shopRes.spent === 200 && shopRes.gained > 0, JSON.stringify(shopRes));
  await shot(A.page, "18-shop-390.png");
  await A.page.evaluate(() => { window.__game.save.missionProg.kills = 50; window.__game.showScene("missions"); });
  await sleep(500);
  const missionRes = await A.page.evaluate(() => {
    const g0 = window.__game.save.green;
    const btn = [...document.querySelectorAll("#missionList button")].find((b) => b.textContent === "Nhận thưởng");
    if (btn) btn.click();
    return window.__game.save.green - g0;
  });
  check("Missions: đủ tiến độ nhận thưởng thật", missionRes === 300, "+" + missionRes);
  await A.page.evaluate(() => window.__game.showScene("spin")); await sleep(400);
  await A.page.tap("#spinBtn"); await sleep(4000);
  check("Spin quay xong nhận thưởng", await A.page.evaluate(() => document.getElementById("spinResult").textContent.includes("Trúng")));
  await A.page.evaluate(() => window.__game.showScene("workshop")); await sleep(500);
  check("Workshop scene hiện nâng cấp vũ khí/giáp", await A.page.evaluate(() => document.getElementById("workshopBody").textContent.includes("Nâng cấp")));
  await A.page.evaluate(() => window.__game.showScene("profile")); await sleep(400);
  check("Profile scene có tên/quality/joystick/âm thanh", await A.page.evaluate(() => !!document.getElementById("nameInp") && !!document.getElementById("joySize")));
  await A.page.evaluate(() => window.__game.showScene("home")); await sleep(500);
  check("quay lại Home sau tour scene", await A.page.evaluate(() => document.querySelector(".screen.active")?.id) === "screen-home");

  /* ---- 2. offline gameplay portrait (giống ảnh 4) ---- */
  await A.page.evaluate(() => { document.getElementById("modeOffline").click(); document.getElementById("nameInp").value = "LinhA"; });
  await A.page.evaluate(() => window.__game.enterArea(window.__game.AREAS[2]));
  await sleep(800);
  check("offline: vào AREA 3-2, HUD hiện", await A.page.evaluate(() => window.__game.game.mode === "game" && !window.__game.game.online && document.getElementById("hud").style.display === "block"));
  await A.page.evaluate(() => window.__game.startWave());
  await A.page.keyboard.down("KeyW"); await sleep(1100); await A.page.keyboard.up("KeyW");
  const movedZ = await A.page.evaluate(() => window.__game.game.me.z);
  check("offline: WASD di chuyển", movedZ < 5.4, "z=" + movedZ.toFixed(2));
  await A.page.waitForFunction(() => window.__game.game.enemies.size > 0, null, { timeout: 8000 });
  check("offline: quái spawn wave 1", true);
  const green0 = await A.page.evaluate(() => window.__game.save.green);
  await A.page.evaluate(() => { const g = window.__game.game; g.me.x = 0; g.me.z = -4; });
  await sleep(2600);
  await shot(A.page, "02-gameplay-portrait-390.png");
  let killed = false;
  for (let i = 0; i < 22 && !killed; i++) { await sleep(1000); killed = await A.page.evaluate((g0) => window.__game.save.green > g0, green0); }
  check("offline: tự ngắm bắn giết quái nhận thưởng", killed, "green " + green0 + " -> " + await A.page.evaluate(() => window.__game.save.green));
  /* 36 vũ khí + bảng chọn bằng chạm thật ô HUD */
  const wcount = await A.page.evaluate(() => ({ n: window.__game.WEAPON_IDS.length, groups: window.__game.WEAPON_GROUPS.map((g) => window.__game.WEAPON_IDS.filter((id) => window.__game.WEAPONS[id].g === g.id).length) }));
  check("36 vũ khí, 6 nhóm x6", wcount.n === 36 && wcount.groups.every((x) => x === 6), JSON.stringify(wcount));
  const hudH = await A.page.evaluate(() => document.getElementById("weapBar").getBoundingClientRect().height);
  check("HUD bottom nhỏ lại (dọc <=62px, cũ 90px)", hudH <= 62, "cao=" + hudH.toFixed(1) + "px");
  await A.page.tap("#curWeap");
  await sleep(500);
  const picker = await A.page.evaluate(() => ({ open: document.getElementById("weapSheet").style.display === "block", cards: document.querySelectorAll(".wcard").length, tabs: document.querySelectorAll(".wtab").length }));
  check("chạm ô vũ khí HUD mở bảng đủ 36 + tab nhóm", picker.open && picker.cards === 36 && picker.tabs === 7, JSON.stringify(picker));
  await shot(A.page, "09-weapon-picker-36-390.png");
  await A.page.tap('.wcard[data-weapon="katana"]');
  await sleep(400);
  check("chạm katana trong bảng: cầm ngay + đóng bảng + gán ô nhanh", await A.page.evaluate(() => window.__game.game.me.weapon === "katana" && document.getElementById("weapSheet").style.display !== "block" && window.__game.save.quickSlots.includes("katana")));
  /* cận chiến: áp sát quái chém trúng, không đạn */
  const meleeRes = await A.page.evaluate(async () => {
    const g = window.__game.game;
    g.phase = "fighting"; g.resultShown = true;
    window.__game.addEnemy({ id: "MELEE1", kind: "grunt", x: g.me.x, z: g.me.z - 2, ry: 0, hp: 5000, maxHp: 5000, boss: false, state: "walk", speed: 0, dmg: 1 });
    const s0 = { ...g.stats };
    await new Promise((r) => setTimeout(r, 4500));
    const en = g.enemies.get("MELEE1");
    return { hp: en ? en.hp : 0, swings: g.stats.meleeSwings - s0.meleeSwings, hits: g.stats.meleeHits - s0.meleeHits, proj: g.stats.projectiles - s0.projectiles };
  });
  check("cận chiến katana chém trúng trong tầm, không sinh đạn", meleeRes.hp < 5000 && meleeRes.swings >= 1 && meleeRes.hits >= 1 && meleeRes.proj === 0, JSON.stringify(meleeRes));
  await shot(A.page, "10-melee-katana-390.png");
  await A.page.evaluate(() => { const g = window.__game.game; const en = g.enemies.get("MELEE1"); if (en) { en.x = 9; en.z = -11; } });
  /* xả liên tục minigun: nhiều viên đạn vật lý */
  const miniRes = await A.page.evaluate(async () => {
    const g = window.__game.game;
    window.__game.clearEntities(); g.phase = "fighting"; g.spawnQueue = [];
    window.__game.setWeapon("minigun");
    window.__game.addEnemy({ id: "MINI1", kind: "mech", x: g.me.x, z: g.me.z - 7, ry: 0, hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
    const s0 = { ...g.stats };
    await new Promise((r) => setTimeout(r, 2800));
    const en = g.enemies.get("MINI1");
    return { hp: en ? en.hp : 0, proj: g.stats.projectiles - s0.projectiles, pool: g.projectiles.length };
  });
  check("minigun xả liên tục nhiều viên đạn, pool giới hạn", miniRes.proj >= 3 && miniRes.hp < 9000 && miniRes.pool <= 90, JSON.stringify(miniRes));
  await shot(A.page, "11-minigun-390.png");
  /* shotgun nhiều viên + bắn tỉa + rocket nổ + cung */
  for (const [wid, minProj, label] of [["pumpShotgun", 6, "shotgun 6 viên chùm"], ["sniper", 1, "bắn tỉa 1 phát đau"], ["bow", 1, "cung bắn mũi tên"]]) {
    const r = await A.page.evaluate(async (wid) => {
      const g = window.__game.game;
      window.__game.clearEntities(); g.phase = "fighting"; g.spawnQueue = [];
      window.__game.addEnemy({ id: "MINI1", kind: "mech", x: g.me.x, z: g.me.z - 6, ry: 0, hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
      window.__game.setWeapon(wid); g.me.ammo[wid] = 99; g.me.reloadUntil = 0; g.me.lastShot = 0;
      const en = g.enemies.get("MINI1"); if (en) { en.x = g.me.x; en.z = g.me.z - 6; en.hp = 9000; }
      const s0 = { ...g.stats };
      for (let i = 0; i < 14; i++) { await new Promise((res) => setTimeout(res, 500)); const e2 = g.enemies.get("MINI1"); if (e2 && e2.hp < 9000) break; }
      const en2 = g.enemies.get("MINI1");
      return { proj: g.stats.projectiles - s0.projectiles, hp: en2 ? en2.hp : 0 };
    }, wid);
    check(label + " gây sát thương", r.proj >= minProj && r.hp < 9000, JSON.stringify(r));
  }
  const rocketRes = await A.page.evaluate(async () => {
    const g = window.__game.game;
    window.__game.clearEntities(); g.phase = "fighting"; g.spawnQueue = [];
    window.__game.addEnemy({ id: "MINI1", kind: "mech", x: g.me.x, z: g.me.z - 8, ry: 0, hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
    window.__game.setWeapon("rocket"); g.me.ammo.rocket = 9; g.me.reloadUntil = 0; g.me.lastShot = 0;
    const en = g.enemies.get("MINI1"); if (en) { en.x = g.me.x; en.z = g.me.z - 8; en.hp = 9000; }
    window.__game.addEnemy({ id: "AOE1", kind: "grunt", x: g.me.x + 1.2, z: g.me.z - 8, ry: 0, hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
    const s0 = { ...g.stats };
    await new Promise((res) => setTimeout(res, 2800));
    const aoe = g.enemies.get("AOE1");
    return { explosions: g.stats.explosions - s0.explosions, aoeHp: aoe ? aoe.hp : 0 };
  });
  check("rocket nổ AoE trúng cả quái bên cạnh", rocketRes.explosions >= 1 && rocketRes.aoeHp < 9000, JSON.stringify(rocketRes));
  await A.page.evaluate(() => window.__game.setWeapon("cannon"));
  check("offline: đổi pháo cầm tay", await A.page.evaluate(() => window.__game.game.me.weapon) === "cannon");

  /* inventory: trang bị giáp + nâng cấp + thả/nhặt + bình máu */
  await A.page.evaluate(() => window.__game.toggleSheet("invSheet", true));
  await sleep(1400);
  await shot(A.page, "03-inventory-390.png");
  const armorRes = await A.page.evaluate(async () => {
    const it = window.__game.save.inventory.find((i) => i.kind === "armor");
    await window.__game.selectInv(it.uid); window.__game.useSelected();
    return { armor: !!window.__game.save.armor, modelArmor: !!window.__game.game.me.model };
  });
  check("inventory: trang bị giáp đổi model trong scene", armorRes.armor && armorRes.modelArmor);
  const upRes = await A.page.evaluate(async () => {
    const before = window.__game.save.weaponLv.cannon;
    await window.__game.selectInv("gun-cannon"); window.__game.upgradeWeapon(false);
    return window.__game.save.weaponLv.cannon > before;
  });
  check("inventory: nâng cấp súng", upRes);
  const dropRes = await A.page.evaluate(async () => {
    const it = window.__game.save.inventory.find((i) => i.kind === "potion");
    await window.__game.selectInv(it.uid); window.__game.dropSelected();
    return window.__game.game.pickups.size;
  });
  check("inventory: thả đồ thành Pickup Entity trên map", dropRes > 0, "pickups=" + dropRes);
  const invBefore = await A.page.evaluate(() => window.__game.save.inventory.length);
  await A.page.evaluate(() => window.__game.toggleSheet("invSheet", false));
  for (let i = 0; i < 6; i++) {
    const has = await A.page.evaluate(() => { const g = window.__game.game; const pk = [...g.pickups.values()][0]; if (!pk) return false; g.me.x = pk.x; g.me.z = pk.z; return true; });
    if (!has) break;
    await sleep(1100);
  }
  check("inventory: chạm pickup nhặt vào túi", await A.page.evaluate(() => window.__game.save.inventory.length) > invBefore && await A.page.evaluate(() => window.__game.game.pickups.size) === 0);
  const potionRes = await A.page.evaluate(async () => {
    window.__game.game.me.hp = 400;
    const it = window.__game.save.inventory.find((i) => i.kind === "potion");
    if (!it) return -1;
    await window.__game.selectInv(it.uid); window.__game.useSelected();
    return window.__game.game.me.hp;
  });
  check("inventory: dùng bình máu hồi HP", potionRes > 400, "hp=" + potionRes);

  /* landscape giống ảnh 1 */
  await A.page.setViewportSize({ width: 844, height: 390 });
  await sleep(1500);
  await shot(A.page, "04-gameplay-landscape-844.png");
  await A.page.setViewportSize({ width: 390, height: 844 });

  /* ---- 3. online 2 client cùng map ---- */
  await A.page.evaluate(() => window.__game.leaveToHome());
  await sleep(600);
  await A.page.evaluate(() => { document.getElementById("modeOnline").click(); document.getElementById("nameInp").value = "LinhA"; });
  const B = await newPage(390, 844);
  await B.page.evaluate(() => { document.getElementById("nameInp").value = "LinhB"; });
  await A.page.evaluate(() => window.__game.enterArea(window.__game.AREAS[2]));
  await B.page.evaluate(() => window.__game.enterArea(window.__game.AREAS[2]));
  await A.page.waitForFunction(() => window.__game.game.players.size >= 1, null, { timeout: 25000 }).catch(() => {});
  await B.page.waitForFunction(() => window.__game.game.players.size >= 1, null, { timeout: 25000 }).catch(() => {});
  await sleep(600);
  const onlineState = await Promise.all([A, B].map(({ page }) => page.evaluate(() => ({ online: window.__game.game.online, others: window.__game.game.players.size, phase: window.__game.game.phase }))));
  check("online: 2 client cùng room area-3-2 thấy nhau", onlineState[0].online && onlineState[1].online && onlineState[0].others >= 1 && onlineState[1].others >= 1, JSON.stringify(onlineState));
  await A.page.evaluate(() => { const g = window.__game.game; g.me.x = -6; g.me.z = 2; });
  let seenPos = null;
  for (let i = 0; i < 20; i++) { await sleep(500);
    seenPos = await B.page.evaluate(() => { const rp = [...window.__game.game.players.values()][0]; return rp ? { x: rp.x, z: rp.z } : null; });
    if (seenPos && Math.abs(seenPos.x + 6) < 1.2) break; }
  check("online: B thấy A di chuyển", seenPos && Math.abs(seenPos.x + 6) < 1.2, JSON.stringify(seenPos));
  await A.page.evaluate(() => window.__game.setWeapon("katana"));
  await sleep(700);
  check("online: B thấy A đổi sang katana", await B.page.evaluate(() => [...window.__game.game.players.values()][0]?.weapon) === "katana");
  const agentSeen = await B.page.evaluate(() => { const rp = [...window.__game.game.players.values()][0]; return rp ? { agent: rp.agent, skin: rp.skin } : null; });
  check("online: B thấy agent NOVA + skin của A", agentSeen && agentSeen.agent === "nova" && agentSeen.skin === 1, JSON.stringify(agentSeen));
  /* chat */
  await B.page.evaluate(() => { window.__game.toggleSheet("chatSheet", true); document.getElementById("chatInp").value = "Xin chao dong doi!"; document.getElementById("chatSend").click(); });
  await sleep(800);
  check("online: chat tới client kia", await A.page.evaluate(() => document.getElementById("chatLog").textContent.includes("Xin chao")));
  await B.page.evaluate(() => window.__game.toggleSheet("chatSheet", false));
  /* drop của A -> B nhặt */
  await A.page.evaluate(async () => {
    window.__game.grantItem({ uid: "drop-test-1", kind: "gem", name: "Ngoc do test", rarity: "rare" });
    await window.__game.selectInv("drop-test-1"); window.__game.dropSelected();
  });
  await sleep(900);
  const bPickups = await B.page.evaluate(() => window.__game.game.pickups.size);
  check("online: drop của A hiện trên map của B", bPickups >= 1, "pickups=" + bPickups);
  for (let i = 0; i < 10; i++) {
    await B.page.evaluate(() => { const g = window.__game.game; const pk = [...g.pickups.values()][0]; if (pk) { g.me.x = pk.x; g.me.z = pk.z; } });
    await sleep(900);
    if (await B.page.evaluate(() => window.__game.save.inventory.some((x) => x.uid === "drop-test-1"))) break;
  }
  check("online: B nhặt được drop của A vào túi", await B.page.evaluate(() => window.__game.save.inventory.some((i) => i.uid === "drop-test-1")));
  /* wave online + bắn */
  await A.page.evaluate(() => window.__game.startWave());
  await A.page.waitForFunction(() => window.__game.game.enemies.size > 0, null, { timeout: 10000 }).catch(() => {});
  await B.page.waitForFunction(() => window.__game.game.enemies.size > 0, null, { timeout: 10000 }).catch(() => {});
  const waveState = await Promise.all([A, B].map(({ page }) => page.evaluate(() => ({ e: window.__game.game.enemies.size, phase: window.__game.game.phase, wave: window.__game.game.wave }))));
  check("online: wave/quái server điều phối chung 2 client", waveState[0].e > 0 && waveState[1].e > 0, JSON.stringify(waveState));
  const bStats0 = await B.page.evaluate(() => ({ ...window.__game.game.stats }));
  await A.page.evaluate(() => { const g = window.__game.game; g.me.x = 0; g.me.z = -3; window.__game.setWeapon("minigun"); });
  await sleep(3200);
  const bFx = await B.page.evaluate((s0) => ({ proj: window.__game.game.stats.projectiles - s0.projectiles, weapon: [...window.__game.game.players.values()][0]?.weapon }), bStats0);
  check("online: B thấy A cầm minigun + đạn xả của A", bFx.weapon === "minigun" && bFx.proj >= 2, JSON.stringify(bFx));
  await shot(A.page, "05-online-2players-390.png");
  await shot(B.page, "06-online-clientB-390.png");
  /* rời + vào lại giữ túi đồ */
  await B.page.evaluate(() => window.__game.leaveToHome());
  await sleep(700);
  check("online: B rời phòng, A không còn thấy B", await A.page.evaluate(() => window.__game.game.players.size) === 0);
  await B.page.evaluate(() => window.__game.enterArea(window.__game.AREAS[2]));
  await sleep(1500);
  check("online: B vào lại giữ inventory", await B.page.evaluate(() => window.__game.save.inventory.some((i) => i.uid === "drop-test-1")) && await A.page.evaluate(() => window.__game.game.players.size) >= 1);

  /* ---- 4. audit responsive ---- */
  for (const [w, h] of [[320, 640], [360, 740], [390, 844], [412, 915], [844, 390], [1366, 768]]) {
    await A.page.setViewportSize({ width: w, height: h });
    await sleep(650);
    const audit = await A.page.evaluate(() => {
      const r = (id) => { const e = document.getElementById(id); if (!e) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height }; };
      const joy = r("joy"), bar = r("weapBar"), side = r("sideBtns"), topR = r("hudTopR"), topC = r("hudTopC");
      const overlap = (a, b) => a && b && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      const cv = document.getElementById("cv");
      return {
        joyBarOverlap: overlap(joy, bar), sideBarOverlap: overlap(side, bar),
        inView: [joy, bar, side, topR].every((x) => x && x.l >= -2 && x.r <= innerWidth + 2 && x.b <= innerHeight + 2),
        canvas: cv.width + "x" + cv.height,
        barH: bar ? Math.round(bar.h) : 0,
        tapOk: (() => { const e = document.getElementById("allWeapBtn"); const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t === e || e.contains(t); })(),
      };
    });
    check(`audit ${w}x${h}: joystick/thanh vũ khí nhỏ/nút không chồng, chạm ô 36 trúng`, !audit.joyBarOverlap && !audit.sideBarOverlap && audit.inView && audit.barH <= 62 && audit.tapOk, JSON.stringify(audit));
    if (w === 1366) await shot(A.page, "07-pc-1366.png");
  }
  /* Victory scene + mode phụ offline */
  await A.page.setViewportSize({ width: 390, height: 844 }); await sleep(500);
  await A.page.evaluate(() => { window.__game.game.resultShown = false; window.__game.game.phase = "fighting"; window.__game.endMatch(true); });
  await A.page.waitForFunction(() => document.getElementById("resultSheet").style.display === "block", null, { timeout: 15000 }).catch(() => {});
  check("Victory scene: sao + thưởng + nút màn tiếp", await A.page.evaluate(() => document.getElementById("resultSheet").style.display === "block" && document.getElementById("resultStars").textContent.includes("★") && document.getElementById("resultStats").textContent.includes("Combo")));
  await shot(A.page, "19-victory-390.png");
  await A.page.tap("#resultHome"); await sleep(800);
  check("Victory -> Home", await A.page.evaluate(() => document.querySelector(".screen.active")?.id) === "screen-home");
  for (const [mode, maxWave] of [["hunt", 3], ["skirmish", 99], ["operations", 1]]) {
    const r = await A.page.evaluate(async (mode) => {
      document.getElementById("modeOffline").click();
      window.__game.save.mode = mode;
      await window.__game.enterArea(window.__game.AREAS[2]);
      window.__game.startWave();
      for (let i = 0; i < 24 && window.__game.game.enemies.size === 0; i++)
        await new Promise((res) => setTimeout(res, 500));
      const g = window.__game.game;
      return { mode: g.modeType, maxWave: g.maxWave, enemies: g.enemies.size, objectives: g.objectivesLeft, phase: g.phase };
    }, mode);
    check("mode " + mode + " chơi được thật", r.mode === mode && r.maxWave === maxWave && r.enemies > 0 && (mode !== "operations" || r.objectives === 3), JSON.stringify(r));
    await A.page.evaluate(() => window.__game.leaveToHome());
    await sleep(500);
  }
  await A.page.evaluate(() => { window.__game.save.mode = "campaign"; });
  check("0 pageerror/console error", errors.length === 0, errors.slice(0, 3).join(" | "));
} catch (e) {
  check("harness hoàn thành không exception", false, String(e).slice(0, 400));
} finally {
  console.log(`\nTỔNG: ${pass} PASS / ${fail} FAIL`);
  if (serverLog) console.log("--- server log ---\n" + serverLog.slice(0, 600));
  await browser.close().catch(() => {});
  server.kill();
  process.exit(fail ? 1 : 0);
}
