/* Model đạo cụ colosseum dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#d8cbb0",x,2.2,z,7.5,4.4,1.4,0,ry,0);for(let i=0;i<4;i++)part(p,"box","#8a7a5d",x-2.7+i*1.8,1.5,z+0.73,1.1,2.6,0.08,0,ry,0);part(p,"box","#c9bda0",x,4.7,z,7.9,0.6,1.7,0,ry,0);
}
