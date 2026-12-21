/* Model trang bị gold-head dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "gold-head", set: "gold", slot: "head", color: "#ffd94d" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#ffd94d";
  part(parent, "sph", color, 0, 1.78, -0.02, 0.98, 0.62, 0.98); part(parent, "torus", color, 0, 1.62, 0, 0.92, 0.92, 0.92, 90, 0, 0, color);
}
