/**
 * build-web.mjs — gom bản web tĩnh vào www/ cho Capacitor (Android/iOS)
 * và Tauri (Windows/macOS/Linux).
 *
 * Copy: index.html, js/, vendor/, icons/, manifest.webmanifest, sw.js
 * Không copy: server/ (server online chạy riêng bằng Node), src-tauri/,
 * tests/, shots/, node_modules.
 *
 * Chạy: npm run build:web   (hoặc: node scripts/build-web.mjs)
 * Thiếu file bắt buộc (index.html, js/game.js, vendor/galacean-engine.js)
 * thì báo lỗi rõ và thoát mã 1 — không sinh www/ hỏng lặng lẽ.
 */
import { cp, mkdir, rm, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const www = join(root, "www");

const REQUIRED = ["index.html", "js/game.js", "vendor/galacean-engine.js"];
const COPY = ["index.html", "js", "vendor", "icons", "manifest.webmanifest", "sw.js"];

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

const missing = [];
for (const rel of REQUIRED) {
  if (!(await exists(join(root, rel)))) missing.push(rel);
}
if (missing.length) {
  console.error(`[build-web] THIẾU file bắt buộc: ${missing.join(", ")}`);
  console.error("[build-web] Client chưa code xong hoặc chưa ở đúng thư mục — dừng, không tạo www/ hỏng.");
  process.exit(1);
}

await rm(www, { recursive: true, force: true });
await mkdir(www, { recursive: true });

for (const rel of COPY) {
  const src = join(root, rel);
  if (!(await exists(src))) {
    console.warn(`[build-web] Bỏ qua (không tồn tại): ${rel}`);
    continue;
  }
  await cp(src, join(www, rel), { recursive: true });
  console.log(`[build-web] copy ${rel} -> www/${rel}`);
}
console.log("[build-web] Xong: www/ sẵn sàng cho Capacitor/Tauri (chưa build app native thật).");
