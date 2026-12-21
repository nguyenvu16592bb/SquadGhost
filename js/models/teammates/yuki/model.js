/* Model đồng đội YUKI — Hỗ trợ dựng code riêng; chỉ số ở js/data/teammates.js. */
export const TEAMMATE_MODEL = { id: "yuki", name: "YUKI — Hỗ trợ", armor: "#2c4a3d", accent: "#37e08a" };
export function buildTeammateModel(parent, opts, helpers) {
  const { part, clamp, G } = helpers;
  const e = parent.createChild("Soldier");
  const body = e.createChild("Body");
  const ag = TEAMMATE_MODEL, sk = helpers.skins[clamp(opts.skin ?? 0, 0, helpers.skins.length - 1)];
  const accCol = sk.accent || ag.accent;
  const armorCol = sk.armor || (opts.armor ? "#1d3a4a" : ag.armor);
  // chân + giày
  const legL = body.createChild("LegL"); legL.transform.setPosition(-0.16, 0.52, 0);
  part(legL, "box", "#1c2026", 0, -0.24, 0, 0.24, 0.48, 0.27);
  part(legL, "sphLow", "#31363f", 0, -0.28, 0.15, 0.24, 0.2, 0.1); // giáp gối
  part(legL, "box", "#11141a", 0, -0.5, 0.05, 0.26, 0.13, 0.38);
  const legR = body.createChild("LegR"); legR.transform.setPosition(0.16, 0.52, 0);
  part(legR, "box", "#1c2026", 0, -0.24, 0, 0.24, 0.48, 0.27);
  part(legR, "sphLow", "#31363f", 0, -0.28, 0.15, 0.24, 0.2, 0.1);
  part(legR, "box", "#11141a", 0, -0.5, 0.05, 0.26, 0.13, 0.38);
  // thân giáp + đèn cyan
  part(body, "box", armorCol, 0, 0.85, 0, 0.62, 0.66, 0.42);
  part(body, "box", "#31363f", 0, 0.98, 0.22, 0.5, 0.4, 0.06);
  part(body, "box", accCol, 0, 0.92, 0.26, 0.05, 0.42, 0.03, 0, 0, 0, accCol);
  for (const sx of [-1, 1]) {
    part(body, "sphLow", accCol, sx * 0.17, 1.1, 0.25, 0.11, 0.11, 0.06, 0, 0, 0, accCol);
    part(body, "sphLow", accCol, sx * 0.2, 0.68, 0.25, 0.1, 0.1, 0.06, 0, 0, 0, accCol);
    part(body, "box", "#31363f", sx * 0.42, 1.12, 0, 0.3, 0.22, 0.36); // giáp vai
    part(body, "box", "#1c2026", sx * 0.36, 0.62, 0, 0.16, 0.3, 0.3); // túi hông
  }
  // ba lô + vòng đèn sau
  part(body, "box", "#1c2026", 0, 0.92, -0.32, 0.52, 0.62, 0.22);
  part(body, "torus", accCol, 0, 0.95, -0.45, 0.42, 0.42, 0.42, 0, 0, 0, accCol);
  // tay: tay phải cầm súng chĩa trước, tay trái đỡ
  const armR = body.createChild("ArmR"); armR.transform.setPosition(0.42, 1.08, 0);
  part(armR, "box", armorCol, 0.02, -0.1, 0.16, 0.2, 0.2, 0.5, 65, 0, 0);
  part(armR, "sphLow", accCol, 0.13, 0.02, 0.02, 0.1, 0.1, 0.1, 0, 0, 0, accCol);
  const handR = armR.createChild("HandR"); handR.transform.setPosition(0, -0.14, 0.42);
  part(handR, "sphLow", "#15181d", 0, 0, 0, 0.19, 0.19, 0.19);
  const armL = body.createChild("ArmL"); armL.transform.setPosition(-0.42, 1.08, 0);
  part(armL, "box", armorCol, 0.1, -0.12, 0.2, 0.2, 0.2, 0.48, 65, -25, 0);
  part(armL, "sphLow", "#15181d", 0.28, -0.16, 0.42, 0.18, 0.18, 0.18);
  // đầu + mũ lớn
  const head = body.createChild("Head"); head.transform.setPosition(0, 1.52, 0);
  part(head, "sph", "#f2c9a4", 0, -0.06, 0.04, 0.62, 0.58, 0.56); // mặt
  part(head, "sph", "#20242c", 0, 0.14, -0.05, 0.92, 0.82, 0.92); // mũ
  part(head, "box", "#20242c", 0, -0.2, -0.18, 0.8, 0.42, 0.5); // vành sau mũ
  for (const sx of [-1, 1]) {
    part(head, "cyl", accCol, sx * 0.3, 0.34, 0.34, 0.17, 0.08, 0.17, 90, 0, 0, accCol); // đèn mũ
    part(head, "torus", accCol, sx * 0.45, -0.02, 0, 0.3, 0.3, 0.3, 0, 90, 0, accCol); // tai nghe
    part(head, "sphLow", "#26221f", sx * 0.15, -0.04, 0.33, 0.11, 0.16, 0.05); // mắt anime
    part(head, "sphLow", "#ffffff", sx * 0.15, 0.0, 0.36, 0.045, 0.045, 0.03, 0, 0, 0, "unlit");
    part(head, "box", "#1a1a1a", sx * 0.16, 0.1, 0.34, 0.16, 0.035, 0.03, 0, 0, sx * -12); // lông mày
  }
  part(head, "box", "#1a1a1a", 0, 0.16, 0.3, 0.5, 0.16, 0.14); // tóc mái
  part(head, "box", "#8a5a44", 0, -0.26, 0.32, 0.12, 0.03, 0.03); // miệng
  part(head, "torus", accCol, 0, 0.16, -0.06, 0.94, 0.94, 0.94, 78, 0, 0, accCol); // viền đèn mũ thấy từ sau
  part(head, "sphLow", accCol, 0, 0.3, -0.44, 0.14, 0.14, 0.08, 0, 0, 0, accCol);
  // vòng tròn dưới chân
  const ring = part(e, "torus", opts.ring || "#2f9df0", 0, 0.06, 0, 1.15, 1.15, 1.15, 90, 0, 0, opts.ring || "#2f9df0");
  ring.getComponent(G.MeshRenderer).castShadows = false;
  const gun = helpers.buildWeapon(handR, opts.weapon || "pistol", opts.weaponLv || 1);
  if (opts.gear && helpers.buildGear) for (const gid of opts.gear) helpers.buildGear(body, gid);
  part(body,"box","#ffffff",0,0.98,0.3,0.42,0.14,0.06,0,0,0,"#ffffff");part(body,"box","#ffffff",0,0.98,0.3,0.14,0.42,0.06,0,0,0,"#ffffff");part(head,"torus",accCol,0,0.66,0,0.62,0.62,0.62,90,0,0,accCol); // chữ thập hồi máu
  return { entity: e, body, head, legL, legR, armR, armL, handR, gun, ring, teammateId: "yuki" };
}
