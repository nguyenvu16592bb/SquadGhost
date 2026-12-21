/* Model đạo cụ cable-car dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  part(p,"cyl","#8a94a3",x,2.6,z,0.22,5.2,0.22);part(p,"box","#3d4654",x,5.35,z,6.5,0.14,0.14,0,ry,0);part(p,"box","#e04a3a",x+1.8,4.15,z,1.5,1.6,1.4,0,ry,0);part(p,"box","#aee6ff",x+1.8,4.45,z+0.73,1.2,0.7,0.06,0,ry,0,"#aee6ff");
}
