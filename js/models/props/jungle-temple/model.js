/* Model đạo cụ jungle-temple dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#a89a7a",x,1.0,z,5.2,2.0,4.2,0,ry,0);part(p,"box","#b8aa8a",x,2.5,z,3.8,1.2,3.2,0,ry,0);part(p,"box","#c9bda0",x,3.6,z,2.4,1.1,2.2,0,ry,0);for(let i=0;i<5;i++)part(p,"box","#8a7a5d",x-1.6+i*0.8,0.5,z+2.4,0.75,1.0,0.9);
}
