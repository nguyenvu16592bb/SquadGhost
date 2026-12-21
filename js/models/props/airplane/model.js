/* Model đạo cụ airplane dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  const g=p.createChild("Airplane");g.transform.setPosition(x,1.1,z);g.transform.setRotation(0,ry,0);part(g,"cap","#eef4fa",0,0,0,1.15,6.4,1.15,90,0,0);part(g,"box","#c9d4e2",0,0.1,0.4,6.8,0.16,1.5);part(g,"box","#2f7fc4",0,0.75,-2.9,0.16,1.5,1.1);
}
