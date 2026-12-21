/* Model trang bị blaze-chest dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "blaze-chest", set: "blaze", slot: "chest", color: "#ff5a2e" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ff5a2e";
  part(parent, "box", color, 0, 0.92, 0.26, 0.66, 0.6, 0.1, 0, 0, 0, color); part(parent, "sphLow", "#ffffff", 0, 0.95, 0.34, 0.18, 0.18, 0.08, 0, 0, 0, color);
}
