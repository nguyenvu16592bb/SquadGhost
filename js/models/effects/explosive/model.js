/* Model hiệu ứng explosive dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ball", opts.color || "#5a7a3a", 0.3, 0.3, 0.3, !!opts.emissive);
}
