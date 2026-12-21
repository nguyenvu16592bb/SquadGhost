/* Model sân/đường đá lát giữa map dựng code riêng. */
export function buildPropModel(p, pathCol, stripeCol, helpers) {
  const { part, G } = helpers;
  const path = part(p, "plane", pathCol, 0, 0.02, -1, 21, 34, 21);
  path.getComponent(G.MeshRenderer).castShadows = false;
  for (let i = 0; i < 9; i++) {
    const s = part(p, "plane", stripeCol, 0, 0.035, -14 + i * 3.4, 21, 0.16, 0.16);
    s.getComponent(G.MeshRenderer).castShadows = false;
  }
  return path;
}
