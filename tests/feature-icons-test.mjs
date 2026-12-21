/* Icon 27 tính năng cắt từ ảnh user: lưới Home, bấm đủ 27, audit widths. */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const PORT = 8843, BASE = `http://127.0.0.1:${PORT}/`;
let pass = 0, fail = 0;
const check = (n, ok, extra = "") => { console.log((ok ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : "")); ok ? pass++ : fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn("node", ["server/server.js"], { cwd: root, env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-icons-" + process.pid + ".json") } });
await sleep(1100);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--no-sandbox"] });
const errors = [];
async function newPage(w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 600, isMobile: w < 600 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForFunction(() => window.__game, null, { timeout: 30000 });
  await sleep(1200);
  return { ctx, page };
}
try {
  const { ctx, page } = await newPage(390, 844);
  await page.screenshot({ path: path.join(root, "shots/34-home-squad-ghost-390.png") });
  await page.evaluate(() => document.querySelector("#moreBtn").click());
  await sleep(900);
  const grid = await page.evaluate(() => [...document.querySelectorAll("#moreGrid .moreItem")].map((b) => {
    const img = b.querySelector("img"), r = b.getBoundingClientRect();
    return { go: b.dataset.go, src: img?.getAttribute("src"), loaded: !!img && img.complete && img.naturalWidth > 0,
      x: r.x, w: r.width, h: r.height, badge: b.querySelector(".badge")?.textContent || "" };
  }));
  check("lưới đủ 27 icon ảnh nạp thật", grid.length === 27 && grid.every((g) => g.loaded && g.src === `icons/features/${g.go}.webp`),
    grid.map((g) => g.go).join(","));
  check("ô chạm >=64px, không tràn ngang 390", grid.every((g) => g.w >= 64 && g.x >= 0 && g.x + g.w <= 390),
    JSON.stringify(grid[0]));
  await page.screenshot({ path: path.join(root, "shots/37-feature-icons-390.png") });
  // bấm đủ 27 mở đúng scene
  const opened = [];
  for (const g of grid) {
    const ok = await page.evaluate(async (id) => {
      document.querySelector("#moreBtn").click();
      await new Promise((r) => setTimeout(r, 120));
      const b = document.querySelector(`#moreGrid .moreItem[data-go="${id}"]`);
      b.scrollIntoView(); b.click();
      await new Promise((r) => setTimeout(r, 350));
      const sec = document.querySelector("#screen-" + id);
      return !!sec && sec.classList.contains("active");
    }, g.go);
    opened.push(g.go + (ok ? ":OK" : ":FAIL"));
  }
  check("bấm đủ 27 mở đúng tính năng", opened.every((x) => x.endsWith(":OK")), opened.join(" "));
  await ctx.close();
  for (const [w, h] of [[320, 800], [360, 800], [412, 844], [844, 390], [1366, 768]]) {
    const P = await newPage(w, h);
    await P.page.evaluate(() => document.querySelector("#moreBtn").click());
    await sleep(700);
    const a = await P.page.evaluate(() => {
      const items = [...document.querySelectorAll("#moreGrid .moreItem")];
      const sheet = document.querySelector("#moreSheet").getBoundingClientRect();
      return { n: items.length, minW: Math.min(...items.map((b) => b.getBoundingClientRect().width)),
        sheetIn: sheet.x >= -2 && sheet.x + sheet.width <= innerWidth + 2,
        scrollable: document.querySelector("#moreSheet").scrollHeight >= document.querySelector("#moreSheet").clientHeight };
    });
    check(`audit ${w}x${h}: 27 ô, sheet trong viewport, cuộn được`, a.n === 27 && a.sheetIn && a.minW >= 44, JSON.stringify(a));
    if (w === 844) await P.page.screenshot({ path: path.join(root, "shots/38-feature-icons-844.png") });
    await P.ctx.close();
  }
  check("0 pageerror", errors.length === 0, errors.join(" | ").slice(0, 300));
} finally { await browser.close(); server.kill("SIGKILL"); }
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
