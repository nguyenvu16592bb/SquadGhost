/* Model đạo cụ market-stall dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#8a5a33",x,0.6,z,3.2,1.2,1.6,0,ry,0);part(p,"box","#e04a6a",x,2.1,z,3.8,0.18,2.3,10,ry,0);for(const sx of[-1,1])part(p,"cyl","#6b4a2a",x+sx*1.6,1.05,z,0.13,2.1,0.13);for(let i=0;i<4;i++)part(p,"sphLow","#ffd94d",x-1.1+i*0.72,1.85,z+1.05,0.2,0.2,0.2,0,0,0,"#ffd94d");
}
