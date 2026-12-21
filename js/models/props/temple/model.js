/* Model đạo cụ temple dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#e8dcc8",x,1.4,z,4.6,2.8,3.4,0,ry,0);part(p,"cone","#3d4a63",x,3.6,z,5.6,1.7,4.4,0,ry+45,0);part(p,"box","#e04a3a",x,1.3,z+1.73,0.9,1.9,0.08,0,ry,0);
}
