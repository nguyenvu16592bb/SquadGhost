/* Model trang bị gold-chest dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "gold-chest", set: "gold", slot: "chest", color: "#ffd94d" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ffd94d";
  part(parent, "box", color, 0, 0.92, 0.26, 0.66, 0.6, 0.1, 0, 0, 0, color); part(parent, "sphLow", "#ffffff", 0, 0.95, 0.34, 0.18, 0.18, 0.08, 0, 0, 0, color);
}
