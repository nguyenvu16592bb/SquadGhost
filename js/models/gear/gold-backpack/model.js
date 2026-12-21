/* Model trang bị gold-backpack dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "gold-backpack", set: "gold", slot: "backpack", color: "#ffd94d" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ffd94d";
  part(parent, "box", color, 0, 0.95, -0.46, 0.56, 0.66, 0.16, 0, 0, 0, color); part(parent, "torus", "#ffffff", 0, 0.98, -0.56, 0.36, 0.36, 0.36, 0, 0, 0, color);
}
