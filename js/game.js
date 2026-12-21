/* Squad Ghost
   Cấu trúc học từ repo Galacean local (engine 1.6.14):
   WebGLEngine -> Scene -> Root Entity -> World(AreaProps)/Players/Enemies/Projectiles/Pickups
   Mỗi hệ là Component/Script (onUpdate) gắn vào Entity; MeshRenderer + PrimitiveMesh dựng
   mọi model bằng code (không model có sẵn). Galacean không có netcode sẵn -> WebSocket tự làm.
   Inventory nối scene: trang bị rebuild Entity vũ khí/giáp của người chơi; preview là một
   Galacean Scene/Engine riêng; drop là Entity Pickup trong scene chính. */
import * as G from "@galacean/engine";
/* Cấu trúc thư mục: dữ liệu js/data/ + js/maps/area-<x>/ + js/monsters/area-<x>/;
   TẤT CẢ model dựng code ở js/models/<loại>/<từng món>/, helper chung js/models/_shared/. */
import { AREAS } from "./maps/index.js";
import { ENEMY_STATS, MONSTERS_BY_AREA, monsterStatsFor } from "./monsters/index.js";
import { WEAPON_GROUPS, WEAPONS, WEAPON_IDS } from "./data/weapons.js";
import { AGENTS, SKINS } from "./data/agents.js";
import { GEAR_SETS, GEAR_SLOTS } from "./data/gear.js";
import { BASE_BUILDINGS } from "./data/base.js";
import { TEAMMATES } from "./data/teammates.js";
import { buildMonsterForArea, MONSTER_MODEL_VARIANTS, AGENT_MODEL_BUILDERS, AGENT_MODELS,
  buildAgentForId, WEAPON_MODEL_BUILDERS, GEAR_MODEL_BUILDERS, BASE_MODEL_BUILDERS,
  PICKUP_MODEL_BUILDERS, PROP_MODEL_BUILDERS, EFFECT_MODEL_BUILDERS, SCENE_MODEL_BUILDERS }
  from "./models/index.js";
import { makePart } from "./models/_shared/primitive-helpers.js";
import { TEAMMATE_MODEL_BUILDERS, buildTeammateForId } from "./models/teammates/index.js";

const $ = (id) => document.getElementById(id);
// Host tĩnh (GitHub Pages/file://): không có server WebSocket/API cùng origin.
const STATIC_HOST = location.protocol === "file:" || /(^|\.)github\.io$/.test(location.hostname);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const uid = () => Math.random().toString(36).slice(2, 10);

/* ---------------- dữ liệu ---------------- */
/* AREAS: registry js/maps/index.js (12 thư mục map + kinds từ js/monsters/). */
/* WEAPON_GROUPS/WEAPONS/WEAPON_IDS: js/data/weapons.js — model từng vũ khí ở js/models/weapons/<nhóm>/<vũ khí>/. */
const ITEM_DEFS = {
  potion: { icon: "🧪", name: "Bình máu", desc: "Hồi 45% máu khi dùng." },
  armor: { icon: "🛡️", name: "Giáp cyan", desc: "Trang bị: thêm giáp vai/ngực đèn cyan, giảm sát thương nhận 25%." },
  "weapon-up": { icon: "⚙️", name: "Lõi nâng vũ khí", desc: "Dùng để nâng cấp vũ khí đang cầm (+25% sát thương/cấp)." },
  gem: { icon: "🔴", name: "Ngọc đỏ", desc: "Đổi lấy 25 ngọc đỏ khi dùng." },
  coin: { icon: "🟩", name: "Tiền xanh", desc: "Đổi lấy 120 tiền xanh khi dùng." },
};
/* ---- Agents / Modes / Missions (bố cục học game squad-shooter mobile, tên/model tự tạo) ---- */
/* AGENTS/SKINS: js/data/agents.js — model từng agent ở js/models/agents/<agent>/. */
const MODES = [
  { id: "campaign", name: "Campaign — Chiến dịch", icon: "🗺️", desc: "12 Episode, 5 wave + Boss, mở khóa dần", maxWave: 5 },
  { id: "hunt", name: "Hunt — Săn Boss", icon: "👹", desc: "3 đợt quái elite + Boss, thưởng ngọc/scrap cao", maxWave: 3 },
  { id: "skirmish", name: "Skirmish — Sóng liên tục", icon: "🌊", desc: "Wave vô tận tăng dần, tính điểm theo số quái hạ", maxWave: 99 },
  { id: "expedition", name: "Expedition — Viễn chinh", icon: "🧭", desc: "Chuỗi 3 Episode nối tiếp, thưởng cuối chuỗi lớn", maxWave: 5 },
  { id: "operations", name: "Operations — Nhiệm vụ", icon: "🎯", desc: "Phá 3 tháp pháo + giữ thành, quái ra liên tục", maxWave: 1 },
  { id: "training", name: "Training — Phòng tập", icon: "🎯", desc: "Bia di động đo DPS/combo/crit, đổi 36 vũ khí", maxWave: 1 },
  { id: "pvp", name: "PvP Arena — Đấu trường", icon: "⚔️", desc: "Đấu người thật online, đạt 10 điểm thắng", maxWave: 1 },
  { id: "raid", name: "Raid — Boss khổng lồ", icon: "👹", desc: "Nhiều người cùng hạ Boss, thưởng theo đóng góp", maxWave: 1 },
  { id: "tower", name: "Tower — Tháp vô tận", icon: "🗼", desc: "Tầng tăng dần, mỗi 5 tầng Boss, kỷ lục tầng", maxWave: 99 },
];
const DIFFS = [
  { id: 0, name: "Thường", hpMul: 1, rewardMul: 1 },
  { id: 1, name: "Khó", hpMul: 1.55, rewardMul: 1.6 },
  { id: 2, name: "Bậc thầy", hpMul: 2.3, rewardMul: 2.5 },
];
const MISSIONS = [
  { id: "kill50", name: "Hạ 50 quái", target: 50, key: "kills", reward: { green: 300 } },
  { id: "kill300", name: "Hạ 300 quái", target: 300, key: "kills", reward: { red: 40 } },
  { id: "melee30", name: "Chém cận chiến trúng 30 lần", target: 30, key: "meleeHits", reward: { green: 250, scrap: 20 } },
  { id: "wave10", name: "Thắng 10 wave", target: 10, key: "waves", reward: { green: 400 } },
  { id: "win3", name: "Thắng 3 trận", target: 3, key: "wins", reward: { red: 30, ticket: 1 } },
  { id: "chest3", name: "Mở 3 rương", target: 3, key: "chests", reward: { ticket: 2 } },
  { id: "hunt1", name: "Thắng 1 trận Hunt", target: 1, key: "huntWins", reward: { red: 35, scrap: 30 } },
  { id: "spin3", name: "Quay vòng thưởng 3 lần", target: 3, key: "spins", reward: { green: 200 } },
];
const agentOf = (id) => AGENTS.find((a) => a.id === id) || AGENTS[0];
const modeOf = (id) => MODES.find((m) => m.id === id) || MODES[0];
function teammateCp(id) {
  const t = TEAMMATES.find((x) => x.id === id), d = save.teammates.data[id];
  if (!t || !d || !save.teammates.unlocked[id]) return 0;
  const w = WEAPONS[d.weapon] || WEAPONS.pistol;
  return Math.round(600 + d.level * 120 + d.star * 450 + w.dmg * (w.pellets || 1) * 1000 / w.rate * 3);
}
function teamCp() { return save.teammates.team.reduce((n, id) => n + teammateCp(id), 0); }
function computeCp() {
  const a = agentOf(save.agent), w = WEAPONS[save.weapon];
  const dps = w.dmg * (w.pellets || 1) * 1000 / w.rate;
  return Math.round(a.baseCp + dps * 6 + ((save.weaponLv[save.weapon] || 1) - 1) * 180
    + (save.armor ? 350 : 0) + (save.armorLv || 1) * 90 + (save.level || 1) * 45 + teamCp() + (typeof expCpBonus === "function" && save.v2 ? expCpBonus() : 0));
}
function gainXp(n) {
  if (save.v2) n = Math.round(n * (1 + talentLv("xp1") * 0.04 + (baseLv("training") - 1) * 0.05));
  save.xp = (save.xp || 0) + n;
  if (typeof gainPassXp === "function" && save.v2) gainPassXp(Math.round(n / 4));
  let need = 200 + (save.level || 1) * 150;
  while (save.xp >= need) { save.xp -= need; save.level = (save.level || 1) + 1; save.red += 10; toast("⬆ Lên cấp " + save.level + "! +10 🔴 +1 điểm tài năng", 3200); bigBanner("⬆ LÊN CẤP " + save.level, "+1 điểm tài năng · +10 🔴"); need = 200 + save.level * 150; }
}
function trackMission(key, n = 1) {
  save.missionProg = save.missionProg || {};
  save.missionProg[key] = (save.missionProg[key] || 0) + n;
}
const RARITY = { common: ["Thường", "#bcd7f5"], rare: ["Hiếm", "#4dc3ff"], epic: ["Sử thi", "#c77dff"] };

/* ---------------- trạng thái lưu ---------------- */
const deviceId = localStorage.getItem("td-device") || ("dev-" + uid() + uid());
localStorage.setItem("td-device", deviceId);
let save = { name: "", green: 850, red: 60, progress: {}, inventory: [], weaponLv: {}, weapon: "pistol", quickSlots: ["katana", "minigun", "pistol"], armor: null, quality: "mid", agent: "rex", skin: 0, xp: 0, level: 1, scrap: 30, tickets: 2, armorLv: 1, mode: "campaign", difficulty: 0, episodeIdx: 2, missionProg: {}, missionClaimed: {}, settings: { sound: true, vibrate: true, joySize: 112, lang: "vi" } };
try { Object.assign(save, JSON.parse(localStorage.getItem("td-save") || "{}")); } catch (e) {}
/* migrate save cũ (3 súng pistol/smg/cannon): giữ tiền/tiến độ/cấp, bổ sung đủ 36 vũ khí */
if (!WEAPONS[save.weapon]) save.weapon = "pistol";
if (!Array.isArray(save.quickSlots) || save.quickSlots.length !== 3 || save.quickSlots.some((w) => !WEAPONS[w]))
  save.quickSlots = ["katana", "minigun", save.weapon];
save.weaponLv = save.weaponLv || {};
for (const id of WEAPON_IDS) if (!save.weaponLv[id]) save.weaponLv[id] = 1;
if (!AGENTS.some((a) => a.id === save.agent)) save.agent = "rex";
save.skin = clamp(save.skin | 0, 0, SKINS.length - 1);
save.settings = { sound: true, vibrate: true, joySize: 112, lang: "vi", ...(save.settings || {}) };
save.missionProg = save.missionProg || {}; save.missionClaimed = save.missionClaimed || {};
/* Đồng đội: mở khóa/đội hình/trang bị dùng chung inventory+tiền+XPs với nhân vật chính */
save.teammates = save.teammates || { unlocked: {}, team: [], bring: true, data: {} };
save.teammates.unlocked = save.teammates.unlocked || {};
save.teammates.team = (save.teammates.team || []).filter((id) => TEAMMATES.some((t) => t.id === id)).slice(0, 5);
save.teammates.data = save.teammates.data || {};
for (const t of TEAMMATES) save.teammates.data[t.id] = { level: 1, star: 0, weapon: t.weapon, gear: {}, skin: 0, ...(save.teammates.data[t.id] || {}) };
if (!save.inventory.length) save.inventory = [
  { uid: uid(), kind: "potion", name: "Bình máu", rarity: "common" },
  { uid: uid(), kind: "potion", name: "Bình máu", rarity: "common" },
  { uid: uid(), kind: "armor", name: "Giáp cyan", rarity: "rare" },
  { uid: uid(), kind: "weapon-up", name: "Lõi nâng vũ khí", rarity: "rare" },
];
const persist = () => { localStorage.setItem("td-save", JSON.stringify(save)); syncInvToServer(); };
const unlocked = (i) => i === 0 || (save.progress[AREAS[i - 1].id] || 0) > 0 || i <= 2;

/* ---------------- engine / scene graph ---------------- */
const QUALITY = { low: { dpr: 1, shadow: false, particles: 0.4 }, mid: { dpr: 1.5, shadow: true, particles: 0.7 }, high: { dpr: 2, shadow: true, particles: 1 } };
let engine, scene, root, camE, cam, sunE;
let worldRoot, playersRoot, enemiesRoot, fxRoot, pickupsRoot;
const matCache = new Map(), meshCache = new Map();
function hexRGB(hex) { const n = parseInt(hex.slice(1), 16); const lin = (v) => Math.pow(v / 255, 2.2); return [lin((n >> 16) & 255), lin((n >> 8) & 255), lin(n & 255)]; } // sRGB -> linear cho PBR, tránh màu bạc/nhạt
function mat(color, rough = 0.85, emissive = null) {
  const key = color + rough + (emissive || "");
  if (matCache.has(key)) return matCache.get(key);
  const m = new G.PBRMaterial(engine);
  m.baseColor.set(...hexRGB(color), 1); m.roughness = rough; m.metallic = 0.05;
  if (emissive) { m.emissiveColor.set(...hexRGB(emissive), 1); m.emissiveIntensity = 1.6; }
  matCache.set(key, m); return m;
}
function unlit(r, g, b, a = 1) {
  const m = new G.UnlitMaterial(engine); m.baseColor.set(r, g, b, a);
  if (a < 1) { m.isTransparent = true; }
  return m;
}
function mesh(kind) {
  if (meshCache.has(kind)) return meshCache.get(kind);
  const E = engine; let m;
  if (kind === "box") m = G.PrimitiveMesh.createCuboid(E, 1, 1, 1);
  else if (kind === "sph") m = G.PrimitiveMesh.createSphere(E, 0.5, 18);
  else if (kind === "sphLow") m = G.PrimitiveMesh.createSphere(E, 0.5, 10);
  else if (kind === "cyl") m = G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 14);
  else if (kind === "cone") m = G.PrimitiveMesh.createCone(E, 0.5, 1, 14);
  else if (kind === "cap") m = G.PrimitiveMesh.createCapsule(E, 0.5, 1, 12);
  else if (kind === "torus") m = G.PrimitiveMesh.createTorus(E, 0.5, 0.07, 10, 28);
  else if (kind === "plane") m = G.PrimitiveMesh.createPlane(E, 1, 1);
  meshCache.set(kind, m); return m;
}
/* part(parent,kind,color,x,y,z,sx,sy,sz,rx,ry,rz,emissive) -> Entity */
function part(parent, kind, color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, emissive = null) {
  return makePart({ G, mesh, mat, unlit, hexRGB, shadows: () => QUALITY[save.quality].shadow },
    parent, kind, color, x, y, z, sx, sy, sz, rx, ry, rz, emissive);
}

async function initEngine() {
  engine = await G.WebGLEngine.create({ canvas: $("cv"), graphicDeviceOptions: { antialias: save.quality !== "low", alpha: false, powerPreference: "default" } });
  engine.canvas.resizeByClientSize(Math.min(QUALITY[save.quality].dpr, devicePixelRatio || 1));
  scene = engine.sceneManager.activeScene;
  gameScene = scene; scene.name = "GameScene";
  scene.background.mode = G.BackgroundMode.SolidColor;
  scene.background.solidColor.set(0.55, 0.78, 0.95, 1);
  scene.ambientLight.diffuseSolidColor.set(0.75, 0.8, 0.88, 1);
  scene.ambientLight.diffuseIntensity = 0.55;
  scene.castShadows = QUALITY[save.quality].shadow;
  root = scene.createRootEntity("Root");
  sunE = root.createChild("Sun");
  const sun = sunE.addComponent(G.DirectLight);
  sun.color.set(1, 0.95, 0.85, 1); sun.intensity = 1.12;
  sun.shadowType = QUALITY[save.quality].shadow ? G.ShadowType.SoftLow : G.ShadowType.Off;
  sunE.transform.setPosition(18, 30, 12); sunE.transform.lookAt(new G.Vector3(0, 0, 0));
  camE = root.createChild("Camera");
  cam = camE.addComponent(G.Camera);
  cam.fieldOfView = 46; cam.nearClipPlane = 0.3; cam.farClipPlane = 160;
  worldRoot = root.createChild("World");
  playersRoot = root.createChild("Players");
  enemiesRoot = root.createChild("Enemies");
  fxRoot = root.createChild("Projectiles");
  pickupsRoot = root.createChild("Pickups");
  const self = game;
  class GameScript extends G.Script { onUpdate(dt) { self.tick(Math.min(dt, 0.2), Math.min(dt, 0.5)); } }
  root.addComponent(GameScript);
  engine.run();
  addEventListener("resize", () => { engine.canvas.resizeByClientSize(Math.min(QUALITY[save.quality].dpr, devicePixelRatio || 1)); if (typeof layoutMenuCamera === "function" && game.mode !== "game") layoutMenuCamera(); });
}

/* ---------------- dựng model bằng code (không model có sẵn) ---------------- */
/* Icon vũ khí tự vẽ bằng SVG (mỗi nhóm một dáng, màu theo vũ khí) — dùng HUD/bảng chọn/túi đồ */
function weaponIcon(id) {
  const w = WEAPONS[id]; if (!w) return "";
  const c = w.color, d = "#14181f";
  let shape = "";
  if (id === "bow") shape = `<path d="M14 3 Q30 16 14 29" fill="none" stroke="${c}" stroke-width="3.4"/><line x1="14" y1="3" x2="14" y2="29" stroke="#eee" stroke-width="1.4"/><line x1="6" y1="16" x2="27" y2="16" stroke="${c}" stroke-width="2.4"/><path d="M27 16 l-6 -3 v6 z" fill="${c}"/>`;
  else if (id === "crossbow") shape = `<rect x="4" y="13" width="22" height="5" rx="2" fill="${d}"/><path d="M8 5 Q3 16 8 27" fill="none" stroke="${c}" stroke-width="3.2"/><line x1="8" y1="5" x2="8" y2="27" stroke="#eee" stroke-width="1.2"/><line x1="8" y1="16" x2="29" y2="16" stroke="${c}" stroke-width="2.2"/>`;
  else if (w.g === "melee") {
    if (id === "axe") shape = `<line x1="10" y1="28" x2="21" y2="7" stroke="#8a5a33" stroke-width="3.6"/><path d="M19 3 Q30 8 27 17 Q21 13 17 14 Z" fill="${c}"/>`;
    else if (id === "hammer") shape = `<line x1="9" y1="28" x2="20" y2="11" stroke="#8a5a33" stroke-width="3.6"/><rect x="13" y="3" width="16" height="10" rx="2" fill="${c}" transform="rotate(24 21 8)"/>`;
    else if (id === "spear") shape = `<line x1="6" y1="28" x2="23" y2="9" stroke="#8a5a33" stroke-width="3"/><path d="M23 9 L29 2 L27 13 Z" fill="${c}"/>`;
    else shape = `<path d="M9 25 L24 6 Q27 3 26 8 L15 24 Z" fill="${c}"/><rect x="5" y="23" width="9" height="4" rx="2" fill="${d}" transform="rotate(-42 9 25)"/><line x1="6" y1="29" x2="11" y2="24" stroke="#8a5a33" stroke-width="3.4"/>`;
  }
  else if (id === "rocket" || id === "grenadeLauncher") shape = `<rect x="3" y="11" width="24" height="9" rx="4" fill="${d}"/><rect x="3" y="11" width="7" height="9" rx="3" fill="${c}"/><path d="M27 11 L31 15.5 L27 20 Z" fill="${c}"/><rect x="11" y="20" width="5" height="8" rx="2" fill="${d}"/>`;
  else if (id === "flamethrower") shape = `<rect x="5" y="9" width="9" height="14" rx="4" fill="${c}"/><rect x="13" y="13" width="11" height="5" fill="${d}"/><path d="M24 11 Q31 15 24 20 Q28 15 24 11" fill="#ffb02e"/>`;
  else if (id === "frostGun") shape = `<rect x="4" y="12" width="17" height="7" rx="3" fill="${d}"/><path d="M21 8 l3 5 l5 -2 l-3 5 l3 5 l-5 -2 l-3 5 l-1 -6 l-5 1 l3 -4 l-3 -4 l5 1 z" fill="${c}"/>`;
  else if (id === "sonicGun") shape = `<rect x="3" y="12" width="13" height="8" rx="3" fill="${d}"/><path d="M18 8 Q24 16 18 24 M23 5 Q32 16 23 27" fill="none" stroke="${c}" stroke-width="2.8"/>`;
  else if (w.g === "pistol") shape = `<rect x="6" y="9" width="19" height="7" rx="2" fill="${d}"/><rect x="6" y="9" width="19" height="3" fill="${c}"/><path d="M9 16 h7 l-2 11 h-6 z" fill="${d}"/>${id === "dualPistol" ? `<rect x="10" y="19" width="15" height="5" rx="2" fill="${c}" opacity=".75"/>` : ""}${id === "revolver" ? `<circle cx="15" cy="15" r="4.4" fill="${c}"/>` : ""}`;
  else if (w.g === "shotgun") shape = `<rect x="2" y="12" width="27" height="6" rx="3" fill="${d}"/><rect x="15" y="17" width="9" height="4" rx="2" fill="#a06a3a"/><path d="M4 18 h7 l-2 9 h-6 z" fill="${d}"/><rect x="24" y="11" width="6" height="8" rx="2" fill="${c}"/>`;
  else if (w.g === "long") shape = `<rect x="1" y="14" width="29" height="4" rx="2" fill="${d}"/><rect x="11" y="8" width="9" height="5" rx="2" fill="${c}"/><path d="M6 18 h8 l-2 9 h-6 z" fill="#6a5a44"/>`;
  else shape = `<rect x="3" y="11" width="23" height="8" rx="2" fill="${d}"/><rect x="3" y="11" width="23" height="3" fill="${c}"/><rect x="13" y="19" width="5" height="9" rx="1" fill="#e07b2a" transform="rotate(10 15 23)"/><path d="M5 19 h6 l-2 8 h-5 z" fill="${d}"/>${id === "minigun" ? `<circle cx="28" cy="15" r="4.6" fill="none" stroke="${c}" stroke-width="2.6"/>` : ""}`;
  return `<svg viewBox="0 0 32 32" aria-hidden="true">${shape}</svg>`;
}
/* Dựng model 36 vũ khí bằng code — mỗi loại dáng riêng, cầm ở tay phải, chĩa +z */
/* Helpers truyền cho mọi model builder trong js/models/ (model không tự giữ engine). */
function modelHelpers(extra = {}) {
  return { part, rand, clamp, G, mesh, mat, unlit, hexRGB, fxEntity, fxRoot,
    skins: SKINS, buildWeapon: buildWeaponModel,
    buildGear: (parent, gid) => { const b = GEAR_MODEL_BUILDERS[gid]; if (b) b(parent, modelHelpers()); },
    ...extra };
}
/* Model vũ khí: js/models/weapons/<nhóm>/<vũ khí>/model.js (36 thư mục). */
function buildWeaponModel(parent, weapon, lv = 1) {
  const entry = WEAPON_MODEL_BUILDERS[weapon] || WEAPON_MODEL_BUILDERS.pistol;
  return entry.build(parent, lv, modelHelpers({ weaponData: WEAPONS[weapon] || WEAPONS.pistol, pistolData: WEAPONS.pistol }));
}
/* Model agent: js/models/agents/<agent>/model.js (6 thư mục, skin/phụ kiện riêng). */
function buildSoldier(parent, opts = {}) {
  const agent = opts.agent || save.agent;
  const gear = opts.gear !== undefined ? opts.gear
    : (agent === save.agent ? Object.values((save.v2 && save.v2.gearEquipped) || {}) : []);
  return buildAgentForId(parent, { ...opts, agent, skin: opts.skin ?? save.skin, gear }, modelHelpers());
}
function buildTeammate(parent, id, opts = {}) {
  const d = save.teammates.data[id] || {};
  return buildTeammateForId(parent, { teammate: id, weapon: opts.weapon || d.weapon,
    weaponLv: save.weaponLv[opts.weapon || d.weapon] || 1, skin: opts.skin ?? d.skin ?? 0,
    gear: opts.gear !== undefined ? opts.gear : Object.values(d.gear || {}), ring: opts.ring || "#37e08a" }, modelHelpers());
}
/* Model quái dựng code riêng theo map: js/models/monsters/area-<x>/model.js */
function buildMonster(parent, kind, areaId) {
  if (kind === "target") return SCENE_MODEL_BUILDERS.training(parent, modelHelpers());
  return buildMonsterForArea(areaId || (game && game.area && game.area.id) || "1-1",
    parent, kind, { part, rand });
}
/* Model pickup: js/models/pickups/<loại>/model.js. */
function buildPickupModel(parent, kind) {
  const b = PICKUP_MODEL_BUILDERS[kind] || PICKUP_MODEL_BUILDERS.coin;
  return b(parent, modelHelpers());
}
/* ---------------- dựng map theo theme area ---------------- */
/* Model đạo cụ: js/models/props/<loại>/model.js (mỗi loại một thư mục). */
const prop = (name, ...args) => PROP_MODEL_BUILDERS[name](...args, modelHelpers());
function tree(p, x, z, s, leaf, trunk = "#7a4a2a") { return prop("tree", p, x, z, s, leaf, trunk); }
function house(p, x, z, ry, wall, roof, broken = false) { return prop("house", p, x, z, ry, wall, roof, broken); }
function crate(p, x, z, s = 0.8) { return prop("crate", p, x, z, s); }
function sandbags(p, x, z, ry) { return prop("sandbags", p, x, z, ry); }
function barrier(p, x, z, ry) { return prop("barrier", p, x, z, ry); }
function fence(p, x, z, ry, len = 4) { return prop("fence", p, x, z, ry, len); }
function wallWithBreach(p, color, roofCol) { return prop("wall", p, color, roofCol); }
function buildWorld(area) {
  if (worldRoot) { worldRoot.destroy(); worldRoot = root.createChild("World"); }
  const p = worldRoot.createChild("AreaProps_" + area.id);
  scene.background.solidColor.set(...area.sky, 1);
  const th = area.theme;
  prop("ground", p, area.ground);
  // sân đá lát ở giữa (đường quái đi)
  const props = area.props || {};
  const pathCol = props.pathColor || "#c9c2b2";
  prop("path", p, pathCol, props.pathStripe || "#b5ad9c");
  wallWithBreach(p, props.wallColor || "#c9c0aa", props.wallRoof || "#3d4a5c");
  // nhà/cây/đạo cụ theo định nghĩa props trong js/maps/area-<x>/map.js
  for (const h of props.houses || []) house(p, h.x, h.z, h.ry, props.houseWall, props.roofColor, h.broken);
  for (const [x, z] of props.trees || []) tree(p, x, z, rand(1.1, 1.6), props.leafColor);
  for (const [x, z] of props.crates || []) crate(p, x, z, rand(0.7, 1.0));
  for (const [x, z, ry] of props.sandbags || []) sandbags(p, x, z, ry);
  for (const [x, z, ry] of props.barriers || []) barrier(p, x, z, ry);
  for (const [x, z, ry, len] of props.fences || []) fence(p, x, z, ry, len);
  for (let i = 0; i < (props.rocks || 0); i++) prop("rock", p);
  for (const tp of props.themeProps || []) {
    // đạo cụ cũ có chữ ký riêng; đạo cụ theme mới (p,x,z,ry,helpers)
    if (tp.prop === "crate") crate(p, tp.x, tp.z, 0.9);
    else if (tp.prop === "house") house(p, tp.x, tp.z, tp.ry || 0, props.houseWall, props.roofColor, false);
    else if (tp.prop === "tree") tree(p, tp.x, tp.z, 1.4, props.leafColor);
    else if (tp.prop === "fence") fence(p, tp.x, tp.z, tp.ry || 0, 4);
    else if (tp.prop === "container") prop("container", p, tp.x, tp.z, "#2f7fc4", tp.ry || 0);
    else if (tp.prop === "cactus") prop("cactus", p, tp.x, tp.z, 1.9);
    else if (["lamp","rooftop-unit","building-block","station-pillar","watchtower","barrel","pipe",
      "pine-snow","pillar","flame","stump"].includes(tp.prop)) prop(tp.prop, p, tp.x, tp.z);
    else if (["rail-track"].includes(tp.prop)) prop(tp.prop, p, tp.x);
    else if (["black-ball","boss-ring","rock"].includes(tp.prop)) prop(tp.prop, p);
    else prop(tp.prop, p, tp.x, tp.z, tp.ry || 0); // log/ice-block/cannon/barrier/sandbags + theme mới
  }
  // đạo cụ riêng từng theme
  if (th === "forest") {
    for (const [x, z] of [[-10, -12], [10, -12], [-16, -8], [16, -9], [-16, 8], [16, 9], [-7, -13], [7.5, -13]]) tree(p, x, z, rand(1.5, 2.1), "#2f7d33");
    for (const [x, z, ry] of [[-6, -5, 40], [6.5, -3, -30], [-8, 7, 15]]) prop("log", p, x, z, ry);
    for (const [x, z] of [[-9.5, -1], [9, 8]]) prop("stump", p, x, z);
  } else if (th === "roof") {
    for (const [x, z] of [[-13, -10], [13, -11], [-14, 8], [14, 9]]) prop("rooftop-unit", p, x, z);
    for (const sx of [-1, 1]) prop("building-block", p, sx * 16, -4);
  } else if (th === "station") {
    for (const rx of [-3.2, 3.2]) prop("rail-track", p, rx);
    for (const [x, z] of [[-12, -8], [12, -8], [-12, 8], [12, 8]]) prop("station-pillar", p, x, z);
  } else if (th === "desert") {
    for (const [x, z, s] of [[-14, -10, 2.2], [14, -9, 1.8], [-15, 9, 1.6]]) prop("cactus", p, x, z, s);
    prop("watchtower", p, 14, 4);
  } else if (th === "factory") {
    const cols = ["#2f7fc4", "#e07b2a", "#37a978", "#c44a4a"];
    [[-14, -8, 0], [-14, -5.4, 1], [14, -8, 2], [14, 6, 3], [-14, 7, 2]].forEach(([x, z, ci], i) => prop("container", p, x, z, cols[ci], i % 2 ? 8 : -5));
    for (const [x, z] of [[-10, 2], [10.5, -2]]) prop("barrel", p, x, z);
    prop("pipe", p, 12, 11);
  } else if (th === "snow") {
    for (const [x, z] of [[-12, -9], [12, -10], [-13, 6], [13, 7], [-9, -13], [9, -13]]) prop("pine-snow", p, x, z);
    for (const [x, z, ry] of [[-7, -4, 20], [7.5, -1, -15], [-6, 6, 0]]) prop("ice-block", p, x, z, ry);
  } else if (th === "castle") {
    for (const sx of [-1, 1]) prop("cannon", p, sx * 9.5, -10.5, sx * 14);
    for (const [x, z] of [[-12, 4], [12, 5]]) prop("cannonball", p, x, z);
  } else if (th === "arena") {
    game.blackBall = prop("black-ball", p);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; prop("pillar", p, Math.cos(a) * 13.5, -2 + Math.sin(a) * 13.5); }
  } else if (th === "burning" || th === "bossarena") {
    for (const [x, z] of [[-12, -8], [12.5, -9], [-13, 5], [13, 6], [-9, -12], [9.5, 10]]) prop("flame", p, x, z);
    if (th === "bossarena") prop("boss-ring", p);
  } else if (th === "oldtown") {
    for (const [x, z] of [[-11, -3], [11.5, -2], [-11, 9], [11.5, 10]]) prop("lamp", p, x, z);
  }
  return p;
}

/* ---------------- game core ---------------- */
const game = {
  mode: "home", online: true, ws: null, myId: "me", area: AREAS[2], modeType: "campaign", difficulty: 0, score: 0, objectivesLeft: 0, expeditionStage: 0, resultShown: false,
  players: new Map(), enemies: new Map(), pickups: new Map(), projectiles: [], particles: [], labels: new Map(),
  stats: { attacks: 0, projectiles: 0, meleeSwings: 0, meleeHits: 0, explosions: 0, hits: 0 },
  phase: "lobby", wave: 0, maxWave: 5, townHp: 100, townMax: 100,
  me: { x: 0, z: 6, ry: 180, hp: 1700, maxHp: 1700, weapon: save.weapon, ammo: {}, reloadUntil: 0, lastShot: 0, moving: false, walk: 0, recoil: 0, attackT: 0, attackKind: "", model: null, dead: false },
  keys: {}, joy: { x: 0, y: 0, active: false }, spawnQueue: [], spawnTimer: 0, time: 0, blackBall: null, teammates: [], remoteTeammates: new Map(),
  camPos: new G.Vector3(0, 20, 22), camTarget: new G.Vector3(0, 0, 2), moveSendAt: 0, reconnects: 0, enteredAt: 0,
};
function fullAmmo() { const a = {}; for (const id of WEAPON_IDS) a[id] = WEAPONS[id].ammo; return a; }
game.me.ammo = fullAmmo();
function toast(msg, ms = 2600) { const t = $("toast"); t.textContent = msg; t.style.display = "block"; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = "none", ms); }
function banner(msg, ms = 2200) { const b = $("banner"); b.textContent = msg; b.style.display = "block"; clearTimeout(b._h); b._h = setTimeout(() => b.style.display = "none", ms); }
function fmt(n) { return Math.floor(n).toLocaleString("vi-VN").replaceAll(".", " "); }
function updateCurrencyUI() {
  $("curGreen").textContent = fmt(save.green); $("curRed").textContent = fmt(save.red);
  const hg = $("homeGreen"); if (hg) { hg.textContent = fmt(save.green); $("homeRed").textContent = fmt(save.red); $("homeScrap").textContent = fmt(save.scrap || 0); }
  $("invCur").textContent = "· 🟩 " + fmt(save.green) + " 🔴 " + fmt(save.red);
}
function updateHud() {
  const me = game.me;
  $("hpFill").style.width = clamp(me.hp / me.maxHp * 100, 0, 100) + "%";
  $("hpTxt").textContent = Math.max(0, Math.ceil(me.hp));
  $("waveTxt").textContent = game.modeType === "operations" ? "🎯 THÁP PHÁO CÒN " + game.objectivesLeft : "WAVE " + Math.max(1, game.wave) + (game.maxWave >= 99 ? " · ĐIỂM " + game.score : "/" + game.maxWave);
  $("areaTxt").textContent = modeOf(game.modeType).icon + " EP " + game.area.id + " · " + DIFFS[game.difficulty].name + " - DEFEND TOWN!";
  $("townTxt").textContent = "🏰 Thành " + Math.max(0, Math.ceil(game.townHp / game.townMax * 100)) + "%";
  $("modeTxt").textContent = game.online ? "🌐 Online · phòng area-" + game.area.id : "📴 Offline 1 người";
  $("startBtn").style.display = (game.phase === "lobby" || game.phase === "cleared") ? "block" : "none";
  $("startBtn").textContent = game.phase === "cleared" ? "▶ Wave " + (game.wave + 1) : "▶ Bắt đầu Wave 1";
  document.querySelectorAll(".weap").forEach((el) => {
    const w = el.dataset.w;
    if (!WEAPONS[w]) return; // ô "36 loại" không phải một vũ khí cụ thể
    el.classList.toggle("sel", me.weapon === w);
    const am = el.querySelector(".ammo");
    if (am) am.textContent = WEAPONS[w].ammo ? "▰" + me.ammo[w] : "∞";
    const lv = el.querySelector(".lv"); if (lv) lv.textContent = "Lv" + (save.weaponLv[w] || 1);
    const ic = el.querySelector(".gun"); if (ic && el.dataset.iconFor !== w) { ic.innerHTML = weaponIcon(w); el.dataset.iconFor = w; }
    el.title = WEAPONS[w].name;
  });
  const cur = $("curWeapName");
  if (cur) cur.textContent = WEAPONS[me.weapon].name;
  const now = performance.now();
  const cd = me.reloadUntil > now ? (me.reloadUntil - now) / 1000 : (WEAPONS[me.weapon].rate - (now - me.lastShot)) / 1000;
  const circ = $("cdCirc");
  if (circ) { circ.textContent = me.reloadUntil > now ? "↻" + cd.toFixed(1).replace(".", ",") : cd > 0.05 ? cd.toFixed(1).replace(".", ",") : "✓";
    circ.style.borderColor = cd > 0.05 ? "#ff9f2e" : "#37c978"; }
}
function buildWeaponBar() {
  const bar = $("weapBar"); bar.innerHTML = "";
  const cur = document.createElement("button");
  cur.className = "weap cur"; cur.id = "curWeap"; cur.dataset.w = game.me.weapon;
  cur.innerHTML = `<span class="lv">Lv1</span><div class="gun">${weaponIcon(game.me.weapon)}</div><div class="ammo">▰0</div>`;
  cur.title = "Bấm để mở bảng 36 vũ khí";
  cur.onclick = () => openWeaponPicker();
  bar.appendChild(cur);
  save.quickSlots.forEach((id, i) => {
    const b = document.createElement("button");
    b.className = "weap quick"; b.dataset.w = id; b.dataset.slot = i;
    b.innerHTML = `<span class="lv">Lv1</span><span class="slotNo">${i + 1}</span><div class="gun">${weaponIcon(id)}</div><div class="ammo">▰0</div>`;
    b.title = WEAPONS[id].name + " (ô nhanh " + (i + 1) + ")";
    b.onclick = () => setWeapon(save.quickSlots[i]);
    bar.appendChild(b);
  });
  const all = document.createElement("button");
  all.className = "weap all36"; all.id = "allWeapBtn"; all.innerHTML = `<div class="gun">⚔️</div><div class="ammo">36 loại</div>`;
  all.title = "Mở bảng chọn 36 vũ khí";
  all.onclick = () => openWeaponPicker();
  bar.appendChild(all);
  const cd = document.createElement("div"); cd.id = "cdSlot"; cd.innerHTML = `<div id="cdCirc">✓</div>`; bar.appendChild(cd);
  const nm = document.createElement("div"); nm.id = "curWeapName"; nm.textContent = WEAPONS[game.me.weapon].name;
  bar.appendChild(nm);
}
function setWeapon(w, assignSlot = -1) {
  if (!WEAPONS[w]) return;
  if (assignSlot >= 0 && assignSlot < 3) save.quickSlots[assignSlot] = w;
  game.me.weapon = w; save.weapon = w;
  game.me.reloadUntil = 0;
  rebuildMyGun(); buildWeaponBar(); if (game.mode !== "game") rebuildMenuAgent();
  if (game.online) wsSend({ t: "weapon", weapon: w });
  toast(WEAPONS[w].name + " Lv" + (save.weaponLv[w] || 1) + " · " + WEAPONS[w].desc, 1300);
  persist(); updateHud();
  if ($("weapSheet").style.display === "block") renderWeaponPicker();
}
function rebuildMyGun() {
  const m = game.me.model; if (!m) return;
  if (m.gun) m.gun.entity.destroy();
  if (m.gun && m.gun.entity) { const dual = m.gun.entity.dual; if (dual) dual.destroy(); }
  m.gun = buildWeaponModel(m.handR, game.me.weapon, save.weaponLv[game.me.weapon] || 1);
  if (typeof addModParts === "function" && save.v2) addModParts(m.gun.entity, game.me.weapon);
}
function applyAgentStats() {
  const a = agentOf(save.agent);
  const ratio = game.me.maxHp ? game.me.hp / game.me.maxHp : 1;
  game.me.maxHp = Math.round(1700 * a.hp * (1 + ((save.armorLv || 1) - 1) * 0.04 + (save.v2 ? talentLv("hp1") * 0.03 + gearStat("hp") + (baseLv("medbay") - 1) * 0.02 : 0)));
  game.me.hp = Math.round(game.me.maxHp * clamp(ratio, 0.05, 1));
}
function rebuildMyModel() {
  const me = game.me;
  if (me.model) me.model.entity.destroy();
  applyAgentStats();
  me.model = buildSoldier(playersRoot, { weapon: me.weapon, weaponLv: save.weaponLv[me.weapon] || 1, armor: !!save.armor, ring: "#2f9df0", agent: save.agent, skin: save.skin });
  me.model.entity.transform.setPosition(me.x, 0, me.z);
}

/* nhãn máu/tên chiếu 3D -> HTML */
function makeLabel(key, cls, html) {
  removeLabel(key);
  const d = document.createElement("div"); d.className = "lbl " + cls; d.innerHTML = html;
  $("labels").appendChild(d); game.labels.set(key, d); return d;
}
function removeLabel(key) { const d = game.labels.get(key); if (d) { d.remove(); game.labels.delete(key); } }
function project(x, y, z) {
  const cp = game.camPos, ct = game.camTarget;
  let fx = ct.x - cp.x, fy = ct.y - cp.y, fz = ct.z - cp.z;
  const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const vx = x - cp.x, vy = y - cp.y, vz = z - cp.z;
  const cz = vx * fx + vy * fy + vz * fz;
  if (cz < 0.5) return null;
  const tan = Math.tan(cam.fieldOfView * Math.PI / 360), aspect = innerWidth / innerHeight;
  const sx = ((vx * rx + vz * rz) / (cz * tan * aspect) * 0.5 + 0.5) * innerWidth;
  const sy = (0.5 - (vx * ux + vy * uy + vz * uz) / (cz * tan) * 0.5) * innerHeight;
  return [sx, sy];
}
function placeLabel(d, x, y, z, dyPx = 0) {
  const s = project(x, y, z);
  const safeTop = innerHeight < 500 ? 62 : 116;
  if (!s || s[0] < -80 || s[0] > innerWidth + 80 || s[1] < safeTop || s[1] > innerHeight + 40) { d.style.display = "none"; return; }
  const halfW = Math.min((d.offsetWidth || 60) / 2 + 2, innerWidth / 2 - 2);
  d.style.display = "block";
  d.style.left = clamp(s[0], halfW, innerWidth - halfW) + "px";
  d.style.top = clamp(s[1] + dyPx, safeTop + 20, innerHeight - 86) + "px";
}
function dmgNumber(x, y, z, txt, color = "#fff", kind = "normal", anchor = null) {
  if (typeof popupDamage === "function" && save.v2) return popupDamage(x, y, z, txt, kind, color, anchor);
  const s = project(x, y, z); if (!s) return;
  const d = document.createElement("div"); d.className = "dmgN"; d.textContent = txt; d.style.color = color;
  d.style.left = (s[0] + rand(-16, 16)) + "px"; d.style.top = s[1] + "px";
  $("labels").appendChild(d); setTimeout(() => d.remove(), 920);
}

/* Đạn vật lý + hiệu ứng đánh (không tia nối súng-quái): viên đạn ngắn bay, vỏ đạn,
   chớp lửa đầu nòng, tên lửa/lựu vòng cung nổ, mũi tên, vệt chém cận chiến, lửa/băng/sóng.
   Pool giới hạn để minigun xả liên tục không tạo entity vô hạn. */
const MAX_PROJECTILES = 90, MAX_PARTICLES = 220;
function fxEntity(kind, color, sx, sy, sz, emissive = false) {
  const e = fxRoot.createChild(kind);
  const r = e.addComponent(G.MeshRenderer);
  r.mesh = mesh(kind === "ball" ? "sphLow" : kind === "ring" ? "torus" : "box");
  r.setMaterial(emissive ? unlit(...hexRGB(color)) : mat(color, 0.6, emissive ? color : null));
  r.castShadows = false;
  e.transform.setScale(sx, sy, sz);
  return e;
}
function muzzleFlash(x, y, z, color = "#ffb02e", big = 1) {
  burst(x, y, z, color, Math.round(4 * big), 2.2 * big);
  const e = EFFECT_MODEL_BUILDERS["muzzle-flash"](modelHelpers(), { big });
  e.transform.setPosition(x, y, z);
  game.particles.push({ e, x, y, z, vx: 0, vy: 0.4, vz: 0, life: 0.07, shrink: true });
}
function shellEject(x, y, z, ryDeg) {
  if (game.particles.length > MAX_PARTICLES) return;
  const a = ryDeg / 57.2958, e = EFFECT_MODEL_BUILDERS.shell(modelHelpers());
  e.transform.setPosition(x, y, z);
  game.particles.push({ e, x, y, z, vx: Math.cos(a) * rand(0.8, 1.6), vy: rand(1.6, 2.6), vz: -Math.sin(a) * rand(0.8, 1.6), life: rand(0.5, 0.8), spin: rand(6, 14) });
}
function burst(x, y, z, color, n, speed = 3) {
  n = Math.round(n * QUALITY[save.quality].particles);
  for (let i = 0; i < n && game.particles.length < MAX_PARTICLES; i++) {
    const e = EFFECT_MODEL_BUILDERS["burst-particle"](modelHelpers(), { color });
    const sc = rand(0.07, 0.17); e.transform.setScale(sc, sc, sc); e.transform.setPosition(x, y, z);
    game.particles.push({ e, x, y, z, vx: rand(-1, 1) * speed, vy: rand(0.4, 1.6) * speed, vz: rand(-1, 1) * speed, life: rand(0.3, 0.65) });
  }
}
function slashArc(x, y, z, ryDeg, color, range) {
  const e = EFFECT_MODEL_BUILDERS["melee-slash"](modelHelpers(), { color, range });
  e.transform.setPosition(x, y, z);
  e.transform.setRotation(72, ryDeg, 0);
  game.particles.push({ e, x, y, z, vx: 0, vy: 0, vz: 0, life: 0.16, grow: 1.6, flat: true });
}
function shockRing(x, y, z, color, maxR) {
  const e = EFFECT_MODEL_BUILDERS["shock-ring"](modelHelpers(), { color });
  e.transform.setPosition(x, y, z);
  e.transform.setRotation(90, 0, 0);
  game.particles.push({ e, x, y, z, vx: 0, vy: 0, vz: 0, life: 0.38, growTo: maxR * 2.1, flat: true });
}
function explosionFx(x, y, z, aoe) {
  game.stats.explosions++;
  burst(x, y, z, "#ffb02e", 20, 4.6); burst(x, y, z, "#ff5a2e", 14, 3.4); burst(x, y + 0.3, z, "#8a8a8a", 8, 1.6);
  shockRing(x, 0.35, z, "#ffb02e", aoe || 2.4);
  muzzleFlash(x, y, z, "#ffcf7a", 2.6);
}
/* Bắn/đánh một phát: vẽ đạn bay từ (fx,fy,fz) tới (tx,ty,tz).
   hit = {targetId, dmg, aoe, knock, kind} chỉ phía offline của người bắn mới gây sát thương khi đạn tới. */
function attackFx(fx, fy, fz, tx, ty, tz, weaponId, ryDeg, hit = null) {
  const w = WEAPONS[weaponId]; if (!w) return;
  game.stats.attacks++;
  if (w.kind === "melee") {
    game.stats.meleeSwings++;
    slashArc(fx + Math.sin(ryDeg / 57.2958) * w.range * 0.55, 1.15, fz + Math.cos(ryDeg / 57.2958) * w.range * 0.55, ryDeg, "#eaf6ff", w.range);
    if (hit) applyMeleeHit(hit, weaponId);
    return;
  }
  if (w.kind === "flame" || w.kind === "frost") {
    const col = w.kind === "flame" ? "#ff7b2e" : "#aee6ff";
    for (let i = 0; i < 7; i++) {
      const t = rand(0.25, 1), px = lerp(fx, tx, t) + rand(-0.5, 0.5) * t, pz = lerp(fz, tz, t) + rand(-0.5, 0.5) * t;
      burst(px, rand(0.5, 1.5), pz, i % 3 ? col : (w.kind === "flame" ? "#ffb02e" : "#ffffff"), 2, 1.1);
    }
    if (hit) applyAreaHit(tx, tz, hit, weaponId);
    return;
  }
  if (w.kind === "sonic") {
    shockRing(fx + Math.sin(ryDeg / 57.2958) * 1.2, 1.1, fz + Math.cos(ryDeg / 57.2958) * 1.2, w.color, w.aoe);
    shockRing(tx, 0.4, tz, w.color, w.aoe * 0.8);
    burst(tx, ty, tz, w.color, 8, 2.4);
    if (hit) applyAreaHit(tx, tz, hit, weaponId);
    return;
  }
  // đạn / chùm / tên / nổ: từng viên bay thật
  const pellets = w.pellets || 1;
  muzzleFlash(fx, fy, fz, w.kind === "explosive" ? "#ffcf7a" : "#ffb02e", weaponId === "handCannon" || w.g === "shotgun" ? 1.7 : 1);
  if (w.kind === "bullet" || w.kind === "pellet") shellEject(fx, fy, fz, ryDeg);
  for (let i = 0; i < pellets; i++) {
    if (game.projectiles.length >= MAX_PROJECTILES) { const old = game.projectiles.shift(); old.e.destroy(); }
    const spreadA = (Math.random() - 0.5) * 2 * (w.spread || 0);
    const dx = tx - fx, dz = tz - fz, d = Math.max(0.6, Math.hypot(dx, dz));
    const ca = Math.cos(spreadA), sa = Math.sin(spreadA);
    const ex = fx + (dx * ca - dz * sa), ez = fz + (dx * sa + dz * ca);
    const fxKind = w.kind === "arrow" ? "arrow" : weaponId === "rocket" ? "rocket"
      : w.kind === "explosive" ? "explosive" : "bullet";
    const e = EFFECT_MODEL_BUILDERS[fxKind](modelHelpers(),
      { color: weaponId === "cannon" ? "#ff4d9d" : "#5a7a3a", emissive: weaponId === "cannon", long: w.g === "long" });
    e.transform.setPosition(fx, fy, fz);
    e.transform.lookAt(new G.Vector3(ex, ty, ez));
    game.projectiles.push({
      e, x: fx, y: fy, z: fz, sx: fx, sy: fy, sz: fz, tx: ex, ty, tz: ez,
      t: 0, dur: Math.max(0.05, d / (w.speed || 32)), kind: w.kind, weapon: weaponId,
      arc: weaponId === "grenadeLauncher" || weaponId === "bow" ? Math.min(2.6, d * 0.16) : weaponId === "rocket" ? 0.5 : 0,
      hit: i === 0 ? hit : (hit && pellets > 1 ? { ...hit, aoe: 0 } : null),
      trail: weaponId === "rocket",
    });
    game.stats.projectiles++;
  }
}
function damageEnemyOffline(en, dmg, weaponId, knock = 0, fromX = 0, fromZ = 0, opts = {}) {
  if (!game.enemies.has(en.id)) return;
  const w = WEAPONS[weaponId];
  dmg = Math.max(1, Math.round(dmg));
  en.hp -= dmg; game.stats.hits++;
  if (save.v2) {
    match.totalDmg += dmg; save.v2.stats.totalDmg += dmg;
    match.dmgLog.push([performance.now(), dmg]);
    if (match.dmgLog.length > 240) match.dmgLog.shift();
    addCombo(1, w && w.g === "melee" ? "melee" : "shot", en);
    if (opts.crit) { match.crits++; save.v2.stats.crits++; match.maxCrit = Math.max(match.maxCrit, dmg);
      save.v2.stats.maxCrit = Math.max(save.v2.stats.maxCrit || 0, dmg); }
    if (opts.head) { save.v2.stats.headshots++; match.headStreak++;
      if (match.headStreak >= 3) headBanner("🎯 HEADSHOT STREAK x" + match.headStreak, "", en); }
    if (en.boss) {
      const frac = en.hp / en.maxHp;
      for (const th of [0.75, 0.5, 0.25]) {
        const key = en.id + th;
        if (frac <= th && frac > 0 && !match.bossArmorStage[key]) {
          match.bossArmorStage[key] = 1;
          headBanner("💥 PHÁ GIÁP BOSS", "Máu Boss còn " + Math.round(frac * 100) + "%", en);
          popupDamage(en.x, 4.6, en.z, "PHÁ GIÁP!", "boom", null, en);
        }
      }
    }
  }
  if (w && w.kind === "frost") en.slowUntil = game.time + 1.6;
  if (knock > 0) {
    const dx = en.x - fromX, dz = en.z - fromZ, d = Math.max(0.4, Math.hypot(dx, dz));
    en.x = clamp(en.x + dx / d * knock * 0.55, -11, 11);
    en.z = clamp(en.z + dz / d * knock * 0.55, -13, 11);
    en.tx = en.x; en.tz = en.z;
  }
  const popKind = opts.head ? "head" : opts.crit ? "crit"
    : save.v2 && save.v2.ammoType === "fire" && w.kind !== "melee" ? "fire"
    : save.v2 && save.v2.ammoType === "frost" || (w && w.kind === "frost") ? "frost"
    : w && w.kind === "explosive" ? "boom" : w && w.g === "melee" ? "melee" : "normal";
  dmgNumber(en.x, 2.2 * en.model.scale, en.z,
    (opts.crit ? "CRIT " : opts.head ? "HEADSHOT " : "") + "-" + dmg,
    popKind === "crit" ? "#ffd94d" : popKind === "head" ? "#ff8a80" : w && w.g === "melee" ? "#ffe14d" : "#fff", popKind, en);
  if (save.v2 && save.v2.ammoType === "frost" && w.kind !== "melee") en.slowUntil = game.time + 1.2;
  burst(en.x, 1.25 * en.model.scale, en.z, w && w.kind === "frost" ? "#aee6ff" : "#ffd94d", 4, 2.2);
  if (en.hp <= 0) localEnemyDie(en, weaponId);
}
function applyMeleeHit(hit, weaponId) {
  const w = WEAPONS[weaponId], me = game.me;
  let any = false;
  for (const en of [...game.enemies.values()]) {
    const d = dist2(me.x, me.z, en.x, en.z);
    if (d > w.range + 0.7 * en.model.scale) continue;
    const ang = Math.abs(((Math.atan2(en.x - me.x, en.z - me.z) * 57.2958 - me.ry + 540) % 360) - 180);
    if (ang > 78 && en.id !== hit.targetId) continue;
    any = true;
    const dmg = Math.round(hit.dmg * (en.id === hit.targetId ? 1 : 0.65) * rand(0.92, 1.1));
    damageEnemyOffline(en, dmg, weaponId, w.knock, me.x, me.z, hit);
  }
  if (any) { game.stats.meleeHits++; trackMission("meleeHits"); }
  if (weaponId === "hammer") shockRing(me.x + Math.sin(me.ry / 57.2958) * 1.6, 0.3, me.z + Math.cos(me.ry / 57.2958) * 1.6, "#ffd94d", w.aoe);
}
function applyAreaHit(tx, tz, hit, weaponId) {
  const w = WEAPONS[weaponId];
  for (const en of [...game.enemies.values()]) {
    const d = dist2(tx, tz, en.x, en.z);
    if (en.id === hit.targetId || d <= (w.aoe || 1.2) + 0.5 * en.model.scale)
      damageEnemyOffline(en, Math.round(hit.dmg * (en.id === hit.targetId ? 1 : 0.6)), weaponId, w.knock, game.me.x, game.me.z, hit);
  }
}
function projectileArrive(pr) {
  burst(pr.tx, pr.ty, pr.tz, "#ffe9a8", pr.kind === "pellet" ? 2 : 4, 2.2);
  if (pr.kind === "explosive") explosionFx(pr.tx, Math.max(0.7, pr.ty), pr.tz, WEAPONS[pr.weapon].aoe);
  if (!pr.hit) return;
  const hit = pr.hit, w = WEAPONS[pr.weapon];
  if (hit.aoe > 0) { applyAreaHit(pr.tx, pr.tz, hit, pr.weapon); return; }
  const en = game.enemies.get(hit.targetId);
  if (en && dist2(pr.tx, pr.tz, en.x, en.z) < 2.2)
    damageEnemyOffline(en, Math.round(hit.dmg * rand(0.92, 1.1)), pr.weapon, w.knock, pr.sx, pr.sz, hit);
}

/* ---------------- thực thể quái / người chơi / pickup ---------------- */
function addEnemy(data) {
  if (game.enemies.has(data.id)) return game.enemies.get(data.id);
  const model = buildMonster(enemiesRoot, data.kind);
  const en = { ...data, tx: data.x, tz: data.z, model, walk: rand(0, 6), deadAt: 0, atkAt: 0 };
  model.entity.transform.setPosition(data.x, 0, data.z);
  const h = (data.boss ? 6.4 : 2.6 * model.scale);
  en.labelH = h;
  makeLabel("e" + data.id, data.boss ? "boss" : "",
    (data.boss ? `<div class="bossTag">BOSS - LVL ${40 + game.area.diff}</div>` : data.objective ? `<div class="bossTag" style="background:#7a4a00">🎯 THÁP PHÁO</div>` : `<div class="nm">${data.kind === "pig" ? "🐷" : ""} ${Math.ceil(data.hp)}</div>`) +
    `<div class="bar"><i style="width:100%"></i></div>`);
  game.enemies.set(data.id, en);
  return en;
}
function removeEnemy(id, died = true) {
  const en = game.enemies.get(id); if (!en) return;
  game.enemies.delete(id); removeLabel("e" + id);
  if (died) {
    burst(en.x, 1.2 * en.model.scale, en.z, "#ffd94d", en.boss ? 42 : 16, en.boss ? 5 : 3.4);
    en.deadAt = game.time; game.dying = game.dying || []; game.dying.push(en);
  } else en.model.entity.destroy();
}
function addRemotePlayer(p) {
  if (p.id === game.myId || game.players.has(p.id)) return;
  const model = buildSoldier(playersRoot, { weapon: WEAPONS[p.weapon] ? p.weapon : "pistol", armor: !!p.armor, ring: "#37c978", agent: p.agent || "rex", skin: p.skin || 0 });
  const rp = { ...p, tx: p.x, tz: p.z, try_: p.ry || 180, model, walk: 0, moving: false };
  model.entity.transform.setPosition(p.x, 0, p.z);
  makeLabel("p" + p.id, "", `<div class="nm">🟢 ${escapeHtml(p.name || "Người chơi")}</div><div class="bar"><i style="width:100%"></i></div>`);
  game.players.set(p.id, rp);
  toast("👥 " + (p.name || "Người chơi") + " đã vào cùng map!", 2200);
  renderPlayerList();
}
function removeRemotePlayer(id) {
  syncRemoteTeammates(id, []);
  const rp = game.players.get(id); if (!rp) return;
  rp.model.entity.destroy(); game.players.delete(id); removeLabel("p" + id); renderPlayerList();
}
function addPickup(pk) {
  if (game.pickups.has(pk.id)) return;
  const model = buildPickupModel(pickupsRoot, pk.item.kind);
  model.transform.setPosition(pk.x, 0, pk.z);
  makeLabel("k" + pk.id, "pk", `<div class="nm" title="${escapeHtml(pk.item.name || "")}">${ITEM_DEFS[pk.item.kind]?.icon || "🎁"}</div>`);
  game.pickups.set(pk.id, { ...pk, model, bob: rand(0, 6), askedAt: 0, noAutoUntil: pk.item.uid === game.lastDroppedUid ? performance.now() + 4000 : 0 });
}
function removePickup(id) {
  const pk = game.pickups.get(id); if (!pk) return;
  pk.model.destroy(); game.pickups.delete(id); removeLabel("k" + id);
}
function clearEntities() {
  for (const id of [...game.enemies.keys()]) removeEnemy(id, false);
  for (const id of [...game.players.keys()]) removeRemotePlayer(id);
  for (const id of [...game.pickups.keys()]) removePickup(id);
  for (const pr of game.projectiles) pr.e.destroy(); game.projectiles = [];
  for (const p of game.particles) p.e.destroy(); game.particles = [];
  game.dying = [];
  for (const tm of game.teammates || []) { tm.model.entity.destroy(); removeLabel("tm" + tm.id); }
  game.teammates = [];
  for (const [k, tm] of game.remoteTeammates || []) { tm.model.entity.destroy(); removeLabel("rtm" + k); }
  if (game.remoteTeammates) game.remoteTeammates.clear();
  if (game.demo) { for (const d of game.demo) d.entity.destroy(); game.demo = null; }
}
function makeDemo() {
  if (game.demo) return;
  const demoS = buildSoldier(playersRoot, { weapon: "assault", armor: true });
  demoS.entity.transform.setPosition(-3.4, 0, 2); demoS.entity.transform.setRotation(0, 168, 0);
  const demoM = buildMonster(enemiesRoot, "a03Grunt", "3-3");
  demoM.entity.transform.setPosition(3.2, 0, -3.5); demoM.entity.transform.setRotation(0, 12, 0);
  game.demo = [demoS, demoM];
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

/* ---------------- offline simulation (1 người, cùng luật với server) ---------------- */
/* ENEMY_STATS: registry js/monsters/index.js (chỉ số thật ở js/monsters/area-<x>/). */
function localStartWave() {
  if (game.phase !== "lobby" && game.phase !== "cleared") return;
  game.wave++; game.phase = "fighting"; game.resultShown = false;
  const diffMul = (1 + (game.area.diff - 1) * 0.22 + (game.wave - 1) * 0.3) * DIFFS[game.difficulty].hpMul;
  const mon = MONSTERS_BY_AREA[game.area.id]; // quái/boss/wave của area: js/monsters/area-<x>/
  const kinds = mon.kinds, bossKind = mon.boss;
  game.spawnQueue = [];
  match.waveTownStart = game.townHp;
  if (game.modeType === "training" || game.modeType === "pvp") {
    for (let i = 0; i < 6; i++) {
      const hp = 6000;
      addEnemy({ id: "TGT" + i + uid(), kind: i === 5 ? kinds[1] : "target", x: -7.5 + i * 3, z: -6 - (i % 2) * 3,
        ry: 0, hp, maxHp: hp, boss: i === 5, state: "attack", speed: 0, dmg: 0, objective: false, targetDummy: true });
    }
    banner("🎯 Bia tập — đo DPS/combo/crit, đổi vũ khí ở ô dưới", 2600);
  } else if (game.modeType === "raid") {
    const hp = Math.round(9000 * DIFFS[game.difficulty].hpMul);
    addEnemy({ id: "RAID" + uid(), kind: mon.raidBoss, x: 0, z: -8, ry: 0, hp, maxHp: hp, boss: true,
      state: "walk", speed: 0.55, dmg: 130 });
    for (let i = 0; i < 6; i++) game.spawnQueue.push(kinds[i % kinds.length]);
    banner("👹 RAID BOSS XUẤT HIỆN!", 2800);
  } else if (game.modeType === "tower") {
    const n = 6 + game.wave * 2;
    for (let i = 0; i < n; i++) game.spawnQueue.push(kinds[i % kinds.length]);
    if (game.wave % 5 === 0) game.spawnQueue.push(game.wave >= 15 ? mon.raidBoss : bossKind);
    banner("🗼 THÁP TẦNG " + game.wave + (game.wave % 5 === 0 ? " — BOSS!" : ""));
  } else if (game.modeType === "hunt") {
    const elites = mon.elites;
    for (let i = 0; i < 3 + game.wave; i++) game.spawnQueue.push(elites[i % elites.length]);
    if (game.wave >= game.maxWave) game.spawnQueue.push(bossKind);
  } else if (game.modeType === "operations") {
    game.objectivesLeft = 3;
    for (let i = 0; i < 3; i++) {
      const hp = Math.round(900 * diffMul);
      addEnemy({ id: "OBJ" + i + uid(), kind: kinds[1], x: -6 + i * 6, z: -9.5, ry: 0, hp, maxHp: hp, boss: false, state: "attack", speed: 0, dmg: 0, objective: true });
    }
    for (let i = 0; i < 14; i++) game.spawnQueue.push(kinds[i % kinds.length]);
    banner("🎯 Phá 3 tháp pháo + giữ thành!", 2600);
  } else {
    const wl = game.area.waveLayout || {};
    const n = game.modeType === "skirmish" ? (wl.skirmishBase || 6) + game.wave * (wl.skirmishPerWave || 2)
      : (wl.campaignBase || 5) + game.wave * (wl.campaignPerWave || 3);
    for (let i = 0; i < n; i++) game.spawnQueue.push(kinds[i % kinds.length]);
    if (game.modeType === "skirmish" && game.wave % 5 === 0) game.spawnQueue.push(bossKind);
    if ((game.modeType === "campaign" || game.modeType === "expedition") && game.wave === game.maxWave)
      game.spawnQueue.push(bossKind);
  }
  game.spawnDiff = diffMul * (game.modeType === "tower" ? 1 + (game.wave - 1) * 0.18 : 1); game.spawnTimer = 0.4;
  banner(game.modeType === "hunt" && game.wave >= game.maxWave ? "⚠️ BOSS XUẤT HIỆN!" : "WAVE " + game.wave + (game.maxWave >= 99 ? "" : "/" + game.maxWave));
  updateHud();
}
function localSpawn(kind) {
  const st = monsterStatsFor(game.area.id, kind);
  const hp = Math.round(st.hp * (game.spawnDiff || 1));
  const sp = game.area.spawn || { xMin: -8.5, xMax: 8.5, z: -12.5, bossX: 0 };
  addEnemy({ id: "L" + uid(), kind, x: kind.startsWith("boss") ? sp.bossX : rand(sp.xMin, sp.xMax), z: sp.z, ry: 0, hp, maxHp: hp, boss: kind.startsWith("boss"), state: "walk", speed: st.speed, dmg: st.dmg });
}
function localEnemyDie(en, weaponId) {
  const st = monsterStatsFor(game.area.id, en.kind);
  const rewardMul = DIFFS[game.difficulty].rewardMul * (game.modeType === "hunt" ? 1.5 : 1);
  const green = Math.round(st.green * (1 + game.area.diff * 0.12) * rewardMul * comboRewardMul()
      * (1 + talentLv("green1") * 0.04 + (baseLv("storage") - 1) * 0.04 + (gearSetCounts().gold >= 2 ? 0.08 : 0))),
    red = en.boss ? 45 : (Math.random() < 0.3 + talentLv("luck1") * 0.02 ? rand(2, 7) | 0 : 0);
  if (save.v2) {
    save.v2.stats.kills++;
    if (en.boss) save.v2.stats.bossKills++;
    if (weaponId && WEAPONS[weaponId] && WEAPONS[weaponId].g === "melee") save.v2.stats.meleeKills++;
    if (weaponId && WEAPONS[weaponId] && WEAPONS[weaponId].kind === "explosive") save.v2.stats.explosiveKills++;
    killPopup(en, weaponId || game.me.weapon);
    gainPassXp(en.boss ? 30 : 2);
    checkAchievements();
  }
  save.green += green; save.red += red;
  game.score++;
  trackMission("kills"); gainXp(en.boss ? 120 : 12);
  if (en.boss || Math.random() < 0.4) { const sc = Math.round((en.boss ? 35 : 3 + (Math.random() * 6 | 0)) * (1 + talentLv("scrap1") * 0.05 + (baseLv("workshop") - 1) * 0.05) * eventScrapMul()); save.scrap = (save.scrap || 0) + sc; dmgNumber(en.x, 3.0, en.z, "+" + sc + " 🔩", "#ffd94d", "loot", en); }
  dmgNumber(en.x, 2.4, en.z, "+" + green + " 🟩", "#a6f53c", "loot", en);
  if (red) dmgNumber(en.x, 2.9, en.z, "+" + red + " 🔴", "#ff8a80", "loot", en);
  if (en.objective) {
    game.objectivesLeft = Math.max(0, game.objectivesLeft - 1);
    banner("🎯 Phá tháp pháo! Còn " + game.objectivesLeft, 1800);
  }
  if (en.boss || Math.random() < 0.35) {
    const kinds = ["potion", "coin", "gem", "armor", "weapon-up"];
    const kind = en.boss ? (Math.random() < 0.5 ? "armor" : "weapon-up") : kinds[Math.random() * kinds.length | 0];
    addPickup({ id: "K" + uid(), x: en.x + rand(-0.6, 0.6), z: en.z + rand(-0.6, 0.6), item: { uid: uid(), kind, name: ITEM_DEFS[kind].name, rarity: en.boss ? "epic" : Math.random() < 0.3 ? "rare" : "common" } });
    if (en.boss) addPickup({ id: "K" + uid(), x: en.x + 1.4, z: en.z, item: { uid: uid(), kind: "gem", name: "Ngọc đỏ", rarity: "epic" } });
  }
  removeEnemy(en.id, true);
  updateCurrencyUI(); persist();
  if (game.modeType === "training" || game.modeType === "pvp") {
    if (!game.online && game.phase === "fighting")
      setTimeout(() => { if (game.mode === "game" && game.phase === "fighting")
        addEnemy({ id: "TGT" + uid(), kind: "target", x: rand(-8, 8), z: rand(-10, -4), ry: 0,
          hp: 6000, maxHp: 6000, boss: false, state: "attack", speed: 0, dmg: 0, targetDummy: true }); }, 900);
    return;
  }
  if (game.modeType === "operations" && game.objectivesLeft <= 0 && game.phase === "fighting") { endMatch(true); return; }
  checkLocalPhase();
}
function checkLocalPhase() {
  if (game.online || game.phase !== "fighting") return;
  if (game.enemies.size === 0 && game.spawnQueue.length === 0) {
    if (game.modeType === "training" || game.modeType === "pvp") return;
    if (game.wave >= game.maxWave) endMatch(true);
    else { game.phase = "cleared"; trackMission("waves");
      const perfect = game.townHp >= match.waveTownStart;
      banner(perfect ? "🌟 PERFECT WAVE " + game.wave + " — thành không mất máu!" : "✅ Sạch Wave " + game.wave + "!" + (game.modeType === "skirmish" ? " Điểm: " + game.score : ""));
      if (perfect) { bigBanner("🌟 PERFECT WAVE", "Thành nguyên vẹn · thưởng thêm"); save.green += 100; }
      if (game.modeType === "tower") {
        save.v2.towerBest = Math.max(save.v2.towerBest, game.wave);
        save.v2.stats.towerBest = save.v2.towerBest;
        if (game.wave % 5 === 0) grantReward({ red: 30 + game.wave * 2, scrap: 40 + game.wave * 4 }, "🗼 Mốc tháp tầng " + game.wave);
        checkAchievements();
      }
      const heal = Math.round(game.me.maxHp * 0.03 * (baseLv("medbay") - 1));
      if (heal > 0 && game.me.hp > 0) { game.me.hp = Math.min(game.me.maxHp, game.me.hp + heal);
        popupDamage(game.me.x, 2.6, game.me.z, "+" + heal + " 💚", "heal"); }
      save.green += Math.round((80 + game.wave * 30) * DIFFS[game.difficulty].rewardMul * comboRewardMul()); gainXp(40); updateCurrencyUI(); persist(); }
    updateHud();
  }
}
function endMatch(won, reward) {
  if (game.resultShown && game.phase === (won ? "won" : "lost")) return;
  game.phase = won ? "won" : "lost";
  game.resultShown = true;
  const stars = won ? (game.townHp > 66 ? 3 : game.townHp > 33 ? 2 : 1) : 0;
  let rGreen = 0, rRed = 0, rScrap = 0, rXp = won ? 160 : 40;
  if (won) {
    if ((save.progress[game.area.id] || 0) < stars) save.progress[game.area.id] = stars;
    trackMission("wins"); trackMission("waves");
    if (game.modeType === "hunt") trackMission("huntWins");
    if (!game.online) {
      const mul = DIFFS[game.difficulty].rewardMul * (game.modeType === "hunt" ? 1.5 : game.modeType === "expedition" ? 1.4 : 1);
      rGreen = Math.round((350 + game.area.diff * 60) * mul);
      rRed = 25; rScrap = 25 + game.area.diff * 4;
      save.green += rGreen; save.red += rRed; save.scrap = (save.scrap || 0) + rScrap;
    }
    banner("🏆 THẮNG! " + "★".repeat(stars) + "☆".repeat(3 - stars), 3000);
    burst(game.me.x, 2.5, game.me.z, "#ffd94d", 50, 5);
  } else banner("💥 THÀNH ĐÃ VỠ…", 3000);
  if (save.v2) {
    finishMatchStats(won);
    const comboBonus = Math.min(600, match.comboMax * 3);
    if (won && comboBonus > 0) { save.green += comboBonus; rGreen += comboBonus; }
    if (won && game.townHp >= 100) bigBanner("🏰 NO DAMAGE", "Thành nguyên vẹn 100%");
  }
  gainXp(rXp);
  updateCurrencyUI(); persist(); updateHud();
  setTimeout(() => showResult(won, stars, { green: rGreen, red: rRed, scrap: rScrap, xp: rXp }), 1400);
}
function showResult(won, stars, r) {
  if (game.mode !== "game") return;
  $("resultTitle").textContent = won ? "🏆 CHIẾN THẮNG" : "💥 THẤT BẠI";
  $("resultStars").textContent = won ? "★".repeat(stars) + "☆".repeat(3 - stars) : "☆☆☆";
  $("resultSub").textContent = modeOf(game.modeType).name + " · EP " + game.area.id + " · " + DIFFS[game.difficulty].name
    + " · Hạ " + game.score + " quái · Thành " + Math.max(0, Math.ceil(game.townHp)) + "%"
    + (game.modeType === "expedition" && won ? " · Chặng " + (game.expeditionStage + 1) + "/3" : "");
  $("resultRewards").innerHTML =
    (r.green ? `<span>+${r.green} 🟩</span>` : "") + (r.red ? `<span>+${r.red} 🔴</span>` : "")
    + (r.scrap ? `<span>+${r.scrap} 🔩</span>` : "") + `<span>+${r.xp} XP</span>`
    + (game.online ? `<span>Thưởng đã cộng vào save server</span>` : "");
  const rs = $("resultStats");
  if (rs) rs.innerHTML = [["🔥 Combo tối đa", match.comboMax], ["🎯 Crit", match.crits],
    ["💥 Crit cao nhất", fmt(match.maxCrit)], ["⚔️ Tổng sát thương", fmt(match.totalDmg)],
    ["☠️ Chuỗi hạ gục", match.streak], ["👹 Đã hạ", match.kills]]
    .map(([k, v]) => `<div><b>${v}</b>${k}</div>`).join("");
  $("resultRevive").style.display = !won && !game.online ? "inline-block" : "none";
  $("resultNext").style.display = won ? "inline-block" : "none";
  $("resultSheet").style.display = "block";
}
function resetMatch() {
  clearEntities();
  game.wave = 0; game.phase = "lobby"; game.townHp = game.townMax; game.score = 0; game.resultShown = false;
  $("resultSheet").style.display = "none";
  game.me.hp = game.me.maxHp; game.me.x = 0; game.me.z = 6; game.me.dead = false;
  game.me.ammo = fullAmmo(); game.me.reloadUntil = 0;
  if (typeof resetMatchStats === "function") resetMatchStats();
  updateHud();
}

/* ---------------- online WebSocket ---------------- */
function wsSend(obj) { if (game.ws && game.ws.readyState === 1) game.ws.send(JSON.stringify(obj)); }
function syncInvToServer() {
  if (game.online && game.mode === "game") wsSend({ t: "inv", inventory: save.inventory, currency: { green: save.green, red: save.red }, progress: save.progress, weapon: save.weapon, quickSlots: save.quickSlots, weaponLv: save.weaponLv, agent: save.agent, skin: save.skin, profile: save.v2 ? profileObj() : undefined });
}
function connectOnline(area) {
  return new Promise((resolve) => {
    if (STATIC_HOST) return resolve(false);
    const proto = location.protocol === "https:" ? "wss://" : "ws://";
    let done = false;
    try { game.ws = new WebSocket(proto + location.host + "/ws"); } catch (e) { return resolve(false); }
    const to = setTimeout(() => { if (!done) { done = true; try { game.ws.close(); } catch (e) {} resolve(false); } }, 4500);
    game.ws.onopen = () => wsSend({ t: "join", deviceId, name: save.name || "Lính Town", area: area.id, weapon: save.weapon, quickSlots: save.quickSlots, weaponLv: save.weaponLv, agent: save.agent, skin: save.skin, mode: game.modeType, difficulty: game.difficulty, profile: save.v2 ? profileObj() : undefined });
    game.ws.onmessage = (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === "welcome" && !done) { done = true; clearTimeout(to); handleWelcome(m); resolve(true); return; }
      handleNet(m);
    };
    game.ws.onclose = () => {
      if (!done) { done = true; clearTimeout(to); resolve(false); return; }
      if (game.mode === "game" && game.online) {
        toast("🔌 Mất kết nối — đang nối lại, giữ nguyên vị trí/túi đồ…", 3000);
        setTimeout(async () => { if (game.mode === "game" && game.online) { const ok = await connectOnline(game.area); if (!ok) toast("Chưa nối lại được. Kiểm tra server rồi vào lại Area.", 4000); } }, 2000);
      }
    };
    game.ws.onerror = () => {};
  });
}
function handleWelcome(m) {
  game.myId = m.id; game.wave = m.wave; game.maxWave = m.maxWave; game.townHp = m.townHp; game.townMax = m.townMax; game.phase = m.phase;
  clearEntities();
  // Gộp thay vì ghi đè: chơi offline lâu rồi mới online lần đầu không mất tiền/túi local.
  if (Array.isArray(m.inventory) && m.inventory.length) {
    const have = new Set(save.inventory.map((it) => it.uid));
    for (const it of m.inventory) if (it && !have.has(it.uid)) save.inventory.push(it);
  }
  if (m.currency) {
    save.green = Math.max(save.green || 0, m.currency.green ?? 0);
    save.red = Math.max(save.red || 0, m.currency.red ?? 0);
  }
  if (m.progress) save.progress = { ...save.progress, ...m.progress };
  if (m.weaponLv) for (const id of WEAPON_IDS) save.weaponLv[id] = Math.max(save.weaponLv[id] || 1, m.weaponLv[id] || 1);
  if (Array.isArray(m.quickSlots) && m.quickSlots.length === 3 && m.quickSlots.every((x) => WEAPONS[x])) save.quickSlots = m.quickSlots;
  if (m.weapon && WEAPONS[m.weapon]) { save.weapon = m.weapon; game.me.weapon = m.weapon; }
  if (m.agent && AGENTS.some((a) => a.id === m.agent)) save.agent = m.agent;
  if (typeof m.skin === "number") save.skin = clamp(m.skin, 0, SKINS.length - 1);
  if (m.maxWave) game.maxWave = m.maxWave;
  if (m.profile && save.v2) { /* server giữ profile, client giữ save.v2 chi tiết */ }
  if (m.clan !== undefined) lastClan = m.clan;
  if (m.leaderboard || m.clans) lastSocial = { ...(lastSocial || {}), leaderboard: m.leaderboard || [], clans: m.clans || [] };
  buildWeaponBar(); rebuildMyGun();
  const meP = (m.players || []).find((p) => p.id === m.id);
  if (meP) { game.me.x = meP.x; game.me.z = meP.z; game.me.hp = meP.hp || game.me.maxHp; }
  for (const p of m.players || []) { addRemotePlayer(p); if (p.id !== game.myId) syncRemoteTeammates(p.id, p.teammates); }
  for (const e of m.enemies || []) addEnemy(e);
  for (const k of m.pickups || []) addPickup(k);
  updateCurrencyUI(); updateHud(); renderPlayerList();
}
function handleNet(m) {
  switch (m.t) {
    case "playerJoin": addRemotePlayer(m.player); syncRemoteTeammates(m.player.id, m.player.teammates); break;
    case "playerLeave": removeRemotePlayer(m.id); break;
    case "player": {
      const rp = game.players.get(m.id);
      if (rp) { rp.tx = m.x; rp.tz = m.z; rp.try_ = m.ry; rp.moving = m.moving; rp.hp = m.hp;
        syncRemoteTeammates(m.id, m.teammates);
        if (m.weapon && WEAPONS[m.weapon] && rp.weapon !== m.weapon) { rp.weapon = m.weapon; if (rp.model.gun) { if (rp.model.gun.entity.dual) rp.model.gun.entity.dual.destroy(); rp.model.gun.entity.destroy(); } rp.model.gun = buildWeaponModel(rp.model.handR, m.weapon, 1); }
        const agentChanged = (m.agent && rp.agent !== m.agent) || (typeof m.skin === "number" && rp.skin !== m.skin);
        if (agentChanged) { rp.agent = m.agent || rp.agent; rp.skin = typeof m.skin === "number" ? m.skin : rp.skin; }
        if ((m.armor !== undefined && rp.armor !== m.armor) || agentChanged) { rp.armor = m.armor; const old = rp.model; rp.model = buildSoldier(playersRoot, { weapon: rp.weapon || "pistol", armor: !!m.armor, ring: "#37c978", agent: rp.agent || "rex", skin: rp.skin || 0 }); rp.model.entity.transform.setPosition(rp.x, 0, rp.z); old.entity.destroy(); }
      } break; }
    case "tick": {
      game.wave = m.wave; game.maxWave = m.maxWave; game.townHp = m.townHp; game.phase = m.phase;
      const seen = new Set();
      for (const e of m.enemies) { seen.add(e.id); const en = game.enemies.get(e.id) || addEnemy(e); en.tx = e.x; en.tz = e.z; en.hp = e.hp; en.maxHp = e.maxHp; en.state = e.state; }
      for (const id of [...game.enemies.keys()]) if (!seen.has(id)) removeEnemy(id, false);
      updateHud(); break; }
    case "spawn": addEnemy(m.enemy); break;
    case "attack": { // người khác đánh/bắn: vẽ đúng kiểu vũ khí của họ (đạn bay/vung/phun/nổ)
      if (m.by !== game.myId) {
        const rp = game.players.get(m.by);
        const en = game.enemies.get(m.target);
        const tx = en ? en.x : m.tx, tz = en ? en.z : m.tz, ty = en ? 1.2 * en.model.scale : 1.1;
        if (rp) { rp.weapon = m.weapon; rp.attackT = 1; rp.recoil = 1; rp.try_ = Math.atan2(tx - rp.x, tz - rp.z) * 57.2958; }
        const sx = m.teammate ? m.x : rp ? rp.x : m.x, sz = m.teammate ? m.z : rp ? rp.z : m.z;
        const ry = Math.atan2(tx - sx, tz - sz) * 57.2958;
        attackFx(sx + Math.sin(ry / 57.2958) * 0.95, 1.18, sz + Math.cos(ry / 57.2958) * 0.95, tx, ty, tz, m.weapon, ry, null);
      }
      break; }
    case "hit": { const en = game.enemies.get(m.target); if (en) { en.hp = m.hp;
      const mine = m.by === game.myId;
      if (mine && save.v2) { addCombo(Math.max(1, m.comboHits || 1), m.kind === "melee" ? "melee" : "shot", en); match.totalDmg += m.dmg; save.v2.stats.totalDmg += m.dmg;
        match.dmgLog.push([performance.now(), m.dmg]);
        if (m.crit) { match.crits++; save.v2.stats.crits++; match.maxCrit = Math.max(match.maxCrit, m.dmg); } }
      if (mine || m.crit) dmgNumber(en.x, 2.2 * en.model.scale, en.z,
        (m.crit ? "CRIT " : "") + "-" + m.dmg, m.crit ? "#ffd94d" : mine ? "#fff" : "#9fd8ff",
        m.crit ? "crit" : m.kind === "frost" ? "frost" : m.kind === "explosive" ? "boom" : m.kind === "melee" ? "melee" : "normal", en);
      burst(en.x, 1.25 * en.model.scale, en.z, "#ffd94d", 3, 2); } break; }
    case "enemyDie": { const en = game.enemies.get(m.id); if (m.by === game.myId) { game.score++; trackMission("kills"); gainXp(en && en.boss ? 120 : 12); if (en && en.objective) game.objectivesLeft = Math.max(0, game.objectivesLeft - 1);
      if (save.v2) { save.v2.stats.kills++; if (en && en.boss) save.v2.stats.bossKills++;
        if (WEAPONS[game.me.weapon].g === "melee") save.v2.stats.meleeKills++;
        if (WEAPONS[game.me.weapon].kind === "explosive") save.v2.stats.explosiveKills++;
        killPopup(en, game.me.weapon); gainPassXp(en && en.boss ? 30 : 2); checkAchievements(); } }
      else if (en && en.boss) headBanner("👑 BOSS ĐÃ HẠ", "Đồng đội hạ Boss!", en);
      if (en && m.by === game.myId && m.reward) { save.green += m.reward.green || 0; save.red += m.reward.red || 0; save.scrap = (save.scrap || 0) + (m.reward.scrap || 0); dmgNumber(en.x, 2.6, en.z, "+" + (m.reward.green || 0) + " 🟩", "#a6f53c", "loot", en); updateCurrencyUI(); persist(); } removeEnemy(m.id, true); break; }
    case "pickupSpawn": addPickup(m.pickup); break;
    case "pickupGone": removePickup(m.id); break;
    case "pickupGrant": removePickup(m.pickup.id); grantItem(m.pickup.item); break;
    case "townHit": game.townHp = m.townHp; banner("🏰 Thành bị đánh! " + Math.ceil(game.townHp) + "%", 1400); updateHud(); break;
    case "playerHp": if (m.id === game.myId) { const lost = game.me.hp - m.hp; game.me.hp = m.hp;
      if (lost > 0) { dmgNumber(game.me.x, 2.3, game.me.z, "-" + Math.round(lost), "#ff8a80", "hurt");
        match.combo = Math.floor(match.combo * 0.85); updateComboUI(); }
      if (m.hp <= 0) { banner("💀 Bạn ngã xuống — hồi sinh sau 3s", 2600); breakCombo("ngã xuống"); } updateHud(); }
      else { const rp = game.players.get(m.id); if (rp) rp.hp = m.hp; } break;
    case "skill": onRemoteSkill(m); break;
    case "skillCd": game.skillReadyAt = Math.max(game.skillReadyAt || 0, Date.now() - performance.timeOrigin + (m.until - Date.now()) + performance.now() - performance.now()); game.skillReadyAt = performance.now() + Math.max(0, m.until - Date.now()); updateSkillBtn(); break;
    case "comboMilestone": if (m.by !== game.myId) headBanner("🔥 COMBO x" + m.combo, (m.name || "Đồng đội"), { id: m.target, x: m.x ?? game.me.x, z: m.z ?? game.me.z, labelH: 2.6 }); break;
    case "socialData": case "clanData": case "clanChat": case "invite": case "inviteSent": handleSocialMsg(m); break;
    case "pvpHit": { const isMe = m.target === game.myId;
      const rp = game.players.get(m.target);
      const tx = isMe ? game.me.x : rp ? rp.x : 0, tz = isMe ? game.me.z : rp ? rp.z : 0;
      if (isMe) { game.me.hp = m.hp; dmgNumber(tx, 2.3, tz, "-" + m.dmg, "#ff8a80", "hurt"); match.combo = Math.floor(match.combo * 0.85); updateComboUI(); updateHud(); }
      else { if (rp) rp.hp = m.hp;
        if (m.by === game.myId) { const anch = { id: m.target, x: tx, z: tz, labelH: 2.45 }; addCombo(Math.max(1, m.comboHits || 1), "shot", anch); match.totalDmg += m.dmg;
          dmgNumber(tx, 2.3, tz, (m.crit ? "CRIT " : "") + "-" + m.dmg, m.crit ? "#ffd94d" : "#fff", m.crit ? "crit" : "normal", anch); } }
      burst(tx, 1.2, tz, "#ffd94d", 5, 2.4); break; }
    case "pvpKill": {
      if (m.by === game.myId) { game.score = (m.scores && m.scores[game.myId]) || game.score + 1;
        const rp2 = game.players.get(m.target); const anch2 = rp2 ? { id: m.target, x: rp2.x ?? rp2.tx, z: rp2.z ?? rp2.tz, labelH: 2.45 } : match.comboAnchor;
        headBanner("⚔️ HẠ ĐỐI THỦ", "Điểm của bạn: " + game.score + "/10", anch2); killPopup(null, game.me.weapon, anch2); }
      else feed("⚔️ Một người chơi đã bị hạ trong Arena", "#ff8a80");
      if (m.target === game.myId) { banner("💀 Bạn bị hạ — hồi sinh sau 3s", 2600); breakCombo("bị hạ"); }
      updateHud(); break; }
    case "raidResult": {
      bigBanner("👹 RAID BOSS ĐÃ HẠ", "Thưởng theo đóng góp sát thương");
      for (const row of m.rows || []) feed("👹 " + row.name + ": " + fmt(row.dmg) + " dmg (" + row.pct + "%)", "#ffd94d");
      break; }
    case "phase": game.phase = m.phase; game.wave = m.wave; if (m.townHp !== undefined) game.townHp = m.townHp;
      if (m.reward && (m.reward.green || m.reward.red)) { save.green += m.reward.green || 0; save.red += m.reward.red || 0; updateCurrencyUI(); } // thưởng server cộng trước khi persist, tránh ghi đè
      if (m.phase === "fighting") banner(m.wave === game.maxWave ? "⚠️ BOSS XUẤT HIỆN!" : "WAVE " + m.wave + "/" + game.maxWave);
      if (m.phase === "cleared") { banner(game.townHp >= match.waveTownStart ? "🌟 PERFECT WAVE " + m.wave + "!" : "✅ Sạch Wave " + m.wave + "!");
        if (game.modeType === "tower") { save.v2.towerBest = Math.max(save.v2.towerBest, m.wave);
          save.v2.stats.towerBest = save.v2.towerBest; checkAchievements(); persist(); } }
      if (m.phase === "won") endMatch(true);
      if (m.phase === "lost") endMatch(false);
      if (m.phase === "lobby") resetMatch();
      updateHud(); break;
    case "chat": addChat(m.from, m.text); break;
    case "error": toast("⚠️ " + m.msg); break;
  }
}
function grantItem(item) {
  save.inventory.push(item);
  toastStack((ITEM_DEFS[item.kind]?.icon || "🎁") + " Nhặt được: " + item.name + " (" + (RARITY[item.rarity]?.[0] || "") + ")");
  popupDamage(game.me.x, 2.7, game.me.z, (ITEM_DEFS[item.kind]?.icon || "🎁") + " " + item.name, "loot");
  if (item.rarity === "epic") feed("💎 Đồng đội/bạn nhặt đồ Sử thi: " + item.name, "#c77dff");
  burst(game.me.x, 1.4, game.me.z, "#ffd94d", 14, 2.6);
  persist(); renderInventory();
}

/* ---------------- đồng đội tự chiến đấu ---------------- */
function spawnTeammates() {
  for (const tm of game.teammates) { tm.model.entity.destroy(); removeLabel("tm" + tm.id); }
  game.teammates = [];
  if (!save.teammates.bring) return;
  const offsets = [[-2.2, 1.2], [2.2, 1.2], [-3.4, 2.6], [3.4, 2.6], [0, 3.4]];
  save.teammates.team.filter((id) => save.teammates.unlocked[id]).slice(0, 5).forEach((id, i) => {
    const def = TEAMMATES.find((t) => t.id === id), d = save.teammates.data[id];
    const model = buildTeammate(playersRoot, id);
    const maxHp = Math.round(1200 * def.hpMul * (1 + (d.level - 1) * 0.12 + d.star * 0.25));
    const tm = { id, def, data: d, model, x: game.me.x + offsets[i][0], z: game.me.z + offsets[i][1],
      ry: 180, hp: maxHp, maxHp, walk: rand(0, 6), lastShot: 0, skillAt: 0, deadUntil: 0, offset: offsets[i], attackT: 0, recoil: 0 };
    model.entity.transform.setPosition(tm.x, 0, tm.z);
    makeLabel("tm" + id, "tm", `<div class="nm">${def.icon} ${def.name.split(" — ")[0]} Lv${d.level}</div><div class="bar"><i style="width:100%;background:#37e08a"></i></div>`);
    game.teammates.push(tm);
  });
}
function updateTeammates(dt) {
  const now = performance.now(), me = game.me;
  game.teammates.forEach((tm, tmIdx) => { tm._lblDy = -(tmIdx % 3) * 20; });
  for (const tm of game.teammates) {
    const lbl = game.labels.get("tm" + tm.id);
    if (tm.hp <= 0) {
      tm.model.entity.transform.setRotation(0, tm.ry, 82);
      if (lbl) placeLabel(lbl, tm.x, 1.2, tm.z, tm._lblDy || 0);
      if (now >= tm.deadUntil) { tm.hp = tm.maxHp; tm.x = me.x + tm.offset[0]; tm.z = me.z + tm.offset[1];
        tm.model.entity.transform.setRotation(0, tm.ry, 0);
        dmgNumber(tm.x, 2.3, tm.z, "💚 HỒI SINH", "#37e08a", "heal"); }
      continue;
    }
    const w = WEAPONS[tm.data.weapon] || WEAPONS.pistol;
    let target = null, best = 1e9;
    for (const en of game.enemies.values()) { const d = dist2(tm.x, tm.z, en.x, en.z);
      const score = d - (en.boss ? 3 : 0) - (en.z > 6 ? 2 : 0);
      if (score < best) { best = score; target = en; } }
    const wantRange = tm.def.role === "melee" ? 1.5 : tm.def.role === "sniper" ? Math.min(w.range - 1, 11)
      : tm.def.role === "support" ? 6.5 : Math.min(w.range - 0.6, 8);
    let gx = me.x + tm.offset[0], gz = me.z + tm.offset[1];
    if (target && game.phase === "fighting") {
      const d = dist2(tm.x, tm.z, target.x, target.z);
      if (d > wantRange) { gx = target.x; gz = target.z; }
      else if (d < wantRange * 0.55 && tm.def.role !== "melee") { gx = tm.x + (tm.x - target.x); gz = tm.z + (tm.z - target.z); }
      else { gx = tm.x; gz = tm.z; }
      tm.ry = Math.atan2(target.x - tm.x, target.z - tm.z) * 57.2958;
    } else if (Math.hypot(gx - tm.x, gz - tm.z) > 0.4)
      tm.ry = Math.atan2(gx - tm.x, gz - tm.z) * 57.2958;
    const dx = gx - tm.x, dz = gz - tm.z, dl = Math.hypot(dx, dz);
    const moving = dl > 0.35;
    if (moving) { const spd = (tm.def.role === "melee" ? 7.2 : 6.2) * dt;
      tm.x = clamp(tm.x + dx / dl * Math.min(spd, dl), -11, 11);
      tm.z = clamp(tm.z + dz / dl * Math.min(spd, dl), -12.5, 11.5);
      tm.walk += dt * 11; }
    // kỹ năng riêng cooldown 12s
    if (target && game.phase === "fighting" && now - tm.skillAt > 12000) {
      tm.skillAt = now;
      if (tm.def.role === "support") {
        me.hp = Math.min(me.maxHp, me.hp + me.maxHp * 0.18);
        for (const o of game.teammates) if (o.hp > 0) o.hp = Math.min(o.maxHp, o.hp + o.maxHp * 0.22);
        shockRing(me.x, 0.4, me.z, "#37e08a", 4.5);
        dmgNumber(me.x, 2.5, me.z, "💚 +" + Math.round(me.maxHp * 0.18), "#37e08a", "heal");
        popupDamage(tm.x, 2.6, tm.z, "💚 " + tm.def.skill, "skill");
      } else if (tm.def.role === "tank") {
        shockRing(tm.x, 0.4, tm.z, "#ffd94d", 4);
        if (!game.online) for (const en of [...game.enemies.values()])
          if (dist2(tm.x, tm.z, en.x, en.z) < 4) damageEnemyOffline(en, 220 * tm.def.dmgMul, tm.data.weapon, 1.6, tm.x, tm.z, {});
        popupDamage(tm.x, 2.6, tm.z, "🛡️ " + tm.def.skill, "skill");
      } else {
        burst(target.x, 1.3, target.z, tm.def.accent, 16, 3.6);
        if (!game.online) damageEnemyOffline(target, (tm.def.role === "sniper" ? 650 : 380) * tm.def.dmgMul, tm.data.weapon, 0, tm.x, tm.z, { crit: true });
        popupDamage(target.x, target.labelH || 2.6, target.z, tm.def.icon + " " + tm.def.skill, "skill", null, target);
      }
    }
    if (target && game.phase === "fighting" && dist2(tm.x, tm.z, target.x, target.z) <= w.range + 0.55 * target.model.scale
        && now - tm.lastShot >= w.rate * 1.15) {
      tm.lastShot = now; tm.recoil = 1; tm.attackT = 1;
      const lvMul = 1 + ((save.weaponLv[tm.data.weapon] || 1) - 1) * 0.25;
      const crit = Math.random() < 0.15;
      const dmg = w.dmg * lvMul * tm.def.dmgMul * (1 + (tm.data.level - 1) * 0.08 + tm.data.star * 0.2) * (crit ? 1.8 : 1) * 0.72;
      const gx2 = tm.x + Math.sin(tm.ry / 57.2958) * 0.95, gz2 = tm.z + Math.cos(tm.ry / 57.2958) * 0.95;
      const hit = game.online ? null : { targetId: target.id, dmg, aoe: w.aoe || 0, crit, byTeammate: tm.id };
      attackFx(gx2, 1.18, gz2, target.x, 1.2 * target.model.scale, target.z, tm.data.weapon, tm.ry, hit);
      if (game.online) wsSend({ t: "teammateShoot", teammate: tm.id, target: target.id,
        weapon: tm.data.weapon, weaponLv: save.weaponLv[tm.data.weapon] || 1,
        x: +tm.x.toFixed(2), z: +tm.z.toFixed(2), powerMul: Math.min(2.6, 0.72 * tm.def.dmgMul * (1 + tm.data.star * 0.2)) });
    }
    tm.recoil = Math.max(0, tm.recoil - dt * 9);
    tm.attackT = Math.max(0, tm.attackT - dt * 3.2);
    const bob = moving ? Math.abs(Math.sin(tm.walk)) * 0.09 : Math.sin(game.time * 2.2 + tm.walk) * 0.02;
    tm.model.entity.transform.setPosition(tm.x, bob, tm.z);
    tm.model.entity.transform.setRotation(0, tm.ry, 0);
    const sw = moving ? Math.sin(tm.walk) * 42 : 0;
    tm.model.legL.transform.setRotation(sw, 0, 0); tm.model.legR.transform.setRotation(-sw, 0, 0);
    const swingA = Math.sin((1 - tm.attackT) * Math.PI);
    tm.model.armR.transform.setRotation(w.kind === "melee" ? -swingA * 95 + 18 : -tm.recoil * 10, 0, 0);
    if (tm.model.gun && tm.model.gun.spin && tm.recoil > 0.25) tm.model.gun.spin.transform.setRotation(0, 0, game.time * 900);
    if (lbl) { placeLabel(lbl, tm.x, 2.45, tm.z, tm._lblDy || 0);
      const bar = lbl.querySelector(".bar i"); if (bar) bar.style.width = clamp(tm.hp / tm.maxHp * 100, 0, 100) + "%"; }
  }
  // đồng đội người khác (online): nội suy vị trí
  for (const [k, tm] of game.remoteTeammates) {
    tm.x = lerp(tm.x, tm.tx, Math.min(1, dt * 10)); tm.z = lerp(tm.z, tm.tz, Math.min(1, dt * 10));
    tm.model.entity.transform.setPosition(tm.x, Math.abs(Math.sin(game.time * 7 + tm.walk)) * 0.05, tm.z);
    tm.model.entity.transform.setRotation(0, tm.ry, 0);
    const lbl = game.labels.get("rtm" + k);
    if (lbl) { placeLabel(lbl, tm.x, 2.45, tm.z);
      const bar = lbl.querySelector(".bar i"); if (bar) bar.style.width = clamp(tm.hp / tm.maxHp * 100, 0, 100) + "%"; }
  }
}
function syncRemoteTeammates(ownerId, list) {
  const seen = new Set();
  for (const t of list || []) {
    if (!TEAMMATES.some((x) => x.id === t.id)) continue;
    const key = ownerId + ":" + t.id; seen.add(key);
    let tm = game.remoteTeammates.get(key);
    if (!tm) {
      const def = TEAMMATES.find((x) => x.id === t.id);
      const model = buildTeammate(playersRoot, t.id, { weapon: WEAPONS[t.weapon] ? t.weapon : def.weapon, gear: [] });
      tm = { ...t, def, model, x: t.x, z: t.z, tx: t.x, tz: t.z, walk: rand(0, 6) };
      model.entity.transform.setPosition(t.x, 0, t.z);
      makeLabel("rtm" + key, "tm", `<div class="nm">${def.icon} ${def.name.split(" — ")[0]}</div><div class="bar"><i style="width:100%;background:#37e08a"></i></div>`);
      game.remoteTeammates.set(key, tm);
    } else { tm.tx = t.x; tm.tz = t.z; tm.ry = t.ry; tm.hp = t.hp; tm.maxHp = t.maxHp; }
  }
  for (const [k, tm] of [...game.remoteTeammates])
    if (k.startsWith(ownerId + ":") && !seen.has(k)) { tm.model.entity.destroy(); removeLabel("rtm" + k); game.remoteTeammates.delete(k); }
}

/* ---------------- vòng lặp chính (Script.onUpdate) ---------------- */
game.tick = function (dt, fxDt = dt) {
  game.time += dt;
  if (typeof updateAnchoredPopups === "function") updateAnchoredPopups();
  if (game.blackBall) { game.blackBall.transform.setRotation(0, game.time * 24, 0); game.blackBall.transform.setPosition(0, 2.3 + Math.sin(game.time * 1.6) * 0.18, -6); }
  // đạn bay + hạt luôn chạy để màn hình chính cũng sống
  for (let i = game.projectiles.length - 1; i >= 0; i--) {
    const pr = game.projectiles[i]; pr.t += fxDt;
    const k = clamp(pr.t / pr.dur, 0, 1);
    pr.x = lerp(pr.sx, pr.tx, k); pr.z = lerp(pr.sz, pr.tz, k);
    pr.y = lerp(pr.sy, pr.ty, k) + Math.sin(k * Math.PI) * (pr.arc || 0);
    pr.e.transform.setPosition(pr.x, pr.y, pr.z);
    if (pr.trail && Math.random() < 0.75) burst(pr.x, pr.y, pr.z, "#ffb02e", 1, 0.5);
    if (k >= 1) { projectileArrive(pr); pr.e.destroy(); game.projectiles.splice(i, 1); }
  }
  for (let i = game.particles.length - 1; i >= 0; i--) {
    const pt = game.particles[i]; pt.life -= fxDt;
    pt.vy -= (pt.flat ? 0 : 7) * fxDt; pt.x += pt.vx * fxDt; pt.y += pt.vy * fxDt; pt.z += pt.vz * fxDt;
    if (pt.y < 0.06 && !pt.flat) { pt.y = 0.06; pt.vy *= -0.4; }
    pt.e.transform.setPosition(pt.x, pt.y, pt.z);
    if (pt.growTo) { const sc = lerp(0.4, pt.growTo, 1 - clamp(pt.life / 0.38, 0, 1)); pt.e.transform.setScale(sc, sc, sc); }
    if (pt.spin) pt.e.transform.setRotation(game.time * pt.spin * 57, game.time * 300, 0);
    if (pt.life <= 0) { pt.e.destroy(); game.particles.splice(i, 1); }
  }
  if (game.dying) for (let i = game.dying.length - 1; i >= 0; i--) { const en = game.dying[i]; const t = game.time - en.deadAt; en.model.body.transform.setRotation((en.kind === "crawler" || en.kind === "pig" ? 38 : 0) - Math.min(t * 190, 88), 0, 0); en.model.entity.transform.setPosition(en.x, -Math.max(0, t - 0.55) * 1.4, en.z); if (t > 1.15) { en.model.entity.destroy(); game.dying.splice(i, 1); } }
  if (game.mode !== "game") { // camera xoay nhẹ ở màn hình chính
    const a = game.time * 0.07;
    game.camPos.set(Math.sin(a) * 17, 15, 19); game.camTarget.set(0, 0.5, -3);
    camE.transform.setPosition(game.camPos.x, game.camPos.y, game.camPos.z);
    camE.transform.lookAt(game.camTarget);
    return;
  }
  const me = game.me;
  if (save.v2 && match.combo > 0) {
    match.comboTimer -= dt;
    if (match.comboTimer <= 0) breakCombo("hết giờ"); else updateComboUI();
  }
  if (save.v2 && talentLv("regen1") > 0 && me.hp > 0 && me.hp < me.maxHp)
    me.hp = Math.min(me.maxHp, me.hp + me.maxHp * 0.004 * talentLv("regen1") * dt);
  /* di chuyển: joystick + WASD */
  let mx = game.joy.x, mz = game.joy.y;
  if (game.keys["KeyA"] || game.keys["ArrowLeft"]) mx -= 1;
  if (game.keys["KeyD"] || game.keys["ArrowRight"]) mx += 1;
  if (game.keys["KeyW"] || game.keys["ArrowUp"]) mz -= 1;
  if (game.keys["KeyS"] || game.keys["ArrowDown"]) mz += 1;
  const ml = Math.hypot(mx, mz);
  me.moving = ml > 0.12 && me.hp > 0;
  if (me.moving) {
    mx /= Math.max(ml, 1); mz /= Math.max(ml, 1);
    const spd = 6.4 * agentOf(save.agent).speed * (save.v2 ? 1 + talentLv("run1") * 0.02 + gearStat("speed") : 1) * (game.buffSpeedUntil > performance.now() ? 1.45 : 1);
    me.x = clamp(me.x + mx * spd * dt, -11, 11);
    me.z = clamp(me.z + mz * spd * dt, -12.5, 11.5);
    me.walk += dt * 11;
  }
  /* tự ngắm + đánh/bắn theo vũ khí đang cầm (cận chiến phải áp sát, xả liên tục đúng nhịp) */
  let target = null, best = 1e9;
  for (const en of game.enemies.values()) { const d = dist2(me.x, me.z, en.x, en.z); if (d < best) { best = d; target = en; } }
  let pvpTarget = null;
  if (game.modeType === "pvp" && game.online) {
    let bd = 1e9;
    for (const rp of game.players.values()) {
      if ((rp.hp ?? 1700) <= 0) continue;
      const d = dist2(me.x, me.z, rp.x ?? rp.tx, rp.z ?? rp.tz);
      if (d < bd) { bd = d; pvpTarget = rp; }
    }
    if (pvpTarget && (!target || bd < best)) { target = { id: pvpTarget.id, x: pvpTarget.x ?? pvpTarget.tx,
      z: pvpTarget.z ?? pvpTarget.tz, model: { scale: 1 }, isPlayer: true }; best = bd; }
  }
  const w = WEAPONS[me.weapon], now = performance.now();
  const reach = w.range + (target ? 0.55 * target.model.scale : 0);
  if (target && best <= reach + 2.5) me.ry = Math.atan2(target.x - me.x, target.z - me.z) * 57.2958;
  else if (me.moving) me.ry = Math.atan2(mx, mz) * 57.2958;
  if (target && best <= reach && me.hp > 0 && now - me.lastShot >= w.rate / expRateMul() && now >= me.reloadUntil && game.phase === "fighting") {
    me.lastShot = now; me.recoil = 1; me.attackT = 1; me.attackKind = w.kind;
    if (w.ammo > 0 && --me.ammo[me.weapon] <= 0) {
      const reloadMs = w.reload * (1 - talentLv("reload1") * 0.06 + modStat("reload"));
      me.reloadUntil = now + reloadMs;
      const wid = me.weapon;
      setTimeout(() => { me.ammo[wid] = Math.round(WEAPONS[wid].ammo * (1 + modStat("mag"))); updateHud(); }, reloadMs);
    }
    const gy = 1.18, tx = target.x, ty = 1.2 * target.model.scale, tz = target.z;
    const gx = me.x + Math.sin(me.ry / 57.2958) * 0.95, gz = me.z + Math.cos(me.ry / 57.2958) * 0.95;
    const lvMul = 1 + ((save.weaponLv[me.weapon] || 1) - 1) * 0.25;
    const crit = Math.random() < expCritChance();
    const head = !crit && w.g === "long" && Math.random() < 0.18;
    const critMul = crit ? 1.8 + talentLv("critdmg") * 0.10 : head ? 1.6 : 1;
    if (save.v2) { save.v2.stats.weaponUse[me.weapon] = (save.v2.stats.weaponUse[me.weapon] || 0) + 1;
      save.v2.stats.agentUse[save.agent] = (save.v2.stats.agentUse[save.agent] || 0) + 1; }
    const hit = game.online ? null : { targetId: target.id,
      dmg: w.dmg * lvMul * agentOf(save.agent).dmg * expPowerMul(target) * critMul,
      aoe: (w.aoe || 0) + (save.v2.ammoType === "explosive" && w.kind !== "melee" ? 1.1 : save.v2.ammoType === "pierce" ? 0.5 : 0),
      crit, head };
    attackFx(gx, gy, gz, tx, ty, tz, me.weapon, me.ry, hit);
    beep(w.kind === "melee" ? 300 : w.g === "auto" ? 720 : 540, 0.04);
    if (game.online) {
      const payload = { weapon: me.weapon, weaponLv: save.weaponLv[me.weapon] || 1,
        powerMul: Math.min(2.6, expPowerMul(target)), critBonus: Math.max(0, expCritChance() - 0.15) };
      if (target.isPlayer) wsSend({ t: "pvpShoot", target: target.id, ...payload });
      else wsSend({ t: "shoot", target: target.id, ...payload });
    }
    updateHud();
  }
  if (now % 250 < 20) { updateHud(); updateSkillBtn(); updateBuffRow(); }
  /* model người chơi + animation procedural */
  if (me.model) {
    me.recoil = Math.max(0, me.recoil - dt * 9);
    const bob = me.moving ? Math.abs(Math.sin(me.walk)) * 0.09 : Math.sin(game.time * 2.2) * 0.02;
    me.model.entity.transform.setPosition(me.x, bob, me.z);
    me.model.entity.transform.setRotation(0, me.ry, 0);
    const swing = me.moving ? Math.sin(me.walk) * 42 : 0;
    me.model.legL.transform.setRotation(swing, 0, 0);
    me.model.legR.transform.setRotation(-swing, 0, 0);
    me.attackT = Math.max(0, (me.attackT || 0) - dt * 3.2);
    const atk = me.attackT, swingA = Math.sin((1 - atk) * Math.PI);
    if (WEAPONS[me.weapon].kind === "melee")
      me.model.armR.transform.setRotation(-swingA * 95 + 18, swingA * 34, -swingA * 22);
    else if (me.weapon === "bow" || me.weapon === "crossbow")
      me.model.armR.transform.setRotation(-me.recoil * 7, 0, 0);
    else
      me.model.armR.transform.setRotation(-me.recoil * (WEAPONS[me.weapon].g === "auto" ? 5 : 13), 0, 0);
    if (me.model.gun && me.model.gun.spin && me.recoil > 0.25)
      me.model.gun.spin.transform.setRotation(0, 0, game.time * 900);
    if (me.model.gun) me.model.gun.entity.transform.setPosition(0, 0, -me.recoil * 0.09);
    me.model.body.transform.setRotation(me.moving ? 6 : 0, 0, me.moving ? Math.sin(me.walk) * 3 : 0);
    me.model.ring.transform.setScale(1.15 + Math.sin(game.time * 4) * 0.07, 1.15 + Math.sin(game.time * 4) * 0.07, 1.15);
  }
  /* gửi vị trí online */
  updateTeammates(dt);
  if (game.online && now - game.moveSendAt > 80) { game.moveSendAt = now; wsSend({ t: "move", x: +me.x.toFixed(2), z: +me.z.toFixed(2), ry: Math.round(me.ry), moving: me.moving,
    teammates: game.teammates.map((tm) => ({ id: tm.id, x: +tm.x.toFixed(2), z: +tm.z.toFixed(2), ry: Math.round(tm.ry),
      hp: Math.round(tm.hp), maxHp: tm.maxHp, weapon: tm.data.weapon })) }); }
  /* người chơi khác: nội suy + animation; tia của họ khi đổi hướng bắn được vẽ từ hit */
  for (const rp of game.players.values()) {
    if (Math.hypot((rp.x ?? rp.tx) - rp.tx, (rp.z ?? rp.tz) - rp.tz) > 3.5) { rp.x = rp.tx; rp.z = rp.tz; }
    rp.x = lerp(rp.x ?? rp.tx, rp.tx, Math.min(1, dt * 12));
    rp.z = lerp(rp.z ?? rp.tz, rp.tz, Math.min(1, dt * 12));
    rp.ry = lerp(rp.ry ?? rp.try_, rp.try_, Math.min(1, dt * 10));
    if (rp.moving) rp.walk += dt * 11;
    const bob = rp.moving ? Math.abs(Math.sin(rp.walk)) * 0.09 : 0;
    rp.model.entity.transform.setPosition(rp.x, bob, rp.z);
    rp.model.entity.transform.setRotation(0, rp.ry, 0);
    const sw = rp.moving ? Math.sin(rp.walk) * 42 : 0;
    rp.model.legL.transform.setRotation(sw, 0, 0); rp.model.legR.transform.setRotation(-sw, 0, 0);
    rp.attackT = Math.max(0, (rp.attackT || 0) - dt * 3.2);
    const rSwing = Math.sin((1 - (rp.attackT || 0)) * Math.PI);
    if (WEAPONS[rp.weapon] && WEAPONS[rp.weapon].kind === "melee" && rp.attackT > 0)
      rp.model.armR.transform.setRotation(-rSwing * 95 + 18, rSwing * 34, -rSwing * 22);
    else rp.model.armR.transform.setRotation(-(rp.recoil || 0) * 10, 0, 0);
    rp.recoil = Math.max(0, (rp.recoil || 0) - dt * 9);
    if (rp.model.gun && rp.model.gun.spin && rp.recoil > 0.25) rp.model.gun.spin.transform.setRotation(0, 0, game.time * 900);
    const lbl = game.labels.get("p" + rp.id);
    if (lbl) { placeLabel(lbl, rp.x, 2.45, rp.z); const bar = lbl.querySelector(".bar i"); if (bar) bar.style.width = clamp((rp.hp ?? 1700) / 1700 * 100, 0, 100) + "%"; }
  }
  /* quái */
  if (!game.online && game.phase === "fighting") {
    if (game.spawnQueue.length) { game.spawnTimer -= dt; if (game.spawnTimer <= 0) { localSpawn(game.spawnQueue.shift()); game.spawnTimer = 0.85; } }
    for (const en of [...game.enemies.values()]) {
      const nearTm = game.teammates.filter((t) => t.hp > 0)
        .sort((a, b) => dist2(en.x, en.z, a.x, a.z) - dist2(en.x, en.z, b.x, b.z))[0];
      if (nearTm && dist2(en.x, en.z, nearTm.x, nearTm.z) < 2.0 * en.model.scale
          && dist2(en.x, en.z, nearTm.x, nearTm.z) < dist2(en.x, en.z, me.x, me.z)) {
        en.state = "attack";
        if (game.time - en.atkAt > 0.9) { en.atkAt = game.time;
          const dmg = Math.round(en.dmg * (nearTm.def.role === "tank" ? 0.45 : 0.8));
          nearTm.hp -= dmg;
          dmgNumber(nearTm.x, 2.3, nearTm.z, "-" + dmg, "#ffb02e", "hurt");
          burst(nearTm.x, 1.2, nearTm.z, "#ff5252", 5, 2);
          if (nearTm.hp <= 0) { nearTm.hp = 0; nearTm.deadUntil = performance.now() + 6000;
            headBanner("💀 " + nearTm.def.name.split(" — ")[0] + " GỤC", "Hồi sinh sau 6s", { x: nearTm.x, z: nearTm.z, labelH: 2.6 }); } }
        en.tx = en.x; en.tz = en.z; continue;
      }
      const dMe = dist2(en.x, en.z, me.x, me.z);
      if (dMe < 2.1 * en.model.scale && me.hp > 0 && !(game.buffInvisUntil > performance.now())) {
        en.state = "attack";
        if (game.time - en.atkAt > 0.9) { en.atkAt = game.time;
          const shielded = game.buffShieldUntil > performance.now();
          const dmg = Math.round(en.dmg * (save.armor ? 0.75 : 1) * (1 - talentLv("armor1") * 0.02)
            * (gearSetCounts().frost >= 2 ? 0.94 : 1) * (shielded ? 0.4 : 1));
          me.hp -= dmg;
          dmgNumber(me.x, 2.3, me.z, shielded ? "🛡️ -" + dmg : "-" + dmg, shielded ? "#7fd4ff" : "#ff8a80", shielded ? "shield" : "hurt");
          match.combo = Math.floor(match.combo * 0.85); updateComboUI();
          if (save.settings.vibrate && navigator.vibrate) navigator.vibrate(35); burst(me.x, 1.2, me.z, "#ff5252", 6, 2.2); if (me.hp <= 0) { me.hp = 0; banner("💀 Bạn ngã xuống — hồi sinh sau 3s", 2600); breakCombo("ngã xuống"); setTimeout(() => { me.hp = me.maxHp; me.x = 0; me.z = 6; updateHud(); }, 3000); } updateHud(); }
      } else {
        en.state = "walk";
        en.z += en.speed * (en.slowUntil && game.time < en.slowUntil ? 0.45 : 1) * dt;
        en.x += Math.sin(game.time * 1.3 + en.walk) * dt * 0.35;
        if (en.z >= 11.2) { game.townHp -= en.boss ? 34 : 9; banner(game.townHp <= 30 ? "🚨 THÀNH SẮP VỠ! " + Math.max(0, Math.ceil(game.townHp)) + "%" : "🏰 Thành bị đánh! " + Math.max(0, Math.ceil(game.townHp)) + "%", 1400); removeEnemy(en.id, true); if (game.townHp <= 0) { game.townHp = 0; endMatch(false); } updateHud(); continue; }
      }
      en.tx = en.x; en.tz = en.z;
    }
    checkLocalPhase();
  }
  for (const en of game.enemies.values()) {
    if (game.online) { en.x = lerp(en.x, en.tx, Math.min(1, dt * 9)); en.z = lerp(en.z, en.tz, Math.min(1, dt * 9)); }
    en.walk += dt * (en.state === "attack" ? 3 : 7);
    const crawl = en.kind === "crawler" || en.kind === "pig";
    const lunge = en.state === "attack" ? Math.max(0, Math.sin(game.time * 6 + en.walk)) * 0.35 : 0;
    en.model.entity.transform.setPosition(en.x, Math.abs(Math.sin(en.walk)) * 0.07, en.z + lunge);
    en.model.entity.transform.setRotation(0, en.boss && en.state === "attack" ? Math.sin(game.time * 2) * 8 : 0, 0);
    const sw = Math.sin(en.walk) * (crawl ? 30 : 38);
    en.model.legs?.[0]?.transform.setRotation(sw, 0, 0); en.model.legs?.[1]?.transform.setRotation(-sw, 0, 0);
    en.model.arms?.[0]?.transform.setRotation(en.state === "attack" ? -95 + Math.sin(game.time * 7) * 35 : -sw * 0.8 - 18, 0, 0);
    en.model.arms?.[1]?.transform.setRotation(en.state === "attack" ? -95 - Math.sin(game.time * 7) * 35 : sw * 0.8 - 18, 0, 0);
    en.model.head?.transform.setRotation(Math.sin(game.time * 2.4 + en.walk) * 7, Math.sin(game.time * 1.7 + en.walk) * 13, Math.sin(game.time * 2.1 + en.walk) * 6);
    const lbl = game.labels.get("e" + en.id);
    if (lbl) { placeLabel(lbl, en.x, en.labelH, en.z); const bar = lbl.querySelector(".bar i"); if (bar) { bar.style.width = clamp(en.hp / en.maxHp * 100, 0, 100) + "%"; if (!en.boss) bar.style.background = en.hp / en.maxHp > 0.4 ? "#59e33c" : "#ff9f2e"; } }
  }
  /* pickup: xoay/nảy + tự nhặt khi chạm; nhãn chỉ hiện 8 món gần nhất */
  const pkNear = new Set([...game.pickups.values()]
    .sort((a, b) => dist2(me.x, me.z, a.x, a.z) - dist2(me.x, me.z, b.x, b.z)).slice(0, 8).map((pk) => pk.id));
  for (const pk of [...game.pickups.values()]) {
    pk.bob += dt * 3;
    pk.model.transform.setPosition(pk.x, Math.abs(Math.sin(pk.bob)) * 0.22, pk.z);
    pk.model.transform.setRotation(0, pk.bob * 57, 0);
    const lbl = game.labels.get("k" + pk.id); if (lbl) { if (pkNear.has(pk.id)) placeLabel(lbl, pk.x, 1.55, pk.z); else lbl.style.display = "none"; }
    if ((dist2(me.x, me.z, pk.x, pk.z) < 1.7 || game.teammates.some((t) => t.hp > 0 && dist2(t.x, t.z, pk.x, pk.z) < 1.7)) && me.hp > 0 && now - pk.askedAt > 900 && now > (pk.noAutoUntil || 0)) {
      pk.askedAt = now;
      if (game.online) wsSend({ t: "pickup", id: pk.id });
      else { removePickup(pk.id); grantItem(pk.item); }
    }
  }
  /* camera theo người chơi (portrait cao/xa hơn như ảnh 4, landscape như ảnh 1) */
  const portrait = innerHeight > innerWidth;
  const cx = clamp(me.x * 0.72, -6, 6), cz = clamp(me.z, -4, 9);
  const want = new G.Vector3(cx, portrait ? 23 : 18.5, cz + (portrait ? 16.5 : 14.5));
  game.camPos.x = lerp(game.camPos.x, want.x, Math.min(1, dt * 4));
  game.camPos.y = lerp(game.camPos.y, want.y, Math.min(1, dt * 4));
  game.camPos.z = lerp(game.camPos.z, want.z, Math.min(1, dt * 4));
  game.camTarget.set(cx, 0, cz - 3.2);
  camE.transform.setPosition(game.camPos.x, game.camPos.y, game.camPos.z);
  camE.transform.lookAt(game.camTarget);
  cam.fieldOfView = portrait ? 52 : 46;
};

/* ---------------- input ---------------- */
function setupInput() {
  const joy = $("joy"), knob = $("joyKnob");
  let joyId = null;
  const setJoy = (e) => {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    game.joy.x = dx; game.joy.y = dy;
    knob.style.transform = `translate(calc(-50% + ${dx * 36}px), calc(-50% + ${dy * 36}px))`;
  };
  joy.addEventListener("pointerdown", (e) => { joyId = e.pointerId; joy.setPointerCapture(joyId); setJoy(e); e.preventDefault(); });
  joy.addEventListener("pointermove", (e) => { if (e.pointerId === joyId) setJoy(e); });
  const endJoy = (e) => { if (e.pointerId === joyId) { joyId = null; game.joy.x = game.joy.y = 0; knob.style.transform = "translate(-50%,-50%)"; } };
  joy.addEventListener("pointerup", endJoy); joy.addEventListener("pointercancel", endJoy);
  addEventListener("keydown", (e) => {
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) return;
    game.keys[e.code] = true;
    if (e.code === "Digit1") setWeapon(save.quickSlots[0]);
    if (e.code === "Digit2") setWeapon(save.quickSlots[1]);
    if (e.code === "Digit3") setWeapon(save.quickSlots[2]);
    if (e.code === "KeyQ" || e.code === "KeyE") { const i = WEAPON_IDS.indexOf(game.me.weapon); setWeapon(WEAPON_IDS[(i + (e.code === "KeyE" ? 1 : WEAPON_IDS.length - 1)) % WEAPON_IDS.length]); }
    if (e.code === "Tab") { e.preventDefault(); openWeaponPicker(); }
    if (e.code === "KeyB") toggleSheet("invSheet");
    if (e.code === "KeyF" || e.code === "Digit4") activateSkill();
    if (e.code === "Space" && game.mode === "game") { e.preventDefault(); startWave(); }
  });
  addEventListener("keyup", (e) => game.keys[e.code] = false);
}
function startWave() {
  if (game.phase !== "lobby" && game.phase !== "cleared") return;
  if (game.online) wsSend({ t: "start" }); else localStartWave();
}

/* ---------------- inventory nối Galacean Scene ---------------- */
let invSel = null, prevEngine = null, prevRoot = null, prevItem = null, prevRot = 0.6;
async function initPreview() {
  if (prevEngine) return;
  prevEngine = await G.WebGLEngine.create({ canvas: $("prevCv"), graphicDeviceOptions: { antialias: true, alpha: true } });
  const sc = prevEngine.sceneManager.activeScene;
  sc.background.mode = G.BackgroundMode.SolidColor; sc.background.solidColor.set(0.1, 0.2, 0.36, 1);
  sc.ambientLight.diffuseSolidColor.set(0.85, 0.9, 1, 1); sc.ambientLight.diffuseIntensity = 0.9;
  prevRoot = sc.createRootEntity("InventoryPreview");
  const sunE2 = prevRoot.createChild("Sun"); const sun = sunE2.addComponent(G.DirectLight);
  sun.intensity = 1.3; sunE2.transform.setPosition(4, 7, 5); sunE2.transform.lookAt(new G.Vector3(0, 0.5, 0));
  const camE2 = prevRoot.createChild("Camera"); const c2 = camE2.addComponent(G.Camera);
  c2.fieldOfView = 40; camE2.transform.setPosition(0, 1.7, 4.6); camE2.transform.lookAt(new G.Vector3(0, 0.62, 0));
  const floor = prevRoot.createChild("Floor");
  const fr = floor.addComponent(G.MeshRenderer); fr.mesh = G.PrimitiveMesh.createCylinder(prevEngine, 1.05, 1.2, 0.16, 28);
  const fm = new G.PBRMaterial(prevEngine); fm.baseColor.set(0.16, 0.3, 0.5, 1); fm.roughness = 0.6; fr.setMaterial(fm);
  floor.transform.setPosition(0, -0.08, 0);
  class PrevScript extends G.Script { onUpdate(dt) { if (prevItem) { prevRot += dt * 0.9; prevItem.transform.setRotation(0, prevRot * 57.2958, 0); prevItem.transform.setPosition(0, Math.sin(performance.now() / 420) * 0.07, 0); } } }
  prevRoot.addComponent(PrevScript);
  prevEngine.run();
  let dragX = null;
  const cv = $("prevCv");
  cv.addEventListener("pointerdown", (e) => { dragX = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => { if (dragX !== null) { prevRot += (e.clientX - dragX) * 0.02; dragX = e.clientX; } });
  cv.addEventListener("pointerup", () => dragX = null);
}
/* preview dùng engine riêng nên model phải dựng bằng mesh/material của engine đó:
   tạm hoán đổi biến engine toàn cục trong lúc dựng rồi trả lại. */
function showPreviewItem(kind) {
  if (!prevEngine || !prevRoot) return;
  if (prevItem) { prevItem.destroy(); prevItem = null; }
  const mainEngine = engine, mainMesh = new Map(meshCache), mainMat = new Map(matCache);
  engine = prevEngine; meshCache.clear(); matCache.clear();
  try {
    if (kind.startsWith("gun-") && WEAPONS[kind.slice(4)]) {
      const holder = prevRoot.createChild("PrevItem"); holder.transform.setPosition(0, 0.72, 0);
      const sc = 2.5 / Math.max(0.8, WEAPONS[kind.slice(4)].len); holder.transform.setScale(sc, sc, sc); prevRot = 1.15;
      buildWeaponModel(holder, kind.slice(4), save.weaponLv[kind.slice(4)] || 1);
      prevItem = holder;
    } else if (kind === "soldier") { prevItem = buildSoldier(prevRoot, { weapon: game.me.weapon, armor: !!save.armor }).entity; prevItem.transform.setScale(0.72, 0.72, 0.72); }
    else { prevItem = buildPickupModel(prevRoot, kind); prevItem.transform.setScale(1.35, 1.35, 1.35); }
  } finally {
    engine = mainEngine;
    meshCache.clear(); for (const [k, v] of mainMesh) meshCache.set(k, v);
    matCache.clear(); for (const [k, v] of mainMat) matCache.set(k, v);
  }
}
function renderInventory() {
  updateCurrencyUI();
  const grid = $("invGrid"); grid.innerHTML = "";
  const gunCard = (w) => {
    const d = document.createElement("div");
    d.className = "slot" + (invSel === "gun-" + w ? " sel" : "");
    d.innerHTML = `<div class="ic wic">${weaponIcon(w)}</div><div class="nm">${WEAPONS[w].name} Lv${save.weaponLv[w] || 1}</div><div class="rar" style="color:#ffd94d">${game.me.weapon === w ? "ĐANG CẦM" : WEAPON_GROUPS.find((g) => g.id === WEAPONS[w].g).name}</div>`;
    d.onclick = () => selectInv("gun-" + w);
    grid.appendChild(d);
  };
  WEAPON_IDS.forEach(gunCard); // đủ 36 vũ khí trong túi đồ
  for (const item of save.inventory) {
    const d = document.createElement("div");
    d.className = "slot" + (invSel === item.uid ? " sel" : "");
    d.innerHTML = `<div class="ic">${ITEM_DEFS[item.kind]?.icon || "🎁"}</div><div class="nm">${escapeHtml(item.name)}</div><div class="rar" style="color:${RARITY[item.rarity]?.[1] || "#fff"}">${RARITY[item.rarity]?.[0] || ""}${save.armor === item.uid ? " · ĐANG MẶC" : ""}</div>`;
    d.onclick = () => selectInv(item.uid);
    grid.appendChild(d);
  }
  if (!save.inventory.length) grid.innerHTML += `<div style="grid-column:1/-1;color:#bcd7f5;font-size:13px">Túi trống — giết quái để nhặt đồ rơi trên map.</div>`;
}
async function selectInv(sel) {
  invSel = sel; renderInventory();
  await initPreview();
  if (sel.startsWith("gun-")) {
    const w = sel.slice(4);
    $("invName").textContent = WEAPONS[w].name + " Lv" + (save.weaponLv[w] || 1);
    $("invDesc").textContent = `${WEAPONS[w].desc} · sát thương ${Math.round(WEAPONS[w].dmg * (1 + ((save.weaponLv[w] || 1) - 1) * 0.25))}${WEAPONS[w].pellets > 1 ? "×" + WEAPONS[w].pellets + " viên" : ""} · nhịp ${(1000 / WEAPONS[w].rate).toFixed(1)}/s · tầm ${WEAPONS[w].range}m${WEAPONS[w].aoe ? " · nổ/diện " + WEAPONS[w].aoe + "m" : ""}. Trang bị sẽ đổi vũ khí thật trên tay nhân vật trong scene.`;
    showPreviewItem(sel);
  } else {
    const item = save.inventory.find((i) => i.uid === sel);
    if (!item) return;
    $("invName").textContent = (ITEM_DEFS[item.kind]?.icon || "") + " " + item.name;
    $("invDesc").textContent = ITEM_DEFS[item.kind]?.desc || "";
    showPreviewItem(item.kind);
  }
}
function useSelected() {
  if (!invSel) return toast("Chọn một món đồ trước nhé");
  if (invSel.startsWith("gun-")) { setWeapon(invSel.slice(4)); return; }
  const idx = save.inventory.findIndex((i) => i.uid === invSel);
  if (idx < 0) return;
  const item = save.inventory[idx];
  if (item.kind === "potion") { const heal = Math.round(game.me.maxHp * 0.45); game.me.hp = Math.min(game.me.maxHp, game.me.hp + heal); save.inventory.splice(idx, 1); burst(game.me.x, 1.6, game.me.z, "#37c978", 18, 2.6); popupDamage(game.me.x, 2.6, game.me.z, "+" + heal + " 💚", "heal"); toast("🧪 Hồi máu!"); }
  else if (item.kind === "armor") {
    save.armor = save.armor === item.uid ? null : item.uid;
    rebuildMyModel();
    if (game.online) wsSend({ t: "equip", armor: save.armor });
    toast(save.armor ? "🛡️ Đã mặc giáp cyan — nhìn nhân vật trong scene!" : "Đã tháo giáp");
    showPreviewItem("soldier");
  }
  else if (item.kind === "weapon-up") { save.inventory.splice(idx, 1); upgradeWeapon(true); }
  else if (item.kind === "gem") { save.inventory.splice(idx, 1); save.red += 25; toast("🔴 +25 ngọc đỏ"); }
  else if (item.kind === "coin") { save.inventory.splice(idx, 1); save.green += 120; toast("🟩 +120 tiền xanh"); }
  persist(); renderInventory(); updateHud(); updateCurrencyUI();
}
function upgradeWeapon(free = false) {
  const w = game.me.weapon, lv = save.weaponLv[w] || 1, cost = 150 * lv;
  if (!free) {
    const coreIdx = save.inventory.findIndex((i) => i.kind === "weapon-up");
    if (coreIdx >= 0) { save.inventory.splice(coreIdx, 1); }
    else if (save.green >= cost) save.green -= cost;
    else return toast("Cần " + cost + " 🟩 hoặc 1 Lõi nâng vũ khí để nâng " + WEAPONS[w].name);
  }
  save.weaponLv[w] = lv + 1;
  rebuildMyGun(); if (game.mode !== "game") rebuildMenuAgent();
  toast("⬆ " + WEAPONS[w].name + " lên Lv" + (lv + 1) + " (+25% sát thương)");
  burst(game.me.x, 1.8, game.me.z, "#ffd94d", 22, 3);
  persist(); renderInventory(); updateHud(); updateCurrencyUI();
  if (invSel) selectInv(invSel);
}
function dropSelected() {
  if (!invSel || invSel.startsWith("gun-")) return toast("Chọn một món trong túi để thả (vũ khí không thả được)");
  if (game.mode !== "game") return toast("Vào một Area rồi mới thả đồ xuống map được");
  const idx = save.inventory.findIndex((i) => i.uid === invSel);
  if (idx < 0) return;
  const item = save.inventory[idx];
  if (save.armor === item.uid) { save.armor = null; rebuildMyModel(); if (game.online) wsSend({ t: "equip", armor: null }); }
  save.inventory.splice(idx, 1); invSel = null; game.lastDroppedUid = item.uid;
  if (game.online) wsSend({ t: "dropItem", item });
  else addPickup({ id: "K" + uid(), x: game.me.x + rand(-1, 1), z: game.me.z + 1.6, item });
  toast("⬇ Đã thả " + item.name + " xuống map — người khác nhặt được!");
  persist(); renderInventory();
}

/* ---------------- bảng chọn 36 vũ khí ---------------- */
let pickerGroup = "all", pickerSlot = 0;
function openWeaponPicker() {
  pickerSlot = Math.max(0, save.quickSlots.indexOf(game.me.weapon));
  toggleSheet("weapSheet", true);
  renderWeaponPicker();
}
function renderWeaponPicker() {
  const tabs = $("weapTabs"); tabs.innerHTML = "";
  const mkTab = (id, label) => {
    const b = document.createElement("button");
    b.className = "wtab" + (pickerGroup === id ? " on" : ""); b.textContent = label; b.dataset.group = id;
    b.onclick = () => { pickerGroup = id; renderWeaponPicker(); };
    tabs.appendChild(b);
  };
  mkTab("all", "Tất cả 36");
  for (const g of WEAPON_GROUPS) mkTab(g.id, g.icon + " " + g.name);
  document.querySelectorAll(".slotPick").forEach((b, i) => {
    b.classList.toggle("on", pickerSlot === i);
    b.textContent = "Ô " + (i + 1) + ": " + WEAPONS[save.quickSlots[i]].name;
    b.onclick = () => { pickerSlot = i; renderWeaponPicker(); };
  });
  const grid = $("weapGrid"); grid.innerHTML = "";
  const ids = WEAPON_IDS.filter((id) => pickerGroup === "all" || WEAPONS[id].g === pickerGroup);
  for (const id of ids) {
    const w = WEAPONS[id];
    const d = document.createElement("button");
    d.className = "wcard" + (game.me.weapon === id ? " sel" : "");
    d.dataset.weapon = id;
    d.innerHTML = `<div class="wic">${weaponIcon(id)}</div><div class="wnm">${w.name}</div>
      <div class="wst">⚔${w.dmg}${w.pellets > 1 ? "×" + w.pellets : ""} · ${(1000 / w.rate).toFixed(1)}/s · ${w.range}m</div>
      <div class="wgrp">${WEAPON_GROUPS.find((g) => g.id === w.g).name} · Lv${save.weaponLv[id] || 1}${game.me.weapon === id ? " · ĐANG CẦM" : ""}</div>`;
    d.onclick = () => { setWeapon(id, pickerSlot); toggleSheet("weapSheet", false); };
    grid.appendChild(d);
  }
  $("weapCount").textContent = ids.length + " / 36 vũ khí — chạm một ô là cầm ngay + gán vào ô nhanh đã chọn";
}

/* ---------------- sheet / chat / phòng ---------------- */
function toggleSheet(id, force) {
  const el = $(id);
  const show = force !== undefined ? force : el.style.display !== "block";
  document.querySelectorAll(".sheet").forEach((s) => s.style.display = "none");
  el.style.display = show ? "block" : "none";
  if (show && id === "invSheet") { renderInventory(); if (!invSel) selectInv("gun-" + game.me.weapon); else selectInv(invSel); }
  if (show && id === "playersSheet") renderPlayerList();
}
function renderPlayerList() {
  const list = $("playerList"); if (!list) return;
  const rows = [`<div>🟢 ${escapeHtml(save.name || "Bạn")} (bạn) · ${WEAPONS[game.me.weapon].name}</div>`];
  for (const rp of game.players.values()) rows.push(`<div>🟢 ${escapeHtml(rp.name || "Người chơi")} · ${agentOf(rp.agent).name} · ${(WEAPONS[rp.weapon] || WEAPONS.pistol).name}</div>`);
  list.innerHTML = rows.join("") + (game.online ? "" : `<div style="color:#ffe14d">📴 Đang offline 1 người — bật Online ở màn hình chính để chơi cùng map.</div>`);
}
function addChat(from, text) {
  const log = $("chatLog");
  const d = document.createElement("div");
  d.innerHTML = `<b style="color:#7fd4ff">${escapeHtml(from)}:</b> ${escapeHtml(text)}`;
  log.appendChild(d); log.scrollTop = log.scrollHeight;
  if ($("chatSheet").style.display !== "block") toast("💬 " + from + ": " + text, 2200);
}
function sendChat() {
  const inp = $("chatInp"), text = inp.value.trim();
  if (!text) return;
  inp.value = "";
  if (game.online) wsSend({ t: "chat", text });
  else addChat(save.name || "Bạn", text + " (offline — không ai nghe thấy)");
}

/* ---------------- Scene Manager: MenuScene (Galacean Scene riêng) + GameScene ----------------
   Home/Agents/Weapons/Gear/Clan... chạy trên MenuScene 3D (agent đứng giữa căn cứ),
   vào trận chuyển activeScene sang GameScene. Mỗi màn là một screen DOM + pose agent riêng. */
let gameScene = null, menuScene = null, menuRoot = null, menuAgent = null, menuMonster = null, menuTeammates = [];
let currentScene = "home", agentRot = 14, menuTime = 0;
function initMenuScene() {
  menuScene = new G.Scene(engine, "MenuScene");
  engine.sceneManager.addScene(menuScene);
  menuScene.background.mode = G.BackgroundMode.SolidColor;
  menuScene.background.solidColor.set(0.42, 0.68, 0.92, 1);
  menuScene.ambientLight.diffuseSolidColor.set(0.8, 0.85, 0.95, 1);
  menuScene.ambientLight.diffuseIntensity = 0.6;
  menuRoot = menuScene.createRootEntity("MenuRoot");
  const sunE2 = menuRoot.createChild("Sun"); const sun = sunE2.addComponent(G.DirectLight);
  sun.color.set(1, 0.96, 0.88, 1); sun.intensity = 1.15;
  sunE2.transform.setPosition(14, 24, 10); sunE2.transform.lookAt(new G.Vector3(0, 0, 0));
  const camE2 = menuRoot.createChild("Camera"); const c2 = camE2.addComponent(G.Camera);
  c2.fieldOfView = 42; c2.nearClipPlane = 0.3; c2.farClipPlane = 120;
  camE2.transform.setPosition(0, 3.4, 9.5); camE2.transform.lookAt(new G.Vector3(0, 1.15, 0));
  menuRoot.userData = { camE: camE2 };
  // sân căn cứ dựng code: nền, bục tròn, tường thành, tháp, nhà, cây, thùng, bao cát
  SCENE_MODEL_BUILDERS.home(menuRoot, modelHelpers()); // model scene Home: js/models/scenes/home/
  menuMonster = buildMonster(menuRoot, "a01Grunt", "1-1");
  menuMonster.entity.transform.setPosition(3.9, 0, -3.4);
  menuMonster.entity.transform.setRotation(0, -24, 0);
  menuMonster.entity.transform.setScale(0.92, 0.92, 0.92);
  class MenuScript extends G.Script {
    onUpdate(dt) {
      menuTime += dt;
      if (menuAgent) {
        menuAgent.entity.transform.setRotation(0, agentRot, 0);
        menuAgent.entity.transform.setPosition(menuAgent._x || 0, Math.abs(Math.sin(menuTime * 2.1)) * 0.05, 1.15);
        menuAgent.armR.transform.setRotation(Math.sin(menuTime * 1.7) * 6, 0, 0);
        if (menuAgent.gun && menuAgent.gun.spin) menuAgent.gun.spin.transform.setRotation(0, 0, menuTime * 240);
      }
      if (menuMonster) {
        menuMonster.head?.transform.setRotation(Math.sin(menuTime * 2.2) * 7, Math.sin(menuTime * 1.6) * 14, 0);
        menuMonster.arms?.[0]?.transform.setRotation(-30 + Math.sin(menuTime * 2.6) * 22, 0, 0);
        menuMonster.arms?.[1]?.transform.setRotation(-30 - Math.sin(menuTime * 2.6) * 22, 0, 0);
      }
    }
  }
  menuRoot.addComponent(MenuScript);
  rebuildMenuAgent();
}
function rebuildMenuAgent() {
  if (!menuRoot) return;
  if (menuAgent) { if (menuAgent.gun && menuAgent.gun.entity.dual) menuAgent.gun.entity.dual.destroy(); menuAgent.entity.destroy(); }
  menuAgent = buildSoldier(menuRoot, { weapon: save.weapon, weaponLv: save.weaponLv[save.weapon] || 1, armor: !!save.armor, agent: save.agent, skin: save.skin, ring: agentOf(save.agent).accent });
  menuAgent.entity.transform.setScale(1.05, 1.05, 1.05);
  menuAgent._x = currentScene === "home" ? 0 : 0;
  for (const m of menuTeammates) m.entity.destroy();
  menuTeammates = [];
  if (save.teammates.bring) save.teammates.team.filter((id) => save.teammates.unlocked[id]).forEach((id, i) => {
    const m = buildTeammate(menuRoot, id);
    const pos = [[-3.1, -0.9], [-1.55, -1.25], [0, -1.45], [1.55, -1.25], [3.1, -0.9]][i];
    m.entity.transform.setPosition(pos[0], 0, pos[1]);
    m.entity.transform.setRotation(0, 14, 0);
    m.entity.transform.setScale(0.92, 0.92, 0.92);
    menuTeammates.push(m);
  });
  if (currentScene === "home") layoutMenuCamera("home");
}
const SCENE_POSE = { home: [0, 14], teammates: [0, 10], agents: [0, -12], weapons: [0, 26], gear: [0, 8], workshop: [0, 20], shop: [0, -18], clan: [0, 14], modes: [0, 14], episodes: [0, 14], missions: [0, -8], spin: [0, 14], profile: [0, 6] };
function showScene(name) {
  currentScene = name;
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("active", el.id === "screen-" + name));
  document.querySelectorAll(".navBtn").forEach((b) => b.classList.toggle("on", b.dataset.go === name));
  if (menuScene && game.mode !== "game") engine.sceneManager.activeScene = menuScene;
  const pose = SCENE_POSE[name] || [0, 168];
  if (menuAgent) { menuAgent._x = pose[0]; }
  agentRot = pose[1];
  layoutMenuCamera(name);
  renderTopBar();
  if (name === "home") renderHome();
  if (name === "episodes") renderEpisodes();
  if (name === "modes") renderModes();
  if (name === "agents") renderAgents();
  if (name === "teammates") renderTeammates();
  if (name === "weapons") renderWeaponsScene();
  if (name === "gear") renderGear();
  if (name === "workshop") renderWorkshop();
  if (name === "shop") renderShop();
  if (name === "clan") renderClan();
  if (name === "missions") renderMissions();
  if (name === "spin") renderSpin();
  if (name === "profile") renderProfile();
  if (typeof renderExpScene === "function") renderExpScene(name);
}
function layoutMenuCamera(name = currentScene) {
  const camE2 = menuRoot && menuRoot.userData.camE;
  if (!camE2) return;
  const aspect = innerWidth / innerHeight, portrait = aspect < 1;
  const cam = camE2.getComponent(G.Camera);
  if (cam) cam.fieldOfView = portrait ? 54 : 42;
  if (name === "home") {
    // đội 6 người bề ngang ~7m: khoảng cách theo aspect để không cắt hai bên;
    // chưa có đồng đội hiện ở Home thì kéo camera gần để agent to rõ giữa màn hình
    const hasTeam = menuTeammates.length > 0;
    const z = portrait ? (hasTeam ? clamp(8.6 / Math.max(aspect, 0.36), 13.5, 21) : 12.8) : 11.5;
    camE2.transform.setPosition(0, portrait ? (hasTeam ? 4.4 : 3.6) : 3.2, z);
    camE2.transform.lookAt(new G.Vector3(0, 1.0, -0.4));
  } else {
    camE2.transform.setPosition(0, 4.6, portrait ? 15.5 : 12.5);
    camE2.transform.lookAt(new G.Vector3(0, 0.4, 0));
  }
}
function renderTopBar() {
  updateCurrencyUI();
  $("chipName").textContent = save.name || "Lính Town";
  $("chipCp").textContent = "CP " + fmt(computeCp());
  $("chipLv").textContent = "Lv" + (save.level || 1);
  const need = 200 + (save.level || 1) * 150;
  $("xpBar").style.width = clamp((save.xp || 0) / need * 100, 0, 100) + "%";
  $("homeGreen").textContent = fmt(save.green);
  $("homeRed").textContent = fmt(save.red);
  $("homeScrap").textContent = fmt(save.scrap || 0);
}
function renderEpisodes() {
  const as = $("areaSearch");
  if (as && !as._wired) { as._wired = true; as.addEventListener("input", renderEpisodes); }
  const chSel = $("areaChapter");
  if (chSel && !chSel._wired) { chSel._wired = true;
    chSel.innerHTML = '<option value="0">📚 Tất cả chương (108 area)</option>' +
      Array.from({ length: 9 }, (_, c) => `<option value="${c + 1}">Chương ${c + 1} · Area ${c * 12 + 1}–${c * 12 + 12}</option>`).join("");
    chSel.addEventListener("change", renderEpisodes); }
  const dr = $("diffRow"); dr.innerHTML = "";
  DIFFS.forEach((d) => {
    const b = document.createElement("button");
    b.className = "segBtn" + (save.difficulty === d.id ? " on" : "");
    b.textContent = d.name + " · thưởng ×" + d.rewardMul;
    b.onclick = () => { save.difficulty = d.id; persist(); renderEpisodes(); };
    dr.appendChild(b);
  });
  const grid = $("areaGrid"); grid.innerHTML = "";
  const q = (($("areaSearch") && $("areaSearch").value) || "").trim().toLowerCase();
  AREAS.forEach((area, i) => {
    const chapter = +((($("areaChapter") || {}).value) || 0);
    if (chapter && Math.floor(i / 12) + 1 !== chapter) return;
    if (q && !(area.id + " " + area.name + " " + area.theme).toLowerCase().includes(q)) return;
    const stars = save.progress[area.id] || 0, lock = !unlocked(i);
    const b = document.createElement("button");
    b.className = "areaCard" + (lock ? " locked" : "") + (save.episodeIdx === i ? " sel" : "");
    b.innerHTML = `<div class="thumb" style="background:${THEME_GRAD[area.theme] || `linear-gradient(${area.ground},${area.props.pathColor})`}">
        <span class="face">${area.face || "👹"}</span>
        <span class="sold">🪖⚔️</span><span class="aId">EP ${area.id}</span>${lock ? `<span class="lock">🔒</span>` : ""}
      </div>
      <div class="meta"><div class="aName">${area.name}</div>
      <div class="aSub">${"★".repeat(stars)}${"☆".repeat(3 - stars)} · ${modeOf(save.mode).maxWave >= 99 ? "Wave vô tận" : modeOf(save.mode).maxWave + " Wave"} · Khó ${area.diff}</div></div>`;
    b.onclick = () => {
      if (lock) return toast("🔒 Thắng Episode trước để mở khóa " + area.id);
      save.episodeIdx = i; persist(); enterArea(area);
    };
    grid.appendChild(b);
  });
}
function renderModes() {
  const grid = $("modeGrid"); grid.innerHTML = "";
  for (const m of MODES) {
    const b = document.createElement("button");
    b.className = "miniCard" + (save.mode === m.id ? " sel" : "");
    b.dataset.mode = m.id;
    b.innerHTML = `<div class="big">${m.icon}</div><div class="t">${m.name}</div><div class="d">${m.desc}</div>
      <div class="d" style="color:#ffe14d;font-weight:900">${save.mode === m.id ? "ĐANG CHỌN — bấm PLAY" : "Chạm để chọn + chơi ngay"}</div>`;
    b.onclick = () => { save.mode = m.id; persist(); enterArea(AREAS[save.episodeIdx] || AREAS[2]); };
    grid.appendChild(b);
  }
}
function teammateGearUsed(exceptId) {
  const used = new Set(Object.values(save.v2 ? save.v2.gearEquipped : {}));
  for (const t of TEAMMATES) if (t.id !== exceptId)
    for (const g of Object.values(save.teammates.data[t.id].gear || {})) used.add(g);
  return used;
}
function renderTeammates() {
  const st = save.teammates;
  $("teammateHint").textContent = "Đội " + st.team.length + "/5 · CP đội " + fmt(teamCp()) + " · CP tổng " + fmt(computeCp())
    + " · dùng chung túi đồ/tiền/XP với nhân vật chính";
  $("bringToggle").textContent = st.bring ? "✅ Mang đội vào trận: BẬT" : "⬜ Mang đội vào trận: TẮT";
  const grid = $("teammateGrid"); grid.innerHTML = "";
  for (const t of TEAMMATES) {
    const d = st.data[t.id], unlockedTm = !!st.unlocked[t.id], inTeam = st.team.includes(t.id);
    const areaOk = t.reqArea <= 1 || AREAS.slice(0, t.reqArea - 1).some((a) => (save.progress[a.id] || 0) > 0) || save.episodeIdx >= t.reqArea - 1;
    const card = document.createElement("div");
    card.className = "miniCard" + (inTeam ? " sel" : "");
    card.style.textAlign = "left";
    const weaponOpts = WEAPON_IDS.filter((w) => w === d.weapon || (w !== save.weapon
      && !TEAMMATES.some((o) => o.id !== t.id && st.unlocked[o.id] && st.data[o.id].weapon === w)))
      .map((w) => `<option value="${w}" ${w === d.weapon ? "selected" : ""}>${WEAPONS[w].name}</option>`).join("");
    const usedGear = teammateGearUsed(t.id);
    const gearOpts = ['<option value="">— Không gear —</option>'].concat(
      (save.v2 ? save.v2.gearOwned : []).filter((g) => !usedGear.has(g) || Object.values(d.gear).includes(g))
        .map((g) => `<option value="${g}" ${Object.values(d.gear).includes(g) ? "selected" : ""}>${g}</option>`)).join("");
    card.innerHTML = `<div class="big" style="${unlockedTm ? "" : "filter:grayscale(1) brightness(.35)"}">${t.icon}</div>
      <div class="t" style="color:${t.accent}">${unlockedTm ? t.name : "??? — " + t.name.split(" — ")[1]}</div>
      <div class="d">Kỹ năng: ${t.skill}<br>${unlockedTm
        ? `Lv${d.level} · ${"★".repeat(d.star)}${"☆".repeat(5 - d.star)} · CP ${fmt(teammateCp(t.id))}`
        : `🔒 Mở khóa: ${fmt(t.costGreen)} 🟩${t.costRed ? " + " + t.costRed + " 🔴" : ""} · cần tới Area ${t.reqArea}`}</div>
      ${unlockedTm ? `<label style="font-size:11px;font-weight:900">Vũ khí (36 loại, không trùng)</label>
        <select data-tmweapon="${t.id}" style="width:100%;margin:4px 0;padding:7px;border-radius:8px">${weaponOpts}</select>
        <label style="font-size:11px;font-weight:900">Gear từ túi chung (không trùng)</label>
        <select data-tmgear="${t.id}" style="width:100%;margin:4px 0;padding:7px;border-radius:8px">${gearOpts}</select>` : ""}`;
    const btn = document.createElement("button");
    btn.className = "btn2"; btn.style.width = "100%"; btn.style.marginTop = "6px";
    if (!unlockedTm) {
      btn.textContent = areaOk ? `🔓 Mở khóa ${fmt(t.costGreen)} 🟩${t.costRed ? " + " + t.costRed + " 🔴" : ""}` : `🔒 Cần tới Area ${t.reqArea}`;
      btn.disabled = !areaOk;
      btn.onclick = () => {
        if (save.green < t.costGreen || save.red < t.costRed) return toast("⚠️ Chưa đủ tiền/ngọc mở khóa " + t.name);
        save.green -= t.costGreen; save.red -= t.costRed; st.unlocked[t.id] = true;
        if (st.team.length < 5) st.team.push(t.id);
        persist(); updateCurrencyUI(); rebuildMenuAgent(); renderTeammates();
        toast("🎉 Đã mở khóa đồng đội " + t.name);
      };
    } else {
      btn.textContent = inTeam ? "✅ Trong đội — chạm để bỏ" : "➕ Cho vào đội";
      btn.onclick = () => {
        if (inTeam) st.team = st.team.filter((x) => x !== t.id);
        else if (st.team.length >= 5) return toast("Đội tối đa 5 đồng đội");
        else st.team.push(t.id);
        persist(); rebuildMenuAgent(); renderTeammates();
      };
      const up = document.createElement("button");
      up.className = "btn2"; up.style.width = "100%"; up.style.marginTop = "5px";
      const lvCost = 400 * d.level, starCost = 30 + d.star * 25;
      up.textContent = d.star < 5 && d.level >= (d.star + 1) * 5
        ? `⭐ Tăng sao (${starCost} 🔴)` : `⬆ Nâng cấp Lv${d.level + 1} (${fmt(lvCost)} 🟩)`;
      up.onclick = () => {
        if (d.star < 5 && d.level >= (d.star + 1) * 5) {
          if (save.red < starCost) return toast("⚠️ Chưa đủ ngọc tăng sao");
          save.red -= starCost; d.star++;
        } else {
          if (save.green < lvCost) return toast("⚠️ Chưa đủ tiền nâng cấp");
          save.green -= lvCost; d.level++;
        }
        persist(); updateCurrencyUI(); renderTeammates();
      };
      card.appendChild(up);
      const sk = document.createElement("button");
      sk.className = "btn2"; sk.style.width = "100%"; sk.style.marginTop = "5px";
      sk.textContent = "🎨 Skin: " + SKINS[d.skin || 0].name;
      sk.onclick = () => { d.skin = ((d.skin || 0) + 1) % SKINS.length; persist(); rebuildMenuAgent(); renderTeammates(); };
      card.appendChild(sk);
    }
    card.appendChild(btn);
    grid.appendChild(card);
  }
  grid.querySelectorAll("[data-tmweapon]").forEach((sel) => sel.onchange = () => {
    st.data[sel.dataset.tmweapon].weapon = sel.value; persist(); rebuildMenuAgent(); renderTeammates();
    toast("⚔️ Đã trang bị " + WEAPONS[sel.value].name);
  });
  grid.querySelectorAll("[data-tmgear]").forEach((sel) => sel.onchange = () => {
    const d = st.data[sel.dataset.tmgear];
    d.gear = sel.value ? { [sel.value.split("-")[1] || "chest"]: sel.value } : {};
    persist(); rebuildMenuAgent(); renderTeammates();
  });
}
function renderAgents() {
  const a = agentOf(save.agent);
  $("agentHint").textContent = "Đang dùng: " + a.name + " · " + a.skill + " · CP " + fmt(computeCp()) + " · Skin: " + SKINS[save.skin].name;
  const grid = $("agentGrid"); grid.innerHTML = "";
  for (const ag of AGENTS) {
    const b = document.createElement("button");
    b.className = "miniCard" + (save.agent === ag.id ? " sel" : "");
    b.dataset.agent = ag.id;
    b.innerHTML = `<div class="big">🪖</div><div class="t" style="color:${ag.accent}">${ag.name}</div>
      <div class="d">❤️×${ag.hp} · ⚔×${ag.dmg} · 🏃×${ag.speed}<br>${ag.skill}</div>
      <div class="d" style="color:#ffe14d;font-weight:900">CP gốc ${fmt(ag.baseCp)}${save.agent === ag.id ? " · ĐANG DÙNG" : ""}</div>`;
    b.onclick = () => {
      save.agent = ag.id; persist(); rebuildMenuAgent(); applyAgentStats(); renderAgents(); renderTopBar();
      if (game.online) wsSend({ t: "agent", agent: save.agent, skin: save.skin });
      toast("🪖 Đã chọn " + ag.name);
    };
    grid.appendChild(b);
  }
  const sr = $("skinRow"); sr.innerHTML = "<span style='font-weight:900;font-size:13px'>Skin:</span>";
  SKINS.forEach((sk, i) => {
    const b = document.createElement("button");
    b.className = "segBtn" + (save.skin === i ? " on" : ""); b.textContent = sk.name; b.dataset.skin = i;
    b.onclick = () => {
      save.skin = i; persist(); rebuildMenuAgent(); renderAgents();
      if (game.online) wsSend({ t: "agent", agent: save.agent, skin: save.skin });
      toast("🎨 Skin: " + sk.name);
    };
    sr.appendChild(b);
  });
}
let weaponSceneGroup = "all";
function renderWeaponsScene() {
  const w = WEAPONS[save.weapon];
  $("weaponHint").textContent = "Đang cầm: " + w.name + " Lv" + (save.weaponLv[save.weapon] || 1) + " · CP " + fmt(computeCp()) + " · chạm vũ khí để cầm ngay, agent phía trên cầm theo";
  const tabs = $("weaponTabs"); tabs.innerHTML = "";
  const mk = (id, label) => {
    const b = document.createElement("button");
    b.className = "segBtn" + (weaponSceneGroup === id ? " on" : ""); b.textContent = label;
    b.onclick = () => { weaponSceneGroup = id; renderWeaponsScene(); };
    tabs.appendChild(b);
  };
  mk("all", "Tất cả 36");
  for (const g of WEAPON_GROUPS) mk(g.id, g.icon + " " + g.name);
  const grid = $("weaponGrid"); grid.innerHTML = "";
  for (const id of WEAPON_IDS.filter((x) => weaponSceneGroup === "all" || WEAPONS[x].g === weaponSceneGroup)) {
    const ww = WEAPONS[id];
    const b = document.createElement("button");
    b.className = "miniCard" + (save.weapon === id ? " sel" : "");
    b.dataset.weapon = id;
    b.innerHTML = `<div class="wic">${weaponIcon(id)}</div><div class="t">${ww.name}</div>
      <div class="d">⚔${ww.dmg}${ww.pellets > 1 ? "×" + ww.pellets : ""} · ${(1000 / ww.rate).toFixed(1)}/s · ${ww.range}m<br>${ww.desc}</div>
      <div class="d" style="color:#ffe14d;font-weight:900">Lv${save.weaponLv[id] || 1}${save.weapon === id ? " · ĐANG CẦM" : ""}</div>`;
    b.onclick = () => { setWeapon(id); rebuildMenuAgent(); renderWeaponsScene(); renderTopBar(); };
    grid.appendChild(b);
  }
}
function renderGear() {
  const grid = $("gearGrid"); grid.innerHTML = "";
  const armorCard = document.createElement("button");
  armorCard.className = "miniCard" + (save.armor ? " sel" : "");
  armorCard.innerHTML = `<div class="big">🛡️</div><div class="t">Giáp Lv${save.armorLv || 1}</div>
    <div class="d">${save.armor ? "Đang mặc · giảm 25% sát thương nhận" : "Chưa mặc giáp"} · +${((save.armorLv || 1) - 1) * 4}% máu</div>`;
  armorCard.onclick = () => showScene("workshop");
  grid.appendChild(armorCard);
  const scrapCard = document.createElement("div");
  scrapCard.className = "miniCard";
  scrapCard.innerHTML = `<div class="big">🔩</div><div class="t">Scrap ×${save.scrap || 0}</div><div class="d">Vật liệu nâng cấp ở Workshop, rơi từ quái/Boss</div>`;
  grid.appendChild(scrapCard);
  const ticketCard = document.createElement("div");
  ticketCard.className = "miniCard";
  ticketCard.innerHTML = `<div class="big">🎟️</div><div class="t">Vé quay ×${save.tickets || 0}</div><div class="d">Dùng ở vòng quay thưởng</div>`;
  grid.appendChild(ticketCard);
  for (const item of save.inventory) {
    const b = document.createElement("button");
    b.className = "miniCard";
    b.innerHTML = `<div class="big">${ITEM_DEFS[item.kind]?.icon || "🎁"}</div><div class="t">${escapeHtml(item.name)}</div>
      <div class="d" style="color:${RARITY[item.rarity]?.[1] || "#fff"}">${RARITY[item.rarity]?.[0] || ""}${save.armor === item.uid ? " · ĐANG MẶC" : ""}</div>
      <div class="d">Chạm để dùng / trang bị</div>`;
    b.onclick = async () => { invSel = item.uid; useSelected(); rebuildMenuAgent(); renderGear(); renderTopBar(); };
    grid.appendChild(b);
  }
  if (!save.inventory.length) grid.innerHTML += `<div class="miniCard"><div class="t">Túi trống</div><div class="d">Giết quái nhặt đồ rơi, hoặc mở rương ở Shop.</div></div>`;
}
function renderWorkshop() {
  const w = WEAPONS[save.weapon], lv = save.weaponLv[save.weapon] || 1;
  const wCost = { green: 150 * lv, scrap: 8 * lv };
  const aLv = save.armorLv || 1, aCost = { green: 180 * aLv, scrap: 10 * aLv };
  $("workshopHint").textContent = "🟩 " + fmt(save.green) + " · 🔩 scrap " + (save.scrap || 0) + " · CP " + fmt(computeCp());
  $("workshopBody").innerHTML = `
    <div class="rowItem"><div class="wic">${weaponIcon(save.weapon)}</div><div class="grow">
      <div class="t">${w.name} Lv${lv} → Lv${lv + 1}</div>
      <div class="d">Sát thương ${Math.round(w.dmg * (1 + (lv - 1) * 0.25))} → ${Math.round(w.dmg * (1 + lv * 0.25))} · giá ${wCost.green} 🟩 + ${wCost.scrap} 🔩</div></div>
      <button class="btn" id="wsWeaponUp">Nâng cấp</button></div>
    <div class="rowItem"><div style="font-size:34px">🛡️</div><div class="grow">
      <div class="t">Giáp Lv${aLv} → Lv${aLv + 1}</div>
      <div class="d">+4% máu tối đa mỗi cấp · giá ${aCost.green} 🟩 + ${aCost.scrap} 🔩</div></div>
      <button class="btn" id="wsArmorUp">Nâng cấp</button></div>
    <div class="rowItem"><div style="font-size:34px">⚔️</div><div class="grow">
      <div class="t">Đổi vũ khí để nâng</div><div class="d">36 vũ khí nâng riêng từng loại</div></div>
      <button class="btn2" id="wsGoWeapons">Weapons</button></div>`;
  $("wsWeaponUp").onclick = () => {
    if (save.green < wCost.green || (save.scrap || 0) < wCost.scrap) return toast("Chưa đủ " + wCost.green + " 🟩 + " + wCost.scrap + " 🔩 — giết quái/Boss kiếm scrap");
    save.green -= wCost.green; save.scrap -= wCost.scrap;
    save.weaponLv[save.weapon] = lv + 1;
    rebuildMenuAgent(); rebuildMyGun(); persist(); renderWorkshop(); renderTopBar();
    toast("⬆ " + w.name + " Lv" + (lv + 1) + " — sát thương trong trận tăng thật!");
  };
  $("wsArmorUp").onclick = () => {
    if (save.green < aCost.green || (save.scrap || 0) < aCost.scrap) return toast("Chưa đủ " + aCost.green + " 🟩 + " + aCost.scrap + " 🔩");
    save.green -= aCost.green; save.scrap -= aCost.scrap; save.armorLv = aLv + 1;
    applyAgentStats(); persist(); renderWorkshop(); renderTopBar();
    toast("🛡️ Giáp Lv" + (aLv + 1) + " — máu tối đa " + game.me.maxHp);
  };
  $("wsGoWeapons").onclick = () => showScene("weapons");
}
const CHESTS = [
  { id: "wood", name: "Rương gỗ", icon: "📦", cost: { green: 200 }, rates: "50% scrap 15-30 · 30% bình máu · 20% vé quay" },
  { id: "gold", name: "Rương vàng", icon: "🎁", cost: { green: 600 }, rates: "40% scrap 40-80 · 30% lõi nâng · 20% ngọc 15 · 10% giáp" },
  { id: "gem", name: "Rương ngọc", icon: "💎", cost: { red: 30 }, rates: "35% scrap 80-140 · 30% lõi nâng · 20% vé×3 · 15% giáp sử thi" },
];
function openChest(ch) {
  if (ch.cost.green && save.green < ch.cost.green) return toast("Cần " + ch.cost.green + " 🟩");
  if (ch.cost.red && save.red < ch.cost.red) return toast("Cần " + ch.cost.red + " 🔴");
  if (ch.cost.green) save.green -= ch.cost.green;
  if (ch.cost.red) save.red -= ch.cost.red;
  const r = Math.random(); let msg = "";
  const giveItem = (kind, rarity) => save.inventory.push({ uid: uid(), kind, name: ITEM_DEFS[kind].name, rarity });
  if (ch.id === "wood") {
    if (r < 0.5) { const n = 15 + (Math.random() * 16 | 0); save.scrap = (save.scrap || 0) + n; msg = "🔩 +" + n + " scrap"; }
    else if (r < 0.8) { giveItem("potion", "common"); msg = "🧪 +1 Bình máu"; }
    else { save.tickets = (save.tickets || 0) + 1; msg = "🎟️ +1 Vé quay"; }
  } else if (ch.id === "gold") {
    if (r < 0.4) { const n = 40 + (Math.random() * 41 | 0); save.scrap = (save.scrap || 0) + n; msg = "🔩 +" + n + " scrap"; }
    else if (r < 0.7) { giveItem("weapon-up", "rare"); msg = "⚙️ +1 Lõi nâng vũ khí"; }
    else if (r < 0.9) { save.red += 15; msg = "🔴 +15 ngọc đỏ"; }
    else { giveItem("armor", "rare"); msg = "🛡️ +1 Giáp cyan"; }
  } else {
    if (r < 0.35) { const n = 80 + (Math.random() * 61 | 0); save.scrap = (save.scrap || 0) + n; msg = "🔩 +" + n + " scrap"; }
    else if (r < 0.65) { giveItem("weapon-up", "epic"); msg = "⚙️ +1 Lõi nâng vũ khí (Sử thi)"; }
    else if (r < 0.85) { save.tickets = (save.tickets || 0) + 3; msg = "🎟️ +3 Vé quay"; }
    else { giveItem("armor", "epic"); msg = "🛡️ +1 Giáp cyan (Sử thi)"; }
  }
  trackMission("chests");
  $("shopResult").textContent = ch.icon + " Mở " + ch.name + ": " + msg;
  burst(game.me.x, 2, game.me.z, "#ffd94d", 10, 2);
  persist(); renderTopBar(); renderShopKeep();
}
function renderShopKeep() { /* giữ nguyên kết quả mở rương, chỉ cập nhật số tiền */ renderTopBar(); }
function renderShop() {
  const grid = $("shopGrid"); grid.innerHTML = "";
  for (const ch of CHESTS) {
    const b = document.createElement("button");
    b.className = "miniCard"; b.dataset.chest = ch.id;
    b.innerHTML = `<div class="big">${ch.icon}</div><div class="t">${ch.name}</div>
      <div class="d">${ch.rates}</div>
      <div class="d" style="color:#ffe14d;font-weight:900">Mở: ${ch.cost.green ? ch.cost.green + " 🟩" : ch.cost.red + " 🔴"}</div>`;
    b.onclick = () => openChest(ch);
    grid.appendChild(b);
  }
  const buys = [
    { icon: "🧪", name: "Bình máu", cost: 120, kind: "potion" },
    { icon: "⚙️", name: "Lõi nâng vũ khí", cost: 350, kind: "weapon-up" },
    { icon: "🎟️", name: "Vé quay", cost: 150, kind: "ticket" },
  ];
  for (const it of buys) {
    const b = document.createElement("button");
    b.className = "miniCard";
    b.innerHTML = `<div class="big">${it.icon}</div><div class="t">${it.name}</div><div class="d" style="color:#ffe14d;font-weight:900">Mua: ${it.cost} 🟩</div>`;
    b.onclick = () => {
      if (save.green < it.cost) return toast("Cần " + it.cost + " 🟩");
      save.green -= it.cost;
      if (it.kind === "ticket") save.tickets = (save.tickets || 0) + 1;
      else save.inventory.push({ uid: uid(), kind: it.kind, name: it.name, rarity: "common" });
      $("shopResult").textContent = "Đã mua " + it.icon + " " + it.name;
      persist(); renderTopBar();
    };
    grid.appendChild(b);
  }
}
async function renderClan() {
  const list = $("roomList");
  $("clanHint").textContent = game.online
    ? "Đang bật Online · phòng của bạn: Episode " + (AREAS[save.episodeIdx] || AREAS[2]).id + " · " + modeOf(save.mode).name + " · " + DIFFS[save.difficulty].name
    : "📴 Đang Offline — bật Online ở Home để vào phòng cùng người khác.";
  list.innerHTML = `<div class="rowItem"><div class="grow"><div class="t">Đang tải danh sách phòng…</div></div></div>`;
  let rooms = [];
  if (location.protocol.startsWith("http") && !STATIC_HOST) {
    try { const r = await fetch("/__rooms"); const j = await r.json(); rooms = j.rooms || []; } catch (e) {}
  }
  if (!rooms.length) {
    list.innerHTML = `<div class="rowItem"><div class="grow"><div class="t">Chưa có phòng nào đang mở</div>
      <div class="d">Bấm "Tạo / Vào phòng của tôi" — bạn bè chọn cùng Episode + Mode sẽ vào chung map.</div></div></div>`;
    return;
  }
  list.innerHTML = "";
  for (const rm of rooms) {
    const d = document.createElement("div");
    d.className = "rowItem";
    d.innerHTML = `<div class="grow"><div class="t">🏰 EP ${rm.area} · ${modeOf(rm.mode).name} · ${DIFFS[rm.difficulty || 0].name}</div>
      <div class="d">👥 ${rm.players} người · Wave ${rm.wave}/${rm.maxWave} · ${rm.phase}</div></div>`;
    const b = document.createElement("button");
    b.className = "btn2"; b.textContent = "Vào phòng";
    b.onclick = () => {
      const idx = AREAS.findIndex((a) => a.id === rm.area);
      if (idx >= 0) save.episodeIdx = idx;
      save.mode = rm.mode; save.difficulty = rm.difficulty || 0;
      game.online = true; $("modeOnline").classList.add("on"); $("modeOffline").classList.remove("on");
      persist(); enterArea(AREAS[save.episodeIdx]);
    };
    d.appendChild(b);
    list.appendChild(d);
  }
}
function renderMissions() {
  const list = $("missionList"); list.innerHTML = "";
  for (const m of MISSIONS) {
    const prog = Math.min(save.missionProg[m.key] || 0, m.target);
    const claimed = !!(save.missionClaimed || {})[m.id];
    const done = prog >= m.target;
    const rewardTxt = Object.entries(m.reward).map(([k, v]) => "+" + v + " " + ({ green: "🟩", red: "🔴", scrap: "🔩", ticket: "🎟️" }[k] || k)).join(" ");
    const d = document.createElement("div");
    d.className = "rowItem";
    d.innerHTML = `<div class="grow"><div class="t">${m.name}</div>
      <div class="d">${prog}/${m.target} · thưởng ${rewardTxt}</div>
      <div class="progW"><i style="width:${prog / m.target * 100}%"></i></div></div>`;
    const b = document.createElement("button");
    b.className = done && !claimed ? "btn" : "btn2";
    b.textContent = claimed ? "Đã nhận" : done ? "Nhận thưởng" : "Chưa xong";
    b.disabled = !done || claimed;
    b.onclick = () => {
      save.missionClaimed[m.id] = true;
      if (m.reward.green) save.green += m.reward.green;
      if (m.reward.red) save.red += m.reward.red;
      if (m.reward.scrap) save.scrap = (save.scrap || 0) + m.reward.scrap;
      if (m.reward.ticket) save.tickets = (save.tickets || 0) + m.reward.ticket;
      persist(); renderMissions(); renderTopBar();
      toast("📋 Nhận thưởng nhiệm vụ: " + rewardTxt);
    };
    d.appendChild(b);
    list.appendChild(d);
  }
}
const SPIN_REWARDS = [
  { label: "300 🟩", apply: () => save.green += 300 },
  { label: "20 🔴", apply: () => save.red += 20 },
  { label: "40 🔩", apply: () => save.scrap = (save.scrap || 0) + 40 },
  { label: "Bình máu", apply: () => save.inventory.push({ uid: uid(), kind: "potion", name: "Bình máu", rarity: "common" }) },
  { label: "600 🟩", apply: () => save.green += 600 },
  { label: "Lõi nâng", apply: () => save.inventory.push({ uid: uid(), kind: "weapon-up", name: "Lõi nâng vũ khí", rarity: "rare" }) },
  { label: "2 vé quay", apply: () => save.tickets = (save.tickets || 0) + 2 },
  { label: "50 🔴", apply: () => save.red += 50 },
];
let spinDeg = 0, spinning = false;
function renderSpin() {
  $("spinHint").textContent = "🎟️ Vé: " + (save.tickets || 0) + " · hoặc quay bằng 15 🔴 · phần thưởng vào thẳng túi đồ";
  $("spinBtn").textContent = (save.tickets || 0) > 0 ? "QUAY (1 vé)" : "QUAY (15 🔴)";
}
function doSpin() {
  if (spinning) return;
  if ((save.tickets || 0) > 0) save.tickets--;
  else if (save.red >= 15) save.red -= 15;
  else return toast("Cần 1 vé quay hoặc 15 🔴 — làm nhiệm vụ/mở rương để kiếm vé");
  spinning = true;
  const idx = Math.random() * SPIN_REWARDS.length | 0;
  spinDeg += 360 * 5 + (360 - idx * 45 - 22);
  $("spinWheel").style.transform = "rotate(" + spinDeg + "deg)";
  $("spinResult").textContent = "Đang quay…";
  setTimeout(() => {
    spinning = false;
    SPIN_REWARDS[idx].apply();
    trackMission("spins");
    $("spinResult").textContent = "🎉 Trúng: " + SPIN_REWARDS[idx].label;
    persist(); renderSpin(); renderTopBar();
  }, 3550);
  persist(); renderSpin(); renderTopBar();
}
function renderProfile() {
  $("nameInp").value = save.name || "";
  $("qualitySel").value = save.quality;
  $("joySize").value = save.settings.joySize;
  $("soundToggle").textContent = save.settings.sound ? "Bật 🔊" : "Tắt 🔇";
  $("vibrateToggle").textContent = save.settings.vibrate ? "Bật" : "Tắt";
  $("langToggle").textContent = save.settings.lang === "en" ? "English" : "Tiếng Việt";
  $("profileStats").textContent = "CP " + fmt(computeCp()) + " · Lv" + (save.level || 1) + " · " + agentOf(save.agent).name;
}
let audioCtx = null, lastBeep = 0;
function beep(freq = 520, dur = 0.05) {
  if (!save.settings.sound) return;
  const now = performance.now();
  if (now - lastBeep < 90) return;
  lastBeep = now;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = freq; o.type = "square";
    g.gain.setValueAtTime(0.035, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

/* ---------------- màn hình chính / vào trận ---------------- */
const THEME_GRAD = { town: "linear-gradient(#8ec9f2,#d9c9a3)", roof: "linear-gradient(#7fa8d9,#5a6a7d)", forest: "linear-gradient(#8fd8f2,#4da34d)", station: "linear-gradient(#6a86a8,#8b8f96)", desert: "linear-gradient(#a8d8f2,#e3c07f)", oldtown: "linear-gradient(#8ec9f2,#c9b183)", factory: "linear-gradient(#7fa8c9,#7e8894)", snow: "linear-gradient(#bfe6ff,#ffffff)", castle: "linear-gradient(#8ec9f2,#a9a294)", arena: "linear-gradient(#5a6a9d,#b3a58c)", burning: "linear-gradient(#5a2c22,#e07b2a)", bossarena: "linear-gradient(#3a1226,#c0392b)" };
function renderHome() {
  renderTopBar();
  const area = AREAS[save.episodeIdx] || AREAS[2];
  const stars = save.progress[area.id] || 0;
  $("episodeCard").innerHTML = `<div class="epId">EPISODE ${area.id}</div>
    <div class="epName">${area.name}</div>
    <div class="epName">${"★".repeat(stars)}${"☆".repeat(3 - stars)} · ${DIFFS[save.difficulty].name} · CP ${fmt(computeCp())}</div>
    <div class="epName" style="color:#ffe14d;font-weight:900">Chạm để chọn Episode ▸</div>`;
  const mb = $("modeBtns"); mb.innerHTML = "";
  for (const m of MODES.slice(0, 5)) {
    const b = document.createElement("button");
    b.className = "modeBtn" + (save.mode === m.id ? " on" : "");
    b.dataset.mode = m.id;
    b.innerHTML = `<img src="icons/features/small/modes.webp" alt="">` + m.name.split(" — ")[0];
    b.onclick = () => { save.mode = m.id; persist(); renderHome(); };
    mb.appendChild(b);
  }
  const tb = document.createElement("button");
  tb.className = "modeBtn"; tb.id = "teamBtn"; tb.dataset.go = "teammates";
  tb.innerHTML = `<img src="icons/features/small/friends.webp" alt="">Đồng đội (5)`;
  tb.onclick = () => showScene("teammates");
  mb.appendChild(tb);
  const en = save.settings.lang === "en";
  document.querySelectorAll(".navBtn .nl").forEach((el, i) => {
    el.textContent = en ? ["Agents", "Weapons", "Home", "Gear", "Clan"][i] : ["Agents", "Weapons", "Home", "Gear", "Clan"][i];
  });
  $("playBtn").textContent = "▶ PLAY";
}
let loadCancelled = false;
async function loadingSteps(steps) {
  const box = $("loading"); box.style.display = "flex"; loadCancelled = false;
  const t0 = performance.now();
  for (let i = 0; i < steps.length; i++) {
    if (loadCancelled) { box.style.display = "none"; return false; }
    $("loadStep").textContent = steps[i][0];
    const pct = Math.round(i / steps.length * 100);
    $("loadBar").style.width = pct + "%";
    const eta = i ? Math.max(0, (performance.now() - t0) / i * (steps.length - i) / 1000) : 2;
    $("loadPct").textContent = pct + "% · còn ~" + eta.toFixed(0) + "s";
    await new Promise((r) => setTimeout(r, 30));
    await steps[i][1]();
  }
  $("loadBar").style.width = "100%"; $("loadPct").textContent = "100% · xong!";
  await new Promise((r) => setTimeout(r, 180));
  box.style.display = "none";
  return true;
}
async function enterArea(area) {
  save.name = ($("nameInp").value || "").trim() || save.name || "Lính Town";
  save.episodeIdx = Math.max(0, AREAS.indexOf(area));
  persist();
  if (game.ws) { try { game.ws.close(); } catch (e) {} game.ws = null; }
  if (typeof socialWs !== "undefined" && socialWs) { try { socialWs.close(); } catch (e) {} socialWs = null; }
  game.area = area;
  game.modeType = save.mode || "campaign";
  game.difficulty = save.difficulty || 0;
  game.maxWave = modeOf(game.modeType).maxWave;
  game.score = 0; game.objectivesLeft = 0; game.resultShown = false;
  $("resultSheet").style.display = "none";
  if (gameScene) engine.sceneManager.activeScene = gameScene;
  let onlineOk = false;
  const wantOnline = game.online;
  const ok = await loadingSteps([
    ["Dựng map Area " + area.id + " (" + area.name + ") bằng code…", () => { clearEntities(); buildWorld(area); }],
    ["Dựng lính giáp đen đèn cyan…", () => { game.me.x = 0; game.me.z = 6; game.me.hp = game.me.maxHp; rebuildMyModel(); }],
    [wantOnline ? "Kết nối phòng online area-" + area.id + "…" : "Chuẩn bị chế độ offline…", async () => { if (wantOnline) onlineOk = await connectOnline(area); }],
    ["Đồng bộ túi đồ + vũ khí…", () => { rebuildMyGun(); renderInventory(); }],
  ]);
  if (!ok) return;
  game.online = wantOnline && onlineOk;
  if (wantOnline && !onlineOk) toast("⚠️ Chưa có server online cho bản web này — chơi Offline 1 người + đồng đội. Online cùng map cần server riêng (Railway).", 5200);
  if (!game.online) { game.myId = "me"; resetMatch(); }
  game.mode = "game"; game.enteredAt = performance.now();
  game.townMax = (game.area.townHp || 100) + talentLv("town1") * 8 + (baseLv("tower") - 1) * 6;
  if (game.phase === "lobby") game.townHp = game.townMax;
  resetMatchStats(); updateSkillBtn();
  $("home").style.display = "none"; $("hud").style.display = "block";
  spawnTeammates();
  updateHud(); updateCurrencyUI(); renderPlayerList();
  banner(modeOf(game.modeType).icon + " " + modeOf(game.modeType).name + " · EP " + area.id, 2000);
  if (game.phase === "lobby" && !(wantOnline && !onlineOk)) toast(game.online ? "🌐 Đã vào phòng area-" + area.id + " — rủ bạn vào cùng Area, bấm Bắt đầu Wave!" : "📴 Offline — bấm Bắt đầu Wave để bảo vệ thành!", 4200);
}
function leaveToHome() {
  if (game.ws) { try { game.ws.close(); } catch (e) {} game.ws = null; }
  game.mode = "home"; clearEntities();
  if (game.me.model) { game.me.model.entity.destroy(); game.me.model = null; }
  $("hud").style.display = "none"; $("home").style.display = "block";
  $("resultSheet").style.display = "none";
  document.querySelectorAll(".sheet").forEach((s) => s.style.display = "none");
  rebuildMenuAgent();
  showScene("home");
}

/* ---------------- boot ---------------- */
async function boot() {
  buildWeaponBar(); setupInput();
  const setMode = (online) => { game.online = online; $("modeOnline").classList.toggle("on", online); $("modeOffline").classList.toggle("on", !online); };
  // Host tĩnh (GitHub Pages/file://) không có server WebSocket: mặc định Offline để PLAY vào trận ngay,
  // bấm Online thì báo rõ cần server riêng thay vì chờ timeout/khó hiểu.
  const staticHost = STATIC_HOST;
  $("modeOnline").onclick = () => {
    if (staticHost) { setMode(false); toast("🌐 Bản web này chưa có server online — đang chơi Offline 1 người + 5 đồng đội. Online cùng map cần server riêng (Railway).", 5200); return; }
    setMode(true);
  };
  $("modeOffline").onclick = () => setMode(false);
  setMode(!staticHost);
  document.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => showScene(b.dataset.go));
  $("playBtn").onclick = () => enterArea(AREAS[save.episodeIdx] || AREAS[2]);
  $("bringToggle").onclick = () => { save.teammates.bring = !save.teammates.bring; persist(); rebuildMenuAgent(); renderTeammates(); };
  $("homeInv").onclick = () => toggleSheet("invSheet", true);
  $("gearInvBtn").onclick = () => toggleSheet("invSheet", true);
  $("btnInv").onclick = () => toggleSheet("invSheet");
  $("btnChat").onclick = () => toggleSheet("chatSheet");
  $("btnPlayers").onclick = () => toggleSheet("playersSheet");
  $("btnHome").onclick = leaveToHome;
  $("startBtn").onclick = startWave;
  $("invUse").onclick = useSelected;
  $("invUpgrade").onclick = () => upgradeWeapon(false);
  $("invDrop").onclick = dropSelected;
  $("chatSend").onclick = sendChat;
  $("chatInp").addEventListener("keydown", (e) => { if (e.code === "Enter") sendChat(); e.stopPropagation(); });
  $("nameInp").addEventListener("keydown", (e) => e.stopPropagation());
  $("nameInp").addEventListener("change", (e) => { save.name = e.target.value.trim() || save.name; persist(); renderTopBar(); toast("👤 Tên: " + save.name); });
  $("qualitySel").onchange = (e) => { save.quality = e.target.value; persist(); toast("Đồ họa: " + e.target.selectedOptions[0].text + " — tải lại trang để áp dụng bóng/độ nét"); };
  $("joySize").oninput = (e) => { save.settings.joySize = +e.target.value; applyJoySize(); persist(); };
  $("soundToggle").onclick = () => { save.settings.sound = !save.settings.sound; persist(); renderProfile(); if (save.settings.sound) beep(660, 0.08); };
  $("vibrateToggle").onclick = () => { save.settings.vibrate = !save.settings.vibrate; persist(); renderProfile(); if (save.settings.vibrate && navigator.vibrate) navigator.vibrate(40); };
  $("langToggle").onclick = () => { save.settings.lang = save.settings.lang === "en" ? "vi" : "en"; persist(); renderProfile(); renderHome(); toast(save.settings.lang === "en" ? "Language: English (nav)" : "Ngôn ngữ: Tiếng Việt"); };
  $("clanCreate").onclick = () => {
    game.online = true; setMode(true);
    enterArea(AREAS[save.episodeIdx] || AREAS[2]);
  };
  $("clanRefresh").onclick = () => renderClan();
  $("spinBtn").onclick = doSpin;
  $("resultHome").onclick = leaveToHome;
  $("resultReplay").onclick = () => {
    $("resultSheet").style.display = "none";
    if (game.online) {
      const iv = setInterval(() => {
        if (game.phase === "lobby" || game.phase === "cleared") { clearInterval(iv); game.resultShown = false; startWave(); }
      }, 600);
      setTimeout(() => clearInterval(iv), 12000);
      toast("Đang chờ phòng reset để chơi lại…");
    } else { resetMatch(); startWave(); }
  };
  $("resultNext").onclick = () => {
    $("resultSheet").style.display = "none";
    let idx = save.episodeIdx;
    if (game.modeType === "expedition") {
      game.expeditionStage++;
      if (game.expeditionStage >= 3) { game.expeditionStage = 0; save.green += 800; save.scrap = (save.scrap || 0) + 60; toast("🧭 Hoàn thành chuỗi Viễn chinh! +800 🟩 +60 🔩", 4200); persist(); }
      idx = Math.min(AREAS.length - 1, idx + 1);
    } else idx = Math.min(AREAS.length - 1, idx + 1);
    save.episodeIdx = idx; persist();
    enterArea(AREAS[idx]);
  };
  $("resultRevive").onclick = () => {
    if (save.red < 20) return toast("Cần 20 🔴 để hồi sinh");
    save.red -= 20;
    game.townHp = Math.round(game.townMax * 0.5);
    game.me.hp = game.me.maxHp; game.me.x = 0; game.me.z = 6;
    game.phase = "cleared"; game.resultShown = false;
    $("resultSheet").style.display = "none";
    persist(); updateHud(); updateCurrencyUI();
    toast("💎 Đã hồi sinh! Thành còn 50% — bấm Wave tiếp theo");
  };
  $("loadCancel").onclick = () => loadCancelled = true;
  document.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => toggleSheet(b.dataset.close, false));
  applyJoySize();
  await initEngine();
  initMenuScene();
  buildWorld(AREAS[2]);
  engine.sceneManager.activeScene = menuScene;
  initExpansion();
  showScene("home");
  renderEpisodes(); renderModes(); renderAgents(); renderWeaponsScene(); renderGear(); renderMissions(); renderShop(); renderSpin(); renderProfile();
  renderTopBar(); updateCurrencyUI();
  // kéo xoay agent ở Home/các scene menu
  let dragX = null;
  $("cv").addEventListener("pointerdown", (e) => { if (game.mode !== "game") dragX = e.clientX; });
  addEventListener("pointermove", (e) => { if (dragX !== null && game.mode !== "game") { agentRot += (e.clientX - dragX) * 0.45; dragX = e.clientX; } });
  addEventListener("pointerup", () => dragX = null);
  setInterval(() => { if (game.mode === "game" && game.online) wsSend({ t: "move", x: +game.me.x.toFixed(2), z: +game.me.z.toFixed(2), ry: Math.round(game.me.ry), moving: game.me.moving }); }, 300);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
  if (window.__bootDone) window.__bootDone(); // ẩn boot splash khi Home sẵn sàng thật
}
function applyJoySize() {
  const j = $("joy"); if (!j) return;
  const sz = save.settings.joySize || 112;
  j.style.width = sz + "px"; j.style.height = sz + "px";
}

/* ================= MỞ RỘNG TỐI ĐA: popup/combo + scene mới + nâng cấp =================
   Bố cục/chức năng học game squad-shooter mobile; tên/model/icon tự tạo, không sao chép asset.
   Mọi hệ nối chung save.v2 + CP + trận thật + server (profile/clan/social/pvp/raid/skill). */
const SKILLS = {
  rex: { id: "shield", icon: "🛡️", name: "Khiên đội trưởng", desc: "Khiên 4s giảm 60% sát thương nhận", cd: 9000 },
  nova: { id: "dash", icon: "💨", name: "Lướt xuyên", desc: "Lướt nhanh 4,5m về hướng ngắm + tăng tốc 2s", cd: 7000 },
  tank: { id: "heal", icon: "💚", name: "Hồi phục hộ vệ", desc: "Hồi 35% máu cho mình + đồng đội gần", cd: 12000 },
  volt: { id: "rage", icon: "⚡", name: "Quá tải", desc: "6s sát thương +50%, tốc bắn +25%", cd: 11000 },
  frost: { id: "frostnova", icon: "❄️", name: "Nổ băng", desc: "Sát thương + làm chậm mọi quái quanh 8m", cd: 10000 },
  blaze: { id: "smoke", icon: "🌫️", name: "Bom khói", desc: "Tàng hình 4s, quái không đánh trúng", cd: 10000 },
};
const TALENT_BRANCHES = [
  { id: "dmg", name: "⚔️ Sát thương", nodes: [
    { id: "dmg1", name: "Hỏa lực", desc: "+3% sát thương/cấp", max: 5 },
    { id: "crit1", name: "Chí mạng", desc: "+2% tỉ lệ crit/cấp", max: 5 },
    { id: "boss1", name: "Săn Boss", desc: "+5% sát thương lên Boss/cấp", max: 3 },
    { id: "critdmg", name: "Đòn kết liễu", desc: "+10% sát thương crit/cấp", max: 3 } ] },
  { id: "speed", name: "🏃 Tốc độ", nodes: [
    { id: "run1", name: "Chân nhanh", desc: "+2% tốc chạy/cấp", max: 5 },
    { id: "rate1", name: "Cò nhanh", desc: "+2% tốc bắn/đánh/cấp", max: 5 },
    { id: "skillcd", name: "Hồi kỹ năng", desc: "-5% hồi chiêu kỹ năng/cấp", max: 3 },
    { id: "reload1", name: "Nạp đạn nhanh", desc: "-6% thời gian nạp/cấp", max: 3 } ] },
  { id: "surv", name: "❤️ Sinh tồn", nodes: [
    { id: "hp1", name: "Thể lực", desc: "+3% máu tối đa/cấp", max: 5 },
    { id: "armor1", name: "Giáp dày", desc: "-2% sát thương nhận/cấp", max: 5 },
    { id: "regen1", name: "Hồi phục", desc: "Hồi 0,4% máu/s mỗi cấp", max: 3 },
    { id: "town1", name: "Giữ thành", desc: "Thành +8 máu tối đa/cấp", max: 3 } ] },
  { id: "combo", name: "🔥 Combo", nodes: [
    { id: "combotime", name: "Combo bền", desc: "+0,4s thời gian combo/cấp", max: 5 },
    { id: "comboreward", name: "Combo vàng", desc: "+10% thưởng combo/cấp", max: 3 },
    { id: "combocrit", name: "Combo crit", desc: "Combo ≥50: +3% crit/cấp", max: 3 },
    { id: "streak1", name: "Chuỗi hạ gục", desc: "+0,8s cửa sổ kill streak/cấp", max: 3 } ] },
  { id: "loot", name: "🎁 Loot", nodes: [
    { id: "green1", name: "Thợ săn tiền", desc: "+4% tiền xanh/cấp", max: 5 },
    { id: "scrap1", name: "Thu gom", desc: "+5% scrap/cấp", max: 5 },
    { id: "xp1", name: "Học nhanh", desc: "+4% XP/cấp", max: 5 },
    { id: "luck1", name: "May mắn", desc: "+2% cơ hội rơi ngọc/cấp", max: 3 } ] },
];
const MOD_SLOTS = [
  { id: "scope", name: "Ống ngắm", icon: "🔭" }, { id: "barrel", name: "Nòng", icon: "🎯" },
  { id: "mag", name: "Băng đạn", icon: "▰" }, { id: "stock", name: "Báng", icon: "🪵" },
  { id: "grip", name: "Tay cầm", icon: "✋" }, { id: "core", name: "Lõi phụ", icon: "⚙️" },
];
const MODS = [];
for (const s of MOD_SLOTS) for (let tier = 1; tier <= 4; tier++) {
  const base = { scope: { crit: 0.02 * tier, range: 0.5 * tier }, barrel: { dmg: 0.04 * tier, range: 0.3 * tier },
    mag: { mag: 0.15 * tier, reload: -0.05 * tier }, stock: { rate: 0.03 * tier, knock: 0.1 * tier },
    grip: { rate: 0.02 * tier, crit: 0.01 * tier }, core: { dmg: 0.03 * tier, crit: 0.015 * tier } }[s.id];
  MODS.push({ id: s.id + tier, slot: s.id, tier, icon: s.icon, name: s.name + " " + ["", "I", "II", "III", "IV"][tier],
    stats: base, cost: { green: 200 * tier, scrap: 12 * tier },
    desc: Object.entries(base).map(([k, v]) => k + " " + (v > 0 ? "+" : "") + (Math.abs(v) < 1 ? Math.round(v * 100) + "%" : v)).join(" · ") });
}
const AMMO_TYPES = [
  { id: "normal", icon: "•", name: "Đạn thường", desc: "Không hiệu ứng phụ", cost: 0 },
  { id: "pierce", icon: "➹", name: "Đạn xuyên", desc: "+15% sát thương, xuyên lan nhỏ", cost: 800 },
  { id: "fire", icon: "🔥", name: "Đạn lửa", desc: "+10% sát thương, popup lửa + cháy lan", cost: 1200 },
  { id: "frost", icon: "❄️", name: "Đạn băng", desc: "Làm chậm quái, popup băng", cost: 1200 },
  { id: "explosive", icon: "💥", name: "Đạn nổ", desc: "+8% sát thương, nổ diện nhỏ", cost: 1800 },
];
/* GEAR_SETS/GEAR_SLOTS: js/data/gear.js — model từng món ở js/models/gear/<bộ>-<món>/. */
const GEAR_ITEMS = [];
for (const set of GEAR_SETS) for (const slot of GEAR_SLOTS)
  GEAR_ITEMS.push({ id: set.id + "-" + slot.id, set: set.id, slot: slot.id, icon: slot.icon,
    name: slot.name + " " + set.name.replace("Bộ ", ""), rarity: set.id === "cyan" ? "rare" : "epic",
    hp: slot.id === "chest" || slot.id === "head" ? 0.04 : 0.015,
    dmg: slot.id === "gloves" || slot.id === "backpack" ? 0.03 : 0.01,
    speed: slot.id === "boots" ? 0.04 : 0 });
/* BASE_BUILDINGS: js/data/base.js — model từng nhà ở js/models/base/<nhà>/. */
const TITLES = [
  { id: "rookie", name: "Tân binh", icon: "🌱", req: "Mặc định" },
  { id: "hunter", name: "Thợ săn quái", icon: "👹", req: "Hạ 100 quái", key: "kills", target: 100 },
  { id: "combo50", name: "Combo 50", icon: "🔥", req: "Combo tối đa 50", key: "maxCombo", target: 50 },
  { id: "combo200", name: "Combo 200", icon: "🌋", req: "Combo tối đa 200", key: "maxCombo", target: 200 },
  { id: "boss", name: "Diệt Boss", icon: "👑", req: "Hạ 5 Boss", key: "bossKills", target: 5 },
  { id: "melee", name: "Kiếm khách", icon: "⚔️", req: "Hạ 50 quái cận chiến", key: "meleeKills", target: 50 },
  { id: "crit", name: "Xạ thủ chí mạng", icon: "🎯", req: "100 đòn crit", key: "crits", target: 100 },
  { id: "tower10", name: "Chinh phục tháp", icon: "🗼", req: "Tháp tầng 10", key: "towerBest", target: 10 },
  { id: "rich", name: "Đại gia Town", icon: "💰", req: "Cấp 20", key: "level", target: 20 },
  { id: "legend", name: "Huyền thoại Town", icon: "🏆", req: "Hạ 2000 quái", key: "kills", target: 2000 },
];
const ACHIEVEMENTS = [
  ["kills", 10, "Khởi động", { green: 200 }], ["kills", 100, "Thợ săn", { green: 600, red: 20 }],
  ["kills", 500, "Diệt quái hàng loạt", { red: 60, scrap: 80 }], ["kills", 2000, "Huyền thoại", { red: 200, ticket: 5 }],
  ["maxCombo", 25, "Combo 25", { green: 300 }], ["maxCombo", 50, "Combo 50", { red: 25 }],
  ["maxCombo", 100, "Combo 100", { red: 60, ticket: 2 }], ["maxCombo", 200, "Combo 200", { red: 150 }],
  ["bossKills", 1, "Boss đầu tiên", { red: 30 }], ["bossKills", 10, "Săn Boss chuyên nghiệp", { red: 120, scrap: 120 }],
  ["crits", 50, "Chí mạng 50", { green: 400 }], ["crits", 300, "Chí mạng 300", { red: 80 }],
  ["meleeKills", 30, "Kiếm khách", { scrap: 50 }], ["meleeKills", 200, "Bậc thầy cận chiến", { red: 100 }],
  ["wins", 5, "Thắng 5 trận", { green: 800 }], ["wins", 30, "Thắng 30 trận", { red: 120, ticket: 3 }],
  ["headshots", 30, "Bắn đầu 30", { green: 500 }], ["explosiveKills", 30, "Nổ tung", { scrap: 70 }],
  ["towerBest", 5, "Tháp tầng 5", { red: 40 }], ["towerBest", 15, "Tháp tầng 15", { red: 150 }],
  ["pvpWins", 5, "Đấu sĩ Arena", { red: 80 }], ["raidKills", 3, "Raid Boss x3", { red: 100, scrap: 100 }],
  ["skillUses", 25, "Kỹ năng thành thạo", { green: 600 }], ["summonCount", 10, "Triệu hồi 10 lần", { ticket: 3 }],
].map(([key, target, name, reward], i) => ({ id: "ach" + i, key, target, name, reward }));

function defaultV2() {
  return {
    talents: {}, modsOwned: { scope1: 1, barrel1: 1, mag1: 1 }, modsEquipped: {}, modLv: {},
    ammoOwned: ["normal"], ammoType: "normal", weaponStars: {},
    agentLv: {}, agentStars: {}, skillLv: {},
    gearOwned: ["cyan-head", "cyan-chest"], gearEquipped: { head: "cyan-head", chest: "cyan-chest" },
    gearLv: {}, gearSub: {},
    base: { workshop: 1, storage: 1, tower: 1, training: 1, medbay: 1 },
    clanId: null, clanTag: "", friends: [], title: "rookie",
    pass: { season: new Date().toISOString().slice(0, 7), xp: 0, claimedFree: {}, claimedPrem: {}, premium: false },
    login: { last: "", streak: 0 }, achievementsClaimed: {},
    mail: [], mailSeq: 0, pity: 0, loadouts: [null, null, null],
    stats: { kills: 0, crits: 0, headshots: 0, meleeKills: 0, explosiveKills: 0, bossKills: 0,
      maxCombo: 0, totalDmg: 0, maxCrit: 0, wins: 0, pvpWins: 0, raidKills: 0, skillUses: 0,
      summonCount: 0, towerBest: 0, playSec: 0, weaponUse: {}, agentUse: {} },
    blackMarket: { date: "", bought: {} }, towerBest: 0,
  };
}
function migrateV2() {
  const d = defaultV2();
  save.v2 = { ...d, ...(save.v2 || {}) };
  for (const k of Object.keys(d)) if (save.v2[k] === undefined) save.v2[k] = d[k];
  save.v2.stats = { ...d.stats, ...(save.v2.stats || {}) };
  save.v2.pass = { ...d.pass, ...(save.v2.pass || {}) };
  if (save.v2.pass.season !== d.pass.season) save.v2.pass = d.pass; // mùa mới reset pass
  save.v2.base = { ...d.base, ...(save.v2.base || {}) };
  save.settings = { popup: true, popupSize: 115, combo: true, ...save.settings };
  if (!save.settings.areas60V1) {
    // Migrate tiến độ 12 area cũ sang 60 area mới (thứ tự cũ -> 12 area đầu), không mất sao.
    const OLD12 = ['1-1', '2-4', '3-2', '4-1', '5-3', '5-2', '7-1', '8-4', '9-3', '10-1', '11-2', '12-3'];
    OLD12.forEach((oldId, i) => { const st = save.progress[oldId] || 0;
      if (st > (save.progress[AREAS[i].id] || 0)) save.progress[AREAS[i].id] = st; });
    save.episodeIdx = Math.max(0, Math.min(AREAS.length - 1, save.episodeIdx || 0));
    save.settings.areas60V1 = true;
  }
  if (!save.settings.popupComboHeadV1) {
    // Bản sửa popup/combo trên đầu quái: bật lại một lần cho save cũ/mới
    // (kể cả save từng bị tắt), cỡ chữ dễ đọc; sau đó user tắt trong Hồ sơ vẫn giữ.
    save.settings.popup = true; save.settings.combo = true;
    save.settings.popupSize = Math.max(save.settings.popupSize || 115, 115);
    save.settings.popupComboHeadV1 = true;
  }
  if (!save.v2.mail.length) {
    addMail("🎉 Chào mừng đến Squad Ghost", "Bản mở rộng: 36 vũ khí, combo popup, 20 scene mới, Talent/Mods/Base/Clan/PvP/Raid/Tower. Nhận quà khởi đầu!",
      { green: 500, scrap: 40, ticket: 2 }, true);
    addMail("📅 Sự kiện mùa này", "Battle Pass mùa " + save.v2.pass.season + " đã mở. Làm nhiệm vụ, hạ quái, thắng trận để lên cấp pass.",
      { red: 20 }, true);
  }
}
function playerCode() {
  let h = 0; for (const c of deviceId) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return "TD-" + h.toString(36).toUpperCase().padStart(6, "0").slice(-6);
}
function addMail(title, body, reward, silent) {
  save.v2.mail.unshift({ id: "m" + (++save.v2.mailSeq) + uid(), title, body, reward: reward || {},
    at: Date.now(), read: false, claimed: false });
  save.v2.mail = save.v2.mail.slice(0, 50);
  if (!silent) toastStack("✉️ Thư mới: " + title);
}
function grantReward(r, label) {
  if (!r) return "";
  const parts = [];
  if (r.green) { save.green += r.green; parts.push("+" + r.green + " 🟩"); }
  if (r.red) { save.red += r.red; parts.push("+" + r.red + " 🔴"); }
  if (r.scrap) { save.scrap = (save.scrap || 0) + r.scrap; parts.push("+" + r.scrap + " 🔩"); }
  if (r.ticket) { save.tickets = (save.tickets || 0) + r.ticket; parts.push("+" + r.ticket + " 🎟️"); }
  if (r.xp) { gainXp(r.xp); parts.push("+" + r.xp + " XP"); }
  if (parts.length && label) toastStack(label + " " + parts.join(" "));
  updateCurrencyUI();
  return parts.join(" ");
}
function rewardText(r) {
  return Object.entries(r || {}).map(([k, v]) => "+" + v + " " +
    ({ green: "🟩", red: "🔴", scrap: "🔩", ticket: "🎟️", xp: "XP" }[k] || k)).join(" ") || "—";
}
function talentLv(id) { return save.v2.talents[id] || 0; }
function talentPointsTotal() { return (save.level || 1) + 4; }
function talentPointsUsed() { return Object.values(save.v2.talents).reduce((a, b) => a + b, 0); }
function equippedMods(weaponId) {
  const eq = save.v2.modsEquipped[weaponId || save.weapon] || {};
  return Object.values(eq).map((id) => MODS.find((m) => m.id === id)).filter(Boolean);
}
function modStat(key, weaponId) {
  return equippedMods(weaponId).reduce((sum, m) => sum + (m.stats[key] || 0) * (1 + ((save.v2.modLv[m.id] || 1) - 1) * 0.25), 0);
}
function gearSetCounts() {
  const c = {};
  for (const id of Object.values(save.v2.gearEquipped)) {
    const it = GEAR_ITEMS.find((g) => g.id === id); if (it) c[it.set] = (c[it.set] || 0) + 1;
  }
  return c;
}
function gearStat(key) {
  let sum = 0;
  for (const id of Object.values(save.v2.gearEquipped)) {
    const it = GEAR_ITEMS.find((g) => g.id === id); if (!it) continue;
    sum += (it[key] || 0) * (1 + ((save.v2.gearLv[id] || 1) - 1) * 0.2);
    const sub = save.v2.gearSub[id];
    if (sub && sub.key === key) sum += sub.val;
  }
  const counts = gearSetCounts();
  if (key === "hp") { if (counts.cyan >= 2) sum += 0.05; if (counts.frost >= 4) sum += 0.10; }
  if (key === "dmg") { if (counts.cyan >= 4) sum += 0.08; if (counts.gold >= 4) sum += 0.08; if (counts.blaze >= 2) sum += 0.06; }
  return sum;
}
function baseLv(id) { return save.v2.base[id] || 1; }
function expPowerMul(target) {
  let mul = 1 + talentLv("dmg1") * 0.03 + modStat("dmg") + gearStat("dmg")
    + (save.v2.weaponStars[save.weapon] || 0) * 0.12
    + ((save.v2.agentLv[save.agent] || 1) - 1) * 0.03 + (save.v2.agentStars[save.agent] || 0) * 0.08
    + (baseLv("tower") - 1) * 0.02 + (save.skin > 0 ? 0.02 : 0);
  const ammo = AMMO_TYPES.find((a) => a.id === save.v2.ammoType);
  if (ammo && WEAPONS[save.weapon].kind !== "melee")
    mul *= ammo.id === "pierce" ? 1.15 : ammo.id === "fire" ? 1.10 : ammo.id === "explosive" ? 1.08 : 1;
  if (target && target.boss) {
    mul *= 1 + talentLv("boss1") * 0.05;
    if (gearSetCounts().blaze >= 6) mul *= 1.12;
  }
  if (game.buffRageUntil && performance.now() < game.buffRageUntil) mul *= 1.5;
  return mul;
}
function expCritChance() {
  let c = 0.15 + talentLv("crit1") * 0.02 + modStat("crit");
  if (match.combo >= 50) c += talentLv("combocrit") * 0.03;
  if (gearSetCounts().cyan >= 6) c += 0.10;
  return clamp(c, 0, 0.65);
}
function expRateMul() {
  let mul = 1 + talentLv("rate1") * 0.02 + modStat("rate");
  if (gearSetCounts().blaze >= 4) mul *= 1.06;
  if (game.buffRageUntil && performance.now() < game.buffRageUntil) mul *= 1.25;
  return mul;
}
function expCpBonus() {
  if (!save.v2) return 0;
  return talentPointsUsed() * 35
    + equippedMods().reduce((a, m) => a + m.tier * 90, 0)
    + Object.keys(save.v2.gearEquipped).length * 140
    + Object.values(save.v2.base).reduce((a, b) => a + b, 0) * 60
    + (save.v2.weaponStars[save.weapon] || 0) * 250
    + ((save.v2.agentLv[save.agent] || 1) - 1) * 80 + (save.v2.agentStars[save.agent] || 0) * 220
    + ((save.v2.skillLv[save.agent] || 1) - 1) * 90;
}
function profileObj() {
  return { cp: computeCp(), level: save.level || 1, title: titleName(save.v2.title), code: playerCode(),
    maxCombo: save.v2.stats.maxCombo || 0, kills: save.v2.stats.kills || 0, clanId: save.v2.clanId,
    mods: equippedMods().map((m) => m.id), skill: SKILLS[save.agent].id };
}
function titleName(id) { const t = TITLES.find((x) => x.id === id); return t ? t.icon + " " + t.name : ""; }
function titleUnlocked(t) {
  if (!t.key) return true;
  const v = t.key === "level" ? save.level : t.key === "towerBest" ? save.v2.towerBest : save.v2.stats[t.key] || 0;
  return v >= t.target;
}

/* ---------- popup damage / combo / kill streak (pool giới hạn) ---------- */
const match = { combo: 0, comboTimer: 0, comboMax: 0, streak: 0, lastKillAt: 0, headStreak: 0,
  meleeCombo: 0, crits: 0, maxCrit: 0, totalDmg: 0, kills: 0, firstBlood: false, waveTownStart: 100,
  dmgLog: [], bossArmorStage: {}, startedAt: 0, comboAnchor: null, milestoneShown: {} };
const POP_POOL_MAX = 40;
let popPool = [];
/* Neo chữ theo đầu quái: anchor = enemy hoặc {id,x,z,labelH}. Quái chết/chuyển
   mục tiêu vẫn giữ vị trí cuối đủ lâu để đọc. */
function normalizeAnchor(anchor, x, z, y) {
  if (anchor && typeof anchor === "object")
    return { id: anchor.id ?? null, x: anchor.x ?? x ?? 0, z: anchor.z ?? z ?? 0,
      labelH: anchor.labelH || (anchor.model ? 2.6 * anchor.model.scale : 2.6) };
  if (x !== undefined) return { id: null, x, z: z ?? 0, labelH: y || 2.6 };
  return null;
}
function anchorScreen(anchor, yOffPx, el, stackDown = 0, flipBelowPx = 72) {
  if (!anchor) return null;
  let x = anchor.x, z = anchor.z, labelH = anchor.labelH || 2.6;
  const en = anchor.id ? game.enemies.get(anchor.id) : null;
  if (en) { x = en.x; z = en.z; labelH = en.labelH || labelH; anchor.x = x; anchor.z = z; }
  else if (anchor.id === "me") { x = game.me.x; z = game.me.z; }
  else { const rp = anchor.id ? game.players.get(anchor.id) : null;
    if (rp) { x = rp.x ?? rp.tx; z = rp.z ?? rp.tz; anchor.x = x; anchor.z = z; } }
  const sc = project(x, labelH, z);
  if (!sc) return null;
  const halfW = el ? Math.min(Math.max(el.offsetWidth, el.getBoundingClientRect().width) * 0.58 + 10, innerWidth / 2 - 4) : 52;
  const elH = el ? el.offsetHeight : 0;
  const safeTop = innerHeight < 500 ? 62 : 116; // dưới HUD trên (WAVE/EP/tiền)
  const rawY = sc[1] + (yOffPx || 0);
  const flip = rawY - elH < Math.max(flipBelowPx || 0, safeTop); // quái sát đỉnh: chữ lật xuống dưới đầu
  const y = flip ? sc[1] + 18 + stackDown : rawY;
  const isBanner = el && (el.id === "comboHead" || el.classList.contains("headBanner"));
  const minY = safeTop + (isBanner ? (flip ? 0 : elH) : elH / 2);
  return [clamp(sc[0], halfW, innerWidth - halfW),
          clamp(y, minY, innerHeight - 84), flip];
}
let lootBatch = null;
function popupDamage(x, y, z, txt, kind = "normal", color, anchor = null) {
  if (!save.settings.popup) return null;
  if (kind === "loot") { // gộp loot trong 500ms thành 1 popup, không loạn đỉnh màn hình
    const now = performance.now();
    if (lootBatch && now - lootBatch.at < 500 && lootBatch.items.length < 8) {
      lootBatch.items.push(txt); return null;
    }
    const batch = lootBatch = { at: now, items: [txt] };
    setTimeout(() => {
      if (lootBatch === batch) lootBatch = null;
      const t = batch.items.slice(0, 3).join(" · ")
        + (batch.items.length > 3 ? " +" + (batch.items.length - 3) + " món" : "");
      spawnPopup(x, y, z, t, "loot", color, anchor);
    }, 420);
    return null;
  }
  return spawnPopup(x, y, z, txt, kind, color, anchor);
}
function spawnPopup(x, y, z, txt, kind = "normal", color, anchor = null) {
  if (!save.settings.popup) return null;
  const anch = normalizeAnchor(anchor, x, z, y);
  let d = null;
  if (kind === "loot" || kind === "skill") { // tối đa 2 popup loot/skill cùng lúc
    const same = popPool.filter((el) => el._busy && el._kind === kind);
    if (same.length >= 2) d = same[0];
  }
  if (!d) d = popPool.find((el) => !el._busy);
  if (!d) {
    if (popPool.length >= POP_POOL_MAX) d = popPool[0];
    else { d = document.createElement("div"); $("labels").appendChild(d); popPool.push(d); }
  }
  clearTimeout(d._h);
  d._busy = true;
  d._anchor = anch; d._born = performance.now();
  d._kind = kind;
  d._life = kind === "crit" || kind === "head" || kind === "boom" ? 1350 : 1150;
  d._slot = popPool.filter((el) => el._busy && el !== d).length % 4;
  d.className = "dmgN pop" + kind.charAt(0).toUpperCase() + kind.slice(1);
  d.textContent = txt;
  d.style.color = color || "";
  d.style.setProperty("--popScale", (save.settings.popupSize || 115) / 100);
  d.style.display = "block";
  d.style.animation = "none"; void d.offsetWidth; d.style.animation = "";
  positionPopup(d);
  d._h = setTimeout(() => { d._busy = false; d.style.display = "none"; }, d._life);
  return d;
}
const POP_SLOTS = [[-40, -30], [40, -30], [-34, -54], [34, -54]];
function positionPopup(d) {
  const age = performance.now() - (d._born || 0);
  const rise = clamp(age / (d._life || 1150), 0, 1) * 12;
  const slot = POP_SLOTS[d._slot || 0];
  const isInfo = d._kind === "loot" || d._kind === "skill" || d._kind === "heal";
  const side = isInfo ? ((d._slot || 0) % 2 ? 34 : -34) : slot[0];
  const yOff = isInfo ? -104 - ((d._slot || 0) % 2) * 18 - rise : slot[1] - rise;
  const sc = anchorScreen(d._anchor, yOff, d, 30);
  if (!sc) { d.style.display = "none"; return; }
  if (d._busy) d.style.display = "block";
  const halfW = Math.max(d.offsetWidth, d.getBoundingClientRect().width) / 2 + 8;
  d.style.left = clamp(sc[0] + side, halfW, innerWidth - halfW) + "px";
  d.style.top = sc[1] + "px";
}
/* Banner mốc/kill neo trên đầu quái (pool riêng, không ghi đè lẫn nhau,
   không banner giữa màn hình, không toast cột trái/dưới). */
let headBannerPool = [], headBannerQueue = [];
function headBanner(text, sub, anchor) {
  if (headBannerPool.filter((el) => el._busy).length >= 2) {
    if (/COMBO/.test(text)) { // mốc combo ưu tiên, thay banner cũ nhất
      const old = headBannerPool.find((el) => el._busy);
      if (old) { clearTimeout(old._h); old._busy = false; }
      return showHeadBanner(text, sub, anchor);
    }
    if (headBannerQueue.length < 3 && !headBannerQueue.some((q) => q.text === text))
      headBannerQueue.push({ text, sub, anchor });
    return null;
  }
  return showHeadBanner(text, sub, anchor);
}
function showHeadBanner(text, sub, anchor) {
  const anch = normalizeAnchor(anchor) || match.comboAnchor
    || normalizeAnchor(null, game.me.x, game.me.z, 2.6);
  let b = headBannerPool.find((el) => !el._busy);
  if (!b) {
    if (headBannerPool.length >= 6) b = headBannerPool[0];
    else { b = document.createElement("div"); b.className = "headBanner"; $("labels").appendChild(b); headBannerPool.push(b); }
  }
  clearTimeout(b._h);
  const stack = headBannerPool.filter((el) => el._busy && el !== b).length;
  b._busy = true; b._anchor = anch; b._born = performance.now(); b._life = /COMBO/.test(text) ? 2800 : 2000; b._stack = Math.min(stack, 2);
  b.innerHTML = escapeHtml(text) + (sub ? `<span class="hbSub">${escapeHtml(sub)}</span>` : "");
  b.style.setProperty("--popScale", (save.settings.popupSize || 115) / 100);
  b.style.display = "block";
  b.style.animation = "none"; void b.offsetWidth; b.style.animation = "";
  positionHeadBanner(b);
  b._h = setTimeout(() => { b._busy = false; b.style.display = "none";
    const q = headBannerQueue.shift(); if (q) showHeadBanner(q.text, q.sub, q.anchor); }, b._life);
  return b;
}
function positionHeadBanner(b) {
  const sc = anchorScreen(b._anchor, -72 - (b._stack || 0) * 40, b, 52 + (b._stack || 0) * 40, 0);
  if (!sc) { b.style.display = "none"; return; }
  if (b._busy) b.style.display = "block";
  b.classList.toggle("flip", !!sc[2]);
  b.style.left = sc[0] + "px"; b.style.top = sc[1] + "px";
}
let comboHeadEl = null;
function ensureComboHead() {
  if (comboHeadEl) return comboHeadEl;
  comboHeadEl = document.createElement("div");
  comboHeadEl.id = "comboHead";
  comboHeadEl.innerHTML = `<span class="chCount"></span><span class="chTier"></span><div class="chBarW"><div class="chBar"></div></div>`;
  $("labels").appendChild(comboHeadEl);
  return comboHeadEl;
}
function updateAnchoredPopups() {
  if (game.mode !== "game") return;
  for (const d of popPool) if (d._busy) positionPopup(d);
  for (const b of headBannerPool) if (b._busy) positionHeadBanner(b);
  const el = comboHeadEl;
  if (el && el.style.display !== "none" && match.combo >= 2) {
    const sc = anchorScreen(match.comboAnchor, -38, el, 26, 0);
    if (sc) { el.style.left = sc[0] + "px"; el.style.top = sc[1] + "px";
      el.style.transform = sc[2] ? "translate(-50%,0)" : "translate(-50%,-100%)"; }
    const bar = el.querySelector(".chBar");
    if (bar) bar.style.width = clamp(match.comboTimer / comboWindow() * 100, 0, 100) + "%";
  }
}
function feed(text, color) {
  const box = $("killFeed"); if (!box) return;
  const d = document.createElement("div");
  d.className = "feedItem"; d.textContent = text;
  if (color) d.style.borderColor = color;
  box.appendChild(d);
  while (box.children.length > 5) box.firstChild.remove();
  setTimeout(() => { d.style.opacity = "0"; setTimeout(() => d.remove(), 350); }, 3400);
}
let toastQueue = [];
function toastStack(msg) {
  const box = $("toastStack");
  if (!box) return toast(msg);
  const d = document.createElement("div");
  d.className = "toastItem"; d.textContent = msg;
  box.appendChild(d);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => { d.style.opacity = "0"; setTimeout(() => d.remove(), 350); }, 3600);
}
function bigBanner(text, sub, anchor) {
  if (anchor) return headBanner(text, sub, anchor);
  let b = $("bigBanner");
  if (!b) { b = document.createElement("div"); b.id = "bigBanner"; $("hud").appendChild(b); }
  b.innerHTML = escapeHtml(text) + (sub ? `<div class="bigSub">${escapeHtml(sub)}</div>` : "");
  b.style.display = "block";
  b.classList.remove("show"); void b.offsetWidth; b.classList.add("show");
  clearTimeout(b._h); b._h = setTimeout(() => b.style.display = "none", 1900);
}
const COMBO_TIERS = [[200, "🌋 KHÔNG THỂ CẢN"], [100, "🔥 CUỒNG NỘ"], [50, "💥 XUẤT SẮC"],
  [25, "⭐ TUYỆT VỜI"], [10, "👍 TỐT LẮM"], [5, "🔥 KHỞI ĐỘNG"], [0, "Combo"]];
const COMBO_MILESTONES = [5, 10, 25, 50, 100, 200, 300];
function comboTier() { return COMBO_TIERS.find(([n]) => match.combo >= n)[1]; }
function comboWindow() { return 4.5 + talentLv("combotime") * 0.4; }
function comboRewardMul() {
  return 1 + Math.min(match.combo, 200) / 200 * 0.5 * (1 + talentLv("comboreward") * 0.10)
    * (gearSetCounts().gold >= 6 ? 1.15 : 1);
}
function addCombo(n = 1, kind, anchor) {
  if (!save.settings.combo) return;
  const anch = normalizeAnchor(anchor);
  if (anch) match.comboAnchor = anch;
  else if (!match.comboAnchor) {
    let best = null, bd = 1e9;
    for (const en of game.enemies.values()) { const d = dist2(game.me.x, game.me.z, en.x, en.z); if (d < bd) { bd = d; best = en; } }
    match.comboAnchor = best ? normalizeAnchor(best) : normalizeAnchor(null, game.me.x, game.me.z, 2.6);
  }
  const before = match.combo;
  match.combo += n;
  match.comboTimer = comboWindow();
  match.comboMax = Math.max(match.comboMax, match.combo);
  if (kind === "melee") match.meleeCombo += n;
  for (const ms of COMBO_MILESTONES) {
    if (before < ms && match.combo >= ms
        && performance.now() - (match.milestoneShown[ms] || -99999) > 6000) {
      match.milestoneShown[ms] = performance.now();
      // Mốc combo: MỘT chỗ duy nhất trên đầu quái. Không toast trái/dưới,
      // không banner giữa màn hình. Thưởng vẫn cộng, hiện +tiền trên đầu quái.
      headBanner("🔥 COMBO x" + ms, comboTier().replace(/^\S+ /, "") + " · thưởng ×" + comboRewardMul().toFixed(2), match.comboAnchor);
      beep(880, 0.09);
      if (game.online) wsSend({ t: "combo", combo: ms,
        target: match.comboAnchor && match.comboAnchor.id, x: match.comboAnchor && match.comboAnchor.x, z: match.comboAnchor && match.comboAnchor.z });
      if (ms >= 50) {
        save.green += ms * 2; updateCurrencyUI(); persist();
        popupDamage(match.comboAnchor.x, match.comboAnchor.labelH, match.comboAnchor.z,
          "+" + (ms * 2) + " 🟩", "loot", null, match.comboAnchor);
      }
    }
  }
  updateComboUI();
}
function breakCombo(reason) {
  match.combo = 0; match.comboTimer = 0; match.meleeCombo = 0;
  updateComboUI();
}
function updateComboUI() {
  const box = $("comboBox"); if (box) box.style.display = "none"; // bỏ combo giữa màn hình
  const el = ensureComboHead();
  const show = save.settings.combo && match.combo >= 2 && game.mode === "game";
  el.style.display = show ? "block" : "none";
  if (!show) return;
  el.style.setProperty("--popScale", (save.settings.popupSize || 115) / 100);
  el.querySelector(".chCount").textContent = "🔥 COMBO x" + match.combo;
  el.querySelector(".chTier").textContent = match.combo >= 5 ? comboTier().replace(/^\S+ /, "") : "";
  el.querySelector(".chBar").style.width = clamp(match.comboTimer / comboWindow() * 100, 0, 100) + "%";
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  const sc = anchorScreen(match.comboAnchor, -38, el, 26, 0);
  if (sc) { el.style.left = sc[0] + "px"; el.style.top = sc[1] + "px";
    el.style.transform = sc[2] ? "translate(-50%,0)" : "translate(-50%,-100%)"; }
}
function killPopup(en, weaponId, anchorOverride) {
  const now = performance.now();
  const anch = normalizeAnchor(anchorOverride) || normalizeAnchor(en) || match.comboAnchor;
  const windowMs = 4000 + talentLv("streak1") * 800;
  match.streak = now - match.lastKillAt < windowMs ? match.streak + 1 : 1;
  match.lastKillAt = now;
  match.kills++;
  if (!match.firstBlood) { match.firstBlood = true; headBanner("🩸 FIRST BLOOD", "Hạ gục đầu tiên của trận", anch); }
  const streakNames = { 2: "⚔️ DOUBLE KILL", 3: "🔥 TRIPLE KILL", 4: "💥 QUADRA KILL", 5: "🌋 MULTI KILL" };
  if (streakNames[match.streak]) headBanner(streakNames[match.streak], "Chuỗi hạ gục x" + match.streak, anch);
  else if (match.streak > 5 && match.streak % 5 === 0) headBanner("☠️ KILL STREAK x" + match.streak, "Không ai cản được!", anch);
  if (en && en.boss) headBanner("👑 BOSS SLAYER", "Đã hạ Boss!", anch);
  if (weaponId && WEAPONS[weaponId] && WEAPONS[weaponId].g === "melee" && match.meleeCombo >= 20)
    headBanner("⚔️ MELEE MASTER", "Combo cận chiến x" + match.meleeCombo, anch);
  if (weaponId && WEAPONS[weaponId] && WEAPONS[weaponId].kind === "explosive")
    headBanner("💥 EXPLOSIVE KILL", "", anch);
}
function resetMatchStats() {
  match.combo = 0; match.comboTimer = 0; match.comboMax = 0; match.streak = 0; match.lastKillAt = 0;
  match.headStreak = 0; match.meleeCombo = 0; match.crits = 0; match.maxCrit = 0; match.totalDmg = 0;
  match.kills = 0; match.firstBlood = false; match.dmgLog = []; match.bossArmorStage = {}; match.comboAnchor = null; match.milestoneShown = {};
  match.startedAt = performance.now(); match.waveTownStart = game.townHp;
  updateComboUI();
}
function finishMatchStats(won) {
  const st = save.v2.stats;
  st.maxCombo = Math.max(st.maxCombo || 0, match.comboMax);
  save.v2.towerBest = Math.max(save.v2.towerBest || 0, st.towerBest || 0);
  if (won) st.wins = (st.wins || 0) + 1;
  if (won && game.modeType === "raid") st.raidKills = (st.raidKills || 0) + 1;
  if (game.modeType === "tower") {
    st.towerBest = Math.max(st.towerBest || 0, game.wave);
    save.v2.towerBest = st.towerBest;
  }
  gainPassXp(won ? 60 : 20);
  checkAchievements();
}
function gainPassXp(n) {
  if (!save.v2) return;
  save.v2.pass.xp += n;
}
function eventScrapMul() { const cycle = ["hunt","skirmish","expedition","operations","raid","tower","campaign"];
  return game.modeType === cycle[new Date().getDay() % cycle.length] ? 2 : 1; }
function passLevel() { return Math.min(30, Math.floor(save.v2.pass.xp / 100) + 1); }
function checkAchievements() {
  let changed = false;
  for (const a of ACHIEVEMENTS) {
    if (save.v2.achievementsClaimed[a.id]) continue;
    const v = a.key === "towerBest" ? save.v2.towerBest : save.v2.stats[a.key] || 0;
    if (v >= a.target) {
      save.v2.achievementsClaimed[a.id] = "ready";
      toastStack("🏆 Thành tựu mở: " + a.name + " — vào Achievements nhận " + rewardText(a.reward));
      addMail("🏆 Thành tựu: " + a.name, "Bạn đã đạt " + a.name + " (" + a.target + "). Nhận thưởng trong scene Achievements.", {}, true);
      changed = true;
    }
  }
  for (const t of TITLES) if (titleUnlocked(t) && !save.v2["titleSeen_" + t.id]) {
    save.v2["titleSeen_" + t.id] = 1;
    if (t.key) toastStack("🎖️ Mở danh hiệu: " + t.icon + " " + t.name);
    changed = true;
  }
  if (changed) persist();
}

/* ---------- scene mở rộng (20 scene mới) ---------- */
const EXP_SCENES = [
  ["skill", "⚡", "Kỹ năng Agent"], ["talents", "🌳", "Talent Tree"], ["mods", "🔧", "Weapon Mods"],
  ["gearset", "🦺", "Gear Set"], ["base", "🏕️", "Căn cứ"], ["training", "🎯", "Phòng tập"],
  ["clanhall", "🏰", "Clan Hall"], ["leaderboard", "🏆", "Xếp hạng"], ["friends", "👫", "Bạn bè"],
  ["pass", "🎫", "Battle Pass"], ["daily", "📅", "Điểm danh"], ["achievements", "🏅", "Thành tựu"],
  ["mail", "✉️", "Hộp thư"], ["summon", "🔮", "Triệu hồi"], ["loadout", "🎒", "Loadout"],
  ["pvp", "⚔️", "PvP Arena"], ["raid", "👹", "Raid Boss"], ["tower", "🗼", "Tháp vô tận"],
  ["blackmarket", "🕶️", "Chợ đen"], ["stats", "📊", "Thống kê"],
];
let lastSocial = null, lastClan = null, socialWs = null, socialPending = [];
function expBody(id) { return $("expBody-" + id); }
function rowHtml(icon, title, desc, btnHtml, extra) {
  return `<div class="rowItem"><div style="font-size:30px">${icon}</div><div class="grow">
    <div class="t">${title}</div><div class="d">${desc}</div>${extra || ""}</div>${btnHtml || ""}</div>`;
}
function refreshFeatureBadges() {
  const grid = $("moreGrid"); if (!grid || !save.v2) return;
  const today = new Date().toISOString().slice(0, 10);
  const badges = {
    mail: (save.v2.mail || []).length,
    daily: save.v2.login && save.v2.login.last !== today ? 1 : 0,
    missions: MISSIONS.filter((m) => (save.missionProg[m.key] || 0) >= m.target && !(save.missionClaimed || {})[m.id]).length,
  };
  grid.querySelectorAll(".moreItem").forEach((b) => {
    b.querySelector(".badge")?.remove();
    const n = badges[b.dataset.go] || 0;
    if (n > 0) { const sp = document.createElement("span"); sp.className = "badge"; sp.textContent = n > 9 ? "9+" : n; b.appendChild(sp); }
  });
}
function buildExpScreens() {
  const host = $("expScreens");
  if (!host || host.children.length) return;
  for (const [id, icon, name] of EXP_SCENES) {
    const sec = document.createElement("section");
    sec.className = "screen"; sec.id = "screen-" + id;
    sec.innerHTML = `<div class="panelBox panel"><button class="x" data-go="home">✕</button>
      <h2>${icon} ${name}</h2><div class="hint" id="expHint-${id}"></div><div id="expBody-${id}"></div></div>`;
    host.appendChild(sec);
  }
  const grid = $("moreGrid");
  if (grid) {
    const old = [["episodes", "🗺️", "Episode"], ["modes", "🎮", "Modes"], ["missions", "📋", "Nhiệm vụ"],
      ["shop", "🛒", "Shop"], ["spin", "🎡", "Vòng quay"], ["workshop", "🔧", "Workshop"], ["profile", "👤", "Hồ sơ"]];
    for (const [id, icon, name] of [...old, ...EXP_SCENES]) {
      const b = document.createElement("button");
      b.className = "moreItem"; b.dataset.go = id; b.title = name; b.setAttribute("aria-label", name);
      b.innerHTML = `<img src="icons/features/${id}.webp" alt="${name}" loading="lazy">`;
      b.onclick = () => { toggleSheet("moreSheet", false); showScene(id); };
      grid.appendChild(b);
    }
    refreshFeatureBadges();
  }
  const moreBtn = $("moreBtn");
  if (moreBtn) moreBtn.onclick = () => { refreshFeatureBadges(); toggleSheet("moreSheet", true); };
  document.querySelectorAll("#expScreens [data-go]").forEach((b) => b.onclick = () => showScene(b.dataset.go));
}
function renderExpScene(name) {
  const fn = EXP_RENDER[name];
  if (fn) { try { fn(); } catch (e) { console.error("exp scene", name, e); } }
}
function enterMode(mode, areaIdx, online) {
  save.mode = mode;
  if (areaIdx !== undefined) save.episodeIdx = areaIdx;
  if (online !== undefined) {
    game.online = online;
    $("modeOnline").classList.toggle("on", online);
    $("modeOffline").classList.toggle("on", !online);
  }
  persist();
  enterArea(AREAS[save.episodeIdx] || AREAS[2]);
}
const EXP_RENDER = {
  skill() {
    const body = expBody("skill");
    $("expHint-skill").textContent = "Mỗi agent 1 kỹ năng kích hoạt — nút ⚡ trong trận hoặc phím F. Nâng cấp giảm hồi chiêu + tăng hiệu quả.";
    body.innerHTML = "";
    for (const ag of AGENTS) {
      const sk = SKILLS[ag.id], lv = save.v2.skillLv[ag.id] || 1;
      const d = document.createElement("div");
      d.innerHTML = rowHtml(sk.icon, ag.name + " — " + sk.name + " Lv" + lv,
        sk.desc + " · hồi " + ((sk.cd * (1 - talentLv("skillcd") * 0.05) - (lv - 1) * 400) / 1000).toFixed(1) + "s"
        + (save.agent === ag.id ? " · ĐANG DÙNG" : ""),
        `<button class="btn2" data-skillup="${ag.id}">⬆ ${150 * lv}🟩 ${10 * lv}🔩</button>`);
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-skillup]").forEach((b) => b.onclick = () => {
      const ag = b.dataset.skillup, lv = save.v2.skillLv[ag] || 1;
      if (lv >= 10) return toast("Kỹ năng đã tối đa Lv10");
      if (save.green < 150 * lv || (save.scrap || 0) < 10 * lv) return toast("Chưa đủ " + 150 * lv + " 🟩 + " + 10 * lv + " 🔩");
      save.green -= 150 * lv; save.scrap -= 10 * lv; save.v2.skillLv[ag] = lv + 1;
      persist(); renderExpScene("skill"); renderTopBar();
      toast("⚡ Kỹ năng " + agentOf(ag).name + " Lv" + (lv + 1));
    });
    const go = document.createElement("button");
    go.className = "btn"; go.textContent = "▶ Vào trận thử kỹ năng (phím F)";
    go.onclick = () => enterMode(save.mode === "pvp" ? "campaign" : save.mode);
    body.appendChild(go);
  },
  talents() {
    const body = expBody("talents");
    const left = talentPointsTotal() - talentPointsUsed();
    $("expHint-talents").textContent = "Điểm tài năng: còn " + left + "/" + talentPointsTotal()
      + " (từ cấp nhân vật). Hiệu quả áp thật vào trận + CP.";
    body.innerHTML = "";
    for (const br of TALENT_BRANCHES) {
      const h = document.createElement("div");
      h.innerHTML = `<div style="font-weight:900;margin:10px 0 4px">${br.name}</div>`;
      body.appendChild(h);
      for (const node of br.nodes) {
        const lv = talentLv(node.id);
        const d = document.createElement("div");
        d.innerHTML = rowHtml(lv >= node.max ? "✅" : "🌟", node.name + " " + lv + "/" + node.max, node.desc,
          `<button class="btn2" data-talent="${node.id}" ${lv >= node.max || left <= 0 ? "disabled" : ""}>+1 điểm</button>`,
          `<div class="progW"><i style="width:${lv / node.max * 100}%"></i></div>`);
        body.appendChild(d.firstChild);
      }
    }
    const reset = document.createElement("button");
    reset.className = "btn2"; reset.textContent = "↺ Trả hết điểm (miễn phí)";
    reset.onclick = () => { save.v2.talents = {}; persist(); renderExpScene("talents"); renderTopBar(); toast("Đã trả điểm tài năng"); };
    body.appendChild(reset);
    body.querySelectorAll("[data-talent]").forEach((b) => b.onclick = () => {
      const node = TALENT_BRANCHES.flatMap((x) => x.nodes).find((n) => n.id === b.dataset.talent);
      if (talentLv(node.id) >= node.max || talentPointsTotal() - talentPointsUsed() <= 0) return;
      save.v2.talents[node.id] = talentLv(node.id) + 1;
      applyAgentStats(); persist(); renderExpScene("talents"); renderTopBar();
      toast("🌳 " + node.name + " Lv" + save.v2.talents[node.id]);
    });
  },
  mods() {
    const body = expBody("mods");
    const w = WEAPONS[save.weapon];
    $("expHint-mods").textContent = "Gắn phụ kiện cho " + w.name + " — đổi chỉ số + hiện model phụ kiện trên súng. Đạn đặc biệt chọn ở dưới.";
    body.innerHTML = "";
    for (const slot of MOD_SLOTS) {
      const eqId = (save.v2.modsEquipped[save.weapon] || {})[slot.id];
      const h = document.createElement("div");
      h.innerHTML = `<div style="font-weight:900;margin:10px 0 4px">${slot.icon} ${slot.name}${eqId ? " · đang gắn " + MODS.find((m) => m.id === eqId).name : ""}</div>`;
      body.appendChild(h);
      for (const mod of MODS.filter((m) => m.slot === slot.id)) {
        const owned = save.v2.modsOwned[mod.id], lv = save.v2.modLv[mod.id] || 1;
        const d = document.createElement("div");
        d.innerHTML = rowHtml(mod.icon, mod.name + (owned ? " Lv" + lv : ""), mod.desc,
          owned
            ? `<button class="btn2" data-modeq="${mod.id}">${eqId === mod.id ? "Đang gắn" : "Gắn"}</button>
               <button class="btn2" data-modup="${mod.id}">⬆${80 * lv}🔩</button>`
            : `<button class="btn" data-modbuy="${mod.id}">Mua ${mod.cost.green}🟩 ${mod.cost.scrap}🔩</button>`);
        body.appendChild(d.firstChild);
      }
    }
    const ah = document.createElement("div");
    ah.innerHTML = `<div style="font-weight:900;margin:12px 0 4px">🧨 Loại đạn (áp cho súng, cận chiến không dùng)</div>`;
    body.appendChild(ah);
    for (const ammo of AMMO_TYPES) {
      const owned = save.v2.ammoOwned.includes(ammo.id);
      const d = document.createElement("div");
      d.innerHTML = rowHtml(ammo.icon, ammo.name + (save.v2.ammoType === ammo.id ? " · ĐANG DÙNG" : ""), ammo.desc,
        owned ? `<button class="btn2" data-ammo="${ammo.id}">Chọn</button>`
          : `<button class="btn" data-ammobuy="${ammo.id}">Mở ${ammo.cost}🟩</button>`);
      body.appendChild(d.firstChild);
    }
    const star = save.v2.weaponStars[save.weapon] || 0;
    const sd = document.createElement("div");
    sd.innerHTML = rowHtml("⭐", "Tiến hóa sao " + w.name + " " + "★".repeat(star) + "☆".repeat(5 - star),
      "Mỗi sao +12% sát thương, đổi màu hiệu ứng đạn",
      star >= 5 ? "" : `<button class="btn" id="starUp">⬆ Sao ${400 * (star + 1)}🟩 ${30 * (star + 1)}🔩</button>`);
    body.appendChild(sd.firstChild);
    const starBtn = $("starUp");
    if (starBtn) starBtn.onclick = () => {
      const c = { green: 400 * (star + 1), scrap: 30 * (star + 1) };
      if (save.green < c.green || (save.scrap || 0) < c.scrap) return toast("Chưa đủ " + c.green + " 🟩 + " + c.scrap + " 🔩");
      save.green -= c.green; save.scrap -= c.scrap;
      save.v2.weaponStars[save.weapon] = star + 1;
      rebuildMyGun(); rebuildMenuAgent(); persist(); renderExpScene("mods"); renderTopBar();
      toast("⭐ " + w.name + " " + (star + 1) + " sao!");
    };
    body.querySelectorAll("[data-modbuy]").forEach((b) => b.onclick = () => {
      const mod = MODS.find((m) => m.id === b.dataset.modbuy);
      if (save.green < mod.cost.green || (save.scrap || 0) < mod.cost.scrap) return toast("Chưa đủ tiền/scrap mua " + mod.name);
      save.green -= mod.cost.green; save.scrap -= mod.cost.scrap;
      save.v2.modsOwned[mod.id] = 1; save.v2.modLv[mod.id] = 1;
      persist(); renderExpScene("mods"); renderTopBar(); toast("🔧 Đã mua " + mod.name);
    });
    body.querySelectorAll("[data-modeq]").forEach((b) => b.onclick = () => {
      const mod = MODS.find((m) => m.id === b.dataset.modeq);
      save.v2.modsEquipped[save.weapon] = save.v2.modsEquipped[save.weapon] || {};
      if (save.v2.modsEquipped[save.weapon][mod.slot] === mod.id) delete save.v2.modsEquipped[save.weapon][mod.slot];
      else save.v2.modsEquipped[save.weapon][mod.slot] = mod.id;
      rebuildMyGun(); rebuildMenuAgent(); persist(); renderExpScene("mods"); renderTopBar();
      syncProfile();
      toast("🔧 " + mod.name + " — CP " + fmt(computeCp()));
    });
    body.querySelectorAll("[data-modup]").forEach((b) => b.onclick = () => {
      const id = b.dataset.modup, lv = save.v2.modLv[id] || 1;
      if (lv >= 5) return toast("Mod đã tối đa Lv5");
      if ((save.scrap || 0) < 80 * lv) return toast("Cần " + 80 * lv + " 🔩");
      save.scrap -= 80 * lv; save.v2.modLv[id] = lv + 1;
      persist(); renderExpScene("mods"); renderTopBar(); toast("🔧 Mod Lv" + (lv + 1));
    });
    body.querySelectorAll("[data-ammo]").forEach((b) => b.onclick = () => {
      save.v2.ammoType = b.dataset.ammo; persist(); renderExpScene("mods");
      toast("🧨 Đạn: " + AMMO_TYPES.find((a) => a.id === b.dataset.ammo).name);
    });
    body.querySelectorAll("[data-ammobuy]").forEach((b) => b.onclick = () => {
      const ammo = AMMO_TYPES.find((a) => a.id === b.dataset.ammobuy);
      if (save.green < ammo.cost) return toast("Cần " + ammo.cost + " 🟩");
      save.green -= ammo.cost; save.v2.ammoOwned.push(ammo.id); save.v2.ammoType = ammo.id;
      persist(); renderExpScene("mods"); renderTopBar(); toast("🧨 Đã mở " + ammo.name);
    });
  },
  gearset() {
    const body = expBody("gearset");
    const counts = gearSetCounts();
    $("expHint-gearset").textContent = "Bộ đang mặc: " + GEAR_SETS.map((s) => s.name + " " + (counts[s.id] || 0) + "/6").join(" · ")
      + ". Rèn tăng chỉ số, tẩy dòng phụ bằng scrap.";
    body.innerHTML = "";
    for (const set of GEAR_SETS) {
      const h = document.createElement("div");
      h.innerHTML = `<div style="font-weight:900;margin:10px 0 4px;color:${set.color}">${set.name} — ${set.bonus}</div>`;
      body.appendChild(h);
      for (const it of GEAR_ITEMS.filter((g) => g.set === set.id)) {
        const owned = save.v2.gearOwned.includes(it.id);
        const eq = save.v2.gearEquipped[it.slot] === it.id;
        const lv = save.v2.gearLv[it.id] || 1;
        const sub = save.v2.gearSub[it.id];
        const d = document.createElement("div");
        d.innerHTML = rowHtml(it.icon, it.name + (owned ? " Lv" + lv : "") + (eq ? " · ĐANG MẶC" : ""),
          "HP +" + Math.round(it.hp * 100) + "% · DMG +" + Math.round(it.dmg * 100) + "%"
          + (it.speed ? " · tốc +" + Math.round(it.speed * 100) + "%" : "")
          + (sub ? " · dòng phụ " + sub.key + " +" + Math.round(sub.val * 100) + "%" : ""),
          owned ? `<button class="btn2" data-geareq="${it.id}">${eq ? "Tháo" : "Mặc"}</button>
                   <button class="btn2" data-gearforge="${it.id}">Rèn ${60 * lv}🔩</button>
                   <button class="btn2" data-gearrero="${it.id}">Tẩy 40🔩</button>`
            : `<button class="btn" data-gearbuy="${it.id}">Mua 500🟩 25🔩</button>`);
        body.appendChild(d.firstChild);
      }
    }
    const refresh = () => { applyAgentStats(); rebuildMenuAgent(); persist(); renderExpScene("gearset"); renderTopBar(); };
    body.querySelectorAll("[data-gearbuy]").forEach((b) => b.onclick = () => {
      if (save.green < 500 || (save.scrap || 0) < 25) return toast("Cần 500 🟩 + 25 🔩");
      save.green -= 500; save.scrap -= 25; save.v2.gearOwned.push(b.dataset.gearbuy); refresh();
      toast("🦺 Đã mua gear");
    });
    body.querySelectorAll("[data-geareq]").forEach((b) => b.onclick = () => {
      const it = GEAR_ITEMS.find((g) => g.id === b.dataset.geareq);
      if (save.v2.gearEquipped[it.slot] === it.id) delete save.v2.gearEquipped[it.slot];
      else save.v2.gearEquipped[it.slot] = it.id;
      refresh(); toast("🦺 " + it.name);
    });
    body.querySelectorAll("[data-gearforge]").forEach((b) => b.onclick = () => {
      const id = b.dataset.gearforge, lv = save.v2.gearLv[id] || 1;
      if (lv >= 10) return toast("Gear đã tối đa Lv10");
      if ((save.scrap || 0) < 60 * lv) return toast("Cần " + 60 * lv + " 🔩");
      save.scrap -= 60 * lv; save.v2.gearLv[id] = lv + 1; refresh(); toast("🔨 Rèn gear Lv" + (lv + 1));
    });
    body.querySelectorAll("[data-gearrero]").forEach((b) => b.onclick = () => {
      if ((save.scrap || 0) < 40) return toast("Cần 40 🔩 tẩy dòng");
      save.scrap -= 40;
      const keys = ["hp", "dmg", "speed"];
      const key = keys[Math.random() * keys.length | 0];
      save.v2.gearSub[b.dataset.gearrero] = { key, val: 0.01 + Math.random() * 0.04 };
      refresh(); toast("🎲 Dòng phụ mới: " + key + " +" + Math.round(save.v2.gearSub[b.dataset.gearrero].val * 100) + "%");
    });
  },
  base() {
    const body = expBody("base");
    $("expHint-base").textContent = "Nâng cấp nhà trong căn cứ — bonus áp thật vào thưởng/máu/sát thương, nhà 3D ở Home lớn theo cấp.";
    body.innerHTML = "";
    for (const bld of BASE_BUILDINGS) {
      const lv = baseLv(bld.id), cost = { green: 300 * lv, scrap: 20 * lv };
      const d = document.createElement("div");
      d.innerHTML = rowHtml(bld.icon, bld.name + " Lv" + lv + "/10", bld.desc,
        lv >= 10 ? "" : `<button class="btn" data-baseup="${bld.id}">⬆ ${cost.green}🟩 ${cost.scrap}🔩</button>`,
        `<div class="progW"><i style="width:${lv * 10}%"></i></div>`);
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-baseup]").forEach((b) => b.onclick = () => {
      const id = b.dataset.baseup, lv = baseLv(id), cost = { green: 300 * lv, scrap: 20 * lv };
      if (save.green < cost.green || (save.scrap || 0) < cost.scrap) return toast("Chưa đủ " + cost.green + " 🟩 + " + cost.scrap + " 🔩");
      save.green -= cost.green; save.scrap -= cost.scrap; save.v2.base[id] = lv + 1;
      applyAgentStats(); rebuildBaseProps(); persist(); renderExpScene("base"); renderTopBar();
      toast("🏕️ " + BASE_BUILDINGS.find((x) => x.id === id).name + " Lv" + (lv + 1));
    });
  },
  training() {
    const body = expBody("training");
    const w = WEAPONS[save.weapon];
    $("expHint-training").textContent = "Bia di động + bia Boss giả lập để đo DPS/combo/crit của vũ khí đang cầm. Đổi 36 vũ khí ngay trong trận bằng ô vũ khí.";
    body.innerHTML = rowHtml("🎯", "Phòng tập — " + w.name,
      "DPS lý thuyết " + Math.round(w.dmg * (w.pellets || 1) * 1000 / w.rate * expPowerMul())
      + " · crit " + Math.round(expCritChance() * 100) + "% · CP " + fmt(computeCp()),
      `<button class="btn" id="trainGo">▶ Vào phòng tập</button>`)
      + rowHtml("📊", "Kết quả buổi tập gần nhất",
        "Sát thương " + fmt(save.v2.lastTrainingDmg || 0) + " · DPS đo được " + fmt(save.v2.lastTrainingDps || 0)
        + " · combo tối đa " + (save.v2.lastTrainingCombo || 0), "");
    $("trainGo").onclick = () => enterMode("training", 2, false);
  },
  clanhall() {
    const body = expBody("clanhall");
    const keepInp = {}; // giữ chữ đang gõ khi dữ liệu server về render lại
    for (const id of ["clanNameInp", "clanTagInp", "clanChatInp"]) { const el = $(id); if (el) keepInp[id] = el.value; }
    $("expHint-clanhall").textContent = "Clan thật trên server — tạo/gia nhập, đóng góp, chat clan. Không thành viên giả.";
    const clan = lastClan;
    let html = "";
    if (clan) {
      html += rowHtml("🏰", "[" + escapeHtml(clan.tag) + "] " + escapeHtml(clan.name) + " · Clan Lv" + clan.level,
        "XP clan " + clan.xp + " · " + Object.keys(clan.members || {}).length + " thành viên",
        `<button class="btn2" id="clanContrib">Đóng góp +50</button><button class="btn2" id="clanLeaveBtn">Rời clan</button>`);
      for (const m of Object.values(clan.members || {}))
        html += rowHtml(m.role === "leader" ? "👑" : "🪖", escapeHtml(m.name || "Thành viên") + " · " + (m.code || ""),
          "Đóng góp " + (m.contrib || 0) + (m.online ? " · 🟢 online" : " · ⚫ offline"), "");
      html += `<div class="rowItem"><input id="clanChatInp" maxlength="120" placeholder="Chat clan…"
        style="flex:1;padding:10px;border-radius:10px;border:2px solid #3d5a7d;font:inherit">
        <button class="btn" id="clanChatSend">Gửi</button></div><div id="clanChatLog"></div>`;
    } else {
      html += `<div class="rowItem"><div class="grow"><div class="t">Tạo clan mới</div>
        <div class="d">Tên + tag 2-5 ký tự hiện cạnh tên online</div></div></div>
        <div class="rowItem"><input id="clanNameInp" maxlength="24" placeholder="Tên clan" style="flex:1;padding:10px;border-radius:10px;border:2px solid #3d5a7d;font:inherit">
        <input id="clanTagInp" maxlength="5" placeholder="TAG" style="width:80px;padding:10px;border-radius:10px;border:2px solid #3d5a7d;font:inherit">
        <button class="btn" id="clanCreateBtn">Tạo clan</button></div>`;
    }
    html += `<div style="font-weight:900;margin:12px 0 4px">Danh sách clan trên server</div><div id="clanListBox">Đang tải…</div>`;
    body.innerHTML = html;
    const create = $("clanCreateBtn");
    if (create) create.onclick = () => {
      const name = $("clanNameInp").value.trim(), tag = $("clanTagInp").value.trim().toUpperCase();
      if (!name || tag.length < 2) return toast("Nhập tên clan + tag 2-5 ký tự");
      socialSend({ t: "clanCreate", name, tag });
    };
    const contrib = $("clanContrib");
    if (contrib) contrib.onclick = () => socialSend({ t: "clanContribute", amount: 50 });
    const leave = $("clanLeaveBtn");
    if (leave) leave.onclick = () => socialSend({ t: "clanLeave" });
    const chatSend = $("clanChatSend");
    if (chatSend) chatSend.onclick = () => {
      const text = $("clanChatInp").value.trim(); if (!text) return;
      socialSend({ t: "clanChat", text }); $("clanChatInp").value = "";
    };
    for (const [id, v] of Object.entries(keepInp)) { const el = $(id); if (el && v) el.value = v; }
    requestSocial(() => { if (currentScene === "clanhall") renderClanList(); });
    renderClanList();
  },
  leaderboard() {
    const body = expBody("leaderboard");
    $("expHint-leaderboard").textContent = "Xếp hạng người chơi thật từ server theo CP. Offline chỉ hiện kỷ lục của bạn.";
    body.innerHTML = `<div class="segRow">
      <button class="btn2" data-lb="cp">CP</button><button class="btn2" data-lb="maxCombo">Combo</button>
      <button class="btn2" data-lb="kills">Kill</button></div><div id="lbBox">Đang tải…</div>`;
    body.querySelectorAll("[data-lb]").forEach((b) => b.onclick = () => renderLeaderboard(b.dataset.lb));
    requestSocial(() => renderLeaderboard("cp"));
    renderLeaderboard("cp");
  },
  friends() {
    const body = expBody("friends");
    const keepCode = ($("friendCodeInp") || {}).value || "";
    $("expHint-friends").textContent = "Mã của bạn: " + playerCode() + " — gửi cho bạn bè để họ thêm bạn. Mời vào phòng Episode/Mode đang chọn.";
    let html = `<div class="rowItem"><input id="friendCodeInp" maxlength="12" placeholder="Mã bạn bè TD-XXXXXX"
      style="flex:1;padding:10px;border-radius:10px;border:2px solid #3d5a7d;font:inherit">
      <button class="btn" id="friendAdd">Thêm bạn</button></div><div id="friendBox">`;
    if (!save.v2.friends.length) html += rowHtml("👫", "Chưa có bạn nào", "Thêm bằng mã người chơi của bạn bè", "");
    for (const f of save.v2.friends) {
      const st = (lastSocial && lastSocial.friends || []).find((x) => x.code === f.code);
      html += rowHtml(st && st.online ? "🟢" : "⚫", escapeHtml(f.name || f.code) + " · " + f.code,
        st ? (st.online ? "Online · CP " + fmt(st.cp || 0) + (st.room ? " · EP " + st.room.area : "") : "Offline") : "Chưa rõ trạng thái (cần server)",
        `<button class="btn2" data-finvite="${f.code}">Mời vào phòng</button>
         <button class="btn2" data-fremove="${f.code}">Xoá</button>`);
    }
    body.innerHTML = html + "</div>";
    if (keepCode) $("friendCodeInp").value = keepCode;
    $("friendAdd").onclick = () => {
      const code = $("friendCodeInp").value.trim().toUpperCase();
      if (!/^TD-[A-Z0-9]{4,8}$/.test(code)) return toast("Mã không đúng dạng TD-XXXXXX");
      if (code === playerCode()) return toast("Đó là mã của chính bạn");
      if (save.v2.friends.some((f) => f.code === code)) return toast("Đã có trong danh sách bạn");
      save.v2.friends.push({ code, name: "" });
      persist(); lastSocialReqAt = 0; requestSocial();
      renderExpScene("friends"); toast("👫 Đã thêm bạn " + code);
    };
    body.querySelectorAll("[data-finvite]").forEach((b) => b.onclick = () => {
      socialSend({ t: "friendInvite", code: b.dataset.finvite,
        room: { area: (AREAS[save.episodeIdx] || AREAS[2]).id, mode: save.mode, difficulty: save.difficulty } });
      toast("📩 Đã gửi lời mời tới " + b.dataset.finvite);
    });
    body.querySelectorAll("[data-fremove]").forEach((b) => b.onclick = () => {
      save.v2.friends = save.v2.friends.filter((f) => f.code !== b.dataset.fremove);
      persist(); renderExpScene("friends");
    });
    requestSocial(); // dữ liệu về handleSocialMsg tự render lại một lần, không cb vòng lặp
  },
  pass() {
    const body = expBody("pass");
    const lv = passLevel();
    $("expHint-pass").textContent = "Mùa " + save.v2.pass.season + " · cấp pass " + lv + "/30 · XP pass "
      + save.v2.pass.xp + " (100 XP/cấp từ kill/thắng/nhiệm vụ). Cao cấp mở bằng ngọc trong game.";
    let html = save.v2.pass.premium
      ? rowHtml("🎫", "Đã mở Battle Pass cao cấp", "Nhận cả 2 hàng thưởng", "")
      : rowHtml("🎫", "Mở Battle Pass cao cấp", "120 🔴 trong game, không tiền thật",
          `<button class="btn" id="passPrem">Mở 120 🔴</button>`);
    html += `<div class="passTrack">`;
    for (let i = 1; i <= 30; i++) {
      const free = passReward(i, false), prem = passReward(i, true);
      const cf = save.v2.pass.claimedFree[i], cp = save.v2.pass.claimedPrem[i];
      html += `<div class="passNode ${i <= lv ? "open" : ""}"><div class="t">Cấp ${i}</div>
        <div class="d">Free: ${rewardText(free)}</div>
        <button class="btn2" data-passfree="${i}" ${i > lv || cf ? "disabled" : ""}>${cf ? "Đã nhận" : i > lv ? "🔒 Cấp " + i : "Nhận"}</button>
        <div class="d">Premium: ${rewardText(prem)}</div>
        <button class="btn2" data-passprem="${i}" ${i > lv || cp || !save.v2.pass.premium ? "disabled" : ""}>${cp ? "Đã nhận" : i > lv ? "🔒 Cấp " + i : "Nhận"}</button></div>`;
    }
    body.innerHTML = html + "</div>";
    const prem = $("passPrem");
    if (prem) prem.onclick = () => {
      if (save.red < 120) return toast("Cần 120 🔴 mở Battle Pass cao cấp");
      save.red -= 120; save.v2.pass.premium = true;
      persist(); renderExpScene("pass"); renderTopBar(); toast("🎫 Đã mở Battle Pass cao cấp!");
    };
    body.querySelectorAll("[data-passfree]").forEach((b) => b.onclick = () => {
      const i = +b.dataset.passfree;
      save.v2.pass.claimedFree[i] = 1; grantReward(passReward(i, false), "🎫 Pass cấp " + i);
      persist(); renderExpScene("pass"); renderTopBar();
    });
    body.querySelectorAll("[data-passprem]").forEach((b) => b.onclick = () => {
      const i = +b.dataset.passprem;
      save.v2.pass.claimedPrem[i] = 1; grantReward(passReward(i, true), "🎫 Pass Premium cấp " + i);
      persist(); renderExpScene("pass"); renderTopBar();
    });
  },
  daily() {
    const body = expBody("daily");
    const today = new Date().toISOString().slice(0, 10);
    const claimedToday = save.v2.login.last === today;
    $("expHint-daily").textContent = "Điểm danh theo ngày thật, chuỗi " + save.v2.login.streak + " ngày. Lịch sự kiện nhân thưởng theo mode từng ngày.";
    const rewards = [{ green: 300 }, { scrap: 40 }, { red: 25 }, { ticket: 2 }, { green: 800 }, { scrap: 100 }, { red: 80, ticket: 3 }];
    let html = `<div class="cardGrid">`;
    rewards.forEach((r, i) => {
      const day = (save.v2.login.streak % 7);
      html += `<div class="miniCard ${i === day && !claimedToday ? "sel" : ""}"><div class="big">${i === 6 ? "🎁" : "📅"}</div>
        <div class="t">Ngày ${i + 1}</div><div class="d">${rewardText(r)}</div></div>`;
    });
    html += `</div><div style="text-align:center;margin:10px 0">
      <button class="btn" id="dailyClaim" ${claimedToday ? "disabled" : ""}>${claimedToday ? "Đã điểm danh hôm nay" : "Điểm danh nhận thưởng"}</button></div>`;
    const modesCycle = ["hunt", "skirmish", "expedition", "operations", "raid", "tower", "campaign"];
    html += `<div style="font-weight:900;margin:10px 0 4px">Lịch sự kiện 7 ngày (mode nhân đôi scrap)</div>`;
    for (let i = 0; i < 7; i++) {
      const d = new Date(Date.now() + i * 86400000);
      const m = modeOf(modesCycle[d.getDay() % modesCycle.length]) || MODES[0];
      html += rowHtml(m.icon, d.toLocaleDateString("vi-VN") + (i === 0 ? " · HÔM NAY" : ""),
        m.name + " nhân đôi scrap khi thắng", i === 0 ? `<button class="btn2" id="eventGo">Chơi ngay</button>` : "");
    }
    body.innerHTML = html;
    const claim = $("dailyClaim");
    if (claim) claim.onclick = () => {
      const idx = save.v2.login.streak % 7;
      save.v2.login.last = today; save.v2.login.streak++;
      grantReward(rewards[idx], "📅 Điểm danh ngày " + (idx + 1));
      addMail("📅 Điểm danh thành công", "Chuỗi điểm danh " + save.v2.login.streak + " ngày.", {}, true);
      persist(); renderExpScene("daily"); renderTopBar();
    };
    const ev = $("eventGo");
    if (ev) ev.onclick = () => enterMode(modesCycle[new Date().getDay() % modesCycle.length]);
  },
  achievements() {
    const body = expBody("achievements");
    $("expHint-achievements").textContent = "Thành tựu từ thống kê thật — đạt mốc là nhận thưởng + thư thông báo.";
    body.innerHTML = "";
    checkAchievements();
    for (const a of ACHIEVEMENTS) {
      const v = a.key === "towerBest" ? save.v2.towerBest : save.v2.stats[a.key] || 0;
      const state = save.v2.achievementsClaimed[a.id];
      const d = document.createElement("div");
      d.innerHTML = rowHtml(state === "done" ? "✅" : "🏅", a.name,
        Math.min(v, a.target) + "/" + a.target + " · thưởng " + rewardText(a.reward),
        state === "done" ? "" : `<button class="btn" data-ach="${a.id}" ${v < a.target ? "disabled" : ""}>Nhận thưởng</button>`,
        `<div class="progW"><i style="width:${clamp(v / a.target * 100, 0, 100)}%"></i></div>`);
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-ach]").forEach((b) => b.onclick = () => {
      const a = ACHIEVEMENTS.find((x) => x.id === b.dataset.ach);
      save.v2.achievementsClaimed[a.id] = "done";
      grantReward(a.reward, "🏅 " + a.name);
      persist(); renderExpScene("achievements"); renderTopBar();
    });
  },
  mail() {
    const body = expBody("mail");
    $("expHint-mail").textContent = "Thư hệ thống/sự kiện/thành tựu — đính kèm nhận thật vào túi/tiền.";
    body.innerHTML = save.v2.mail.length ? "" : rowHtml("✉️", "Hộp thư trống", "Thư thưởng sự kiện sẽ gửi về đây", "");
    for (const m of save.v2.mail) {
      const d = document.createElement("div");
      d.innerHTML = rowHtml(m.read ? "📭" : "✉️", escapeHtml(m.title),
        escapeHtml(m.body) + "<br>" + new Date(m.at).toLocaleString("vi-VN")
        + (Object.keys(m.reward || {}).length ? "<br>Đính kèm: " + rewardText(m.reward) : ""),
        `${Object.keys(m.reward || {}).length && !m.claimed ? `<button class="btn" data-mailclaim="${m.id}">Nhận đính kèm</button>` : ""}
         <button class="btn2" data-maildel="${m.id}">Xoá</button>`);
      body.appendChild(d.firstChild);
      m.read = true;
    }
    body.querySelectorAll("[data-mailclaim]").forEach((b) => b.onclick = () => {
      const m = save.v2.mail.find((x) => x.id === b.dataset.mailclaim);
      if (!m || m.claimed) return;
      m.claimed = true; grantReward(m.reward, "✉️ " + m.title);
      persist(); renderExpScene("mail"); renderTopBar();
    });
    body.querySelectorAll("[data-maildel]").forEach((b) => b.onclick = () => {
      save.v2.mail = save.v2.mail.filter((x) => x.id !== b.dataset.maildel);
      persist(); renderExpScene("mail");
    });
    persist();
  },
  summon() {
    const body = expBody("summon");
    $("expHint-summon").textContent = "Quay bằng vé/ngọc trong game. Tỉ lệ: 55% vật liệu · 25% mod/gear · 15% hiếm · 5% sử thi. Bảo hiểm: 30 lần chắc chắn sử thi (pity "
      + save.v2.pity + "/30).";
    body.innerHTML = rowHtml("🔮", "Triệu hồi Agent/Gear/Mod",
      "🎟️ Vé " + (save.tickets || 0) + " · 🔴 " + save.red + " · kết quả vào inventory thật",
      `<button class="btn" id="summon1">Quay x1 (1 vé/30🔴)</button>
       <button class="btn2" id="summon10">Quay x10 (9 vé/270🔴)</button>`)
      + `<div id="summonResult" class="summonResult"></div>`;
    const doSummon = (n) => {
      const ticketCost = n === 10 ? 9 : 1, redCost = n === 10 ? 270 : 30;
      if ((save.tickets || 0) >= ticketCost) save.tickets -= ticketCost;
      else if (save.red >= redCost) save.red -= redCost;
      else return toast("Cần " + ticketCost + " vé hoặc " + redCost + " 🔴");
      const results = [];
      for (let i = 0; i < n; i++) results.push(summonOnce());
      save.v2.stats.summonCount += n;
      $("summonResult").innerHTML = results.map((r) =>
        `<div class="miniCard"><div class="big">${r.icon}</div><div class="t">${r.name}</div><div class="d">${r.rarity}</div></div>`).join("");
      checkAchievements(); persist(); renderTopBar();
      toastStack("🔮 Triệu hồi x" + n + " xong — xem kết quả");
    };
    $("summon1").onclick = () => doSummon(1);
    $("summon10").onclick = () => doSummon(10);
  },
  loadout() {
    const body = expBody("loadout");
    $("expHint-loadout").textContent = "3 bộ trang bị lưu sẵn (agent + vũ khí + ô nhanh + gear set + đạn + danh hiệu), đổi 1 chạm trước trận.";
    body.innerHTML = "";
    save.v2.loadouts.forEach((lo, i) => {
      const d = document.createElement("div");
      d.innerHTML = rowHtml("🎒", "Loadout " + (i + 1) + (lo ? " · CP " + fmt(lo.cp || 0) : " · trống"),
        lo ? agentOf(lo.agent).name + " · " + WEAPONS[lo.weapon].name + " · đạn " + lo.ammoType : "Lưu bộ trang bị hiện tại vào ô này",
        `<button class="btn2" data-losave="${i}">Lưu bộ hiện tại</button>
         ${lo ? `<button class="btn" data-loapply="${i}">Áp dụng</button>` : ""}`);
      body.appendChild(d.firstChild);
    });
    body.querySelectorAll("[data-losave]").forEach((b) => b.onclick = () => {
      save.v2.loadouts[+b.dataset.losave] = {
        agent: save.agent, skin: save.skin, weapon: save.weapon, quickSlots: [...save.quickSlots],
        gearEquipped: { ...save.v2.gearEquipped }, ammoType: save.v2.ammoType, title: save.v2.title, cp: computeCp(),
      };
      persist(); renderExpScene("loadout"); toast("🎒 Đã lưu Loadout " + (+b.dataset.losave + 1));
    });
    body.querySelectorAll("[data-loapply]").forEach((b) => b.onclick = () => {
      const lo = save.v2.loadouts[+b.dataset.loapply]; if (!lo) return;
      save.agent = lo.agent; save.skin = lo.skin; save.quickSlots = [...lo.quickSlots];
      save.v2.gearEquipped = { ...lo.gearEquipped }; save.v2.ammoType = lo.ammoType; save.v2.title = lo.title;
      setWeapon(lo.weapon); applyAgentStats(); rebuildMenuAgent(); persist(); renderTopBar(); syncProfile();
      toast("🎒 Đã áp dụng Loadout — CP " + fmt(computeCp()));
    });
  },
  pvp() {
    const body = expBody("pvp");
    $("expHint-pvp").textContent = "PvP Arena online người thật: server tính sát thương/máu/điểm, đạt 10 điểm thắng. Offline tập bắn bia (ghi rõ không phải người).";
    body.innerHTML = rowHtml("⚔️", "PvP Arena — Đấu trường EP 10-1",
      "Thắng PvP đã ghi: " + (save.v2.stats.pvpWins || 0) + " · vũ khí đang cầm " + WEAPONS[save.weapon].name,
      `<button class="btn" id="pvpGo">▶ Vào PvP Online</button>
       <button class="btn2" id="pvpTrain">Tập bắn bia offline</button>`);
    $("pvpGo").onclick = () => enterMode("pvp", 9, true);
    $("pvpTrain").onclick = () => enterMode("training", 9, false);
  },
  raid() {
    const body = expBody("raid");
    $("expHint-raid").textContent = "Raid Boss khổng lồ nhiều máu — nhiều người cùng phòng đánh chung, thưởng chia theo đóng góp sát thương, popup combo raid.";
    body.innerHTML = rowHtml("👹", "Raid Boss — Area đang chọn",
      "Đã hạ Raid Boss: " + (save.v2.stats.raidKills || 0) + " lần · CP " + fmt(computeCp()),
      `<button class="btn" id="raidGo">▶ Vào Raid Online</button>
       <button class="btn2" id="raidSolo">Raid solo offline</button>`);
    $("raidGo").onclick = () => enterMode("raid", 11, true);
    $("raidSolo").onclick = () => enterMode("raid", 11, false);
  },
  tower() {
    const body = expBody("tower");
    $("expHint-tower").textContent = "Tháp tầng tăng dần, mỗi 5 tầng có Boss. Kỷ lục của bạn: tầng " + save.v2.towerBest + ".";
    let floors = `<div class="towerFloors">`;
    for (let i = 1; i <= 20; i++)
      floors += `<div class="miniCard ${i <= save.v2.towerBest ? "sel" : ""}"><div class="big">${i % 5 === 0 ? "👹" : "🗼"}</div>
        <div class="t">Tầng ${i}</div><div class="d">${i <= save.v2.towerBest ? "Đã qua" : i % 5 === 0 ? "Boss" : "Quái ×" + (1 + i * 0.18).toFixed(1)}</div></div>`;
    body.innerHTML = rowHtml("🗼", "Tháp vô tận — EP 9-3", "Thưởng mốc tầng 5/10/15/20: ngọc + scrap lớn",
      `<button class="btn" id="towerGo">▶ Leo tháp</button>`) + floors + "</div>";
    $("towerGo").onclick = () => enterMode("tower", 8);
  },
  blackmarket() {
    const body = expBody("blackmarket");
    const items = blackMarketItems();
    $("expHint-blackmarket").textContent = "Hàng xoay theo ngày thật, giảm giá thật, mỗi món mua 1 lần/ngày. Chỉ tiền trong game.";
    body.innerHTML = "";
    for (const it of items) {
      const bought = save.v2.blackMarket.bought[it.id];
      const d = document.createElement("div");
      d.innerHTML = rowHtml(it.icon, it.name + " · -" + it.discount + "%",
        it.desc + " · giá gốc " + it.base + " → " + it.price + " " + it.cur,
        bought ? `<span class="d">Đã mua hôm nay</span>` : `<button class="btn" data-bm="${it.id}">Mua ${it.price} ${it.cur}</button>`);
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-bm]").forEach((b) => b.onclick = () => {
      const it = items.find((x) => x.id === b.dataset.bm);
      if (it.cur === "🟩" && save.green < it.price) return toast("Cần " + it.price + " 🟩");
      if (it.cur === "🔴" && save.red < it.price) return toast("Cần " + it.price + " 🔴");
      if (it.cur === "🟩") save.green -= it.price; else save.red -= it.price;
      it.apply();
      save.v2.blackMarket.bought[it.id] = 1;
      persist(); renderExpScene("blackmarket"); renderTopBar();
      toast("🕶️ Đã mua " + it.name);
    });
  },
  stats() {
    const body = expBody("stats");
    const st = save.v2.stats;
    $("expHint-stats").textContent = "Mã người chơi " + playerCode() + " · danh hiệu hiện online: " + titleName(save.v2.title);
    const favWeapon = Object.entries(st.weaponUse || {}).sort((a, b) => b[1] - a[1])[0];
    const favAgent = Object.entries(st.agentUse || {}).sort((a, b) => b[1] - a[1])[0];
    body.innerHTML = `<div class="cardGrid">
      ${[["👹 Kill", st.kills], ["🔥 Combo tối đa", st.maxCombo], ["🎯 Crit", st.crits],
        ["💥 Sát thương tổng", fmt(st.totalDmg)], ["👑 Boss đã hạ", st.bossKills],
        ["⚔️ Kill cận chiến", st.meleeKills], ["🏆 Trận thắng", st.wins],
        ["🗼 Tháp kỷ lục", save.v2.towerBest], ["⏱️ Thời gian chơi", Math.floor(st.playSec / 60) + " phút"],
        ["🔫 Vũ khí yêu thích", favWeapon ? WEAPONS[favWeapon[0]].name : "—"],
        ["🪖 Agent yêu thích", favAgent ? agentOf(favAgent[0]).name : "—"],
        ["💪 CP hiện tại", fmt(computeCp())]]
        .map(([k, v]) => `<div class="miniCard"><div class="t">${k}</div><div class="big">${v}</div></div>`).join("")}
      </div><div style="font-weight:900;margin:12px 0 4px">🎖️ Danh hiệu (đeo hiện online)</div>`;
    for (const t of TITLES) {
      const un = titleUnlocked(t);
      const d = document.createElement("div");
      d.innerHTML = rowHtml(t.icon, t.name + (save.v2.title === t.id ? " · ĐANG ĐEO" : ""),
        un ? "Đã mở khóa" : "Điều kiện: " + t.req,
        un ? `<button class="btn2" data-title="${t.id}">Đeo</button>` : "");
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-title]").forEach((b) => b.onclick = () => {
      save.v2.title = b.dataset.title; persist(); renderExpScene("stats"); syncProfile();
      toast("🎖️ Danh hiệu: " + titleName(save.v2.title));
    });
    const ag = document.createElement("div");
    ag.innerHTML = `<div style="font-weight:900;margin:12px 0 4px">🪖 Nâng cấp Agent (level/sao)</div>`;
    body.appendChild(ag);
    for (const a of AGENTS) {
      const lv = save.v2.agentLv[a.id] || 1, star = save.v2.agentStars[a.id] || 0;
      const d = document.createElement("div");
      d.innerHTML = rowHtml("🪖", a.name + " Lv" + lv + " " + "★".repeat(star),
        "+3% sát thương/level · +8% sát thương/sao",
        `<button class="btn2" data-agentlv="${a.id}">⬆Lv ${200 * lv}🟩</button>
         ${star < 5 ? `<button class="btn2" data-agentstar="${a.id}">⬆Sao ${60 * (star + 1)}🔴</button>` : ""}`);
      body.appendChild(d.firstChild);
    }
    body.querySelectorAll("[data-agentlv]").forEach((b) => b.onclick = () => {
      const id = b.dataset.agentlv, lv = save.v2.agentLv[id] || 1;
      if (lv >= 30) return toast("Agent đã tối đa Lv30");
      if (save.green < 200 * lv) return toast("Cần " + 200 * lv + " 🟩");
      save.green -= 200 * lv; save.v2.agentLv[id] = lv + 1;
      persist(); renderExpScene("stats"); renderTopBar(); toast("🪖 " + agentOf(id).name + " Lv" + (lv + 1));
    });
    body.querySelectorAll("[data-agentstar]").forEach((b) => b.onclick = () => {
      const id = b.dataset.agentstar, star = save.v2.agentStars[id] || 0;
      if (save.red < 60 * (star + 1)) return toast("Cần " + 60 * (star + 1) + " 🔴");
      save.red -= 60 * (star + 1); save.v2.agentStars[id] = star + 1;
      persist(); renderExpScene("stats"); renderTopBar(); toast("⭐ " + agentOf(id).name + " " + (star + 1) + " sao");
    });
  },
};
function passReward(level, premium) {
  if (premium) return level % 10 === 0 ? { red: 80, ticket: 3 } : level % 5 === 0 ? { scrap: 120 } : { green: 250 + level * 20 };
  return level % 10 === 0 ? { red: 40 } : level % 5 === 0 ? { ticket: 2 } : { green: 150 + level * 15, scrap: 10 };
}
function summonOnce() {
  save.v2.pity++;
  const r = Math.random();
  const epic = save.v2.pity >= 30 || r >= 0.95;
  if (epic) {
    save.v2.pity = 0;
    const gear = GEAR_ITEMS.filter((g) => !save.v2.gearOwned.includes(g.id));
    if (gear.length && Math.random() < 0.6) {
      const g = gear[Math.random() * gear.length | 0];
      save.v2.gearOwned.push(g.id);
      return { icon: g.icon, name: g.name, rarity: "⭐ Sử thi — gear mới" };
    }
    const skinAgent = AGENTS[Math.random() * AGENTS.length | 0];
    save.red += 60;
    return { icon: "🪖", name: "Skin hiếm " + skinAgent.name + " (đổi 60 🔴)", rarity: "⭐ Sử thi" };
  }
  if (r >= 0.8) {
    const mods = MODS.filter((m) => !save.v2.modsOwned[m.id]);
    if (mods.length) {
      const m = mods[Math.random() * mods.length | 0];
      save.v2.modsOwned[m.id] = 1; save.v2.modLv[m.id] = 1;
      return { icon: m.icon, name: m.name, rarity: "Hiếm — mod mới" };
    }
    save.scrap = (save.scrap || 0) + 80;
    return { icon: "🔩", name: "80 scrap", rarity: "Hiếm" };
  }
  if (r >= 0.55) {
    save.inventory.push({ uid: uid(), kind: "weapon-up", name: "Lõi nâng vũ khí", rarity: "rare" });
    return { icon: "⚙️", name: "Lõi nâng vũ khí", rarity: "Hiếm" };
  }
  const sc = 25 + (Math.random() * 40 | 0);
  save.scrap = (save.scrap || 0) + sc;
  return { icon: "🔩", name: sc + " scrap", rarity: "Thường" };
}
function blackMarketItems() {
  const today = new Date().toISOString().slice(0, 10);
  if (save.v2.blackMarket.date !== today) save.v2.blackMarket = { date: today, bought: {} };
  let seed = 0; for (const c of today) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed * 1103515245 + 12345) >>> 0; return seed / 4294967296; };
  const pool = [
    { id: "bm-potion", icon: "🧪", name: "Bình máu x3", desc: "3 bình máu vào túi", base: 360, cur: "🟩",
      apply: () => { for (let i = 0; i < 3; i++) save.inventory.push({ uid: uid(), kind: "potion", name: "Bình máu", rarity: "common" }); } },
    { id: "bm-scrap", icon: "🔩", name: "Scrap x120", desc: "Vật liệu nâng cấp", base: 500, cur: "🟩",
      apply: () => save.scrap = (save.scrap || 0) + 120 },
    { id: "bm-ticket", icon: "🎟️", name: "Vé quay x5", desc: "Quay vòng thưởng/triệu hồi", base: 60, cur: "🔴",
      apply: () => save.tickets = (save.tickets || 0) + 5 },
    { id: "bm-core", icon: "⚙️", name: "Lõi nâng x2", desc: "Nâng vũ khí đang cầm", base: 700, cur: "🟩",
      apply: () => { for (let i = 0; i < 2; i++) save.inventory.push({ uid: uid(), kind: "weapon-up", name: "Lõi nâng vũ khí", rarity: "rare" }); } },
    { id: "bm-red", icon: "🔴", name: "Ngọc đỏ x40", desc: "Ngọc trong game", base: 900, cur: "🟩",
      apply: () => save.red += 40 },
    { id: "bm-green", icon: "🟩", name: "Tiền xanh x1500", desc: "Tiền trong game", base: 50, cur: "🔴",
      apply: () => save.green += 1500 },
  ];
  return pool.map((it) => {
    const discount = 20 + Math.floor(rnd() * 45);
    return { ...it, discount, price: Math.max(1, Math.round(it.base * (100 - discount) / 100)) };
  });
}
function renderClanList() {
  const box = $("clanListBox"); if (!box) return;
  const clans = (lastSocial && lastSocial.clans) || [];
  if (!clans.length) {
    box.innerHTML = rowHtml("🏰", "Chưa có clan nào / chưa nối server",
      "Tạo clan đầu tiên ở trên (cần server online chạy).", "");
    return;
  }
  box.innerHTML = "";
  for (const c of clans) {
    const d = document.createElement("div");
    d.innerHTML = rowHtml("🏰", "[" + escapeHtml(c.tag) + "] " + escapeHtml(c.name) + " · Lv" + c.level,
      (c.memberCount || Object.keys(c.members || {}).length) + " thành viên · XP " + c.xp,
      save.v2.clanId === c.id ? "" : `<button class="btn2" data-clanjoin="${c.id}">Gia nhập</button>`);
    box.appendChild(d.firstChild);
  }
  box.querySelectorAll("[data-clanjoin]").forEach((b) => b.onclick = () =>
    socialSend({ t: "clanJoin", clanId: b.dataset.clanjoin }));
}
function renderLeaderboard(key) {
  const box = $("lbBox"); if (!box) return;
  let rows = (lastSocial && lastSocial.leaderboard) || [];
  rows = [...rows].sort((a, b) => (b[key] || 0) - (a[key] || 0)).slice(0, 20);
  if (!rows.length) {
    box.innerHTML = rowHtml("🏆", (save.name || "Bạn") + " · " + playerCode(),
      "CP " + fmt(computeCp()) + " · combo tối đa " + save.v2.stats.maxCombo + " · kill " + save.v2.stats.kills
      + " (offline — nối server để xem người thật)", "");
    return;
  }
  box.innerHTML = rows.map((r, i) =>
    `<div class="lbRow rowItem"><div style="font-size:22px">${["🥇", "🥈", "🥉"][i] || (i + 1)}</div>
     <div class="grow"><div class="t">${escapeHtml(r.name || "Người chơi")} ${r.online ? "🟢" : ""}</div>
     <div class="d">${escapeHtml(r.title || "")} · Lv${r.level || 1} · ${r.code || ""}</div></div>
     <div style="font-weight:900;color:#ffe14d">${key === "cp" ? "CP " + fmt(r.cp || 0) : fmt(r[key] || 0)}</div></div>`).join("");
}

/* ---------- kỹ năng agent kích hoạt ---------- */
function skillCooldownMs() {
  const sk = SKILLS[save.agent], lv = save.v2.skillLv[save.agent] || 1;
  return Math.max(3000, sk.cd * (1 - talentLv("skillcd") * 0.05) - (lv - 1) * 400);
}
function activateSkill() {
  if (game.mode !== "game") return toast("Vào trận rồi bấm kỹ năng ⚡");
  const now = performance.now();
  if (game.skillReadyAt && now < game.skillReadyAt)
    return toast("⚡ Kỹ năng còn hồi " + ((game.skillReadyAt - now) / 1000).toFixed(1) + "s");
  const sk = SKILLS[save.agent], lv = save.v2.skillLv[save.agent] || 1;
  const scale = 1 + (lv - 1) * 0.12;
  game.skillReadyAt = now + skillCooldownMs();
  save.v2.stats.skillUses++;
  const me = game.me;
  popupDamage(me.x, 2.6, me.z, sk.icon + " " + sk.name, "skill");
  feed(sk.icon + " Bạn dùng " + sk.name, "#7fd4ff");
  if (sk.id === "dash") {
    me.x = clamp(me.x + Math.sin(me.ry / 57.2958) * 4.5 * scale, -11, 11);
    me.z = clamp(me.z + Math.cos(me.ry / 57.2958) * 4.5 * scale, -12.5, 11.5);
    game.buffSpeedUntil = now + 2000;
    burst(me.x, 1, me.z, "#7fd4ff", 18, 3);
  } else if (sk.id === "smoke") {
    game.buffInvisUntil = now + 4000 * scale;
    burst(me.x, 1, me.z, "#aab2bc", 26, 2.2);
  } else if (sk.id === "heal") {
    const heal = Math.round(me.maxHp * 0.35 * scale);
    me.hp = Math.min(me.maxHp, me.hp + heal);
    popupDamage(me.x, 2.6, me.z, "+" + heal + " 💚", "heal");
    burst(me.x, 1.4, me.z, "#37e08a", 20, 2.6);
    updateHud();
  } else if (sk.id === "rage") {
    game.buffRageUntil = now + 6000 * scale;
    burst(me.x, 1.4, me.z, "#ffb02e", 22, 3);
  } else if (sk.id === "shield") {
    game.buffShieldUntil = now + 4000 * scale;
    shockRing(me.x, 1.1, me.z, "#4dc3ff", 1.6);
  } else if (sk.id === "frostnova") {
    shockRing(me.x, 0.4, me.z, "#7fd4ff", 8);
    burst(me.x, 1.2, me.z, "#aee6ff", 30, 4);
    if (!game.online) {
      for (const en of [...game.enemies.values()])
        if (dist2(me.x, me.z, en.x, en.z) <= 8) {
          en.slowUntil = game.time + 3 * scale;
          damageEnemyOffline(en, Math.round(80 * scale * expPowerMul()), "frostGun", 0.4, me.x, me.z, { kind: "frost" });
        }
    }
  }
  if (game.online) wsSend({ t: "skill", skill: sk.id });
  beep(980, 0.1);
  updateSkillBtn(); updateBuffRow(); persist(); checkAchievements();
}
function updateSkillBtn() {
  const btn = $("skillBtn"); if (!btn) return;
  const sk = SKILLS[save.agent];
  const icon = $("skillIcon"); if (icon) icon.textContent = sk.icon;
  const now = performance.now();
  const left = Math.max(0, (game.skillReadyAt || 0) - now);
  const cd = $("skillCdTxt");
  if (cd) cd.textContent = left > 0 ? (left / 1000).toFixed(1) + "s" : sk.name.split(" ")[0];
  btn.style.setProperty("--cd", (left > 0 ? Math.round(left / skillCooldownMs() * 100) : 0) + "%");
  btn.classList.toggle("ready", left <= 0);
}
function updateBuffRow() {
  const row = $("buffRow"); if (!row) return;
  const now = performance.now(), chips = [];
  if (game.buffRageUntil > now) chips.push("⚡ Quá tải " + Math.ceil((game.buffRageUntil - now) / 1000) + "s");
  if (game.buffShieldUntil > now) chips.push("🛡️ Khiên " + Math.ceil((game.buffShieldUntil - now) / 1000) + "s");
  if (game.buffInvisUntil > now) chips.push("🌫️ Tàng hình " + Math.ceil((game.buffInvisUntil - now) / 1000) + "s");
  if (game.buffSpeedUntil > now) chips.push("💨 Tăng tốc " + Math.ceil((game.buffSpeedUntil - now) / 1000) + "s");
  if (game.modeType === "training" && game.mode === "game") {
    const recent = match.dmgLog.filter(([t]) => now - t < 5000);
    const dps = recent.reduce((a, [, d]) => a + d, 0) / 5;
    chips.push("🎯 DPS " + Math.round(dps) + " · tổng " + fmt(match.totalDmg));
    save.v2.lastTrainingDmg = match.totalDmg;
    save.v2.lastTrainingDps = Math.round(dps);
    save.v2.lastTrainingCombo = match.comboMax;
  }
  row.innerHTML = chips.map((c) => `<span class="buffChip">${c}</span>`).join("");
}
function onRemoteSkill(m) {
  const rp = game.players.get(m.by);
  const x = rp ? rp.x : m.x || 0, z = rp ? rp.z : m.z || 0;
  const sk = Object.values(SKILLS).find((s) => s.id === m.skill);
  feed((sk ? sk.icon : "⚡") + " " + (m.name || (rp && rp.name) || "Đồng đội") + " dùng " + (sk ? sk.name : m.skill), "#7fd4ff");
  burst(x, 1.3, z, "#7fd4ff", 18, 3);
  if (m.skill === "shield" || m.skill === "frostnova") shockRing(x, 0.6, z, "#7fd4ff", m.skill === "frostnova" ? 8 : 1.6);
  if (m.skill === "heal") popupDamage(x, 2.6, z, "💚", "heal");
}

/* ---------- social WS (clan/friends/leaderboard ở Home, chưa vào trận) ---------- */
function socialSend(obj) {
  const msg = { ...obj, deviceId, name: save.name || "Lính Town", profile: profileObj() };
  if (game.ws && game.ws.readyState === 1 && game.mode === "game") { wsSend(msg); return; }
  ensureSocialWs(() => { if (socialWs && socialWs.readyState === 1) socialWs.send(JSON.stringify(msg)); });
}
function ensureSocialWs(cb) {
  if (STATIC_HOST) { if (cb) cb(false); return; }
  if (socialWs && socialWs.readyState === 1) { if (cb) cb(true); return; }
  if (socialWs && socialWs.readyState === 0) { if (cb) socialPending.push(cb); return; }
  try {
    const proto = location.protocol === "https:" ? "wss://" : "ws://";
    socialWs = new WebSocket(proto + location.host + "/ws");
  } catch (e) { if (cb) cb(false); return; }
  if (cb) socialPending.push(cb);
  socialWs.onopen = () => {
    const cbs = socialPending; socialPending = [];
    cbs.forEach((f) => f(true));
  };
  socialWs.onmessage = (ev) => {
    let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
    handleSocialMsg(m);
  };
  socialWs.onclose = () => { socialWs = null; };
  socialWs.onerror = () => {};
  setTimeout(() => {
    if (socialWs && socialWs.readyState !== 1) {
      const cbs = socialPending; socialPending = [];
      cbs.forEach((f) => f(false));
    }
  }, 4000);
}
let lastSocialReqAt = 0;
function requestSocial(cb) {
  // Throttle + cb đúng MỘT lần: trước đây cb chạy cả sau 700ms lẫn sau fetch,
  // render Friends/ClanHall lại gọi requestSocial -> vòng lặp re-render treo trang/xoá input.
  const now = Date.now();
  let called = false;
  const once = () => { if (!called) { called = true; if (cb) cb(); } };
  if (now - lastSocialReqAt < 4000) { if (cb) setTimeout(once, 60); return; }
  lastSocialReqAt = now;
  socialSend({ t: "social", friendCodes: save.v2.friends.map((f) => f.code) });
  if (cb) setTimeout(once, 700);
  if (location.protocol.startsWith("http") && !STATIC_HOST) {
    fetch("/__leaderboard").then((r) => r.json()).then((j) => {
      if (j && j.leaderboard) {
        lastSocial = { ...(lastSocial || {}), leaderboard: j.leaderboard, clans: j.clans || (lastSocial || {}).clans || [] };
        once();
      }
    }).catch(() => {});
  }
}
function handleSocialMsg(m) {
  switch (m.t) {
    case "socialData":
      lastSocial = m;
      if (m.clan !== undefined) { lastClan = m.clan; if (m.clan) { save.v2.clanId = m.clan.id; save.v2.clanTag = m.clan.tag; } }
      if (currentScene === "leaderboard") renderLeaderboard("cp");
      if (currentScene === "clanhall") { renderExpScene("clanhall"); }
      if (currentScene === "friends") renderExpScene("friends");
      break;
    case "clanData":
      lastClan = m.clan || null;
      lastSocial = { ...(lastSocial || {}), clans: m.clans || [] };
      save.v2.clanId = lastClan ? lastClan.id : null;
      save.v2.clanTag = lastClan ? lastClan.tag : "";
      persist();
      toastStack(lastClan ? "🏰 Clan [" + lastClan.tag + "] " + lastClan.name + " Lv" + lastClan.level : "Đã rời clan");
      if (currentScene === "clanhall") renderExpScene("clanhall");
      break;
    case "clanChat": {
      toastStack("🏰 [" + (m.clanTag || "Clan") + "] " + m.from + ": " + m.text);
      const log = $("clanChatLog");
      if (log) log.innerHTML += `<div class="rowItem"><div class="grow"><b>${escapeHtml(m.from)}:</b> ${escapeHtml(m.text)}</div></div>`;
      break; }
    case "invite":
      toastStack("📩 " + m.from + " mời bạn vào EP " + (m.room && m.room.area) + " · " + (m.room && m.room.mode));
      addMail("📩 Lời mời vào phòng", m.from + " mời bạn vào Episode " + (m.room && m.room.area)
        + " mode " + (m.room && m.room.mode) + ". Chọn cùng Episode/Mode rồi PLAY để vào chung map.", {}, true);
      persist();
      break;
    case "inviteSent":
      toast(m.ok ? "📩 Đã gửi lời mời" : "⚠️ Bạn đó đang offline, đã lưu thư mời");
      break;
    case "error": toast("⚠️ " + m.msg); break;
  }
}
function syncProfile() {
  if (game.online && game.mode === "game") wsSend({ t: "profile", profile: profileObj() });
}

/* ---------- nhà căn cứ 3D ở MenuScene lớn theo cấp ---------- */
let baseProps = null;
function rebuildBaseProps() {
  if (!menuRoot) return;
  if (baseProps) baseProps.destroy();
  SCENE_MODEL_BUILDERS.base(menuRoot, modelHelpers());
  baseProps = menuRoot.createChild("BaseBuildings");
  const spots = [[-6.4, -6.4], [-3.2, -7.2], [0, -7.6], [3.2, -7.2], [6.4, -6.4]];
  BASE_BUILDINGS.forEach((b, i) => {
    const lv = save.v2.base[b.id] || 0;
    BASE_MODEL_BUILDERS[b.id](baseProps, spots[i][0], spots[i][1], lv, modelHelpers());
  });
}
function addModParts(gunEntity, weaponId) {
  const eq = save.v2.modsEquipped[weaponId] || {};
  const star = save.v2.weaponStars[weaponId] || 0;
  const entry = WEAPON_MODEL_BUILDERS[weaponId];
  if (entry) entry.mods(gunEntity, modelHelpers({ weaponData: WEAPONS[weaponId] }), eq, star);
}

function initExpansion() {
  migrateV2();
  buildExpScreens();
  rebuildBaseProps();
  const skillBtn = $("skillBtn");
  if (skillBtn) skillBtn.onclick = () => activateSkill();
  const popupToggle = $("popupToggle");
  if (popupToggle) {
    popupToggle.textContent = save.settings.popup ? "Bật" : "Tắt";
    popupToggle.onclick = () => {
      save.settings.popup = !save.settings.popup;
      popupToggle.textContent = save.settings.popup ? "Bật" : "Tắt";
      persist(); toast("Popup sát thương: " + (save.settings.popup ? "Bật" : "Tắt"));
    };
  }
  const popupSize = $("popupSize");
  if (popupSize) {
    popupSize.value = save.settings.popupSize;
    popupSize.oninput = () => { save.settings.popupSize = +popupSize.value; persist(); };
  }
  const comboToggle = $("comboToggle");
  if (comboToggle) {
    comboToggle.textContent = save.settings.combo ? "Bật" : "Tắt";
    comboToggle.onclick = () => {
      save.settings.combo = !save.settings.combo;
      comboToggle.textContent = save.settings.combo ? "Bật" : "Tắt";
      if (!save.settings.combo) breakCombo();
      persist(); toast("Combo: " + (save.settings.combo ? "Bật" : "Tắt"));
    };
  }
  const codeTxt = $("playerCodeTxt");
  if (codeTxt) codeTxt.textContent = playerCode();
  const copyBtn = $("copyCodeBtn");
  if (copyBtn) copyBtn.onclick = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(playerCode()).catch(() => {});
    toast("📋 Mã của bạn: " + playerCode());
  };
  setInterval(() => {
    if (game.mode === "game") {
      save.v2.stats.playSec += 1;
      updateSkillBtn(); updateBuffRow();
    }
  }, 1000);
  checkAchievements();
  requestSocial();
}

/* móc kiểm thử tự động (không hiện UI) */
window.__game = { game, save, project, AREAS, MONSTERS_BY_AREA, MONSTER_MODEL_VARIANTS, buildMonster, modelHelpers,
  models: { agents: AGENT_MODEL_BUILDERS, agentMeta: AGENT_MODELS, weapons: WEAPON_MODEL_BUILDERS,
    gear: GEAR_MODEL_BUILDERS, base: BASE_MODEL_BUILDERS, pickups: PICKUP_MODEL_BUILDERS,
    props: PROP_MODEL_BUILDERS, effects: EFFECT_MODEL_BUILDERS, scenes: SCENE_MODEL_BUILDERS },
  buildWeaponModel, buildSoldier, buildPickupModel, buildTeammate, spawnTeammates, renderTeammates, teammateCp, teamCp, TEAMMATES, getMenuRoot: () => menuRoot, rebuildBaseProps, rebuildMenuAgent, WEAPONS, WEAPON_GROUPS, WEAPON_IDS, AGENTS, MODES, MISSIONS, showScene, computeCp, openChest, doSpin, addEnemy, enterArea, startWave, setWeapon, openWeaponPicker, renderWeaponPicker, selectInv, useSelected, upgradeWeapon, dropSelected, toggleSheet, leaveToHome, grantItem, clearEntities, endMatch,
  exp: { SCENES: EXP_SCENES.map((s) => s[0]), SKILLS, TALENTS: TALENT_BRANCHES, MODS, GEAR_SETS, GEAR_ITEMS,
    BASE_BUILDINGS, ACHIEVEMENTS, TITLES, AMMO_TYPES, popupDamage, addCombo, breakCombo, headBanner, COMBO_MILESTONES,
    comboState: () => ({ combo: match.combo, maxCombo: match.comboMax, tier: comboTier(), streak: match.streak, anchor: match.comboAnchor }),
    activateSkill, playerCode, profileObj, enterMode, debugKillStreak: (n) => { match.streak = n; killPopup(null, save.weapon); },
    match, popPoolMax: POP_POOL_MAX, popPoolSize: () => popPool.length } };
boot().catch((e) => { console.error(e); if (window.__bootDone) window.__bootDone(); toast("⚠️ Lỗi khởi tạo game: " + e.message + " — tải lại trang để thử lại.", 10000); });
