/* Model hiệu ứng shock-ring dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ring", opts.color, 0.4, 0.4, 0.4, true);
}
