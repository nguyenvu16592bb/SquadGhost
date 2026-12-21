/* Model đạo cụ alien-tank dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#9ad8e8",x,1.5,z,1.5,3.0,1.5);part(p,"cyl","#37e08a",x,1.4,z,1.15,2.3,1.15,0,0,0,"#37e08a");part(p,"sph","#b8e0c8",x,1.7,z,0.7,0.95,0.7);part(p,"cyl","#3d4654",x,3.15,z,1.7,0.3,1.7);
}
