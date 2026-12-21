// Ngăn hiện cửa sổ console thừa trên Windows khi build release.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    town_defense_lib::run()
}
