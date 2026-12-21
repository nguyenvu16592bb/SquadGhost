/* Model scene Clan Hall: cổng + cờ bang dựng code riêng. */
export function buildSceneModel(parent, helpers) {
  const { part } = helpers;
  const g = parent.createChild("ClanHallScene");
  for (const sx of [-1, 1]) part(g, "box", "#c9c0aa", sx * 3.2, 1.8, -6, 0.9, 3.6, 0.9);
  part(g, "box", "#3d4a63", 0, 3.9, -6, 7.6, 0.6, 1.1);
  part(g, "box", "#c77dff", 0, 3.0, -5.9, 1.4, 1.8, 0.08, 0, 0, 0, "#c77dff");
  return g;
}
