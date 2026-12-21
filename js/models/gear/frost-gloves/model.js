/* Model trang bị frost-gloves dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "frost-gloves", set: "frost", slot: "gloves", color: "#7fd4ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#7fd4ff";
  for (const sx of [-1, 1]) part(parent, "sphLow", color, sx * 0.44, 0.82, 0.34, 0.24, 0.24, 0.24, 0, 0, 0, color);
}
