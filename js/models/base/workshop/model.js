/* Model nhà căn cứ workshop dựng code riêng, lớn theo cấp; dữ liệu ở js/data/base.js. */
export const BASE_MODEL = { id: "workshop" };
export function buildBaseModel(parent, x, z, lv, helpers) {
  const { part } = helpers;
  const h = 1.2 + lv * 0.32, wdt = 1.6 + lv * 0.12;
  const g = parent.createChild("workshop");
  g.transform.setPosition(x, 0, z);
  part(g, "box", "#d8c9a8", 0, h / 2, 0, wdt, h, wdt);
  part(g, "cone", "#8a5a33", 0, h + 0.45, 0, wdt * 1.25, 0.9, wdt * 1.25);
  part(g, "box", "#ffe9a8", 0, h * 0.55, wdt / 2 + 0.02, 0.4, 0.5, 0.04, 0, 0, 0, "#ffe9a8");
  part(g, "cyl", "#9aa7b5", 0, h + 1.0, 0, 0.55, 0.18, 0.55, 90, 0, 0); // bánh răng xưởng
  if (lv >= 5) part(g, "cyl", "#ffd94d", 0, h + 1.05, 0, 0.16, 0.5, 0.16, 0, 0, 0, "#ffd94d");
  return g;
}
