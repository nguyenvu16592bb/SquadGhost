// App desktop tối thiểu: mở cửa sổ WebView nạp bản web trong www/
// (cùng codebase với Web/PWA và Capacitor). Game chạy hoàn toàn phía
// frontend; online qua WebSocket tới server Node như bản web,
// không cần lệnh Rust nào thêm.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("lỗi khi chạy ứng dụng Tauri");
}
