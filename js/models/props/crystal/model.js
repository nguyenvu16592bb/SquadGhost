/* Model đạo cụ crystal dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  for(let i=0;i<5;i++)part(p,"cone",i%2?"#7fd4ff":"#c77dff",x-0.9+i*0.45,1.0+(i%3)*0.45,z,0.6,2.2+(i%3)*0.7,0.6,0,0,-15+i*7,i%2?"#7fd4ff":"#c77dff");
}
