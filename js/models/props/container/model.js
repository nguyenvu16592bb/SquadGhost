/* Model đạo cụ container dựng code riêng. */
export function buildPropModel(p, x, z, color, ry, helpers) { const { part } = helpers; part(p, "box", color, x, 1.25, z, 5.4, 2.5, 2.5, 0, ry, 0); for (let k = 0; k < 5; k++) part(p, "box", "#222222", x - 2.2 + k * 1.1, 1.25, z + 1.27, 0.14, 2.3, 0.04); }
