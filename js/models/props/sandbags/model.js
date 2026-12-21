/* Model đạo cụ sandbags dựng code riêng. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand } = helpers; const g = p.createChild("Sandbags"); g.transform.setPosition(x, 0, z); g.transform.setRotation(0, ry, 0); for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) part(g, "cap", "#c9b183", (i - (4 - r) / 2) * 0.55, 0.22 + r * 0.34, 0, 0.5, 0.62, 0.42, 0, 0, 90); }
