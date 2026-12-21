/* Model đạo cụ barn dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#b84a3a",x,1.6,z,4.6,3.2,3.6,0,ry,0);part(p,"cone","#6a4a3a",x,4.1,z,5.6,1.9,4.6,0,ry+45,0);part(p,"box","#f5f0e2",x,1.35,z+1.83,1.5,2.2,0.08,0,ry,0);
}
