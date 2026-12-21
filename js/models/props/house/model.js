/* Model đạo cụ house dựng code riêng. */
export function buildPropModel(p, x, z, ry, wall, roof, broken = false, helpers) {
  const { part, rand } = helpers;
  const h = p.createChild("House"); h.transform.setPosition(x, 0, z); h.transform.setRotation(0, ry, 0);
  part(h, "box", wall, 0, 1.1, 0, 3.4, 2.2, 2.8);
  part(h, "box", roof, -0.95, 2.75, 0, 2.2, 0.18, 3.3, 0, 0, 38);
  if (!broken) part(h, "box", roof, 0.95, 2.75, 0, 2.2, 0.18, 3.3, 0, 0, -38);
  else part(h, "box", roof, 1.15, 2.3, 0.4, 1.6, 0.16, 2.2, 14, 10, -52);
  part(h, "box", "#4a3421", 0, 0.75, 1.42, 0.8, 1.5, 0.08);
  for (const sx of [-1, 1]) { part(h, "box", "#2c3e50", sx * 1.05, 1.45, 1.42, 0.65, 0.65, 0.08); part(h, "box", "#6b4a2a", sx * 1.05, 1.45, 1.47, 0.7, 0.08, 0.04); }
  if (broken) for (let i = 0; i < 5; i++) part(h, "box", wall, rand(-1.8, 1.8), 0.25, rand(1.6, 2.4), rand(0.4, 0.9), rand(0.3, 0.6), rand(0.4, 0.8), rand(0, 40), rand(0, 90), 0);
}
