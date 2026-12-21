/* Model đạo cụ barrier dựng code riêng. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand } = helpers; const g = p.createChild("Barrier"); g.transform.setPosition(x, 0, z); g.transform.setRotation(0, ry, 0); part(g, "box", "#cfd4da", 0, 0.5, 0, 2.2, 1.0, 0.45); part(g, "box", "#aab2bc", 0, 0.95, 0, 2.3, 0.14, 0.55); }
