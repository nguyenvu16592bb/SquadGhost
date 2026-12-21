/* Model đạo cụ sakura-tree dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#6b4a2a",x,0.9,z,0.4,1.8,0.4);part(p,"sph","#ffb8d8",x,2.6,z,2.5,2.0,2.5);part(p,"sph","#ff9ec4",x+0.8,2.1,z+0.4,1.7,1.4,1.7);part(p,"sph","#ffd8ec",x-0.8,2.2,z-0.3,1.6,1.3,1.6);
}
