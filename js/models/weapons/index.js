/* Registry model vũ khí 36 món — chỉ import/đăng ký, không chứa code dựng model. */
import { buildWeaponModel as assault, buildModParts as assaultMods, WEAPON_MODEL as assaultMeta } from "./auto/assault/model.js";
import { buildWeaponModel as heavyMg, buildModParts as heavyMgMods, WEAPON_MODEL as heavyMgMeta } from "./auto/heavyMg/model.js";
import { buildWeaponModel as lmg, buildModParts as lmgMods, WEAPON_MODEL as lmgMeta } from "./auto/lmg/model.js";
import { buildWeaponModel as minigun, buildModParts as minigunMods, WEAPON_MODEL as minigunMeta } from "./auto/minigun/model.js";
import { buildWeaponModel as pulseRifle, buildModParts as pulseRifleMods, WEAPON_MODEL as pulseRifleMeta } from "./auto/pulseRifle/model.js";
import { buildWeaponModel as smg, buildModParts as smgMods, WEAPON_MODEL as smgMeta } from "./auto/smg/model.js";
import { buildWeaponModel as cannon, buildModParts as cannonMods, WEAPON_MODEL as cannonMeta } from "./heavy/cannon/model.js";
import { buildWeaponModel as flamethrower, buildModParts as flamethrowerMods, WEAPON_MODEL as flamethrowerMeta } from "./heavy/flamethrower/model.js";
import { buildWeaponModel as frostGun, buildModParts as frostGunMods, WEAPON_MODEL as frostGunMeta } from "./heavy/frostGun/model.js";
import { buildWeaponModel as grenadeLauncher, buildModParts as grenadeLauncherMods, WEAPON_MODEL as grenadeLauncherMeta } from "./heavy/grenadeLauncher/model.js";
import { buildWeaponModel as rocket, buildModParts as rocketMods, WEAPON_MODEL as rocketMeta } from "./heavy/rocket/model.js";
import { buildWeaponModel as sonicGun, buildModParts as sonicGunMods, WEAPON_MODEL as sonicGunMeta } from "./heavy/sonicGun/model.js";
import { buildWeaponModel as antiMat, buildModParts as antiMatMods, WEAPON_MODEL as antiMatMeta } from "./long/antiMat/model.js";
import { buildWeaponModel as boltRifle, buildModParts as boltRifleMods, WEAPON_MODEL as boltRifleMeta } from "./long/boltRifle/model.js";
import { buildWeaponModel as bow, buildModParts as bowMods, WEAPON_MODEL as bowMeta } from "./long/bow/model.js";
import { buildWeaponModel as crossbow, buildModParts as crossbowMods, WEAPON_MODEL as crossbowMeta } from "./long/crossbow/model.js";
import { buildWeaponModel as dmr, buildModParts as dmrMods, WEAPON_MODEL as dmrMeta } from "./long/dmr/model.js";
import { buildWeaponModel as sniper, buildModParts as sniperMods, WEAPON_MODEL as sniperMeta } from "./long/sniper/model.js";
import { buildWeaponModel as axe, buildModParts as axeMods, WEAPON_MODEL as axeMeta } from "./melee/axe/model.js";
import { buildWeaponModel as dagger, buildModParts as daggerMods, WEAPON_MODEL as daggerMeta } from "./melee/dagger/model.js";
import { buildWeaponModel as hammer, buildModParts as hammerMods, WEAPON_MODEL as hammerMeta } from "./melee/hammer/model.js";
import { buildWeaponModel as katana, buildModParts as katanaMods, WEAPON_MODEL as katanaMeta } from "./melee/katana/model.js";
import { buildWeaponModel as shortsword, buildModParts as shortswordMods, WEAPON_MODEL as shortswordMeta } from "./melee/shortsword/model.js";
import { buildWeaponModel as spear, buildModParts as spearMods, WEAPON_MODEL as spearMeta } from "./melee/spear/model.js";
import { buildWeaponModel as autoPistol, buildModParts as autoPistolMods, WEAPON_MODEL as autoPistolMeta } from "./pistol/autoPistol/model.js";
import { buildWeaponModel as dualPistol, buildModParts as dualPistolMods, WEAPON_MODEL as dualPistolMeta } from "./pistol/dualPistol/model.js";
import { buildWeaponModel as handCannon, buildModParts as handCannonMods, WEAPON_MODEL as handCannonMeta } from "./pistol/handCannon/model.js";
import { buildWeaponModel as pistol, buildModParts as pistolMods, WEAPON_MODEL as pistolMeta } from "./pistol/pistol/model.js";
import { buildWeaponModel as revolver, buildModParts as revolverMods, WEAPON_MODEL as revolverMeta } from "./pistol/revolver/model.js";
import { buildWeaponModel as silenced, buildModParts as silencedMods, WEAPON_MODEL as silencedMeta } from "./pistol/silenced/model.js";
import { buildWeaponModel as autoShotgun, buildModParts as autoShotgunMods, WEAPON_MODEL as autoShotgunMeta } from "./shotgun/autoShotgun/model.js";
import { buildWeaponModel as doubleShotgun, buildModParts as doubleShotgunMods, WEAPON_MODEL as doubleShotgunMeta } from "./shotgun/doubleShotgun/model.js";
import { buildWeaponModel as drumShotgun, buildModParts as drumShotgunMods, WEAPON_MODEL as drumShotgunMeta } from "./shotgun/drumShotgun/model.js";
import { buildWeaponModel as pumpShotgun, buildModParts as pumpShotgunMods, WEAPON_MODEL as pumpShotgunMeta } from "./shotgun/pumpShotgun/model.js";
import { buildWeaponModel as sawedShotgun, buildModParts as sawedShotgunMods, WEAPON_MODEL as sawedShotgunMeta } from "./shotgun/sawedShotgun/model.js";
import { buildWeaponModel as scatterGun, buildModParts as scatterGunMods, WEAPON_MODEL as scatterGunMeta } from "./shotgun/scatterGun/model.js";
export const WEAPON_MODEL_BUILDERS = {
  assault: { build: assault, mods: assaultMods, meta: assaultMeta },
  heavyMg: { build: heavyMg, mods: heavyMgMods, meta: heavyMgMeta },
  lmg: { build: lmg, mods: lmgMods, meta: lmgMeta },
  minigun: { build: minigun, mods: minigunMods, meta: minigunMeta },
  pulseRifle: { build: pulseRifle, mods: pulseRifleMods, meta: pulseRifleMeta },
  smg: { build: smg, mods: smgMods, meta: smgMeta },
  cannon: { build: cannon, mods: cannonMods, meta: cannonMeta },
  flamethrower: { build: flamethrower, mods: flamethrowerMods, meta: flamethrowerMeta },
  frostGun: { build: frostGun, mods: frostGunMods, meta: frostGunMeta },
  grenadeLauncher: { build: grenadeLauncher, mods: grenadeLauncherMods, meta: grenadeLauncherMeta },
  rocket: { build: rocket, mods: rocketMods, meta: rocketMeta },
  sonicGun: { build: sonicGun, mods: sonicGunMods, meta: sonicGunMeta },
  antiMat: { build: antiMat, mods: antiMatMods, meta: antiMatMeta },
  boltRifle: { build: boltRifle, mods: boltRifleMods, meta: boltRifleMeta },
  bow: { build: bow, mods: bowMods, meta: bowMeta },
  crossbow: { build: crossbow, mods: crossbowMods, meta: crossbowMeta },
  dmr: { build: dmr, mods: dmrMods, meta: dmrMeta },
  sniper: { build: sniper, mods: sniperMods, meta: sniperMeta },
  axe: { build: axe, mods: axeMods, meta: axeMeta },
  dagger: { build: dagger, mods: daggerMods, meta: daggerMeta },
  hammer: { build: hammer, mods: hammerMods, meta: hammerMeta },
  katana: { build: katana, mods: katanaMods, meta: katanaMeta },
  shortsword: { build: shortsword, mods: shortswordMods, meta: shortswordMeta },
  spear: { build: spear, mods: spearMods, meta: spearMeta },
  autoPistol: { build: autoPistol, mods: autoPistolMods, meta: autoPistolMeta },
  dualPistol: { build: dualPistol, mods: dualPistolMods, meta: dualPistolMeta },
  handCannon: { build: handCannon, mods: handCannonMods, meta: handCannonMeta },
  pistol: { build: pistol, mods: pistolMods, meta: pistolMeta },
  revolver: { build: revolver, mods: revolverMods, meta: revolverMeta },
  silenced: { build: silenced, mods: silencedMods, meta: silencedMeta },
  autoShotgun: { build: autoShotgun, mods: autoShotgunMods, meta: autoShotgunMeta },
  doubleShotgun: { build: doubleShotgun, mods: doubleShotgunMods, meta: doubleShotgunMeta },
  drumShotgun: { build: drumShotgun, mods: drumShotgunMods, meta: drumShotgunMeta },
  pumpShotgun: { build: pumpShotgun, mods: pumpShotgunMods, meta: pumpShotgunMeta },
  sawedShotgun: { build: sawedShotgun, mods: sawedShotgunMods, meta: sawedShotgunMeta },
  scatterGun: { build: scatterGun, mods: scatterGunMods, meta: scatterGunMeta }
};
