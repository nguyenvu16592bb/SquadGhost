/* Model đạo cụ solar-panel dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#2a4a7a",x,1.0,z,3.2,0.14,2.2,-24,ry,0);part(p,"cyl","#8a94a3",x,0.45,z,0.18,0.9,0.18);
}
