/* Model đạo cụ fence dựng code riêng. */
export function buildPropModel(p, x, z, ry, len = 4, helpers) {
  const { part, rand } = helpers; const g = p.createChild("Fence"); g.transform.setPosition(x, 0, z); g.transform.setRotation(0, ry, 0); for (let i = 0; i <= len; i++) part(g, "box", "#9a6a3d", -len / 2 + i, 0.45, 0, 0.14, 0.9, 0.14); for (const y of [0.35, 0.7]) part(g, "box", "#b07f47", 0, y, 0, len + 0.2, 0.12, 0.08); }
