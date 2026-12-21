/* Model đạo cụ tree dựng code riêng. */
export function buildPropModel(p, x, z, s, leaf, trunk = "#7a4a2a", helpers) {
  const { part, rand } = helpers;
  const t = p.createChild("Tree"); t.transform.setPosition(x, 0, z); t.transform.setScale(s, s, s);
  part(t, "cyl", trunk, 0, 0.7, 0, 0.36, 1.4, 0.36);
  part(t, "sphLow", leaf, 0, 1.9, 0, 1.7, 1.6, 1.7);
  part(t, "sphLow", leaf, 0.5, 1.45, 0.3, 1.1, 1.0, 1.1);
  part(t, "sphLow", leaf, -0.5, 1.5, -0.25, 1.05, 0.95, 1.05);
}
