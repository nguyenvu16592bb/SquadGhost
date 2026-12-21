/* Model đạo cụ ferris dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"torus","#ff4d9d",x,3.6,z,6.4,6.4,6.4,0,ry,0,"#ff4d9d");for(let i=0;i<8;i++){const a=i/8*Math.PI*2;part(p,"box","#ffd94d",x+Math.cos(a)*3.2,3.6+Math.sin(a)*3.2,z,0.65,0.65,0.65,0,ry,0,"#ffd94d");}for(const sx of[-1,1])part(p,"cyl","#8a94a3",x+sx*1.6,1.8,z,0.18,3.8,0.18,0,0,sx*24);
}
