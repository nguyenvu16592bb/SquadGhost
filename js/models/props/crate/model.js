/* Model đạo cụ crate dựng code riêng. */
export function buildPropModel(p, x, z, s = 0.8, helpers) {
  const { part, rand } = helpers; const c = p.createChild("Crate"); c.transform.setPosition(x, s / 2, z); c.transform.setRotation(0, rand(0, 50), 0); part(c, "box", "#b98a52", 0, 0, 0, s, s, s); part(c, "box", "#8a6238", 0, 0, s / 2 + 0.01, s * 0.96, s * 0.16, 0.03, 0, 0, 45); part(c, "box", "#8a6238", 0, 0, s / 2 + 0.01, s * 0.96, s * 0.16, 0.03, 0, 0, -45); }
