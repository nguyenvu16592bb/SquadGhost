/* Model đạo cụ fountain dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#a9b2ba",x,0.45,z,3.4,0.9,3.4);part(p,"cyl","#7fd4ff",x,0.95,z,3.0,0.18,3.0,0,0,0,"#7fd4ff");part(p,"cyl","#c9d4e2",x,1.5,z,0.35,1.6,0.35);part(p,"sph","#aee6ff",x,2.55,z,0.85,0.85,0.85,0,0,0,"#aee6ff");
}
