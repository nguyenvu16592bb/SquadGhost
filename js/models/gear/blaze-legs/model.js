/* Model trang bị blaze-legs dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "blaze-legs", set: "blaze", slot: "legs", color: "#ff5a2e" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ff5a2e";
  for (const sx of [-1, 1]) part(parent, "box", color, sx * 0.16, 0.3, 0.12, 0.28, 0.5, 0.12, 0, 0, 0, color);
}
