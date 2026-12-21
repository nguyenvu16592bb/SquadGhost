/* Model trang bị frost-legs dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "frost-legs", set: "frost", slot: "legs", color: "#7fd4ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#7fd4ff";
  for (const sx of [-1, 1]) part(parent, "box", color, sx * 0.16, 0.3, 0.12, 0.28, 0.5, 0.12, 0, 0, 0, color);
}
