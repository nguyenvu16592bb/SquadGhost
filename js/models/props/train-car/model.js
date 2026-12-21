/* Model đạo cụ train-car dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#c45a4a",x,1.55,z,3.0,2.5,7.5,0,ry,0);part(p,"box","#8a3a32",x,2.95,z,3.2,0.35,7.7,0,ry,0);for(let i=0;i<4;i++)part(p,"box","#ffe9a8",x+1.52,1.9,z-2.7+i*1.8,0.06,0.8,1.1,0,ry,0,"#ffe9a8");
}
