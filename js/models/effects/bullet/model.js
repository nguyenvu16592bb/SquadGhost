/* Model hiệu ứng bullet dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("box", "#ffe9a8", 0.055, 0.055, opts.long ? 0.42 : 0.3, true);
}
