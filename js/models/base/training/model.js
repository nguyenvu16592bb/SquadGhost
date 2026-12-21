/* Model nhà căn cứ training dựng code riêng, lớn theo cấp; dữ liệu ở js/data/base.js. */
export const BASE_MODEL = { id: "training" };
export function buildBaseModel(parent, x, z, lv, helpers) {
  const { part } = helpers;
  const h = 1.2 + lv * 0.32, wdt = 1.6 + lv * 0.12;
  const g = parent.createChild("training");
  g.transform.setPosition(x, 0, z);
  part(g, "box", "#b8d0e8", 0, h / 2, 0, wdt, h, wdt);
  part(g, "cone", "#2f6fd0", 0, h + 0.45, 0, wdt * 1.25, 0.9, wdt * 1.25);
  part(g, "box", "#ffe9a8", 0, h * 0.55, wdt / 2 + 0.02, 0.4, 0.5, 0.04, 0, 0, 0, "#ffe9a8");
  part(g, "torus", "#e04a3a", 0, h + 1.0, 0.3, 0.62, 0.62, 0.62, 0, 0, 0, "#e04a3a"); part(g, "sphLow", "#ffffff", 0, h + 1.0, 0.34, 0.2, 0.2, 0.1); // bia huấn luyện
  if (lv >= 5) part(g, "cyl", "#ffd94d", 0, h + 1.05, 0, 0.16, 0.5, 0.16, 0, 0, 0, "#ffd94d");
  return g;
}
