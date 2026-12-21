/* Model đạo cụ log dựng code riêng. */
export function buildPropModel(p, x, z, ry, helpers) { const { part } = helpers; const log = p.createChild("Log"); log.transform.setPosition(x, 0.42, z); log.transform.setRotation(0, ry, 90); part(log, "cyl", "#8a5a33", 0, 0, 0, 0.85, 3.2, 0.85); part(log, "cyl", "#d9b98a", 0, 1.62, 0, 0.8, 0.06, 0.8); }
