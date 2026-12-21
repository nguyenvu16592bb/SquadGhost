/* Chụp GIF gameplay + screenshot boss landscape (giống ảnh 1) + kiểm 12 area dựng map không lỗi.
   Chạy: node tests/capture-gif.mjs (tự spawn server cổng 8793, cần ffmpeg) */
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8793, BASE = `http://127.0.0.1:${PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT) } });
await sleep(900);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"] });
const errors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForFunction(() => window.__game, null, { timeout: 20000 });
  await sleep(1000);
  /* kiểm 12 area: vào từng area offline, dựng world, không lỗi */
  const areaResults = [];
  for (let i = 0; i < (process.env.SKIP_AREAS ? 0 : 12); i++) {
    const r = await page.evaluate(async (idx) => {
      document.getElementById("modeOffline").click();
      await window.__game.enterArea(window.__game.AREAS[idx]);
      const g = window.__game.game;
      const ok = g.mode === "game" && !!g.me.model;
      window.__game.leaveToHome();
      return { id: window.__game.AREAS[idx].id, ok };
    }, i);
    areaResults.push(r);
    await sleep(350);
  }
  console.log("AREAS " + areaResults.map((r) => r.id + (r.ok ? ":OK" : ":FAIL")).join(" "));
  /* boss landscape: area 12-3, wave 5 offline ép spawn boss + vài quái, 2 lính mẫu đứng bắn */
  await page.evaluate(async () => {
    document.getElementById("modeOffline").click(); await window.__game.enterArea(window.__game.AREAS[2]); // 3-2 rừng giống ảnh 1
    const g = window.__game.game;
    g.wave = 4; g.phase = "cleared";
    window.__game.startWave(); // wave 5 có boss
    g.me.x = 0; g.me.z = 3; g.me.hp = 99999; g.me.maxHp = 99999;
  });
  await page.evaluate(() => {
    const g = window.__game.game;
    g.spawnQueue = [];
    window.__game.addEnemy({ id: "BOSS1", kind: "boss", x: 1.5, z: -2.5, ry: 0, hp: 2600, maxHp: 2600, boss: true, state: "walk", speed: 0.4, dmg: 10 });
    g.me.x = -0.5; g.me.z = 4; document.getElementById("toast").style.display = "none";
  });
  await sleep(1600);
  await page.screenshot({ path: path.join(root, "shots/08-boss-landscape-844.png") });
  console.log("shot 08-boss-landscape-844.png");
  /* GIF: Home scene -> bảng 36 vũ khí -> cận chiến katana -> minigun xả đạn */
  await page.setViewportSize({ width: 390, height: 844 });
  const framesDir = path.join(root, "shots/gif-frames");
  fs.mkdirSync(framesDir, { recursive: true });
  let fi = 0;
  const frame = async () => { await page.screenshot({ path: path.join(framesDir, `f${String(fi++).padStart(2, "0")}.png`) }); };
  await page.evaluate(() => window.__game.leaveToHome());
  await sleep(1200); await frame(); await frame();
  await page.evaluate(() => window.__game.openWeaponPicker());
  await sleep(700); await frame(); await frame();
  await page.evaluate(() => { document.querySelector('.wcard[data-weapon="katana"]').click(); });
  await sleep(500);
  await page.evaluate(async () => {
    document.getElementById("modeOffline").click();
    window.__game.save.mode = "campaign";
    await window.__game.enterArea(window.__game.AREAS[2]);
    window.__game.startWave();
    const g = window.__game.game; g.me.x = 0; g.me.z = 0; g.me.hp = 99999; g.me.maxHp = 99999;
    window.__game.addEnemy({ id: "GIF1", kind: "grunt", x: 0, z: -2.2, ry: 0, hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
  });
  for (let i = 0; i < 6; i++) { await sleep(420); await frame(); }
  await page.evaluate(() => {
    const g = window.__game.game;
    window.__game.setWeapon("minigun");
    const en = g.enemies.get("GIF1"); if (en) { en.x = g.me.x; en.z = g.me.z - 7; }
  });
  for (let i = 0; i < 8; i++) { await sleep(420); await frame(); }
  console.log("gif frames " + fi);
  execFileSync("ffmpeg", ["-y", "-framerate", "7", "-i", path.join(framesDir, "f%02d.png"),
    "-vf", "scale=320:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer",
    path.join(root, "shots/gameplay.gif")], { stdio: "pipe" });
  const gifSize = fs.statSync(path.join(root, "shots/gameplay.gif")).size;
  console.log("GIF shots/gameplay.gif " + gifSize + " B");
  console.log("pageerrors: " + errors.length + (errors[0] ? " " + errors[0] : ""));
} finally {
  await browser.close().catch(() => {});
  server.kill();
}
