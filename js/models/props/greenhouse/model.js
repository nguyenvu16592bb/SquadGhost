/* Model đạo cụ greenhouse dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#bfe6d8",x,1.6,z,4.4,3.2,3.4,0,ry,0);part(p,"cone","#9ad8c8",x,3.9,z,5.2,1.6,4.2,0,ry+45,0);for(let i=0;i<4;i++)part(p,"cyl","#37c978",x-1.5+i,0.55,z+1.9,0.55,1.1,0.55);
}
