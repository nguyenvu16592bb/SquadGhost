/* Model đạo cụ haunted-house dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#5d6470",x,2.0,z,4.4,4.0,3.6,0,ry,0);part(p,"cone","#2c313a",x,5.0,z,5.4,2.2,4.6,0,ry+45,0);for(let i=0;i<4;i++)part(p,"box","#ffe9a8",x-1.4+(i%2)*2.8,1.4+Math.floor(i/2)*1.9,z+1.83,0.75,1.0,0.06,0,ry,0,"#ffe9a8");
}
