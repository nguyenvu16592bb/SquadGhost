/* Model vật phẩm nhặt weapon-up dựng code riêng. */
export function buildPickupModel(parent, helpers) {
  const { part } = helpers;
  const kind = "weapon-up";
  const e = parent.createChild("Pickup_" + kind);
  if (kind === "potion") { part(e, "sph", "#ff4d6d", 0, 0.42, 0, 0.52, 0.58, 0.52, 0, 0, 0, "#ff4d6d"); part(e, "cyl", "#c98a4b", 0, 0.82, 0, 0.2, 0.22, 0.2); part(e, "box", "#ffffff", 0, 0.44, 0.27, 0.3, 0.1, 0.04, 0, 0, 0, "unlit"); part(e, "box", "#ffffff", 0, 0.44, 0.27, 0.1, 0.3, 0.04, 0, 0, 0, "unlit"); }
  else if (kind === "armor") { part(e, "box", "#1d3a4a", 0, 0.55, 0, 0.72, 0.8, 0.4); part(e, "torus", "#19d3ff", 0, 0.6, 0.24, 0.45, 0.45, 0.45, 0, 0, 0, "#19d3ff"); for (const sx of [-1, 1]) part(e, "box", "#262b33", sx * 0.5, 0.88, 0, 0.34, 0.24, 0.4); }
  else if (kind === "weapon-up") { part(e, "cyl", "#9aa7b5", 0, 0.55, 0, 0.62, 0.24, 0.62, 90, 0, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; part(e, "box", "#9aa7b5", Math.cos(a) * 0.36, 0.55 + Math.sin(a) * 0.36, 0, 0.16, 0.16, 0.22, 0, 0, a * 57.3); } part(e, "sphLow", "#ffd94d", 0, 0.55, 0.16, 0.24, 0.24, 0.12, 0, 0, 0, "#ffd94d"); }
  else if (kind === "gem") { part(e, "cone", "#ff3b30", 0, 0.62, 0, 0.55, 0.7, 0.55, 180, 0, 0, "#ff3b30"); part(e, "cone", "#ff7a70", 0, 0.95, 0, 0.5, 0.35, 0.5, 0, 0, 0, "#ff7a70"); }
  else { part(e, "cyl", "#37c978", 0, 0.5, 0, 0.62, 0.14, 0.62, 70, 0, 0, "#37c978"); part(e, "cyl", "#a6f53c", 0, 0.5, 0.09, 0.44, 0.16, 0.44, 70, 0, 0, "#a6f53c"); }
  const ring = part(e, "torus", "#ffd94d", 0, 0.07, 0, 0.95, 0.95, 0.95, 90, 0, 0, "#ffd94d");
  ring.getComponent(helpers.G.MeshRenderer).castShadows = false;
  return e;
}

