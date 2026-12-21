/* Model đạo cụ wall dựng code riêng. */
export function buildPropModel(p, color, roofCol, helpers) {
  const { part, rand } = helpers;
  // tường thành phía bắc z=-15, lỗ vỡ ở giữa nơi quái tràn vào (ảnh 1)
  for (const sx of [-1, 1]) {
    const w = p.createChild("Wall"); w.transform.setPosition(sx * 10.5, 0, -15);
    part(w, "box", color, 0, 1.9, 0, 13, 3.8, 1.6);
    for (let i = 0; i < 7; i++) part(w, "box", color, -5.7 + i * 1.9, 4.15, 0, 1.0, 0.75, 1.7);
    part(w, "box", "#00000022", 0, 0, 0, 0.01, 0.01, 0.01);
    const tw = p.createChild("Tower"); tw.transform.setPosition(sx * 15.5, 0, -15);
    part(tw, "box", color, 0, 2.6, 0, 3.2, 5.2, 3.2);
    part(tw, "cone", roofCol, 0, 6.1, 0, 4.4, 1.9, 4.4, 0, 45, 0);
    part(tw, "box", "#3a2c1c", 0, 4.4, 1.62, 0.7, 0.9, 0.08);
  }
  for (let i = 0; i < 16; i++) part(p, "box", color, rand(-4.2, 4.2), rand(0.15, 0.6), -15 + rand(-1.6, 2.2), rand(0.5, 1.3), rand(0.3, 0.8), rand(0.5, 1.1), rand(0, 50), rand(0, 90), rand(0, 30)); // đá vỡ ở lỗ thủng
  part(p, "box", color, -4.6, 1.2, -15, 1.6, 2.4, 1.6, 0, 0, 9);
  part(p, "box", color, 4.6, 1.0, -15, 1.6, 2.0, 1.6, 0, 0, -12);
}
