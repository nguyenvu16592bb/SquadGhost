/* Model scene Căn cứ: bục + vòng sáng nơi 5 nhà căn cứ (js/models/base/<nhà>/) đứng. */
export function buildSceneModel(parent, helpers) {
  const { part } = helpers;
  const g = parent.createChild("BaseScene");
  part(g, "cyl", "#a9a294", 0, 0.02, -6, 17, 0.22, 12);
  part(g, "torus", "#37c978", 0, 0.16, -6, 8.6, 8.6, 8.6, 90, 0, 0, "#37c978");
  return g;
}
