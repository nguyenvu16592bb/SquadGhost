/* Model đạo cụ lava-rock dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"sphLow","#4a3530",x,0.7,z,2.2,1.5,1.9);part(p,"box","#ff7a1a",x+0.4,1.15,z+0.6,0.9,0.22,0.14,0,ry,24,"#ff7a1a");
}
