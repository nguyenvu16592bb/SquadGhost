/* Dữ liệu bộ trang bị — model ở js/models/gear/<bộ>-<món>/. */
export const GEAR_SETS = [
  { id: "cyan", name: "Bộ Cyan", color: "#19d3ff", bonus: "2 món +5% HP · 4 món +8% dmg · 6 món +10% crit" },
  { id: "gold", name: "Bộ Vàng kim", color: "#ffd94d", bonus: "2 món +8% tiền · 4 món +8% dmg · 6 món +15% thưởng combo" },
  { id: "frost", name: "Bộ Băng giá", color: "#7fd4ff", bonus: "2 món -6% dmg nhận · 4 món +10% HP · 6 món làm chậm quái quanh" },
  { id: "blaze", name: "Bộ Hỏa lực", color: "#ff5a2e", bonus: "2 món +6% dmg · 4 món +6% tốc bắn · 6 món +12% dmg Boss" },
];
export const GEAR_SLOTS = [
  { id: "head", name: "Mũ", icon: "🪖" }, { id: "chest", name: "Áo giáp", icon: "🦺" },
  { id: "legs", name: "Quần", icon: "👖" }, { id: "gloves", name: "Găng", icon: "🧤" },
  { id: "boots", name: "Giày", icon: "🥾" }, { id: "backpack", name: "Ba lô", icon: "🎒" },
];
