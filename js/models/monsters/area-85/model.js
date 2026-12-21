/* Model quái MỚI Area 85-1 (Hội chợ đêm hề nhện) dựng code riêng theo ảnh — Hề nhện hội chợ / Quái đu quay đêm / Boss Hề Nhện Chúa. Không dùng model cũ. */
export const MODEL_VARIANT = { areaId: "85-1", theme: "nightcarnival", label: "Hội chợ đêm hề nhện",
  skin: "#f0d8e8", accent: "#ff4d6d", accessory: "clownspider" };
export function buildMonsterModel(parent, kind, helpers) {
  const { part, rand } = helpers;
  const e = parent.createChild("Monster_85-1_" + kind);
  const body = e.createChild("Body");
  const boss = kind.endsWith("Boss") || kind.endsWith("Raid");
  const brute = kind.endsWith("Brute");
  const skin = MODEL_VARIANT.skin, accent = MODEL_VARIANT.accent;
  const hipY = 0.62;
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = body.createChild("Leg"); leg.transform.setPosition(sx * 0.22, hipY, 0);
    part(leg, "cap", skin, 0, -hipY / 2, 0, brute ? 0.38 : 0.3, hipY * 0.85, brute ? 0.38 : 0.3);
    part(leg, "box", skin, 0, -hipY + 0.05, 0.1, 0.26, 0.1, 0.38);
    legs.push(leg);
  }
  part(body, "sph", skin, 0, hipY + 0.38, 0, brute ? 0.98 : 0.8, 0.9, 0.72);
  part(body, "torus", accent, 0, hipY + 0.16, 0, 0.78, 0.78, 0.78, 90, 0, 0, accent);
  const arms = [];
  for (const sx of [-1, 1]) {
    const arm = body.createChild("Arm"); arm.transform.setPosition(sx * 0.48, hipY + 0.66, 0);
    part(arm, "cap", skin, sx * 0.1, -0.36, 0, brute ? 0.34 : 0.26, 0.76, brute ? 0.34 : 0.26, 0, 0, sx * 16);
    part(arm, "torus", accent, sx * 0.16, -0.66, 0, 0.32, 0.32, 0.32, 90, 0, sx * 16, accent);
    for (let f = 0; f < 4; f++) part(arm, "cap", skin, sx * 0.18 + (f - 1.5) * 0.07, -0.82, 0.05, 0.07, 0.24, 0.07, 18, 0, (f - 1.5) * 10);
    arms.push(arm);
  }
  const head = body.createChild("Head"); head.transform.setPosition(0, hipY + 1.14, 0.05);
  part(head, "sph", skin, 0, 0, 0, 1.02, 0.96, 0.92);
  for (const sx of [-1, 1]) {
    part(head, "sph", "#ffffff", sx * 0.24, 0.14, 0.44, 0.32, 0.36, 0.2);
    part(head, "sphLow", boss ? "#ff3b30" : "#1a1a1a", sx * 0.24, 0.12, 0.56, 0.13, 0.15, 0.08, 0, 0, 0, boss ? "#ff3b30" : null);
    part(head, "box", "#3a2a1c", sx * 0.25, 0.38, 0.48, 0.3, 0.06, 0.05, 0, 0, sx * (boss ? -28 : 10));
  }
  part(head, "box", "#5e1a14", 0, -0.34, 0.44, 0.58, 0.28, 0.2, 6, 0, 0);
  for (let i = 0; i < 6; i++) part(head, "box", "#ffffff", -0.22 + i * 0.09, -0.25, 0.55, 0.08, 0.1, 0.04);
  part(body,"sph",skin,0,hipY+0.3,-0.2,1.2,0.95,1.3);for(const sx of[-1,1])for(let i=0;i<4;i++)part(body,"cap","#7a4a6a",sx*0.78,hipY-0.2,-0.55+i*0.36,0.12,1.1,0.12,0,0,sx*50);part(head,"sph","#ffffff",0,0.08,0.2,0.98,0.98,0.88);part(head,"sphLow","#ff3b30",0,-0.02,0.66,0.26,0.26,0.18,0,0,0,"#ff3b30");for(const sx of[-1,1])part(head,"sph",accent,sx*0.52,0.36,0,0.44,0.44,0.44,0,0,0,accent);
  if (boss) { part(head, "torus", accent, 0, 0.72, 0, 0.72, 0.72, 0.72, 90, 0, 0, accent);
    for (const sx of [-1, 1]) part(body, "box", accent, sx * 0.58, hipY + 0.82, 0, 0.4, 0.3, 0.5, 0, 0, sx * 10, accent); }
  const scale = boss ? 2.35 : brute ? 1.32 : 1.05;
  e.transform.setScale(scale, scale, scale);
  return { entity: e, body, head, legs, arms, scale, boss, variant: MODEL_VARIANT.label, areaId: "85-1" };
}
