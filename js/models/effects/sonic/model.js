/* Model hiệu ứng sonic dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  return helpers.fxEntity("ring", opts.color || "#c77dff", 0.4, 0.4, 0.4, true);
}
