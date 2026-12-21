/* Model hiệu ứng melee-slash dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ring", opts.color || "#eaf6ff", opts.range * 1.5, opts.range * 1.5, opts.range * 1.5, true);
}
