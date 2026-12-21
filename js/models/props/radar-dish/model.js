/* Model đạo cụ radar-dish dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#8a94a3",x,1.4,z,0.35,2.8,0.35);part(p,"sph","#eef4fa",x,3.4,z,2.6,2.6,0.7,-38,ry,0);part(p,"cyl","#3d4654",x,3.7,z+0.7,0.09,1.3,0.09,58,ry,0);
}
