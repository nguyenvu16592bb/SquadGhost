/* Model trang bị gold-gloves dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "gold-gloves", set: "gold", slot: "gloves", color: "#ffd94d" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ffd94d";
  for (const sx of [-1, 1]) part(parent, "sphLow", color, sx * 0.44, 0.82, 0.34, 0.24, 0.24, 0.24, 0, 0, 0, color);
}
