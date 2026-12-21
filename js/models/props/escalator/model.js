/* Model đạo cụ escalator dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#9aa7b5",x,1.0,z,2.2,0.35,5.2,-26,ry,0);for(const sx of[-1,1])part(p,"box","#c9d4e2",x+sx*1.15,1.25,z,0.14,0.7,5.2,-26,ry,0);
}
