/* Model rương shop dựng code riêng. */
export function buildPickupModel(parent, helpers) {
  const { part } = helpers;
  const e = parent.createChild("Pickup_chest");
  part(e, "box", "#8a5a33", 0, 0.42, 0, 0.95, 0.7, 0.7);
  part(e, "box", "#6b4a2a", 0, 0.86, 0, 1.0, 0.28, 0.74, -12, 0, 0);
  part(e, "box", "#ffd94d", 0, 0.62, 0.37, 0.2, 0.28, 0.06, 0, 0, 0, "#ffd94d");
  for (const sx of [-1, 1]) part(e, "box", "#ffd94d", sx * 0.42, 0.45, 0, 0.1, 0.8, 0.74);
  const ring = part(e, "torus", "#ffd94d", 0, 0.07, 0, 1.15, 1.15, 1.15, 90, 0, 0, "#ffd94d");
  ring.getComponent(helpers.G.MeshRenderer).castShadows = false;
  return e;
}
