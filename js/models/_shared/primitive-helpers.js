/* Helper primitive dùng chung (core): tạo một part Galacean từ deps của engine chính.
   Model quái từng area (js/models/monsters/area-<x>/) gọi helpers.part, không tự giữ engine. */
export function makePart(deps, parent, kind, color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, emissive = null) {
  const { G, mesh, mat, unlit, hexRGB, shadows } = deps;
  const e = parent.createChild("p");
  const r = e.addComponent(G.MeshRenderer);
  r.mesh = mesh(kind);
  r.setMaterial(emissive === "unlit" ? unlit(...hexRGB(color)) : mat(color, 0.85, emissive));
  r.castShadows = shadows(); r.receiveShadows = true;
  e.transform.setPosition(x, y, z); e.transform.setRotation(rx, ry, rz); e.transform.setScale(sx, sy, sz);
  return e;
}
