/* Model đạo cụ pyramid dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cone","#e8d49a",x,2.6,z,7.2,5.2,7.2,0,ry+45,0);part(p,"box","#c9a86a",x,0.8,z+3.2,1.3,1.6,0.5,0,ry,0);
}
