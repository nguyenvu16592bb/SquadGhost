/* Model scene Home/căn cứ menu dựng code riêng (sân, tường, tháp, nhà, cây, thùng, bao cát). */
export function buildSceneModel(parent, helpers) {
  const { part } = helpers;
    const world = parent.createChild("Base");
    part(world, "box", "#7fae56", 0, -0.26, -4, 46, 0.5, 34);
    part(world, "cyl", "#a9a294", 0, 0.02, 0, 5.6, 0.22, 5.6);
    part(world, "torus", "#ffd94d", 0, 0.16, 0, 4.6, 4.6, 4.6, 90, 0, 0, "#ffd94d");
    part(world, "box", "#c9c2b2", 0, 2.1, -9.5, 24, 4.2, 1.1);
    for (let i = -5; i <= 5; i++) part(world, "box", "#c9c2b2", i * 2.1, 4.55, -9.5, 1.1, 0.8, 1.1);
    for (const sx of [-1, 1]) {
      part(world, "cyl", "#bfb7a4", sx * 8.6, 3.1, -9.2, 2.6, 6.2, 2.6);
      part(world, "cone", "#3d4a63", sx * 8.6, 7.1, -9.2, 3.3, 1.9, 3.3);
      part(world, "box", "#f2e8d5", sx * 6.4, 1.15, -6.4, 2.6, 2.3, 2.2);
      part(world, "cone", "#4a5566", sx * 6.4, 2.95, -6.4, 3.6, 1.5, 3.2);
      part(world, "cyl", "#7a5230", sx * 4.6, 0.8, -4.6, 0.42, 1.6, 0.42);
      part(world, "sph", "#3f9e4d", sx * 4.6, 2.3, -4.6, 2.1, 2.1, 2.1);
      part(world, "box", "#a06a3a", sx * 3.4, 0.42, -2.6, 0.85, 0.85, 0.85, 0, sx * 18, 0);
      part(world, "cap", "#c9b183", sx * 2.7, 0.32, 1.9, 0.55, 1.15, 0.55, 90, 0, sx * 24);
    }
  return world;
}
