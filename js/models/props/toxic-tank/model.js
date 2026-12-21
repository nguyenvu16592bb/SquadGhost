/* Model đạo cụ toxic-tank dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#37e08a",x,1.4,z,2.0,2.8,2.0,0,0,0,"#37e08a");part(p,"cyl","#3d4654",x,2.95,z,2.2,0.3,2.2);part(p,"cyl","#9aa7b5",x+1.3,2.2,z,0.35,1.8,0.35,0,0,38);
}
