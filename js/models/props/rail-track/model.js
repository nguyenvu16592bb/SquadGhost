/* Model đạo cụ rail-track dựng code riêng. */
export function buildPropModel(p, rx, helpers) { const { part } = helpers; for (const off of [-0.75, 0.75]) part(p, "box", "#6a7078", rx + off, 0.12, 0, 0.16, 0.16, 32); for (let i = 0; i < 12; i++) part(p, "box", "#7a5a3d", rx, 0.05, -14 + i * 2.5, 2.2, 0.09, 0.5); }
