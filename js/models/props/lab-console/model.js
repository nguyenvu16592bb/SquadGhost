/* Model đạo cụ lab-console dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"box","#d8e2ec",x,0.75,z,2.6,1.5,1.1,0,ry,0);part(p,"box","#19d3ff",x,1.65,z+0.2,2.2,0.8,0.08,-18,ry,0,"#19d3ff");
}
