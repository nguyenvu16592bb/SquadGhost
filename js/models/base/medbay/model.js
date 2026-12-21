/* Model nhà căn cứ medbay dựng code riêng, lớn theo cấp; dữ liệu ở js/data/base.js. */
export const BASE_MODEL = { id: "medbay" };
export function buildBaseModel(parent, x, z, lv, helpers) {
  const { part } = helpers;
  const h = 1.2 + lv * 0.32, wdt = 1.6 + lv * 0.12;
  const g = parent.createChild("medbay");
  g.transform.setPosition(x, 0, z);
  part(g, "box", "#e8f2e8", 0, h / 2, 0, wdt, h, wdt);
  part(g, "cone", "#37c978", 0, h + 0.45, 0, wdt * 1.25, 0.9, wdt * 1.25);
  part(g, "box", "#ffe9a8", 0, h * 0.55, wdt / 2 + 0.02, 0.4, 0.5, 0.04, 0, 0, 0, "#ffe9a8");
  part(g, "box", "#ff4d6d", 0, h + 1.0, 0.3, 0.55, 0.18, 0.08, 0, 0, 0, "#ff4d6d"); part(g, "box", "#ff4d6d", 0, h + 1.0, 0.3, 0.18, 0.55, 0.08, 0, 0, 0, "#ff4d6d"); // chữ thập y tế
  if (lv >= 5) part(g, "cyl", "#ffd94d", 0, h + 1.05, 0, 0.16, 0.5, 0.16, 0, 0, 0, "#ffd94d");
  return g;
}
