/* Model đạo cụ oil-tank dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#d8d2c4",x,1.7,z,2.6,3.4,2.6);part(p,"cyl","#b8b0a0",x,3.55,z,2.8,0.3,2.8);part(p,"cyl","#8a94a3",x+1.6,2.4,z,0.32,2.2,0.32,0,0,36);
}
