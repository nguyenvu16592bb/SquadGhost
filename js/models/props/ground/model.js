/* Model mặt đất map dựng code riêng. */
export function buildPropModel(p, color, helpers) {
  const { part, G } = helpers;
  const ground = part(p, "plane", color, 0, 0, 0, 90, 90, 90);
  ground.getComponent(G.MeshRenderer).castShadows = false;
  return ground;
}
