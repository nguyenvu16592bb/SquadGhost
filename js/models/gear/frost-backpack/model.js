/* Model trang bị frost-backpack dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "frost-backpack", set: "frost", slot: "backpack", color: "#7fd4ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#7fd4ff";
  part(parent, "box", color, 0, 0.95, -0.46, 0.56, 0.66, 0.16, 0, 0, 0, color); part(parent, "torus", "#ffffff", 0, 0.98, -0.56, 0.36, 0.36, 0.36, 0, 0, 0, color);
}
