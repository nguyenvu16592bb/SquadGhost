/* Model đạo cụ cannonball dựng code riêng. */
export function buildPropModel(p, x, z, helpers) { const { part } = helpers; part(p, "cyl", "#3d4654", x, 0.5, z, 0.85, 1.0, 0.85); part(p, "sphLow", "#1c2026", x + 1, 0.42, z + 0.4, 0.84, 0.84, 0.84); }
