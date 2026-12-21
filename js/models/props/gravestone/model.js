/* Model đạo cụ gravestone dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#a9b2ba",x,0.65,z,0.85,1.3,0.18,0,ry,4);part(p,"cyl","#a9b2ba",x,1.3,z,0.85,0.18,0.85,90,ry,0);
}
