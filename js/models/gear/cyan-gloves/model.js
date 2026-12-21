/* Model trang bị cyan-gloves dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "cyan-gloves", set: "cyan", slot: "gloves", color: "#19d3ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#19d3ff";
  for (const sx of [-1, 1]) part(parent, "sphLow", color, sx * 0.44, 0.82, 0.34, 0.24, 0.24, 0.24, 0, 0, 0, color);
}
