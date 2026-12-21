/* Model đạo cụ coral dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  for(let i=0;i<5;i++)part(p,"cone",i%2?"#ff9ec4":"#ff7a6a",x-0.8+i*0.4,0.65,z+(i%3)*0.3,0.42,1.4,0.42,0,0,-16+i*8);part(p,"sph","#37c978",x+0.9,0.35,z,0.8,0.55,0.8);
}
