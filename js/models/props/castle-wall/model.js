/* Model đạo cụ castle-wall dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#c9c0aa",x,2.1,z,7.5,4.2,1.2,0,ry,0);for(let i=0;i<5;i++)part(p,"box","#c9c0aa",x-3+i*1.5,4.55,z,1.0,0.8,1.2,0,ry,0);part(p,"box","#8a7a5d",x,1.15,z+0.63,1.5,2.3,0.08,0,ry,0);
}
