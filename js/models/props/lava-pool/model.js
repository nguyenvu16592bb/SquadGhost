/* Model đạo cụ lava-pool dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  const g=part(p,"cyl","#ff7a1a",x,0.09,z,4.6,0.18,3.4,0,ry,0,"#ff7a1a");part(p,"cyl","#ffd94d",x+0.6,0.14,z+0.3,2.6,0.16,1.9,0,ry,0,"#ffd94d");return g;
}
