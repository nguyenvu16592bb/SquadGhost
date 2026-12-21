/* Model đạo cụ space-portal dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"torus","#19d3ff",x,2.2,z,3.4,3.4,3.4,0,ry,0,"#19d3ff");part(p,"cyl","#aee6ff",x,2.2,z,2.9,0.1,2.9,90,ry,0,"#aee6ff");part(p,"box","#4a5566",x,0.4,z,3.8,0.8,1.2,0,ry,0);
}
