/* Model nhà căn cứ storage dựng code riêng, lớn theo cấp; dữ liệu ở js/data/base.js. */
export const BASE_MODEL = { id: "storage" };
export function buildBaseModel(parent, x, z, lv, helpers) {
  const { part } = helpers;
  const h = 1.2 + lv * 0.32, wdt = 1.6 + lv * 0.12;
  const g = parent.createChild("storage");
  g.transform.setPosition(x, 0, z);
  part(g, "box", "#c9b183", 0, h / 2, 0, wdt, h, wdt);
  part(g, "cone", "#6a7a8a", 0, h + 0.45, 0, wdt * 1.25, 0.9, wdt * 1.25);
  part(g, "box", "#ffe9a8", 0, h * 0.55, wdt / 2 + 0.02, 0.4, 0.5, 0.04, 0, 0, 0, "#ffe9a8");
  part(g, "box", "#b98a52", 0, h + 0.95, 0, 0.62, 0.62, 0.62, 0, 24, 0); // thùng kho
  if (lv >= 5) part(g, "cyl", "#ffd94d", 0, h + 1.05, 0, 0.16, 0.5, 0.16, 0, 0, 0, "#ffd94d");
  return g;
}
