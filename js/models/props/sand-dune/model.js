/* Model đạo cụ sand-dune dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"sph","#eed49b",x,0.1,z,5.5,1.5,3.6);part(p,"sph","#e8d49a",x+1.8,0.05,z+1.0,3.6,1.1,2.6);
}
