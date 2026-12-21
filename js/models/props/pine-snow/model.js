/* Model đạo cụ pine-snow dựng code riêng. */
export function buildPropModel(p, x, z, helpers) { const { part } = helpers; part(p, "cyl", "#6b4a2a", x, 0.6, z, 0.34, 1.2, 0.34); part(p, "cone", "#dff2ff", x, 2.1, z, 2.1, 2.8, 2.1); part(p, "cone", "#ffffff", x, 3.1, z, 1.5, 2.0, 1.5); }
