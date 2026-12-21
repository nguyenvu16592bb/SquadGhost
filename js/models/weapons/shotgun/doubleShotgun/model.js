/* Model vũ khí Shotgun đôi nòng (doubleShotgun, nhóm shotgun) dựng code riêng; chỉ số ở js/data/weapons.js. */
import { addLevelStars, addModSlotParts } from "../../../_shared/weapon-helpers.js";
export const WEAPON_MODEL = { id: "doubleShotgun", group: "shotgun", name: "Shotgun đôi nòng" };
export function buildWeaponModel(parent, lv, helpers) {
  const { part } = helpers;
  const weapon = "doubleShotgun";
  const WEAPONS = { doubleShotgun: helpers.weaponData, pistol: helpers.pistolData };
  const w = WEAPONS[weapon] || WEAPONS.pistol;
  const g = parent.createChild("Weapon_" + weapon);
  const dark = "#23272e", wood = "#8a5a33", steel = "#c8d2de", acc = w.color;
  const L = w.len;
  let spin = null;
  if (w.g === "melee") {
    part(g, "cyl", wood, 0, -0.05, 0.02, 0.09, 0.34, 0.09, 90, 0, 0); // cán
    if (weapon === "axe") {
      part(g, "cyl", wood, 0, 0.02, 0.42 * L, 0.08, 0.85 * L, 0.08, 90, 0, 0);
      part(g, "box", steel, 0, 0.2, 0.78 * L, 0.06, 0.42, 0.34, -18, 0, 0);
      part(g, "box", acc, 0, 0.2, 0.94 * L, 0.05, 0.46, 0.1, -18, 0, 0, acc);
    } else if (weapon === "hammer") {
      part(g, "cyl", wood, 0, 0.02, 0.45 * L, 0.09, 0.9 * L, 0.09, 90, 0, 0);
      part(g, "box", "#5a6472", 0, 0.05, 0.88 * L, 0.34, 0.34, 0.4);
      part(g, "box", acc, 0, 0.05, 1.06 * L, 0.38, 0.38, 0.08, 0, 0, 0, acc);
    } else if (weapon === "spear") {
      part(g, "cyl", wood, 0, 0.02, 0.62 * L, 0.07, 1.35 * L, 0.07, 90, 0, 0);
      part(g, "cone", steel, 0, 0.02, 1.42 * L, 0.16, 0.42, 0.16, 90, 0, 0);
      part(g, "box", "#c0392b", 0, -0.12, 1.18 * L, 0.05, 0.3, 0.12, 12, 0, 0);
    } else { // dao / kiếm / katana: lưỡi phẳng chĩa trước, hơi chếch lên
      const bw = weapon === "dagger" ? 0.11 : 0.15;
      part(g, "box", steel, 0, 0.1, 0.52 * L, 0.035, bw, 0.95 * L, -7, 0, 0);
      part(g, "cone", steel, 0, 0.16, 1.08 * L, bw, 0.3, 0.04, 90, 0, 0);
      part(g, "box", acc, 0, 0.02, 0.16, 0.2, 0.05, 0.08); // chắn tay
      if (weapon === "katana") part(g, "box", "#2c2f36", 0, -0.05, -0.06, 0.1, 0.12, 0.3, 90, 0, 0);
    }
  } else if (weapon === "bow") {
    part(g, "torus", wood, 0, 0.05, 0.32, 1.15, 1.15, 1.15, 0, 90, 0);
    part(g, "box", "#eeeeee", 0, 0.05, 0.32, 0.02, 1.05, 0.02);
    part(g, "cyl", wood, 0, 0.05, 0.45, 0.035, 0.85, 0.035, 90, 0, 0);
    part(g, "cone", steel, 0, 0.05, 0.92, 0.09, 0.18, 0.09, 90, 0, 0);
  } else if (weapon === "crossbow") {
    part(g, "box", wood, 0, 0, 0.3, 0.13, 0.15, 0.85 * L);
    part(g, "torus", dark, 0, 0.02, 0.62 * L, 0.95, 0.95, 0.95, 90, 0, 0);
    part(g, "cyl", steel, 0, 0.1, 0.5, 0.035, 0.8, 0.035, 90, 0, 0);
    part(g, "box", dark, 0, -0.18, 0.05, 0.11, 0.26, 0.14, 16, 0, 0);
  } else if (weapon === "rocket" || weapon === "grenadeLauncher") {
    part(g, "cyl", dark, 0, 0.16, 0.4 * L, 0.3, 1.05 * L, 0.3, 90, 0, 0);
    part(g, "cyl", acc, 0, 0.16, 0.92 * L, 0.34, 0.18, 0.34, 90, 0, 0, acc);
    part(g, "cone", acc, 0, 0.16, 1.05 * L, 0.2, 0.34, 0.2, 90, 0, 0);
    part(g, "box", dark, 0, -0.12, 0.25, 0.11, 0.3, 0.14, 14, 0, 0);
    if (weapon === "grenadeLauncher") part(g, "cyl", "#5a6472", 0, -0.08, 0.55, 0.3, 0.22, 0.3, 0, 0, 90);
  } else if (weapon === "flamethrower" || weapon === "frostGun") {
    part(g, "cap", acc, 0, 0.02, 0.05, 0.34, 0.55, 0.34, 90, 0, 0, acc); // bình nhiên liệu
    part(g, "cyl", dark, 0, 0.1, 0.52 * L, 0.13, 0.7 * L, 0.13, 90, 0, 0);
    part(g, "cone", acc, 0, 0.1, 0.92 * L, 0.24, 0.3, 0.24, 90, 0, 0, acc);
    part(g, "box", dark, 0, -0.18, 0.1, 0.11, 0.26, 0.14, 16, 0, 0);
  } else if (weapon === "sonicGun") {
    part(g, "box", dark, 0, 0.02, 0.25, 0.24, 0.3, 0.6 * L);
    part(g, "cone", acc, 0, 0.05, 0.72 * L, 0.52, 0.45, 0.52, 90, 0, 0, acc);
    part(g, "torus", acc, 0, 0.05, 0.92 * L, 0.55, 0.55, 0.55, 0, 0, 0, acc);
    part(g, "box", dark, 0, -0.2, 0.05, 0.11, 0.26, 0.14, 16, 0, 0);
  } else { // súng các loại: thân + nòng + băng đạn + ngắm, biến thể theo loại
    const bodyL = 0.62 * L;
    part(g, "box", dark, 0, 0, 0.24 * L, 0.14, 0.2, bodyL);
    part(g, "box", acc, 0, 0.09, 0.24 * L, 0.15, 0.06, bodyL * 0.8, 0, 0, 0, acc);
    part(g, "box", "#15181d", 0, -0.17, -0.02, 0.11, 0.26, 0.15, 18, 0, 0); // tay cầm
    if (weapon === "minigun") {
      spin = g.createChild("Barrels"); spin.transform.setPosition(0, 0.02, 0.72 * L);
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; part(spin, "cyl", "#3d4654", Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.16, 0.07, 0.5, 0.07, 90, 0, 0); }
      part(g, "box", dark, 0, -0.3, 0.2, 0.3, 0.3, 0.42); // hộp đạn lớn
    } else if (weapon === "doubleShotgun") {
      for (const sx of [-1, 1]) part(g, "cyl", "#3d4654", sx * 0.08, 0.03, 0.72 * L, 0.11, 0.62 * L, 0.11, 90, 0, 0);
      part(g, "box", wood, 0, -0.08, 0.5 * L, 0.2, 0.13, 0.4);
    } else {
      const barrelR = w.g === "shotgun" ? 0.13 : w.g === "long" ? 0.07 : 0.09;
      part(g, "cyl", "#3d4654", 0, 0.03, 0.72 * L, barrelR, 0.55 * L, barrelR, 90, 0, 0);
      if (weapon === "silenced") part(g, "cyl", "#15181d", 0, 0.03, 1.0 * L, 0.13, 0.34, 0.13, 90, 0, 0);
      if (w.g === "shotgun") part(g, "box", wood, 0, -0.09, 0.55 * L, 0.16, 0.14, 0.36); // ốp bơm đạn
    }
    if (w.g !== "pistol" && weapon !== "minigun")
      part(g, "box", weapon === "drumShotgun" ? dark : "#e07b2a", 0, -0.24, 0.3 * L, 0.11, 0.34, 0.15, 12, 0, 0); // băng đạn
    if (weapon === "drumShotgun") part(g, "cyl", dark, 0, -0.26, 0.3 * L, 0.36, 0.16, 0.36, 0, 0, 90);
    if (weapon === "revolver") part(g, "cyl", acc, 0, -0.02, 0.18, 0.2, 0.14, 0.2, 0, 0, 90, acc); // ổ quay
    if (weapon === "dualPistol") { const g2 = helpers.buildWeapon(parent, "pistol", lv); g2.entity.transform.setPosition(-0.72, -0.02, 0.06); g.dual = g2.entity; }
    if (w.g === "long" || weapon === "assault" || weapon === "pulseRifle") {
      part(g, "cyl", dark, 0, 0.2, 0.32 * L, 0.09, 0.34, 0.09, 90, 0, 0); // ống ngắm
      part(g, "sphLow", acc, 0, 0.2, 0.5 * L, 0.07, 0.07, 0.04, 0, 0, 0, acc);
    }
    if (w.g === "auto" || w.g === "long" || w.g === "shotgun")
      part(g, "box", dark, 0, -0.02, -0.28 * L, 0.13, 0.24, 0.34, -8, 0, 0); // báng súng
  }
  addLevelStars(part, g, lv);
  const muzzle = g.createChild("Muzzle"); muzzle.transform.setPosition(0, 0.05, (w.g === "melee" ? 1.0 : 1.02) * L);
  return { entity: g, muzzle, spin, weapon };
}

/* Phụ kiện mod của Shotgun đôi nòng gắn theo khe đã trang bị. */
export function buildModParts(gunEntity, helpers, eq, star) {
  addModSlotParts(helpers.part, gunEntity, helpers.weaponData, eq, star);
}
