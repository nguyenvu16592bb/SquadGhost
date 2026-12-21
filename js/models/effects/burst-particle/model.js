/* Model hiệu ứng burst-particle dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ball", opts.color, 1, 1, 1, true);
}
