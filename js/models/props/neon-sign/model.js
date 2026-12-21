/* Model đạo cụ neon-sign dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#2c3444",x,2.2,z,2.6,4.4,2.2,0,ry,0);part(p,"box","#ff4d9d",x,3.2,z+1.13,0.5,2.2,0.08,0,ry,0,"#ff4d9d");part(p,"box","#19d3ff",x-0.7,1.6,z+1.13,1.1,0.4,0.08,0,ry,0,"#19d3ff");for(let i=0;i<4;i++)part(p,"box","#ffe9a8",x-0.8+(i%2)*1.6,1.2+Math.floor(i/2)*1.8,z+1.12,0.7,0.9,0.06,0,ry,0,"#ffe9a8");
}
