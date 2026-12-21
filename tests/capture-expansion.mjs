/* Chụp screenshot + GIF vòng mở rộng: Home/more sheet/scene mới/combo popup.
   Chạy: node tests/capture-expansion.mjs (tự spawn server cổng 8821, cần ffmpeg) */
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8821, BASE = `http://127.0.0.1:${PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT), DATA_FILE: "/tmp/td-capture-exp.json" } });
await sleep(900);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"] });
const errors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__game && window.__game.exp, null, { timeout: 20000 });
  await sleep(1800);
  const shot = async (name) => { await page.screenshot({ path: path.join(root, "shots", name) }); console.log("shot " + name); };
  await shot("21-home-expansion-390.png");
  await page.tap("#moreBtn"); await sleep(700);
  await shot("22-more-scenes-390.png");
  await page.evaluate(() => { document.getElementById("moreSheet").style.display = "none"; });
  for (const [scene, file] of [["talents", "23-talents-390.png"], ["mods", "24-mods-390.png"],
    ["base", "25-base-390.png"], ["clanhall", "26-clanhall-390.png"], ["pass", "27-pass-390.png"],
    ["leaderboard", "28-leaderboard-390.png"], ["tower", "29-tower-390.png"], ["pvp", "30-pvp-390.png"]]) {
    await page.evaluate((s) => window.__game.showScene(s), scene);
    await sleep(900);
    await shot(file);
  }
  /* GIF: Home -> more -> talents -> training combo popup */
  const framesDir = path.join(root, "shots/gif-exp-frames");
  fs.mkdirSync(framesDir, { recursive: true });
  let fi = 0;
  const frame = async () => { await page.screenshot({ path: path.join(framesDir, `f${String(fi++).padStart(2, "0")}.png`) }); };
  await page.evaluate(() => window.__game.showScene("home"));
  await sleep(1000); await frame(); await frame();
  await page.tap("#moreBtn"); await sleep(600); await frame(); await frame();
  await page.evaluate(() => { document.getElementById("moreSheet").style.display = "none"; window.__game.showScene("talents"); });
  await sleep(700); await frame(); await frame();
  await page.evaluate(() => {
    window.__game.exp.enterMode("training", 2, false);
    const g = window.__game.game; g.me.hp = 99999; g.me.maxHp = 99999;
  });
  await sleep(1500);
  await page.evaluate(() => window.__game.startWave());
  for (let i = 0; i < 6; i++) { await sleep(700); await frame(); }
  await page.evaluate(() => {
    window.__game.exp.addCombo(55);
    const g = window.__game.game;
    window.__game.exp.popupDamage(g.me.x, 2.6, g.me.z - 3, "CRIT -999", "crit");
    window.__game.exp.activateSkill();
  });
  await sleep(450); await frame();
  await page.evaluate(() => {
    window.__game.exp.addCombo(80);
    const g = window.__game.game;
    window.__game.exp.popupDamage(g.me.x - 1, 2.6, g.me.z - 3, "CRIT -999", "crit");
    window.__game.exp.popupDamage(g.me.x + 1, 2.6, g.me.z - 3, "+120 💚", "loot");
  });
  await shot("20-combo-popup-390.png");
  for (let i = 0; i < 4; i++) { await sleep(500); await frame(); }
  console.log("gif frames " + fi);
  execFileSync("ffmpeg", ["-y", "-framerate", "6", "-i", path.join(framesDir, "f%02d.png"),
    "-vf", "scale=320:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer",
    path.join(root, "shots/gameplay.gif")], { stdio: "pipe" });
  console.log("GIF shots/gameplay.gif " + fs.statSync(path.join(root, "shots/gameplay.gif")).size + " B");
  console.log("pageerrors: " + errors.length + (errors[0] ? " " + errors[0] : ""));
} finally {
  await browser.close().catch(() => {});
  server.kill();
}
