/* Model nhà căn cứ tower dựng code riêng, lớn theo cấp; dữ liệu ở js/data/base.js. */
export const BASE_MODEL = { id: "tower" };
export function buildBaseModel(parent, x, z, lv, helpers) {
  const { part } = helpers;
  const h = 1.2 + lv * 0.32, wdt = 1.6 + lv * 0.12;
  const g = parent.createChild("tower");
  g.transform.setPosition(x, 0, z);
  part(g, "box", "#a9a294", 0, h / 2, 0, wdt, h, wdt);
  part(g, "cone", "#3d4a63", 0, h + 0.45, 0, wdt * 1.25, 0.9, wdt * 1.25);
  part(g, "box", "#ffe9a8", 0, h * 0.55, wdt / 2 + 0.02, 0.4, 0.5, 0.04, 0, 0, 0, "#ffe9a8");
  part(g, "cyl", "#3d4654", 0, h + 1.25, 0, 0.08, 1.1, 0.08); part(g, "sphLow", "#ff3b30", 0, h + 1.85, 0, 0.18, 0.18, 0.18, 0, 0, 0, "#ff3b30"); // ăng-ten tháp canh
  if (lv >= 5) part(g, "cyl", "#ffd94d", 0, h + 1.05, 0, 0.16, 0.5, 0.16, 0, 0, 0, "#ffd94d");
  return g;
}
