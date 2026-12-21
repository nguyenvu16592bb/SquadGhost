/* Model trang bị frost-boots dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "frost-boots", set: "frost", slot: "boots", color: "#7fd4ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#7fd4ff";
  for (const sx of [-1, 1]) part(parent, "box", color, sx * 0.16, 0.06, 0.08, 0.3, 0.16, 0.46, 0, 0, 0, color);
}
