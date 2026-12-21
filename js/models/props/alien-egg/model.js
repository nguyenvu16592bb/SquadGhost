/* Model đạo cụ alien-egg dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  for(let i=0;i<5;i++)part(p,"sph",i%2?"#e88ab0":"#c86a8a",x-1.1+i*0.55,0.62,z+(i%3)*0.45,0.72,1.05,0.72,0,0,-10+i*5,"#ff4d9d");
}
