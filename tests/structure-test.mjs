/* Cấu trúc 108 AREA + tất cả model chia riêng:
   js/maps/area-01..108 + js/monsters/area-01..108 + js/models/monsters/area-01..108,
   models agents6/weapons36/gear24/base5/pickups6/props65/effects16/scenes5/teammates5.
   Vào thật đủ 60 area dựng map + spawn quái/boss đúng theme, contact sheet,
   online 1 area mới quái khớp server. Chạy: node tests/structure-test.mjs */
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const FOLDERS = Array.from({ length: 108 }, (_, i) => "area-" + String(i + 1).padStart(2, "0"));
let pass = 0, fail = 0;
const check = (n, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const [tree, file] of [["js/maps", "map.js"], ["js/monsters", "monsters.js"], ["js/models/monsters", "model.js"]]) {
  const missing = FOLDERS.filter((a) => !fs.existsSync(path.join(root, tree, a, file)));
  const missingWww = FOLDERS.filter((a) => !fs.existsSync(path.join(root, "www", tree, a, file)));
  check(`${tree}: đủ 108 thư mục area-01..108/${file} (+www)`, !missing.length && !missingWww.length,
    "thiếu " + [...missing, ...missingWww].join(","));
}
check("registry + _shared + data tồn tại",
  ["js/maps/index.js","js/monsters/index.js","js/models/monsters/index.js","js/models/_shared/primitive-helpers.js",
   "js/models/index.js","js/data/weapons.js","js/data/agents.js","js/data/gear.js","js/data/base.js"]
    .every((f) => fs.existsSync(path.join(root, f))));
const gameSrc = fs.readFileSync(path.join(root, "js/game.js"), "utf8");
check("game.js không còn AREAS/ENEMY_STATS/weapons/agents/gear literal + không thân dựng model",
  !/const AREAS = \[/.test(gameSrc) && !gameSrc.includes("const WEAPONS = {")
  && !gameSrc.includes("const AGENTS = [") && !gameSrc.includes("Lính chibi giáp đen")
  && gameSrc.includes('from "./models/index.js"') && gameSrc.includes('from "./data/weapons.js"'));
const MODEL_TREES = { agents: 6, weapons: 36, monsters: 108, gear: 24, base: 5, pickups: 6, props: 65, effects: 16, scenes: 5, teammates: 5 };
const countModels = (base) => Object.fromEntries(Object.keys(MODEL_TREES).map((tree) => {
  let n = 0; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(d, e.name)); else if (e.name === "model.js") n++; } };
  walk(path.join(base, "js/models", tree)); return [tree, n];
}));
const diskCounts = countModels(root), wwwCounts = countModels(path.join(root, "www"));
check("276 thư mục model đủ từng loại + www",
  JSON.stringify(diskCounts) === JSON.stringify(MODEL_TREES) && JSON.stringify(wwwCounts) === JSON.stringify(MODEL_TREES),
  JSON.stringify(diskCounts));
const variants = new Set(FOLDERS.map((a) =>
  (fs.readFileSync(path.join(root, "js/models/monsters", a, "model.js"), "utf8")
    .match(/accessory: "(\w+)"/) || [])[1]));
check("model quái 60 area nhiều archetype mới (không model cũ)", variants.size >= 24, [...variants].join(","));

const srv = require(path.join(root, "server/server.js"));
check("server MAPS/MONSTERS đủ 108 area, boss area 24/60 đúng",
  Object.keys(srv.MAPS_BY_AREA).length === 108 && Object.keys(srv.MONSTERS_BY_AREA).length === 108
  && srv.MONSTERS_BY_AREA["24-4"].boss === "a24Boss"
  && srv.MONSTERS_BY_AREA[Object.keys(srv.MONSTERS_BY_AREA)[107]].boss === "a108Boss");
srv.server.close();

const PORT = 8841;
const server = spawn("node", ["server/server.js"], { cwd: root,
  env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-struct-" + process.pid + ".json") } });
await sleep(1100);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--no-sandbox"] });
const errors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__game, null, { timeout: 60000 });
  await sleep(1200);
  check("Episode hiện đủ 108 area + lọc chương + ô tìm kiếm", await page.evaluate(() => {
    window.__game.showScene("episodes");
    return document.querySelectorAll(".areaCard").length === 108 && !!document.getElementById("areaChapter") && !!document.getElementById("areaSearch");
  }));
  fs.mkdirSync(path.join(root, "shots/areas60"), { recursive: true });
  let okAreas = 0; const bad = [];
  for (let i = 0; i < 108; i++) {
    const r = await page.evaluate(async (idx) => {
      const g = window.__game;
      document.getElementById("modeOffline").click();
      await g.enterArea(g.AREAS[idx]);
      g.game.wave = 4; g.startWave(); // wave 5 có boss trong queue
      return { id: g.AREAS[idx].id, name: g.AREAS[idx].name,
        kinds: g.MONSTERS_BY_AREA[g.AREAS[idx].id].kinds,
        boss: g.MONSTERS_BY_AREA[g.AREAS[idx].id].boss,
        queue: [...g.game.spawnQueue],
        variant: g.MONSTER_MODEL_VARIANTS[g.AREAS[idx].id].label };
    }, i);
    await sleep(1100);
    const spawned = await page.evaluate(() => [...window.__game.game.enemies.values()]
      .map((e) => ({ kind: e.kind, variant: e.model.variant, areaId: e.model.areaId })));
    const ok = spawned.length > 0 && spawned.every((e) => r.kinds.includes(e.kind)
      && e.variant === r.variant && e.areaId === r.id) && r.queue.includes(r.boss);
    if (ok) okAreas++; else bad.push(r.id + ":" + JSON.stringify(spawned.slice(0, 2)) + " q=" + r.queue.join());
    await page.screenshot({ path: path.join(root, `shots/areas60/area-${String(i + 1).padStart(2, "0")}.png`) });
    if (["1-1", "7-2", "14-2", "16-1", "24-4", "61-1", "72-4", "84-4"].includes(r.id))
      await page.screenshot({ path: path.join(root, `shots/area-${r.id}-new-390.png`) });
    await page.evaluate(() => window.__game.leaveToHome());
    await sleep(120);
  }
  check("vào thật đủ 108/108 area: map dựng + quái đúng theme + boss trong wave", okAreas === 108,
    okAreas + "/108 " + bad.slice(0, 3).join(" | "));
  try {
    execFileSync("python3", ["-c", `
from PIL import Image
for c in range(9):
    sheet = Image.new("RGB", (195*4+10, 422*3+8), "white")
    for k in range(12):
        im = Image.open(f"shots/areas60/area-{c*12+k+1:02d}.png").resize((195, 422))
        sheet.paste(im, (2+(k%4)*197, 2+(k//4)*424))
    sheet.save(f"shots/contact-chapter-{c+1}.png")
`], { cwd: root });
    check("contact sheet 108 area theo 9 chương x 12",
      Array.from({ length: 9 }, (_, c) => fs.existsSync(path.join(root, `shots/contact-chapter-${c + 1}.png`))).every(Boolean));
  } catch (e) { check("contact sheet 108 area", false, String(e).slice(0, 200)); }

  /* Online area mới 24-4 dung nham: quái server đúng kinds */
  await page.evaluate(async () => {
    const g = window.__game;
    document.getElementById("modeOnline").click();
    await g.enterArea(g.AREAS.find((a) => a.id === "24-4"));
  });
  await sleep(1100);
  await page.click("#startBtn");
  await sleep(4500);
  const online = await page.evaluate(() => ({
    kinds: [...window.__game.game.enemies.values()].map((e) => e.kind),
    variants: [...new Set([...window.__game.game.enemies.values()].map((e) => e.model.variant))],
    online: window.__game.game.online,
  }));
  check("online area 24-4: quái server đúng a24Grunt/a24Brute + model dung nham",
    online.online && online.kinds.length > 0 && online.kinds.every((k) => ["a24Grunt", "a24Brute"].includes(k)),
    JSON.stringify(online));
  await page.screenshot({ path: path.join(root, "shots/area-24-4-online-390.png") });
  await page.evaluate(() => window.__game.leaveToHome());
  await sleep(700);
  const built = await page.evaluate(() => {
    const g = window.__game, h = g.modelHelpers(), rootE = g.getMenuRoot().createChild("ModelTest");
    const out = {};
    out.agents = Object.keys(g.models.agents).map((id) => g.buildSoldier(rootE, { agent: id, weapon: "katana" }).agentId);
    out.weapons = g.WEAPON_IDS.map((id) => { const m = g.buildWeaponModel(rootE, id, 3);
      return { id, ok: !!m.entity && !!m.muzzle, spin: !!m.spin, dual: !!(m.entity && m.entity.dual) }; });
    out.gear = Object.keys(g.models.gear).length;
    for (const id of Object.keys(g.models.gear)) g.models.gear[id](rootE, h);
    out.base = Object.keys(g.models.base).map((id) => !!g.models.base[id](rootE, 0, -20, 3, h));
    out.pickups = Object.keys(g.models.pickups).map((id) => !!g.buildPickupModel(rootE, id));
    out.effects = Object.keys(g.models.effects).map((id) => !!g.models.effects[id](h, { color: "#ffd94d", range: 2, big: 1 }));
    out.scenes = Object.keys(g.models.scenes).map((id) => !!g.models.scenes[id](rootE, h));
    out.props = Object.keys(g.models.props).length;
    rootE.destroy();
    return out;
  });
  check("dựng thật 6 agent + 36 vũ khí + gear24/base5/pickup6/effect16/scene5/props65",
    built.agents.length === 6 && built.weapons.length === 36 && built.weapons.every((w) => w.ok)
    && built.weapons.find((w) => w.id === "minigun").spin && built.weapons.find((w) => w.id === "dualPistol").dual
    && built.gear === 24 && built.base.every(Boolean) && built.pickups.every(Boolean)
    && built.effects.length === 16 && built.effects.every(Boolean) && built.scenes.every(Boolean) && built.props === 65,
    JSON.stringify({ agents: built.agents, gear: built.gear, props: built.props }));
  for (const [scene, file] of [["home", "25-home-models-390.png"], ["agents", "26-agents-models-390.png"],
      ["weapons", "27-weapons-models-390.png"], ["gear", "28-gear-models-390.png"], ["base", "29-base-models-390.png"],
      ["episodes", "30-episodes-108-390.png"]]) {
    await page.evaluate((n) => { window.__game.showScene(n); if (n === "base") window.__game.rebuildBaseProps(); }, scene);
    await sleep(900);
    await page.screenshot({ path: path.join(root, "shots", file) });
  }
  check("0 pageerror", errors.length === 0, errors.join(" | ").slice(0, 300));
  await ctx.close();
} finally { await browser.close(); server.kill("SIGKILL"); }
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
