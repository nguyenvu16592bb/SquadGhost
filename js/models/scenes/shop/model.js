/* Model scene Shop: quầy hàng + rương dựng code riêng. */
export function buildSceneModel(parent, helpers) {
  const { part } = helpers;
  const g = parent.createChild("ShopScene");
  part(g, "box", "#8a5a33", 0, 0.55, -3.4, 4.6, 1.1, 1.4);
  part(g, "box", "#e04a3a", 0, 2.0, -3.4, 5.2, 0.18, 2.2, 8, 0, 0);
  for (const sx of [-1, 1]) part(g, "cyl", "#6b4a2a", sx * 2.3, 1.0, -3.4, 0.14, 2.0, 0.14);
  return g;
}
