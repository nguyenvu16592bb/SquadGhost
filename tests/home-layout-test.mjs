/* Home SQUAD GHOST: audit 320/360/390/412/844/1366 — không chữ/button chồng,
   không nửa hiện, đội 5 đồng đội + nhân vật chính trong khung (ảnh chụp để xem mắt).
   Chạy: node tests/home-layout-test.mjs */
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
const server = spawn("node", ["server/server.js"], { cwd: root,
  env: { ...process.env, PORT: String(PORT), DATA_FILE: path.join(os.tmpdir(), "td-home-" + process.pid + ".json") } });
await sleep(1100);
const browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--no-sandbox"] });
const errors = [];
const rich = { name: "Ghost", green: 99999, red: 999, episodeIdx: 0,
  teammates: { unlocked: { bao: true, lien: true, tam: true, kiem: true, yuki: true },
    team: ["bao", "lien", "tam", "kiem", "yuki"], bring: true, data: {} } };
try {
  for (const [w, h] of [[320, 740], [360, 800], [390, 844], [412, 892], [844, 390], [1366, 768]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 600, isMobile: w < 600 });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.addInitScript((s) => localStorage.setItem("td-save", JSON.stringify(s)), rich);
    await page.goto(BASE, { waitUntil: "load" });
    await page.waitForFunction(() => window.__game, null, { timeout: 30000 });
    await sleep(1500);
    const audit = await page.evaluate(() => {
      const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, text: el.textContent.trim().slice(0, 40),
          disp: getComputedStyle(el).display }; };
      const top = [...document.querySelectorAll("#topBar > *")].map(box)
        .filter((b) => b && b.disp !== "none" && b.w > 0);
      const overlap = (a, b) => a.x < b.x + b.w - 1 && b.x < a.x + a.w - 1
        && a.y < b.y + b.h - 1 && b.y < a.y + a.h - 1;
      let topOverlap = "";
      for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++)
        if (overlap(top[i], top[j])) topOverlap += top[i].text + " × " + top[j].text + "; ";
      const els = ["#homeTitle h1", "#episodeCard", "#modeBtns", "#onlineToggle", "#playBtn", "#teamBtn", "#bottomNav"]
        .map((sel) => ({ sel, ...box(document.querySelector(sel)) }));
      const inView = els.every((b) => b.w > 0 && b.x >= -1 && b.y >= -1
        && b.x + b.w <= innerWidth + 1 && b.y + b.h <= innerHeight + 1)
        && top.every((b) => b.x >= -1 && b.x + b.w <= innerWidth + 1);
      const bySel = Object.fromEntries(els.map((b) => [b.sel, b]));
      let uiOverlap = "";
      for (const [a, b] of [["#onlineToggle", "#episodeCard"], ["#playBtn", "#modeBtns"],
          ["#playBtn", "#episodeCard"], ["#modeBtns", "#bottomNav"]])
        if (overlap(bySel[a], bySel[b])) uiOverlap += a + " × " + b + "; ";
      const title = document.querySelector("#homeTitle h1").textContent;
      return { topOverlap, uiOverlap, els, inView, title, vw: innerWidth, vh: innerHeight };
    });
    check(`Home ${w}x${h}: topBar + Online/Episode/PLAY/mode không chồng`, !audit.topOverlap && !audit.uiOverlap, audit.topOverlap + audit.uiOverlap);
    check(`Home ${w}x${h}: title/episode/mode/online/play/đồng đội/nav trong viewport`,
      audit.inView && audit.title === "SQUAD GHOST", JSON.stringify(audit.els));
    await page.screenshot({ path: path.join(root, `shots/home-audit-${w}.png`) });
    if (w === 390) await page.screenshot({ path: path.join(root, "shots/34-home-squad-ghost-390.png") });
    await ctx.close();
  }
  check("0 pageerror", errors.length === 0, errors.join(" | ").slice(0, 300));
} finally { await browser.close(); server.kill("SIGKILL"); }
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
