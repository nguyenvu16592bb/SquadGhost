/* Model đạo cụ cactus dựng code riêng. */
export function buildPropModel(p, x, z, s, helpers) { const { part } = helpers; part(p, "cyl", "#4da34d", x, s * 0.55, z, 0.5, s * 1.1, 0.5); part(p, "cap", "#4da34d", x + 0.55, s * 0.75, z, 0.34, s * 0.55, 0.34, 0, 0, -38); }
