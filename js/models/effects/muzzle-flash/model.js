/* Model hiệu ứng muzzle-flash dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ball", "#fff2c4", 0.3 * opts.big, 0.3 * opts.big, 0.3 * opts.big, true);
}
