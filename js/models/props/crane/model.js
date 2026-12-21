/* Model đạo cụ crane dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#e0a52a",x,3.4,z,0.5,6.8,0.5);part(p,"box","#e0a52a",x+2.2,6.6,z,5.4,0.45,0.45);part(p,"cyl","#3d4654",x+4.4,5.2,z,0.07,2.6,0.07);part(p,"box","#2f7fc4",x+4.4,3.6,z,2.4,1.2,1.2);
}
