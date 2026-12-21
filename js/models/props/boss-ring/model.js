/* Model đạo cụ boss-ring dựng code riêng. */
export function buildPropModel(p, helpers) { const { part, G } = helpers; const ring = part(p, "torus", "#ff3b30", 0, 0.09, -4, 13, 13, 13, 90, 0, 0, "#ff3b30"); ring.getComponent(G.MeshRenderer).castShadows = false; return ring; }
