/* Model đạo cụ car dựng code riêng theo ảnh area. */
export function buildPropModel(p, x, z, ry, helpers) {
  const { part, rand, G } = helpers;
  const g=p.createChild("Car");g.transform.setPosition(x,0,z);g.transform.setRotation(0,ry,0);part(g,"box","#7ab8d8",0,0.55,0,1.8,0.62,4.0);part(g,"box","#5d94b8",0,1.05,-0.2,1.6,0.55,2.0);for(const sx of[-1,1])for(const sz of[-1,1])part(g,"cyl","#1c2026",sx*0.85,0.34,sz*1.35,0.68,0.24,0.68,0,0,90);
}
