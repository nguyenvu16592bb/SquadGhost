/* Model trang bị cyan-head dựng code riêng; chỉ số ở js/data/gear.js. */
export const GEAR_MODEL = { id: "cyan-head", set: "cyan", slot: "head", color: "#19d3ff" };
export function buildGearModel(parent, helpers) {
  const { part } = helpers;
  const color = "#19d3ff";
  part(parent, "sph", color, 0, 1.78, -0.02, 0.98, 0.62, 0.98); part(parent, "torus", color, 0, 1.62, 0, 0.92, 0.92, 0.92, 90, 0, 0, color);
}
