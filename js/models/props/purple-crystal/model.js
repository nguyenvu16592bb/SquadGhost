/* Model đạo cụ purple-crystal dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  for(let i=0;i<4;i++)part(p,"cone","#c77dff",x-0.7+i*0.45,0.9+(i%2)*0.5,z,0.55,1.9+(i%2),0.55,0,0,-14+i*9,"#c77dff");
}
