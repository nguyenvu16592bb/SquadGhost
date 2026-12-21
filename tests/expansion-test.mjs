/* Test mở rộng (expansion) Town Defense Galacean Online.
   Contract kiểm chứng:
   - window.__game.exp = { SCENES, popupDamage(x,y,z,txt,kind), addCombo(n),
     comboState: () => ({combo,maxCombo,tier}), activateSkill(), SKILLS, TALENTS,
     MODS, GEAR_SETS, BASE_BUILDINGS, ACHIEVEMENTS, TITLES, debugKillStreak(n) }
     + __game.showScene(id), __game.save (save.v2: talents/modsOwned/base/pass/
     stats/maxCombo...), save.settings.popup tắt popup sát thương.
   - 20 scene mới: skill talents mods gearset base training clanhall leaderboard
     friends pass daily achievements mail summon loadout pvp raid tower
     blackmarket stats — mỗi scene section#screen-<id> active, có nội dung,
     có nút quay lại/Home hoặc [data-go].
   - DOM: #comboBox #comboCount #killFeed #skillBtn #moreBtn #moreSheet
     #moreGrid #toastStack, popup .dmgN trong #labels.
   - Server: mode training/pvp/raid/tower; message skill/combo/profile/social/
     clanCreate/clanJoin/clanChat/pvpShoot (-> pvpHit, clanData, socialData,
     broadcast skill); HTTP /__leaderboard + /__clans.
   Chạy: node tests/expansion-test.mjs   (tự spawn server cổng 8811-8815,
   DATA_FILE tạm; browser-test dùng 8791, protocol-test dùng 8799-8803) */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import net from "node:net";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(process.env.HOME, "workspace/node_modules/playwright-core"));
const EXE = path.join(process.env.HOME, ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell");
const dataFile = path.join(os.tmpdir(), `town-defense-expansion-test-${process.pid}.json`);
fs.mkdirSync(path.join(root, "shots"), { recursive: true });

const NEW_SCENES = ["skill", "talents", "mods", "gearset", "base", "training", "clanhall",
  "leaderboard", "friends", "pass", "daily", "achievements", "mail", "summon", "loadout",
  "pvp", "raid", "tower", "blackmarket", "stats"];

let pass = 0, fail = 0;
const check = (name, ok, extra = "") => {
  console.log((ok ? "PASS " : "FAIL ") + name + (extra ? " — " + extra : ""));
  ok ? pass++ : fail++;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- spawn server (cổng riêng 8811-8815) ---------------- */
async function startServer() {
  for (let port = 8811; port <= 8815; port++) {
    const child = spawn(process.execPath, [path.join(root, "server", "server.js")], {
      cwd: root,
      env: { ...process.env, PORT: String(port), DATA_FILE: dataFile },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let out = "", err = "";
    child.stdout.on("data", (d) => out += d);
    child.stderr.on("data", (d) => err += d);
    const ok = await new Promise((resolve) => {
      const timer = setTimeout(() => resolve(false), 5000);
      const iv = setInterval(async () => {
        if (out.includes("đang chạy")) { clearInterval(iv); clearTimeout(timer); resolve(true); return; }
        try {
          const r = await fetch(`http://127.0.0.1:${port}/__health`, { signal: AbortSignal.timeout(600) });
          if (r.ok) { clearInterval(iv); clearTimeout(timer); resolve(true); }
        } catch { /* chưa lên */ }
      }, 200);
      child.once("exit", () => { clearInterval(iv); clearTimeout(timer); resolve(false); });
    });
    if (ok) return { child, port, getLog: () => (out + err).slice(0, 800) };
    try { child.kill("SIGKILL"); } catch {}
  }
  throw new Error("Không spawn được server ở cổng 8811-8815");
}

async function httpGet(port, p) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}${p}`, { signal: AbortSignal.timeout(4000) });
    return { status: r.status, text: await r.text() };
  } catch (e) { return { status: 0, text: String(e) }; }
}

/* ---------------- WS client tối thiểu (tái dùng protocol-test) ---------------- */
class WsClient {
  constructor(name) { this.name = name; this.messages = []; this.waiters = []; this.buffer = Buffer.alloc(0); this.handshaken = false; this.closed = false; }
  connect(port) {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString("base64");
      this.socket = net.connect(port, "127.0.0.1", () => {
        this.socket.write("GET / HTTP/1.1\r\n" + `Host: 127.0.0.1:${port}\r\n` +
          "Upgrade: websocket\r\nConnection: Upgrade\r\n" +
          `Sec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`);
      });
      const timer = setTimeout(() => reject(new Error(this.name + ": handshake timeout")), 5000);
      this.socket.on("data", (chunk) => {
        if (!this.handshaken) {
          const text = chunk.toString("latin1");
          const idx = text.indexOf("\r\n\r\n");
          if (idx === -1) return;
          if (!text.includes("101")) { clearTimeout(timer); reject(new Error(this.name + ": handshake fail: " + text.split("\r\n")[0])); return; }
          this.handshaken = true; clearTimeout(timer); resolve();
          const rest = chunk.subarray(Buffer.byteLength(text.slice(0, idx + 4), "latin1"));
          if (rest.length) this.onFrames(rest);
          return;
        }
        this.onFrames(chunk);
      });
      this.socket.on("error", (e) => { if (!this.handshaken) { clearTimeout(timer); reject(e); } });
      this.socket.on("close", () => { this.closed = true; });
    });
  }
  onFrames(chunk) {
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    for (;;) {
      const buf = this.buffer;
      if (buf.length < 2) return;
      const opcode = buf[0] & 0x0f;
      let len = buf[1] & 0x7f, offset = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); offset = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); offset = 10; }
      if (buf.length < offset + len) return;
      const payload = buf.subarray(offset, offset + len);
      this.buffer = buf.subarray(offset + len);
      if (opcode === 0x9) { this.sendFrame(0xa, payload); continue; }
      if (opcode === 0x8) { this.closed = true; continue; }
      if (opcode !== 0x1) continue;
      let msg; try { msg = JSON.parse(payload.toString("utf8")); } catch { continue; }
      this.messages.push(msg);
      this.waiters = this.waiters.filter((w) => !w(msg));
    }
  }
  sendFrame(opcode, payload) {
    const mask = crypto.randomBytes(4);
    const len = payload.length;
    let header;
    if (len < 126) { header = Buffer.alloc(2); header[1] = 0x80 | len; }
    else if (len < 65536) { header = Buffer.alloc(4); header[1] = 0x80 | 126; header.writeUInt16BE(len, 2); }
    else { header = Buffer.alloc(10); header[1] = 0x80 | 127; header.writeBigUInt64BE(BigInt(len), 2); }
    header[0] = 0x80 | opcode;
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i & 3];
    this.socket.write(Buffer.concat([header, mask, masked]));
  }
  send(obj) { this.sendFrame(0x1, Buffer.from(JSON.stringify(obj), "utf8")); }
  mark() { return this.messages.length; }
  waitFor(pred, timeout = 6000, from = 0) {
    for (let i = from; i < this.messages.length; i++) if (pred(this.messages[i])) return Promise.resolve(this.messages[i]);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(this.name + ": waitFor timeout")), timeout);
      this.waiters.push((msg) => { if (pred(msg)) { clearTimeout(timer); resolve(msg); return true; } return false; });
    });
  }
  close() { try { this.sendFrame(0x8, Buffer.from([0x03, 0xe8])); } catch {} try { this.socket.end(); } catch {} }
}
const waitMsg = (c, pred, timeout = 6000, from = 0) => c.waitFor(pred, timeout, from).catch(() => null);

/* ---------------- chạy chính ---------------- */
const watchdog = setTimeout(() => { console.log("FAIL watchdog timeout 240s"); process.exit(1); }, 240000);
let server = null, browser = null;
const clients = [];
const mkClient = (n) => { const c = new WsClient(n); clients.push(c); return c; };
let firstSkillId = null;

try {
  try { fs.unlinkSync(dataFile); } catch {}
  server = await startServer();
  const PORT = server.port, BASE = `http://127.0.0.1:${PORT}/`;
  console.log(`Server expansion-test cổng ${PORT}, data tạm ${dataFile}`);

  /* ============ A. Browser 1 client offline ============ */
  browser = await chromium.launch({ executablePath: EXE, args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"] });
  const pageErrors = [], consoleErrors = [];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
  const ev = async (fn, arg) => { try { return await page.evaluate(fn, arg); } catch (e) { return { __err: String(e).slice(0, 300) }; } };
  const shot = async (name) => {
    try { await page.screenshot({ path: path.join(root, "shots", name), timeout: 30000 }); console.log("  shot " + name); return true; }
    catch (e) { console.log("  shot FAIL " + name + " — " + String(e).slice(0, 160)); return false; }
  };

  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  const booted = await page.waitForFunction(() => !!window.__game, null, { timeout: 20000 }).then(() => true).catch(() => false);
  check("A0 game boot, có window.__game", booted);
  await sleep(1200);

  /* contract exp + save.v2 + DOM */
  const contract = await ev((scenes) => {
    const g = window.__game || {}, exp = g.exp || null;
    const size = (v) => Array.isArray(v) ? v.length : (v && typeof v === "object" ? Object.keys(v).length : 0);
    const v2 = (g.save && g.save.v2) || null;
    return {
      hasExp: !!exp,
      scenes: exp && Array.isArray(exp.SCENES) ? exp.SCENES : [],
      missingScenes: scenes.filter((s) => !(exp && Array.isArray(exp.SCENES) && exp.SCENES.includes(s))),
      fns: exp ? ["popupDamage", "addCombo", "comboState", "activateSkill", "debugKillStreak"].filter((f) => typeof exp[f] === "function") : [],
      data: exp ? Object.fromEntries(["SKILLS", "TALENTS", "MODS", "GEAR_SETS", "BASE_BUILDINGS", "ACHIEVEMENTS", "TITLES"].map((k) => [k, size(exp[k])])) : {},
      firstSkill: exp && exp.SKILLS ? (Array.isArray(exp.SKILLS) ? (exp.SKILLS[0] && (exp.SKILLS[0].id || exp.SKILLS[0])) : Object.keys(exp.SKILLS)[0]) : null,
      showScene: typeof g.showScene === "function" || !!(exp && typeof exp.showScene === "function"),
      saveKeys: g.save ? Object.keys(g.save) : [],
      v2Keys: v2 ? Object.keys(v2) : [],
      v2Missing: ["talents", "modsOwned", "base", "pass", "stats"].filter((k) => !v2 || !(k in v2))
        .concat(v2 && ("maxCombo" in v2 || (v2.stats && "maxCombo" in v2.stats)) ? [] : ["maxCombo (v2 hoặc v2.stats)"]),
      dom: Object.fromEntries(["comboBox", "comboCount", "killFeed", "skillBtn", "moreBtn", "moreSheet", "moreGrid", "toastStack"]
        .map((id) => [id, !!document.getElementById(id)])),
    };
  }, NEW_SCENES);
  firstSkillId = contract && contract.firstSkill ? String(contract.firstSkill) : null;
  check("A1 __game.exp tồn tại + SCENES chứa đủ 20 scene mới",
    !!(contract && contract.hasExp && contract.missingScenes.length === 0),
    contract ? ("SCENES=" + JSON.stringify(contract.scenes).slice(0, 220) + " thiếu=" + contract.missingScenes.join(",")) : "không evaluate được");
  check("A2 exp đủ hàm popupDamage/addCombo/comboState/activateSkill/debugKillStreak + showScene",
    !!(contract && contract.fns.length === 5 && contract.showScene), contract ? "fns=" + contract.fns.join(",") : "");
  check("A3 exp data SKILLS/TALENTS/MODS/GEAR_SETS/BASE_BUILDINGS/ACHIEVEMENTS/TITLES không rỗng",
    !!(contract && Object.values(contract.data || {}).length === 7 && Object.values(contract.data).every((n) => n > 0)),
    contract ? JSON.stringify(contract.data) : "");
  check("A4 __game.save.v2 có talents/modsOwned/base/pass/stats + maxCombo (v2 hoặc v2.stats)",
    !!(contract && contract.v2Missing.length === 0),
    contract ? ("v2Keys=" + contract.v2Keys.join(",") + " thiếu=" + contract.v2Missing.join(",")) : "");
  check("A5 DOM đủ #comboBox #comboCount #killFeed #skillBtn #moreBtn #moreSheet #moreGrid #toastStack",
    !!(contract && Object.values(contract.dom || {}).every(Boolean)), contract ? JSON.stringify(contract.dom) : "");

  /* chặn online: nút Offline (nếu có) */
  await ev(() => { const b = document.getElementById("modeOffline"); if (b) b.click(); });
  await ev(() => { const g = window.__game; if (g && g.showScene) g.showScene("home"); else if (g && g.exp && g.exp.showScene) g.exp.showScene("home"); });
  await sleep(600);

  /* Home #moreBtn -> #moreSheet >= 20 mục */
  const more = await ev(async () => {
    const btn = document.getElementById("moreBtn");
    if (!btn) return { btn: false };
    const r0 = btn.getBoundingClientRect();
    btn.scrollIntoView && btn.scrollIntoView({ block: "center" });
    btn.click();
    await new Promise((r) => setTimeout(r, 600));
    const sheet = document.getElementById("moreSheet"), grid = document.getElementById("moreGrid");
    const visible = (e) => { if (!e) return false; const b = e.getBoundingClientRect(), s = getComputedStyle(e);
      return b.width > 0 && b.height > 0 && s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity || 1) > 0; };
    const items = grid ? Math.max(grid.children.length,
      grid.querySelectorAll("button,[data-go],[data-scene],a").length,
      new Set([...grid.querySelectorAll("[data-go],[data-scene]")].map((e) => e.dataset.go || e.dataset.scene)).size) : 0;
    return { btn: true, btnRect: [Math.round(r0.width), Math.round(r0.height)], sheetVisible: visible(sheet),
      gridVisible: visible(grid), items, sheetCls: sheet ? sheet.className : "", gridText: grid ? grid.textContent.trim().slice(0, 160) : "" };
  });
  check("A6 Home có #moreBtn, mở #moreSheet thấy >=20 mục trong #moreGrid",
    !!(more && more.btn && (more.sheetVisible || more.gridVisible) && more.items >= 20), JSON.stringify(more).slice(0, 320));
  /* đóng sheet nếu còn mở (bấm lại / nút đóng) để tour scene sạch */
  await ev(() => {
    const sheet = document.getElementById("moreSheet");
    const close = sheet && [...sheet.querySelectorAll("button")].find((b) => /đóng|close|×|✕/i.test(b.textContent));
    if (close) close.click(); else { const b = document.getElementById("moreBtn"); if (b) b.click(); }
  });
  await sleep(400);

  /* tour 20 scene mới */
  const showScene = async (id) => ev((sid) => {
    const g = window.__game || {};
    if (typeof g.showScene === "function") g.showScene(sid);
    else if (g.exp && typeof g.exp.showScene === "function") g.exp.showScene(sid);
    else return { ok: false, why: "không có showScene" };
    return { ok: true };
  }, id);
  for (const id of NEW_SCENES) {
    const r0 = await showScene(id);
    await sleep(420);
    const st = await ev((sid) => {
      const sec = document.getElementById("screen-" + sid);
      if (!sec) return { exists: false, activeId: document.querySelector(".screen.active")?.id || null };
      const b = sec.getBoundingClientRect(), s = getComputedStyle(sec);
      const back = [...sec.querySelectorAll("button,[data-go],a")].some((e) =>
        e.hasAttribute("data-go") || /quay|trở lại|home|back|←|🏠/i.test(e.textContent || ""));
      return { exists: true, active: sec.classList.contains("active"),
        visible: b.width > 0 && b.height > 0 && s.display !== "none" && s.visibility !== "hidden",
        textLen: (sec.textContent || "").trim().length, back,
        activeId: document.querySelector(".screen.active")?.id || null,
        head: (sec.textContent || "").trim().replace(/\s+/g, " ").slice(0, 90) };
    }, id);
    check(`A7 scene ${id}: section#screen-${id} active + text>20 + nút quay lại/Home/data-go`,
      !!(r0 && r0.ok && st && st.exists && (st.active || st.visible) && st.textLen > 20 && st.back),
      JSON.stringify(st).slice(0, 260));
    if (["talents", "mods", "base", "pass"].includes(id)) await shot(`exp-${id}-390.png`);
  }

  /* cấp tài nguyên dồi dào để hành động mẫu không kẹt vì thiếu tiền/điểm */
  const grant = () => ev(() => {
    const s = window.__game && window.__game.save; if (!s) return false;
    for (const k of ["green", "red", "scrap", "tickets"]) if (typeof s[k] === "number") s[k] = 999999;
    const v2 = s.v2 || {};
    for (const k of Object.keys(v2)) if (typeof v2[k] === "number" && /coin|gem|gold|point|ticket|token|currency|energy/i.test(k)) v2[k] = 999999;
    return true;
  });
  const saveSnap = () => ev(() => { try { return JSON.stringify(window.__game.save); } catch { return ""; } });
  /* tìm + click nút theo data-action / text chứa từ khóa (ưu tiên theo thứ tự keywords),
     bỏ nút điều hướng [data-go]; trả mô tả nút đã bấm hoặc null */
  const clickByKeywords = (scopeId, keywords) => ev(({ scopeId, keywords }) => {
    const scope = document.getElementById(scopeId) || document;
    const cands = [...scope.querySelectorAll("button,[data-action],[role=button],a")]
      .filter((e) => !e.hasAttribute("data-go") && !e.disabled && e.getBoundingClientRect().width > 0);
    for (const kw of keywords) {
      const hit = cands.find((e) => ((e.dataset.action || "") + " " + (e.textContent || "")).toLowerCase().includes(kw.toLowerCase()));
      if (hit) { const desc = (hit.dataset.action || "") + "|" + (hit.textContent || "").trim().slice(0, 60); hit.click(); return desc; }
    }
    return null;
  }, { scopeId, keywords });
  const confirmIfAny = async () => {
    await sleep(500);
    const c = await ev(() => {
      const btns = [...document.querySelectorAll("button")].filter((e) => e.getBoundingClientRect().width > 0 && !e.disabled);
      const hit = btns.find((e) => /^(xác nhận|đồng ý|ok|confirm|yes)$/i.test((e.textContent || "").trim()));
      if (hit) { hit.click(); return hit.textContent.trim(); }
      return null;
    });
    if (c) await sleep(600);
    return c;
  };
  /* hành động mẫu: vào scene, bấm nút theo từ khóa, chờ save/text/toast đổi */
  async function sampleAction(label, sceneId, keywords) {
    await grant();
    await showScene(sceneId);
    await sleep(600);
    const before = await saveSnap();
    const beforeText = await ev((sid) => (document.getElementById("screen-" + sid)?.textContent || "") +
      "|" + (document.getElementById("toastStack")?.textContent || ""), sceneId);
    const clicked = await clickByKeywords("screen-" + sceneId, keywords);
    if (!clicked) {
      check(label, false, `không thấy nút [data-action]/text chứa ${keywords.join("/")} trong #screen-${sceneId}`);
      return;
    }
    await confirmIfAny();
    let changed = false;
    for (let i = 0; i < 6 && !changed; i++) {
      await sleep(450);
      const after = await saveSnap();
      const afterText = await ev((sid) => (document.getElementById("screen-" + sid)?.textContent || "") +
        "|" + (document.getElementById("toastStack")?.textContent || ""), sceneId);
      changed = (after && before && after !== before) || afterText !== beforeText;
    }
    check(label, changed, "đã bấm [" + clicked + "]" + (changed ? "" : " nhưng save/text/toast không đổi"));
  }

  /* cộng talent: nút [data-talent] (hoặc nút nâng/cộng sau khi chọn), save.v2.talents phải đổi */
  {
    await grant();
    await showScene("talents");
    await sleep(600);
    const before = await ev(() => JSON.stringify((window.__game.save.v2 || {}).talents ?? null));
    const clicked = await ev(() => {
      const sec = document.getElementById("screen-talents") || document;
      const btn = [...sec.querySelectorAll("[data-talent]")].find((e) => !e.disabled && e.getBoundingClientRect().width > 0)
        || sec.querySelector("[data-talent]");
      if (!btn) return null;
      const desc = "data-talent=" + btn.dataset.talent + "|" + (btn.textContent || "").trim().slice(0, 60);
      btn.click();
      return desc;
    });
    if (!clicked) {
      check("A8 talents: bấm [data-talent] cộng điểm, save.v2.talents đổi", false, "không thấy nút [data-talent] trong #screen-talents");
    } else {
      await sleep(500);
      let after = await ev(() => JSON.stringify((window.__game.save.v2 || {}).talents ?? null));
      if (after === before) { /* chọn talent rồi mới có nút nâng/cộng */
        const up = await clickByKeywords("screen-talents", ["nâng", "cộng", "học", "mở khóa", "unlock", "+"]);
        if (up) { await confirmIfAny(); await sleep(600); after = await ev(() => JSON.stringify((window.__game.save.v2 || {}).talents ?? null)); }
      }
      check("A8 talents: bấm [data-talent] cộng điểm, save.v2.talents đổi",
        after !== before && after !== "null", `bấm [${clicked}] talents ${String(before).slice(0, 80)} -> ${String(after).slice(0, 80)}`);
    }
  }
  await sampleAction("A9 mail: nhận/đọc thư thật (save/text/toast đổi)", "mail",
    ["claim-all", "claim", "nhận tất cả", "nhận", "đọc", "mở"]);
  await sampleAction("A10 daily: điểm danh/nhận thưởng thật (save/text/toast đổi)", "daily",
    ["checkin", "check-in", "điểm danh", "claim", "nhận"]);
  await sampleAction("A11 summon: triệu hồi thật (save/text/toast đổi)", "summon",
    ["summon", "triệu hồi", "gacha", "quay", "mở"]);

  /* ============ B. Popup / combo / skill trong trận offline ============ */
  await ev(() => { const b = document.getElementById("modeOffline"); if (b) b.click(); });
  const entered = await ev(async () => {
    const g = window.__game;
    if (!g || !g.enterArea || !g.AREAS) return { ok: false, why: "thiếu enterArea/AREAS" };
    await g.enterArea(g.AREAS[2]);
    return { ok: true, mode: g.game.mode, online: g.game.online };
  });
  await sleep(900);
  check("B0 vào trận offline (modeOffline + enterArea)", !!(entered && entered.ok && entered.mode === "game" && !entered.online),
    JSON.stringify(entered));
  await ev(() => { if (window.__game.startWave) window.__game.startWave(); });
  await page.waitForFunction(() => window.__game.game.enemies.size > 0 || window.__game.game.phase === "fighting",
    null, { timeout: 10000 }).catch(() => {});
  await sleep(600);

  const comboRes = await ev(async () => {
    const exp = window.__game.exp;
    if (!exp || typeof exp.addCombo !== "function") return { ok: false, why: "thiếu exp.addCombo" };
    exp.addCombo(30);
    await new Promise((r) => setTimeout(r, 350));
    const box = document.getElementById("comboHead"), cnt = box ? box.querySelector(".chCount") : null;
    const b = box ? box.getBoundingClientRect() : null, s = box ? getComputedStyle(box) : null;
    const centerHidden = getComputedStyle(document.getElementById("comboBox")).display === "none";
    const state = typeof exp.comboState === "function" ? exp.comboState() : null;
    const tierEl = box ? box.querySelector(".chTier") : null;
    return { ok: true, state, centerHidden,
      boxVisible: !!(b && b.width > 0 && b.height > 0 && s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity || 1) > 0),
      countText: cnt ? cnt.textContent.trim() : "", boxText: box ? box.textContent.trim().replace(/\s+/g, " ").slice(0, 120) : "",
      tierText: tierEl ? tierEl.textContent.trim() : "" };
  });
  check("B1 exp.addCombo(30): #comboHead trên đầu quái hiện x30+tier, combo giữa màn hình ẩn",
    !!(comboRes && comboRes.ok && comboRes.boxVisible && comboRes.centerHidden &&
       (comboRes.countText.includes("30") || (comboRes.state && comboRes.state.combo >= 30)) &&
       ((comboRes.state && String(comboRes.state.tier ?? "").length > 0) || comboRes.tierText.length > 0)),
    JSON.stringify(comboRes).slice(0, 320));

  const popupRes = await ev(() => {
    const exp = window.__game.exp, g = window.__game.game;
    if (!exp || typeof exp.popupDamage !== "function") return { ok: false, why: "thiếu exp.popupDamage" };
    const count = () => document.querySelectorAll("#labels .dmgN").length;
    const before = count();
    exp.popupDamage(g.me.x, 2, g.me.z, "-123", "crit");
    const after = count();
    const texts = [...document.querySelectorAll("#labels .dmgN")].map((e) => e.textContent);
    return { ok: true, before, after, has123: texts.some((t) => t.includes("123")) };
  });
  check("B2 exp.popupDamage tạo .dmgN trong #labels (chứa 123)",
    !!(popupRes && popupRes.ok && popupRes.after > popupRes.before && popupRes.has123), JSON.stringify(popupRes));

  const popupOffRes = await ev(async () => {
    const exp = window.__game.exp, g = window.__game.game, s = window.__game.save;
    if (!exp || typeof exp.popupDamage !== "function") return { ok: false, why: "thiếu exp.popupDamage" };
    if (!s.settings) s.settings = {};
    s.settings.popup = false;
    await new Promise((r) => setTimeout(r, 300));
    const count = () => document.querySelectorAll("#labels .dmgN").length;
    const before = count();
    exp.popupDamage(g.me.x, 2, g.me.z, "-456", "crit");
    const after = count();
    s.settings.popup = true; /* khôi phục cho các check sau */
    return { ok: true, before, after };
  });
  check("B3 tắt popup qua save.settings.popup=false: popupDamage không tăng .dmgN",
    !!(popupOffRes && popupOffRes.ok && popupOffRes.after <= popupOffRes.before),
    JSON.stringify(popupOffRes) + " (nếu contract tắt popup bằng khóa khác, check này cần sửa theo contract thật)");

  const skillRes = await ev(async () => {
    const exp = window.__game.exp;
    const btn = document.getElementById("skillBtn");
    if (!btn) return { ok: false, why: "thiếu #skillBtn" };
    if (!exp || typeof exp.activateSkill !== "function") return { ok: false, why: "thiếu exp.activateSkill" };
    const snap = () => btn.className + "|" + btn.textContent + "|" +
      (document.getElementById("toastStack")?.textContent || "") + "|" + (document.getElementById("killFeed")?.textContent || "");
    const before = snap();
    let ret;
    try { ret = exp.activateSkill(); } catch (e) { return { ok: false, why: "activateSkill ném lỗi: " + e }; }
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, changed: snap() !== before, ret: ret === undefined ? "undefined" : String(ret).slice(0, 60) };
  });
  check("B4 #skillBtn + exp.activateSkill() kích hoạt thật (cooldown/toast/feed đổi hoặc trả kết quả)",
    !!(skillRes && skillRes.ok && (skillRes.changed || skillRes.ret !== "undefined")), JSON.stringify(skillRes));

  const streakRes = await ev(async () => {
    const exp = window.__game.exp;
    if (!exp || typeof exp.debugKillStreak !== "function") return { ok: false, why: "thiếu exp.debugKillStreak" };
    const before = typeof exp.comboState === "function" ? exp.comboState() : null;
    exp.debugKillStreak(5);
    await new Promise((r) => setTimeout(r, 500));
    const after = typeof exp.comboState === "function" ? exp.comboState() : null;
    return { ok: true, before, after, feed: (document.getElementById("killFeed")?.textContent || "").trim().slice(0, 120) };
  });
  check("B5 exp.debugKillStreak(5): combo/maxCombo tăng hoặc #killFeed có nội dung",
    !!(streakRes && streakRes.ok && (streakRes.feed.length > 0 ||
      (streakRes.after && streakRes.before && (streakRes.after.combo > streakRes.before.combo || streakRes.after.maxCombo > streakRes.before.maxCombo)))),
    JSON.stringify(streakRes).slice(0, 300));

  /* đánh quái thật: quái áp sát trước mặt, chờ combo hoặc stats.hits tăng */
  const hitRes = await ev(async () => {
    const g = window.__game, game = g.game, exp = g.exp;
    if (!g.addEnemy) return { ok: false, why: "thiếu addEnemy" };
    if (g.clearEntities) g.clearEntities();
    game.phase = "fighting"; game.spawnQueue = [];
    if (g.setWeapon) g.setWeapon("pistol");
    game.me.hp = Math.max(game.me.hp, 1000);
    const combo0 = exp && exp.comboState ? exp.comboState().combo : null;
    const hits0 = (g.save.v2 && g.save.v2.stats && typeof g.save.v2.stats.hits === "number") ? g.save.v2.stats.hits
      : (game.stats && typeof game.stats.hits === "number" ? game.stats.hits : null);
    g.addEnemy({ id: "EXP-HIT-1", kind: "grunt", x: game.me.x, z: game.me.z - 4, ry: 0,
      hp: 9000, maxHp: 9000, boss: false, state: "walk", speed: 0, dmg: 1 });
    let combo = combo0, hits = hits0, hp = 9000;
    for (let i = 0; i < 14; i++) {
      await new Promise((r) => setTimeout(r, 500));
      const en = game.enemies.get("EXP-HIT-1");
      hp = en ? en.hp : 0;
      combo = exp && exp.comboState ? exp.comboState().combo : null;
      hits = (g.save.v2 && g.save.v2.stats && typeof g.save.v2.stats.hits === "number") ? g.save.v2.stats.hits
        : (game.stats && typeof game.stats.hits === "number" ? game.stats.hits : null);
      if ((combo !== null && combo0 !== null && combo > combo0) || (hits !== null && hits0 !== null && hits > hits0)) break;
    }
    return { ok: true, combo0, combo, hits0, hits, enemyHp: hp };
  });
  check("B6 đánh quái thật (addEnemy áp sát): combo tăng hoặc stats.hits tăng",
    !!(hitRes && hitRes.ok && ((hitRes.combo !== null && hitRes.combo0 !== null && hitRes.combo > hitRes.combo0) ||
      (hitRes.hits !== null && hitRes.hits0 !== null && hitRes.hits > hitRes.hits0))),
    JSON.stringify(hitRes));

  /* ============ C. Audit nhanh 320/390/844 ============ */
  for (const [w, h] of [[320, 640], [390, 844], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h });
    await sleep(500);
    await ev(() => { const exp = window.__game.exp; if (exp && exp.addCombo) exp.addCombo(5); });
    await sleep(350);
    const audit = await ev(() => {
      const r = (id) => { const e = document.getElementById(id); if (!e) return null;
        const b = e.getBoundingClientRect(), s = getComputedStyle(e);
        return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height,
          vis: b.width > 0 && b.height > 0 && s.display !== "none" && s.visibility !== "hidden" }; };
      const combo = r("comboHead"), skill = r("skillBtn"), bar = r("weapBar");
      const inView = (x) => x && x.vis && x.l >= -2 && x.t >= -2 && x.r <= innerWidth + 2 && x.b <= innerHeight + 2;
      const overlap = (a, b) => a && b && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      return { comboIn: inView(combo), skillIn: inView(skill), barIn: inView(bar),
        skillBarOverlap: overlap(skill, bar),
        rects: { combo, skill, bar } };
    });
    check(`C audit ${w}x${h}: comboHead/skillBtn/weapBar trong viewport, skillBtn không chồng weapBar`,
      !!(audit && audit.comboIn && audit.skillIn && audit.barIn && !audit.skillBarOverlap),
      JSON.stringify(audit).slice(0, 340));
    if (w === 844) await shot("exp-audit-844.png");
  }
  check("A/B/C 0 pageerror trong browser", pageErrors.length === 0,
    pageErrors.slice(0, 3).join(" | ") || ("consoleErrors=" + consoleErrors.length + " " + consoleErrors.slice(0, 2).join(" | ")));
  await browser.close().catch(() => {});
  browser = null;

  /* ============ D. Protocol WS thô ============ */
  const join = async (c, deviceId, name, mode, extra = {}) => {
    await c.connect(PORT);
    c.send({ t: "join", deviceId, name, area: "1-1", mode, difficulty: 0, agent: "nova", skin: 1, ...extra });
    return waitMsg(c, (m) => m.t === "welcome", 6000);
  };

  /* --- PvP: 2 client join mode pvp, start, pvpShoot trúng -> pvpHit --- */
  const P1 = mkClient("P1"), P2 = mkClient("P2");
  const wP1 = await join(P1, "exp-pvp-a", "ExpPvpA", "pvp");
  const wP2 = await join(P2, "exp-pvp-b", "ExpPvpB", "pvp");
  check("D1 join mode pvp: 2 client nhận welcome (mode pvp, thấy nhau)",
    !!(wP1 && wP2 && (wP1.mode === "pvp" || wP2.mode === "pvp") &&
       (wP2.players || []).some((p) => p.id === wP1.id)),
    `wP1=${wP1 ? wP1.mode + "/" + wP1.id : "null"} wP2=${wP2 ? wP2.mode + "/" + wP2.id : "null"}`);
  let pvpHit = null;
  if (wP1 && wP2) {
    const markStart = P1.mark();
    P1.send({ t: "start" });
    const phase = await waitMsg(P1, (m) => m.t === "phase" && m.phase === "fighting", 6000, markStart);
    check("D2 pvp start -> phase fighting", !!phase && wP1.mode === "pvp", phase ? `wave=${phase.wave} mode=${wP1.mode}` : "không nhận phase fighting");
    const markHit1 = P1.mark(), markHit2 = P2.mark();
    for (let i = 0; i < 8 && !pvpHit; i++) {
      P1.send({ t: "move", x: 0, z: 5, ry: Math.PI, moving: false });
      P2.send({ t: "move", x: 0, z: 2, ry: 0, moving: false });
      await sleep(250);
      P1.send({ t: "pvpShoot", target: wP2.id, targetId: wP2.id, weapon: "pistol" });
      pvpHit = await waitMsg(P1, (m) => m.t === "pvpHit", 700, markHit1)
        || await waitMsg(P2, (m) => m.t === "pvpHit", 200, markHit2);
    }
  } else {
    check("D2 pvp start -> phase fighting", false, "không có welcome pvp để start");
  }
  check("D3 pvpShoot trúng đối thủ -> nhận pvpHit", !!pvpHit,
    pvpHit ? JSON.stringify(pvpHit).slice(0, 220) : "bắn 8 lần cự ly 3m không nhận pvpHit");

  /* skill broadcast trong phòng pvp */
  if (wP1 && wP2) {
    const markSkill = P2.mark();
    const skillId = firstSkillId || "nova-blast";
    let skillSeen = null, skillTried = "";
    for (const kind of ["heal", "shield", "rage", "smoke", "dash", "frostnova", skillId]) {
      skillTried = kind;
      P1.send({ t: "skill", skill: kind, skillId, id: skillId, x: 0, z: 5 });
      skillSeen = await waitMsg(P2, (m) => m.t === "skill", 1200, markSkill);
      if (skillSeen) break;
    }
    check("D4 message skill -> broadcast skill cho client kia", !!skillSeen,
      skillSeen ? JSON.stringify(skillSeen).slice(0, 220) : `đã thử skill heal/shield/rage/smoke/dash/frostnova/${skillId}, P2 không nhận broadcast (cuối: ${skillTried})`);
    /* combo + profile: gửi để leaderboard/social phản ánh (kiểm ở D8/D9) */
    P1.send({ t: "combo", combo: 30, maxCombo: 30 });
    P1.send({ t: "profile", name: "ExpPvpA", cp: 999999, level: 50, maxCombo: 30 });
    await sleep(400);
  } else {
    check("D4 message skill -> broadcast skill cho client kia", false, "không có phòng pvp");
  }

  /* --- Raid: join raid, start -> boss hp lớn --- */
  const R1 = mkClient("R1");
  const wR = await join(R1, "exp-raid-a", "ExpRaidA", "raid");
  let raidBoss = null, raidMaxHp = 0;
  if (wR) {
    const scan = (enemies) => { for (const e of enemies || []) {
      raidMaxHp = Math.max(raidMaxHp, e.maxHp || e.hp || 0);
      if (e.boss || (e.maxHp || 0) >= 3000) raidBoss = e;
    } };
    scan(wR.enemies);
    const markR = R1.mark();
    R1.send({ t: "start" });
    for (let i = 0; i < 16 && !raidBoss; i++) {
      await sleep(500);
      for (const m of R1.messages.slice(markR)) {
        if (m.t === "spawn" && m.enemy) scan([m.enemy]);
        if (m.t === "tick") scan(m.enemies);
      }
    }
  }
  check("D5 join raid + start -> có boss hp lớn (boss=true hoặc maxHp>=3000)",
    !!(wR && raidBoss), `welcomeMode=${wR ? wR.mode : "null"} maxHpThấy=${raidMaxHp} boss=${raidBoss ? raidBoss.kind + "/" + raidBoss.maxHp : "không"}`);
  R1.close();

  /* --- Training + Tower: join + start chơi được --- */
  for (const mode of ["training", "tower"]) {
    const C = mkClient("M-" + mode);
    const w = await join(C, "exp-" + mode + "-a", "Exp" + mode, mode);
    let started = null;
    if (w) {
      const mark = C.mark();
      C.send({ t: "start" });
      started = await waitMsg(C, (m) => (m.t === "phase" && m.phase === "fighting") || m.t === "spawn" ||
        (m.t === "tick" && (m.enemies || []).length > 0), 6000, mark);
    }
    check(`D6 mode ${mode}: join welcome + start có phase/spawn/tick quái`,
      !!(w && w.mode === mode && started), `welcomeMode=${w ? w.mode : "null"} started=${started ? started.t : "không"}`);
    C.close();
  }

  /* --- Clan: clanCreate -> clanData, clanJoin, clanChat --- */
  const C1 = mkClient("C1"), C2 = mkClient("C2");
  const wC1 = await join(C1, "exp-clan-a", "ExpClanA", "campaign");
  const wC2 = await join(C2, "exp-clan-b", "ExpClanB", "campaign");
  const clanName = "ExpClan" + process.pid;
  let clanData = null;
  if (wC1) {
    const mark = C1.mark();
    C1.send({ t: "clanCreate", name: clanName, tag: "EXP" });
    clanData = await waitMsg(C1, (m) => m.t === "clanData", 5000, mark);
  }
  check("D7 clanCreate -> nhận clanData (có tên/id bang)",
    !!(clanData && JSON.stringify(clanData).includes(clanName)),
    clanData ? JSON.stringify(clanData).slice(0, 260) : "không nhận clanData sau clanCreate");
  if (clanData && wC2) {
    const clanId = (clanData.clan && clanData.clan.id) || clanData.id || clanData.clanId || clanName;
    const markJoin = C2.mark();
    C2.send({ t: "clanJoin", clanId, id: clanId, name: clanName });
    const joinData = await waitMsg(C2, (m) => m.t === "clanData", 5000, markJoin);
    check("D8 clanJoin -> nhận clanData", !!joinData,
      joinData ? JSON.stringify(joinData).slice(0, 200) : `join clanId=${clanId} không nhận clanData`);
    const markChat = C1.mark();
    C2.send({ t: "clanChat", text: "Chao bang ExpClan!" });
    const chatSeen = await waitMsg(C1, (m) => (m.t === "clanChat" || m.t === "clanData" || m.t === "chat") &&
      JSON.stringify(m).includes("Chao bang ExpClan"), 5000, markChat);
    check("D9 clanChat -> thành viên kia nhận tin bang", !!chatSeen,
      chatSeen ? JSON.stringify(chatSeen).slice(0, 200) : "C1 không nhận clanChat của C2");
  } else {
    check("D8 clanJoin -> nhận clanData", false, "chưa có clanData từ clanCreate để join");
    check("D9 clanChat -> thành viên kia nhận tin bang", false, "chưa có bang để chat");
  }

  /* --- Social: social -> socialData có leaderboard --- */
  {
    const mark = P1.mark();
    P1.send({ t: "social" });
    const social = await waitMsg(P1, (m) => m.t === "socialData", 5000, mark);
    const lb = social && (social.leaderboard || (social.data && social.data.leaderboard));
    check("D10 social -> socialData có leaderboard (mảng)",
      !!(social && Array.isArray(lb)),
      social ? ("keys=" + Object.keys(social).join(",") + " leaderboard=" + (Array.isArray(lb) ? lb.length + " mục" : typeof lb)) : "không nhận socialData");
  }

  /* --- HTTP leaderboard / clans --- */
  for (const [p, label] of [["/__leaderboard", "D11 GET /__leaderboard ok (200 + JSON)"],
                            ["/__clans", "D12 GET /__clans ok (200 + JSON)"]]) {
    const r = await httpGet(PORT, p);
    let json = null; try { json = JSON.parse(r.text); } catch {}
    const hasData = Array.isArray(json) || (json && (Array.isArray(json.leaderboard) || Array.isArray(json.clans) || json.ok === true));
    check(label, r.status === 200 && !!json && hasData,
      `status=${r.status} body=${r.text.slice(0, 200)}`);
  }
  P1.close(); P2.close(); C1.close(); C2.close();
} catch (e) {
  check("harness hoàn thành không exception", false, String(e && e.stack ? e.stack : e).slice(0, 500));
} finally {
  clearTimeout(watchdog);
  for (const c of clients) c.close();
  if (browser) await browser.close().catch(() => {});
  if (server) { try { server.child.kill("SIGTERM"); } catch {} }
  await sleep(300);
  try { fs.unlinkSync(dataFile); } catch {}
  console.log(`\nTỔNG: ${pass} PASS / ${fail} FAIL`);
  if (server && fail) console.log("--- server log (đầu) ---\n" + server.getLog());
  process.exit(fail ? 1 : 0);
}
