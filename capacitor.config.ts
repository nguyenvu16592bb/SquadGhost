import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Capacitor — bọc bản web (www/) thành app Android/iOS thật.
 * webDir "www" được sinh bởi `npm run build:web` (scripts/build-web.mjs):
 * chỉ chứa file tĩnh (index.html, js/, vendor/, icons/, manifest, sw.js) —
 * không kèm server/, src-tauri/, node_modules.
 *
 * LƯU Ý: @capacitor/cli CHƯA được cài và app Android/iOS CHƯA build thật
 * trong môi trường này. Lần đầu trên máy có công cụ:
 *   npm install
 *   npm run build:web
 *   npx cap add android   (cần Android Studio + SDK)
 *   npx cap add ios       (cần macOS + Xcode)
 * Sau đó: npm run cap:sync rồi mở project native để build/chạy.
 *
 * Online trong app đóng gói: app chạy từ file local nên không tự có server;
 * client phải trỏ WebSocket tới server online từ xa (Pages + Railway sau khi
 * được duyệt đẩy) hoặc server LAN cùng Wi-Fi — xem README.md.
 */
const config: CapacitorConfig = {
  appId: "vn.galacean.towndefense",
  appName: "Squad Ghost",
  webDir: "www",
  backgroundColor: "#1e6edc",
  server: {
    // App đóng gói chạy từ file local; giữ scheme mặc định của Capacitor.
    androidScheme: "https",
  },
  android: {
    // Game cần WebGL + chạm đa điểm (joystick + nút bắn); không khóa hướng
    // màn hình ở đây — khóa trong AndroidManifest nếu muốn (xem README).
    allowMixedContent: false,
  },
  ios: {
    contentInset: "never",
  },
};

export default config;
