/* Helper chung model vũ khí: sao cấp + phụ kiện mod gắn theo khe. */
export function addLevelStars(part, g, lv) {
  for (let i = 0; i < Math.min(lv - 1, 4); i++)
    part(g, "sphLow", "#ffd94d", 0.1, 0.16, -0.05 + i * 0.14, 0.07, 0.07, 0.07, 0, 0, 0, "#ffd94d");
}
export function addModSlotParts(part, gunEntity, w, eq, star) {
  if (eq.scope) part(gunEntity, "cyl", "#23272e", 0, 0.22, w.len * 0.35, 0.11, 0.34, 0.11, 90, 0, 0);
  if (eq.barrel) part(gunEntity, "cyl", "#8a94a3", 0, 0.02, w.len * 0.95, 0.09, 0.4, 0.09, 90, 0, 0);
  if (eq.mag) part(gunEntity, "box", "#3d4654", 0, -0.3, w.len * 0.25, 0.12, 0.42, 0.18, 12, 0, 0);
  if (eq.stock) part(gunEntity, "box", "#6a5a44", 0, -0.05, -0.32, 0.13, 0.24, 0.5);
  if (eq.grip) part(gunEntity, "box", "#23272e", 0, -0.26, w.len * 0.55, 0.1, 0.3, 0.12, -14, 0, 0);
  if (eq.core) part(gunEntity, "sphLow", "#19d3ff", 0.14, 0.1, w.len * 0.2, 0.16, 0.16, 0.16, 0, 0, 0, "#19d3ff");
  if (star > 0) part(gunEntity, "torus", "#ffd94d", 0, 0, w.len * 0.7, 0.34, 0.34, 0.34, 0, 0, 0, "#ffd94d");
}
