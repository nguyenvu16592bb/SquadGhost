/* Model đạo cụ windmill dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#e8dcc8",x,2.2,z,2.2,4.4,2.2,0,ry,0);part(p,"cone","#8a5a33",x,5.0,z,3.0,1.6,3.0,0,ry+45,0);for(let i=0;i<4;i++){const a=i*Math.PI/2+0.6;part(p,"box","#f5f0e2",x+Math.cos(a)*1.55,4.3+Math.sin(a)*1.55,z+1.25,0.55,2.4,0.08,0,ry,-a*57.3);}
}
