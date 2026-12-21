'use strict';
/*
 * Galacean Squad Ghost — server
 * Node 0-dependency: HTTP static (thư mục gốc game ../) + WebSocket RFC6455 tự viết.
 * Không đăng nhập: deviceId ẩn danh, lưu inventory/currency/progress vào data/players.json.
 * Chạy: node server.js   (PORT env hoặc 8787, bind 0.0.0.0)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORT = parseInt(process.env.PORT, 10) || 8787;
const HOST = '0.0.0.0';
const ROOT = path.resolve(__dirname, '..'); // thư mục gốc game
const DATA_FILE = process.env.DATA_FILE
  ? path.resolve(process.env.DATA_FILE)
  : path.join(__dirname, 'data', 'players.json');

// Cấu trúc thư mục dùng chung client/server: map js/maps/area-<x>/map.js,
// quái js/monsters/area-<x>/monsters.js, model quái js/models/monsters/area-<x>/ (client).
// Server đọc cùng file dữ liệu đó (một nguồn thật, không mirror lệch).
const AREA_IDS = ['1-1', '2-2', '3-3', '4-2', '5-3', '6-3', '7-2', '8-1', '9-2', '10-3', '11-2', '12-4', '13-1', '14-2', '15-3', '16-1', '17-2', '18-4', '19-1', '20-3', '21-2', '22-1', '23-3', '24-4', '25-1', '26-2', '27-3', '28-4', '29-1', '30-2', '31-3', '32-4', '33-1', '34-2', '35-3', '36-4', '37-1', '38-2', '39-3', '40-4', '41-1', '42-2', '43-3', '44-4', '45-1', '46-2', '47-3', '48-4', '49-1', '50-2', '51-3', '52-4', '53-1', '54-2', '55-3', '56-4', '57-1', '58-2', '59-3', '60-4', '61-1', '62-2', '63-3', '64-4', '65-1', '66-2', '67-3', '68-4', '69-1', '70-2', '71-3', '72-4', '73-1', '74-2', '75-3', '76-4', '77-1', '78-2', '79-3', '80-4', '81-1', '82-2', '83-3', '84-4', '85-1', '86-2', '87-3', '88-4', '89-1', '90-2', '91-3', '92-4', '93-1', '94-2', '95-3', '96-4', '97-1', '98-2', '99-3', '100-4', '101-1', '102-2', '103-3', '104-4', '105-1', '106-2', '107-3', '108-4']; // 108 area, thư mục js/maps/area-01..108
function loadAreaData(rel, exportName) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const body = src.replace(new RegExp('export\\s+const\\s+' + exportName + '\\s*='), 'return');
  return new Function(body)();
}
const MAPS_BY_AREA = {};
const MONSTERS_BY_AREA = {};
AREA_IDS.forEach((id, i) => {
  const folder = 'area-' + String(i + 1).padStart(2, '0');
  MAPS_BY_AREA[id] = loadAreaData(`js/maps/${folder}/map.js`, 'MAP');
  MONSTERS_BY_AREA[id] = loadAreaData(`js/monsters/${folder}/monsters.js`, 'MONSTERS');
});
const AREAS = AREA_IDS;
const MAX_WAVE = 5;
const MODES = { campaign: 5, hunt: 3, skirmish: 99, expedition: 5, operations: 1, training: 1, pvp: 1, raid: 1, tower: 99 };
const SKILLS = ['dash', 'smoke', 'heal', 'rage', 'shield', 'frostnova'];
const SKILL_COOLDOWN_MS = 9000;
const COMBO_MILESTONES = [5, 10, 25, 50, 100, 200, 300];
const PVP_WIN_SCORE = 10;
const DIFFS = [{ hpMul: 1, rewardMul: 1 }, { hpMul: 1.55, rewardMul: 1.6 }, { hpMul: 2.3, rewardMul: 2.5 }];
const AGENTS = { rex: 1.0, nova: 1.22, tank: 0.92, volt: 1.05, frost: 1.1, blaze: 1.16 }; // hệ số sát thương
// 36 vũ khí (6 nhóm x 6) — khớp bảng client js/game.js; server kiểm tầm/nhịp/sát thương
const WEAPONS = {
  dagger: { group: 'melee', kind: 'melee', cooldown: 280, dmg: 55, range: 2.5, pellets: 1, splash: 0.9, knock: 0.4, slowMs: 0 },
  shortsword: { group: 'melee', kind: 'melee', cooldown: 380, dmg: 70, range: 2.8, pellets: 1, splash: 1.2, knock: 0.7, slowMs: 0 },
  katana: { group: 'melee', kind: 'melee', cooldown: 460, dmg: 92, range: 3.1, pellets: 1, splash: 1.6, knock: 0.8, slowMs: 0 },
  axe: { group: 'melee', kind: 'melee', cooldown: 650, dmg: 115, range: 2.9, pellets: 1, splash: 1.4, knock: 1.6, slowMs: 0 },
  hammer: { group: 'melee', kind: 'melee', cooldown: 920, dmg: 155, range: 3.0, pellets: 1, splash: 2.1, knock: 2.6, slowMs: 0 },
  spear: { group: 'melee', kind: 'melee', cooldown: 520, dmg: 88, range: 3.6, pellets: 1, splash: 0.8, knock: 1.0, slowMs: 0 },
  revolver: { group: 'pistol', kind: 'bullet', cooldown: 520, dmg: 58, range: 14, pellets: 1, splash: 0, knock: 0.8, slowMs: 0 },
  pistol: { group: 'pistol', kind: 'bullet', cooldown: 350, dmg: 34, range: 15, pellets: 1, splash: 0, knock: 0.4, slowMs: 0 },
  autoPistol: { group: 'pistol', kind: 'bullet', cooldown: 130, dmg: 15, range: 12, pellets: 1, splash: 0, knock: 0.2, slowMs: 0 },
  silenced: { group: 'pistol', kind: 'bullet', cooldown: 380, dmg: 44, range: 15, pellets: 1, splash: 0, knock: 0.4, slowMs: 0 },
  dualPistol: { group: 'pistol', kind: 'bullet', cooldown: 300, dmg: 18, range: 13, pellets: 2, splash: 0, knock: 0.4, slowMs: 0 },
  handCannon: { group: 'pistol', kind: 'bullet', cooldown: 980, dmg: 125, range: 14, pellets: 1, splash: 0, knock: 2.0, slowMs: 0 },
  smg: { group: 'auto', kind: 'bullet', cooldown: 110, dmg: 13, range: 13, pellets: 1, splash: 0, knock: 0.15, slowMs: 0 },
  assault: { group: 'auto', kind: 'bullet', cooldown: 135, dmg: 19, range: 16, pellets: 1, splash: 0, knock: 0.3, slowMs: 0 },
  lmg: { group: 'auto', kind: 'bullet', cooldown: 85, dmg: 13, range: 15, pellets: 1, splash: 0, knock: 0.2, slowMs: 0 },
  minigun: { group: 'auto', kind: 'bullet', cooldown: 55, dmg: 7, range: 14, pellets: 1, splash: 0, knock: 0.1, slowMs: 0 },
  pulseRifle: { group: 'auto', kind: 'bullet', cooldown: 185, dmg: 27, range: 16, pellets: 1, splash: 0, knock: 0.5, slowMs: 0 },
  heavyMg: { group: 'auto', kind: 'bullet', cooldown: 118, dmg: 21, range: 16, pellets: 1, splash: 0, knock: 0.45, slowMs: 0 },
  pumpShotgun: { group: 'shotgun', kind: 'pellet', cooldown: 850, dmg: 16, range: 9, pellets: 6, splash: 0, knock: 0.9, slowMs: 0 },
  autoShotgun: { group: 'shotgun', kind: 'pellet', cooldown: 470, dmg: 12, range: 9, pellets: 6, splash: 0, knock: 0.7, slowMs: 0 },
  doubleShotgun: { group: 'shotgun', kind: 'pellet', cooldown: 1250, dmg: 18, range: 9.5, pellets: 8, splash: 0, knock: 1.6, slowMs: 0 },
  drumShotgun: { group: 'shotgun', kind: 'pellet', cooldown: 380, dmg: 11, range: 9, pellets: 6, splash: 0, knock: 0.6, slowMs: 0 },
  sawedShotgun: { group: 'shotgun', kind: 'pellet', cooldown: 1020, dmg: 21, range: 7, pellets: 7, splash: 0, knock: 1.8, slowMs: 0 },
  scatterGun: { group: 'shotgun', kind: 'pellet', cooldown: 720, dmg: 9, range: 10, pellets: 10, splash: 0, knock: 0.8, slowMs: 0 },
  dmr: { group: 'long', kind: 'bullet', cooldown: 520, dmg: 82, range: 19, pellets: 1, splash: 0, knock: 0.9, slowMs: 0 },
  sniper: { group: 'long', kind: 'bullet', cooldown: 1650, dmg: 320, range: 22, pellets: 1, splash: 0, knock: 1.6, slowMs: 0 },
  antiMat: { group: 'long', kind: 'bullet', cooldown: 2450, dmg: 540, range: 23, pellets: 1, splash: 0.8, knock: 3.0, slowMs: 0 },
  bow: { group: 'long', kind: 'arrow', cooldown: 620, dmg: 72, range: 17, pellets: 1, splash: 0, knock: 0.5, slowMs: 0 },
  crossbow: { group: 'long', kind: 'arrow', cooldown: 920, dmg: 115, range: 18, pellets: 1, splash: 0, knock: 0.9, slowMs: 0 },
  boltRifle: { group: 'long', kind: 'bullet', cooldown: 1080, dmg: 155, range: 20, pellets: 1, splash: 0, knock: 1.3, slowMs: 0 },
  grenadeLauncher: { group: 'heavy', kind: 'explosive', cooldown: 820, dmg: 95, range: 16, pellets: 1, splash: 2.6, knock: 1.4, slowMs: 0 },
  rocket: { group: 'heavy', kind: 'explosive', cooldown: 1550, dmg: 195, range: 19, pellets: 1, splash: 3.3, knock: 2.4, slowMs: 0 },
  cannon: { group: 'heavy', kind: 'explosive', cooldown: 900, dmg: 98, range: 17, pellets: 1, splash: 2.2, knock: 1.5, slowMs: 0 },
  flamethrower: { group: 'heavy', kind: 'flame', cooldown: 75, dmg: 10, range: 6.5, pellets: 1, splash: 1.4, knock: 0.05, slowMs: 0 },
  frostGun: { group: 'heavy', kind: 'frost', cooldown: 125, dmg: 15, range: 12, pellets: 1, splash: 1.2, knock: 0.1, slowMs: 1600 },
  sonicGun: { group: 'heavy', kind: 'sonic', cooldown: 620, dmg: 48, range: 11, pellets: 1, splash: 2.2, knock: 3.2, slowMs: 0 },
};
const PICKUP_RANGE = 3.5;
const PICKUP_KINDS = ['potion', 'armor', 'weapon-up', 'gem', 'coin'];
const RARITIES = ['common', 'rare', 'epic'];
// loại quái theo từng area: lấy từ js/monsters/area-<x>/monsters.js
const AREA_KINDS = Object.fromEntries(AREA_IDS.map((id) => [id, MONSTERS_BY_AREA[id].kinds]));
const KIND_WEIGHT = { grunt: 5, crawler: 4, pig: 3, mech: 2, yeti: 1.5 };

// kind: hp gốc, tốc độ (đơn vị/s), sát thương mỗi đòn lên player (đòn mỗi 0,9s),
// sát thương lên town, thưởng green gốc — cùng file js/monsters/area-<x>/ với client
const PLAYER_MAX_HP = 1700;
const ENEMY_TYPES = {};
for (const id of AREA_IDS)
  for (const [kind, st] of Object.entries(MONSTERS_BY_AREA[id].stats))
    if (!ENEMY_TYPES[kind]) ENEMY_TYPES[kind] = st;
function enemyStatsFor(area, kind) {
  return (MONSTERS_BY_AREA[area] && MONSTERS_BY_AREA[area].stats[kind]) || ENEMY_TYPES[kind] || ENEMY_TYPES.grunt;
}
const DROP_NAMES = {
  potion: 'Bình máu',
  armor: 'Giáp cyan',
  'weapon-up': 'Lõi nâng vũ khí',
  gem: 'Ngọc đỏ',
  coin: 'Tiền xanh',
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const randInt = (lo, hi) => Math.floor(rand(lo, hi + 1));
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
let uidCounter = 0;
function uid(prefix) {
  uidCounter = (uidCounter + 1) % 0xffffff;
  return prefix + uidCounter.toString(36) + crypto.randomBytes(3).toString('hex');
}
function cleanStr(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}

/* ============================== Persistence ============================== */
// players.json: { [deviceId]: { inventory, currency:{green,red}, progress, name, updatedAt } }
let store = {};
function loadStore() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) store = parsed;
  } catch (_) {
    store = {}; // chưa có file / hỏng -> bắt đầu rỗng, không crash
  }
}
let saveTimer = null;
function saveStoreNow() {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    const tmp = DATA_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(store));
    fs.renameSync(tmp, DATA_FILE);
  } catch (e) {
    console.error('[save] lỗi ghi players.json:', e.message);
  }
}
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; saveStoreNow(); }, 500);
  if (saveTimer.unref) saveTimer.unref();
}
function normalizeCurrency(c) {
  const out = { green: 0, red: 0 };
  if (c && typeof c === 'object' && !Array.isArray(c)) {
    for (const k of Object.keys(c).slice(0, 16)) {
      if (isNum(c[k])) out[k] = clamp(Math.floor(c[k]), 0, 1e9);
    }
  } else if (isNum(c)) {
    out.green = clamp(Math.floor(c), 0, 1e9);
  }
  out.green = clamp(Math.floor(out.green || 0), 0, 1e9);
  out.red = clamp(Math.floor(out.red || 0), 0, 1e9);
  return out;
}
function recordFor(deviceId) {
  let r = store[deviceId];
  if (!r || typeof r !== 'object') {
    // người chơi mới: tiền khởi đầu khớp client (850 green / 60 red)
    r = { inventory: [], currency: { green: 850, red: 60 }, progress: {} };
    store[deviceId] = r;
  }
  if (!Array.isArray(r.inventory)) r.inventory = [];
  r.currency = normalizeCurrency(r.currency);
  if (r.progress === undefined || r.progress === null) r.progress = {};
  ensureProfile(r, deviceId);
  return r;
}
loadStore();

/* ============================== Profile / clan / social ============================== */
// store['__clans'] = { id: {id,name,tag,level,xp,members:{deviceId:{name,code,contrib,role}},createdAt} }
// deviceId là danh tính ẩn danh -> KHÔNG BAO GIỜ gửi members keyed by deviceId ra client,
// chỉ gửi mảng {name,code,contrib,role}.
function clansStore() {
  if (!store.__clans || typeof store.__clans !== 'object' || Array.isArray(store.__clans)) store.__clans = {};
  return store.__clans;
}
function cleanCode(v) {
  if (typeof v !== 'string') return '';
  return v.replace(/[^A-Za-z0-9-]/g, '').slice(0, 20).toUpperCase();
}
function generateCode(deviceId) {
  const base = 'TD-' + crypto.createHash('sha1').update(String(deviceId)).digest('base64')
    .replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase();
  const taken = new Set();
  for (const [id, r] of Object.entries(store)) {
    if (id === '__clans' || id === deviceId || !r || typeof r !== 'object') continue;
    if (r.profile && r.profile.code) taken.add(r.profile.code);
  }
  if (!taken.has(base)) return base;
  for (let i = 2; i < 100; i++) if (!taken.has(base + i)) return base + i;
  return base + crypto.randomBytes(2).toString('hex').toUpperCase();
}
function ensureProfile(rec, deviceId) {
  if (!rec.profile || typeof rec.profile !== 'object' || Array.isArray(rec.profile)) rec.profile = {};
  const p = rec.profile;
  p.cp = clamp(Math.floor(Number(p.cp) || 0), 0, 9e6);
  p.level = clamp(Math.floor(Number(p.level) || 1), 1, 200);
  p.title = cleanStr(p.title, 32);
  p.code = cleanCode(p.code) || generateCode(deviceId);
  p.maxCombo = clamp(Math.floor(Number(p.maxCombo) || 0), 0, 1e6);
  p.kills = clamp(Math.floor(Number(p.kills) || 0), 0, 1e9);
  p.mods = Array.isArray(p.mods)
    ? [...new Set(p.mods.map((m) => cleanStr(m, 24)).filter(Boolean))].slice(0, 6) : [];
  p.skill = SKILLS.includes(p.skill) ? p.skill : '';
  // clanId chỉ hợp lệ khi clan còn tồn tại và mình thật sự là thành viên
  const clan = rec.clanId ? clansStore()[rec.clanId] : null;
  if (!clan || !clan.members || !clan.members[deviceId]) rec.clanId = '';
  p.clanId = rec.clanId || '';
  return p;
}
// Áp profile client gửi (join / {t:'profile'} / kèm message xã hội): merge từng trường
// có mặt, sanitize + cap. clanId client khai chỉ nhận khi khớp thành viên thật.
function applyProfile(rec, deviceId, input) {
  const p = ensureProfile(rec, deviceId);
  if (!input || typeof input !== 'object' || Array.isArray(input)) return p;
  if (input.cp !== undefined) p.cp = clamp(Math.floor(Number(input.cp) || 0), 0, 9e6);
  if (input.level !== undefined) p.level = clamp(Math.floor(Number(input.level) || 1), 1, 200);
  if (input.title !== undefined) p.title = cleanStr(input.title, 32);
  if (input.code !== undefined) {
    const code = cleanCode(input.code);
    if (code.length >= 3) p.code = code;
  }
  if (input.maxCombo !== undefined) {
    p.maxCombo = Math.max(p.maxCombo, clamp(Math.floor(Number(input.maxCombo) || 0), 0, 1e6));
  }
  if (input.kills !== undefined) p.kills = clamp(Math.floor(Number(input.kills) || 0), 0, 1e9);
  if (Array.isArray(input.mods)) {
    p.mods = [...new Set(input.mods.map((m) => cleanStr(m, 24)).filter(Boolean))].slice(0, 6);
  }
  if (input.skill !== undefined) p.skill = SKILLS.includes(input.skill) ? input.skill : '';
  if (typeof input.clanId === 'string' && input.clanId) {
    const clan = clansStore()[cleanStr(input.clanId, 64)];
    if (clan && clan.members && clan.members[deviceId]) rec.clanId = clan.id;
  }
  ensureProfile(rec, deviceId); // đồng bộ lại clanId + cap
  syncClanMember(rec, deviceId);
  rec.updatedAt = Date.now();
  scheduleSave();
  return rec.profile;
}
function syncClanMember(rec, deviceId) {
  const clan = rec.clanId ? clansStore()[rec.clanId] : null;
  if (clan && clan.members && clan.members[deviceId]) {
    if (rec.name) clan.members[deviceId].name = rec.name;
    if (rec.profile && rec.profile.code) clan.members[deviceId].code = rec.profile.code;
  }
}
function ownClan(rec) {
  if (!rec || !rec.clanId) return null;
  const clan = clansStore()[rec.clanId];
  return clan || null;
}
function publicClanSummary(clan) {
  return {
    id: clan.id, name: clan.name, tag: clan.tag,
    level: clan.level || 1, xp: clan.xp || 0,
    memberCount: clan.members ? Object.keys(clan.members).length : 0,
    createdAt: clan.createdAt || 0,
  };
}
function publicClan(clan) {
  if (!clan) return null;
  const members = Object.values(clan.members || {})
    .map((m) => ({ name: m.name || 'Player', code: m.code || '', contrib: m.contrib || 0, role: m.role || 'member' }))
    .sort((a, b) => b.contrib - a.contrib);
  return { ...publicClanSummary(clan), members };
}
function clansList() {
  return Object.values(clansStore())
    .sort((a, b) => (b.level || 1) - (a.level || 1) || (b.xp || 0) - (a.xp || 0))
    .slice(0, 50)
    .map(publicClanSummary);
}
function onlineDeviceIds() {
  const set = new Set();
  for (const c of connections) {
    const id = (c.player && c.player.deviceId) || c.deviceId;
    if (id) set.add(id);
  }
  return set;
}
function connForDevice(deviceId) {
  for (const c of connections) {
    if ((c.player && c.player.deviceId) === deviceId || c.deviceId === deviceId) return c;
  }
  return null;
}
function findByCode(code) {
  const want = cleanCode(code);
  if (!want) return null;
  for (const [deviceId, rec] of Object.entries(store)) {
    if (deviceId === '__clans' || !rec || typeof rec !== 'object') continue;
    if (rec.profile && cleanCode(rec.profile.code) === want) return { deviceId, rec };
  }
  return null;
}
function leaderboard() {
  const online = onlineDeviceIds();
  const rows = [];
  for (const [deviceId, rec] of Object.entries(store)) {
    if (deviceId === '__clans' || !rec || typeof rec !== 'object' || Array.isArray(rec)) continue;
    const p = (rec.profile && typeof rec.profile === 'object') ? rec.profile : {};
    rows.push({
      name: cleanStr(rec.name, 24) || 'Player',
      cp: clamp(Math.floor(Number(p.cp) || 0), 0, 9e6),
      level: clamp(Math.floor(Number(p.level) || 1), 1, 200),
      maxCombo: clamp(Math.floor(Number(p.maxCombo) || 0), 0, 1e6),
      kills: clamp(Math.floor(Number(p.kills) || 0), 0, 1e9),
      code: cleanCode(p.code),
      online: online.has(deviceId),
    });
  }
  rows.sort((a, b) => b.cp - a.cp || b.level - a.level || b.kills - a.kills);
  return rows.slice(0, 20);
}
// Danh tính cho message xã hội: đã join thì theo player, chưa join (ở Home) thì theo
// deviceId trong msg — không bắt join area.
function identityFor(conn, msg) {
  if (conn.player) {
    const rec = recordFor(conn.player.deviceId);
    if (msg.profile) applyProfile(rec, conn.player.deviceId, msg.profile);
    conn.player.profile = rec.profile;
    conn.player.clanId = rec.clanId || '';
    return { deviceId: conn.player.deviceId, name: conn.player.name, rec, player: conn.player };
  }
  const deviceId = cleanStr(msg.deviceId, 128);
  if (!deviceId || deviceId.startsWith('__')) return null;
  conn.deviceId = deviceId;
  const rec = recordFor(deviceId);
  const name = cleanStr(msg.name, 24);
  if (name) { rec.name = name; conn.name = name; }
  if (msg.profile) applyProfile(rec, deviceId, msg.profile);
  syncClanMember(rec, deviceId);
  rec.updatedAt = Date.now();
  scheduleSave();
  return { deviceId, name: rec.name || name || 'Player', rec, player: null };
}
function sendClanData(conn, rec) {
  send(conn, { t: 'clanData', clan: publicClan(ownClan(rec)), clans: clansList() });
}
function notifyClanMembers(clan, exceptConn) {
  if (!clan || !clan.members) return;
  for (const deviceId of Object.keys(clan.members)) {
    const c = connForDevice(deviceId);
    if (!c || c === exceptConn) continue;
    send(c, { t: 'clanData', clan: publicClan(clan), clans: clansList() });
  }
}
function removeFromClan(deviceId, rec) {
  const clan = ownClan(rec);
  if (!clan) { rec.clanId = ''; if (rec.profile) rec.profile.clanId = ''; return null; }
  const wasLeader = clan.members[deviceId] && clan.members[deviceId].role === 'leader';
  delete clan.members[deviceId];
  rec.clanId = '';
  if (rec.profile) rec.profile.clanId = '';
  if (Object.keys(clan.members).length === 0) {
    delete clansStore()[clan.id];
    return null;
  }
  if (wasLeader) {
    // thăng thành viên đóng góp cao nhất lên leader
    const next = Object.values(clan.members).sort((a, b) => (b.contrib || 0) - (a.contrib || 0))[0];
    if (next) next.role = 'leader';
  }
  return clan;
}

/* ============================== Rooms / game state ============================== */
const rooms = new Map(); // area -> room
const connections = new Set();
const lastPosByDevice = new Map(); // deviceId -> {area,x,z,ry,weapon,armor,hp,at} (reconnect giữ vị trí)

function getRoom(area, mode = 'campaign', difficulty = 0) {
  const key = area + '|' + mode + '|' + difficulty;
  let room = rooms.get(key);
  if (!room) {
    const areaIdx = AREAS.indexOf(area);
    room = {
      area,
      mode,
      difficulty,
      areaIdx,
      players: new Map(), // id -> player
      enemies: new Map(), // id -> enemy
      pickups: new Map(), // id -> pickup
      wave: 0,
      maxWave: MODES[mode] || MAX_WAVE,
      townMax: 100,
      townHp: 100,
      phase: 'lobby', // lobby | fighting | cleared | won | lost
      spawnQueue: [],
      nextSpawnAt: 0,
      tickTimer: null,
      lastTickAt: 0,
      resetTimer: null,
      raidDmg: {}, // playerId -> {deviceId,name,dmg} (mode raid)
      winnerId: null, // mode pvp
      trainingTimer: null,
      lastTownBroadcast: 100,
    };
    rooms.set(key, room);
  }
  return room;
}

function publicPlayer(p) {
  const prof = p.profile || {};
  const clan = p.clanId ? clansStore()[p.clanId] : null;
  return {
    id: p.id, name: p.name, x: p.x, z: p.z, ry: p.ry, weapon: p.weapon, armor: p.armor,
    agent: p.agent, skin: p.skin, hp: Math.max(0, Math.round(p.hp)),
    title: prof.title || '', cp: prof.cp || 0, level: prof.level || 1, code: prof.code || '',
    clanTag: clan ? clan.tag : '', mods: Array.isArray(prof.mods) ? prof.mods : [],
    skill: prof.skill || '', pvpScore: p.pvpScore || 0,
    teammates: Array.isArray(p.teammates) ? p.teammates.slice(0, 5) : [],
  };
}
function publicEnemy(e) {
  return {
    id: e.id, kind: e.kind, x: e.x, z: e.z, ry: e.ry, hp: Math.max(0, Math.round(e.hp)),
    maxHp: e.maxHp, boss: e.boss, state: e.state, objective: !!e.objective,
    training: !!e.training, scale: e.scale || 1, speed: e.speed,
  };
}
function publicPickup(pk) {
  return { id: pk.id, x: pk.x, z: pk.z, item: pk.item };
}

function send(conn, obj) {
  if (!conn || conn.closed) return;
  let data;
  try { data = JSON.stringify(obj); } catch (_) { return; }
  sendFrame(conn, 0x1, Buffer.from(data, 'utf8'));
}
function broadcast(room, obj, exceptConn) {
  for (const p of room.players.values()) {
    if (exceptConn && p.conn === exceptConn) continue;
    send(p.conn, obj);
  }
}
function sendError(conn, msg) { send(conn, { t: 'error', msg }); }

/* ---------- wave / enemy ---------- */
function waveComposition(room) {
  const wave = room.wave;
  // pvp không spawn quái; raid/training spawn riêng trong startWave
  if (room.mode === 'pvp' || room.mode === 'raid' || room.mode === 'training') return [];
  if (room.mode === 'hunt') {
    const elites = MONSTERS_BY_AREA[room.area].elites;
    const kinds = [];
    for (let i = 0; i < 3 + wave; i++) kinds.push(elites[i % elites.length]);
    if (wave >= room.maxWave) kinds.push(MONSTERS_BY_AREA[room.area].boss);
    return kinds;
  }
  if (room.mode === 'operations') {
    const pool = AREA_KINDS[room.area] || AREA_KINDS[AREA_IDS[0]];
    const kinds = [];
    for (let i = 0; i < 14; i++) kinds.push(pool[i % pool.length]);
    return kinds;
  }
  const count = (room.mode === 'skirmish' || room.mode === 'tower') ? 6 + wave * 2 : 6 + wave * 3;
  const kinds = [];
  if (wave >= room.maxWave && room.maxWave < 99) {
    kinds.push(MONSTERS_BY_AREA[room.area].boss);
  }
  if ((room.mode === 'skirmish' || room.mode === 'tower') && wave % 5 === 0) kinds.push(MONSTERS_BY_AREA[room.area].boss);
  const pool = AREA_KINDS[room.area] || AREA_KINDS[AREA_IDS[0]];
  while (kinds.length < count) {
    // chọn theo trọng số trong pool của area; wave cao quái nặng xuất hiện nhiều hơn
    let total = 0;
    const weights = pool.map((k) => {
      let w = KIND_WEIGHT[k] || 1;
      if ((k === 'mech' || k === 'yeti' || k === 'pig') && wave >= 3) w *= 1.6;
      total += w;
      return w;
    });
    let r = Math.random() * total;
    let kind = pool[0];
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) { kind = pool[i]; break; }
    }
    kinds.push(kind);
  }
  // boss ra giữa wave, không phải con đầu tiên
  if (wave >= room.maxWave && room.maxWave < 99 && kinds.length > 4) {
    const boss = kinds.shift();
    kinds.splice(Math.floor(kinds.length / 2), 0, boss);
  }
  return kinds;
}

function spawnEnemy(room, kind) {
  const base = enemyStatsFor(room.area, kind);
  // tower: hpMul tăng mạnh theo tầng (lũy thừa), kỷ lục tầng client tự ghi
  const scale = room.mode === 'tower'
    ? (1 + room.areaIdx * 0.22) * DIFFS[room.difficulty].hpMul * Math.pow(1.25, room.wave - 1)
    : (1 + room.areaIdx * 0.22 + (room.wave - 1) * 0.3) * DIFFS[room.difficulty].hpMul;
  const maxHp = Math.round(base.hp * scale);
  const boss = kind.endsWith('Boss') || kind.endsWith('Raid');
  const enemy = {
    id: uid('e'),
    kind,
    x: boss ? MAPS_BY_AREA[room.area].spawn.bossX
      : rand(MAPS_BY_AREA[room.area].spawn.xMin, MAPS_BY_AREA[room.area].spawn.xMax),
    z: MAPS_BY_AREA[room.area].spawn.z + rand(-0.3, 0.3),
    ry: 0, // đi về +z (phía nam, về town); ry tính bằng độ như client
    hp: maxHp,
    maxHp,
    boss,
    state: 'walk',
    speed: base.speed,
    dps: base.dmg / 0.9, // client: 1 đòn mỗi 0,9s
    townDmg: base.townDmg,
  };
  room.enemies.set(enemy.id, enemy);
  broadcast(room, { t: 'spawn', enemy: publicEnemy(enemy) });
  return enemy;
}

function spawnTrainingTargets(room) {
  const pool = AREA_KINDS[room.area] || AREA_KINDS[AREA_IDS[0]];
  const kinds = [pool[0], pool[1], pool[0], pool[1], pool[0], pool[1]];
  const hp = Math.round(1800 * DIFFS[room.difficulty].hpMul);
  kinds.forEach((kind, i) => {
    const target = {
      id: uid('e'), kind, x: -7.5 + i * 3, z: -7, ry: 0, hp, maxHp: hp,
      boss: false, state: 'attack', speed: 0, dps: 0, townDmg: 0, training: true,
    };
    room.enemies.set(target.id, target);
    broadcast(room, { t: 'spawn', enemy: publicEnemy(target) });
  });
}
function spawnRaidBoss(room) {
  const base = enemyStatsFor(room.area, MONSTERS_BY_AREA[room.area].raidBoss);
  const hp = Math.round(9000 * (1 + 0.8 * Math.max(0, room.players.size - 1)) * DIFFS[room.difficulty].hpMul);
  const boss = {
    id: uid('e'), kind: MONSTERS_BY_AREA[room.area].raidBoss, x: MAPS_BY_AREA[room.area].spawn.bossX, z: MAPS_BY_AREA[room.area].spawn.z, ry: 0, hp, maxHp: hp,
    boss: true, raidBoss: true, scale: 2.2, state: 'walk',
    speed: base.speed, dps: base.dmg / 0.9, townDmg: base.townDmg,
  };
  room.enemies.set(boss.id, boss);
  broadcast(room, { t: 'spawn', enemy: publicEnemy(boss) });
  return boss;
}
function broadcastPhase(room, reward) {
  broadcast(room, {
    t: 'phase', phase: room.phase, wave: room.wave, maxWave: room.maxWave,
    townHp: Math.max(0, room.townHp), reward,
    winner: room.winnerId || null,
    players: [...room.players.values()].map(publicPlayer),
  });
}
function startWave(room) {
  if (room.phase === 'lobby') {
    room.wave = 1;
    room.townHp = room.townMax;
    room.lastTownBroadcast = room.townMax;
    room.winnerId = null;
    room.raidDmg = {};
    for (const p of room.players.values()) {
      p.comboMilestone = 0; // mốc combo tính lại theo trận
      if (room.mode === 'pvp') {
        p.pvpScore = 0;
        p.hp = PLAYER_MAX_HP; p.deadUntil = 0; p.lastBroadcastHp = PLAYER_MAX_HP;
      }
    }
  } else if (room.phase === 'cleared') {
    room.wave = Math.min(room.maxWave, room.wave + 1);
  } else {
    return false;
  }
  room.phase = 'fighting';
  room.spawnQueue = waveComposition(room);
  if (room.mode === 'operations') {
    room.objectivesLeft = 3;
    for (let i = 0; i < 3; i++) {
      const hp = Math.round(900 * (1 + room.areaIdx * 0.22) * DIFFS[room.difficulty].hpMul);
      const obj = { id: uid('obj'), kind: 'mech', x: -6 + i * 6, z: -9.5, ry: 0, hp, maxHp: hp, boss: false, state: 'attack', speed: 0, dps: 0, townDmg: 0, objective: true };
      room.enemies.set(obj.id, obj);
      broadcast(room, { t: 'spawn', enemy: publicEnemy(obj) });
    }
  }
  broadcastPhase(room);
  if (room.mode === 'pvp') {
    for (const p of room.players.values()) broadcast(room, { t: 'playerHp', id: p.id, hp: PLAYER_MAX_HP });
  } else if (room.mode === 'training') {
    spawnTrainingTargets(room);
  } else if (room.mode === 'raid') {
    spawnRaidBoss(room);
  } else if (room.spawnQueue.length) {
    // spawn con đầu ngay, còn lại spawn dần trong tick
    spawnEnemy(room, room.spawnQueue.shift());
  }
  room.nextSpawnAt = Date.now() + 750;
  return true;
}
// Điều kiện kết thúc wave dùng chung (shoot/skill/tick). training/pvp/raid kết thúc
// theo luật riêng: training không bao giờ won, pvp đủ điểm, raid boss chết.
function checkPhaseEnd(room) {
  if (room.phase !== 'fighting') return;
  if (room.mode === 'operations' && (room.objectivesLeft || 0) <= 0) {
    endPhase(room, 'won');
  } else if (room.mode === 'training' || room.mode === 'pvp' || room.mode === 'raid') {
    return;
  } else if (room.spawnQueue.length === 0 && room.enemies.size === 0) {
    endPhase(room, room.wave >= room.maxWave ? 'won' : 'cleared');
  }
}

function grantReward(player, reward) {
  grantRewardToDevice(player.deviceId, reward);
}
function grantRewardToDevice(deviceId, reward) {
  const rec = recordFor(deviceId);
  rec.currency.green = clamp(rec.currency.green + (reward.green || 0), 0, 1e9);
  rec.currency.red = clamp(rec.currency.red + (reward.red || 0), 0, 1e9);
  rec.scrap = clamp((rec.scrap || 0) + (reward.scrap || 0), 0, 1e9);
  rec.updatedAt = Date.now();
  scheduleSave();
}

function rollRarity(good) {
  const r = Math.random();
  if (good) return r < 0.55 ? 'epic' : 'rare';
  return r < 0.12 ? 'epic' : r < 0.40 ? 'rare' : 'common';
}
function makeDropItem(good) {
  const kinds = good
    ? ['armor', 'weapon-up', 'gem', 'armor', 'weapon-up']
    : ['potion', 'coin', 'coin', 'gem', 'potion', 'armor', 'weapon-up'];
  const kind = kinds[randInt(0, kinds.length - 1)];
  const rarity = rollRarity(good);
  return { uid: uid('it'), kind, name: DROP_NAMES[kind], rarity };
}
function spawnPickup(room, x, z, item) {
  const pk = { id: uid('pk'), x, z, item, createdAt: Date.now() };
  room.pickups.set(pk.id, pk);
  broadcast(room, { t: 'pickupSpawn', pickup: publicPickup(pk) });
  return pk;
}

function killEnemy(room, enemy, killer) {
  if (!room.enemies.has(enemy.id)) return;
  room.enemies.delete(enemy.id);
  const base = enemyStatsFor(room.area, enemy.kind);
  const rewardMul = DIFFS[room.difficulty].rewardMul * (room.mode === 'hunt' ? 1.5 : 1);
  // bia training không farm được; boss raid thưởng theo đóng góp ở finishRaid
  const noReward = enemy.training || enemy.raidBoss;
  const reward = noReward ? { green: 0, red: 0, scrap: 0 } : {
    green: Math.round(base.green * (1 + (room.areaIdx + 1) * 0.12) * rewardMul * rand(0.9, 1.1)),
    red: enemy.boss ? 45 : (Math.random() < 0.3 ? randInt(2, 7) : 0),
    scrap: enemy.boss ? 35 : (Math.random() < 0.4 ? randInt(3, 8) : 0),
  };
  if (enemy.objective) room.objectivesLeft = Math.max(0, (room.objectivesLeft || 0) - 1);
  if (killer && !noReward) grantReward(killer, reward);
  const drops = [];
  if (noReward) {
    // không rơi đồ
  } else if (enemy.boss) {
    for (let i = 0; i < 2; i++) {
      drops.push(publicPickup(spawnPickup(room, enemy.x + rand(-1, 1), enemy.z + rand(-1, 1), makeDropItem(true))));
    }
  } else if (Math.random() < 0.35) {
    drops.push(publicPickup(spawnPickup(room, enemy.x, enemy.z, makeDropItem(false))));
  }
  broadcast(room, { t: 'enemyDie', id: enemy.id, by: killer ? killer.id : null, reward, drops });
  if (enemy.raidBoss) {
    finishRaid(room);
  } else if (enemy.training && room.phase === 'fighting' && room.enemies.size === 0 && !room.trainingTimer) {
    // hết bia -> dựng loạt bia mới, giữ phase fighting (không won)
    room.trainingTimer = setTimeout(() => {
      room.trainingTimer = null;
      if (room.phase === 'fighting' && room.mode === 'training' && room.players.size > 0 && room.enemies.size === 0) {
        spawnTrainingTargets(room);
      }
    }, 800);
    if (room.trainingTimer.unref) room.trainingTimer.unref();
  }
}

function finishRaid(room) {
  const entries = Object.values(room.raidDmg || {});
  const total = entries.reduce((s, e) => s + e.dmg, 0);
  const mul = DIFFS[room.difficulty].rewardMul;
  const pool = { green: Math.round(3000 * mul), red: Math.round(120 * mul), scrap: Math.round(150 * mul) };
  const rows = entries
    .sort((a, b) => b.dmg - a.dmg)
    .map((e) => {
      const share = total > 0 ? e.dmg / total : 0;
      const reward = {
        green: Math.round(pool.green * share),
        red: Math.round(pool.red * share),
        scrap: Math.round(pool.scrap * share),
      };
      if (e.dmg > 0) grantRewardToDevice(e.deviceId, reward);
      return { name: e.name, dmg: Math.round(e.dmg), pct: Math.round(share * 1000) / 10, reward };
    });
  broadcast(room, { t: 'raidResult', rows });
  endPhase(room, 'won', { skipReward: true }); // đã thưởng theo đóng góp ở trên
}

function endPhase(room, phase, opts) {
  room.phase = phase;
  room.spawnQueue = [];
  let reward;
  if ((phase === 'cleared' || phase === 'won') && !(opts && opts.skipReward)) {
    const mul = DIFFS[room.difficulty].rewardMul * (room.mode === 'hunt' ? 1.5 : room.mode === 'expedition' ? 1.4 : 1);
    if (phase === 'won') {
      reward = { green: Math.round((350 + (room.areaIdx + 1) * 60) * mul), red: 25, scrap: 25 + room.areaIdx * 4 };
    } else if (room.mode === 'tower') {
      // tower: thưởng cleared tăng theo tầng, mỗi 5 tầng thêm red
      reward = {
        green: Math.round((80 + room.wave * 45) * mul),
        red: room.wave % 5 === 0 ? 10 : 0,
        scrap: room.wave * 2,
      };
    } else {
      reward = { green: Math.round((80 + room.wave * 30) * mul), red: 0, scrap: 0 };
    }
    for (const p of room.players.values()) grantReward(p, reward);
  }
  if (phase === 'won' || phase === 'lost') {
    room.enemies.clear();
    if (room.trainingTimer) { clearTimeout(room.trainingTimer); room.trainingTimer = null; }
    broadcastPhase(room, reward);
    if (room.resetTimer) clearTimeout(room.resetTimer);
    room.resetTimer = setTimeout(() => { room.resetTimer = null; resetRoom(room); }, 8000);
    if (room.resetTimer.unref) room.resetTimer.unref();
  } else {
    broadcastPhase(room, reward);
  }
}

function resetRoom(room) {
  if (room.resetTimer) { clearTimeout(room.resetTimer); room.resetTimer = null; }
  if (room.trainingTimer) { clearTimeout(room.trainingTimer); room.trainingTimer = null; }
  room.wave = 0;
  room.townHp = room.townMax;
  room.lastTownBroadcast = room.townMax;
  room.phase = 'lobby';
  room.spawnQueue = [];
  room.enemies.clear();
  room.raidDmg = {};
  room.winnerId = null;
  for (const pk of room.pickups.values()) broadcast(room, { t: 'pickupGone', id: pk.id, by: null });
  room.pickups.clear();
  for (const p of room.players.values()) {
    p.hp = PLAYER_MAX_HP; p.deadUntil = 0; p.lastBroadcastHp = PLAYER_MAX_HP;
    p.pvpScore = 0; p.comboMilestone = 0;
    p.shieldUntil = 0; p.rageUntil = 0; p.invisUntil = 0;
    broadcast(room, { t: 'playerHp', id: p.id, hp: PLAYER_MAX_HP });
  }
  broadcastPhase(room);
}

/* ---------- tick 10Hz ---------- */
function roomTick(room) {
  const now = Date.now();
  const dt = clamp((now - room.lastTickAt) / 1000, 0, 0.25);
  room.lastTickAt = now;
  if (room.players.size === 0) return;

  // respawn player
  for (const p of room.players.values()) {
    if (p.deadUntil && now >= p.deadUntil) {
      p.deadUntil = 0;
      p.hp = PLAYER_MAX_HP;
      p.x = rand(-3, 3);
      p.z = 6;
      p.ry = 180; // ry theo độ, quay mặt về -z phía quái
      p.lastBroadcastHp = PLAYER_MAX_HP;
      broadcast(room, { t: 'player', ...publicPlayer(p), moving: false });
      broadcast(room, { t: 'playerHp', id: p.id, hp: PLAYER_MAX_HP });
    }
  }

  if (room.phase === 'fighting') {
    if (room.spawnQueue.length && now >= room.nextSpawnAt) {
      spawnEnemy(room, room.spawnQueue.shift());
      room.nextSpawnAt = now + 750;
    }

    // smoke: quái không nhắm người đang tàng hình
    const alivePlayers = [...room.players.values()]
      .filter((p) => !p.deadUntil && p.hp > 0 && !(p.invisUntil && now < p.invisUntil));
    const townHits = [];
    for (const e of [...room.enemies.values()]) {
      // player gần nhất trong tầm đánh?
      let nearest = null, nearestDist = Infinity;
      for (const p of alivePlayers) {
        const d = Math.hypot(p.x - e.x, p.z - e.z);
        if (d < nearestDist) { nearestDist = d; nearest = p; }
      }
      if (nearest && nearestDist <= 2.2 && e.dps > 0) {
        e.state = 'attack';
        e.ry = Math.atan2(nearest.x - e.x, nearest.z - e.z) * 57.2958;
        // shield: giảm 60% sát thương quái
        nearest.hp -= e.dps * dt * (nearest.shieldUntil && now < nearest.shieldUntil ? 0.4 : 1);
        if (nearest.hp <= 0 && !nearest.deadUntil) {
          nearest.hp = 0;
          nearest.deadUntil = now + 3000;
          nearest.lastBroadcastHp = 0;
          broadcast(room, { t: 'playerHp', id: nearest.id, hp: 0 });
          broadcast(room, { t: 'player', ...publicPlayer(nearest), moving: false });
        }
      } else if (e.raidBoss && e.z >= 10) {
        // boss raid tới town thì đứng phá town, không biến mất như quái thường
        e.state = 'attack';
        e.ry = 0;
        e.z = Math.min(e.z, 10.4);
        room.townHp = Math.max(0, room.townHp - e.townDmg * 0.25 * dt);
        if (Math.round(room.townHp) !== room.lastTownBroadcast) {
          room.lastTownBroadcast = Math.round(room.townHp);
          broadcast(room, { t: 'townHit', townHp: room.lastTownBroadcast });
        }
        if (room.townHp <= 0) { endPhase(room, 'lost'); break; }
      } else {
        e.state = (e.training || e.objective) ? 'attack' : 'walk';
        e.ry = 0;
        e.z += e.speed * (e.slowUntil && now < e.slowUntil ? 0.45 : 1) * dt; // đi về phía nam +z, băng làm chậm
      }
      if (e.z >= 11 && !e.raidBoss) townHits.push(e);
    }
    for (const e of townHits) {
      if (!room.enemies.has(e.id)) continue;
      room.enemies.delete(e.id);
      room.townHp = Math.max(0, room.townHp - e.townDmg);
      broadcast(room, { t: 'townHit', townHp: room.townHp });
      broadcast(room, { t: 'enemyDie', id: e.id, by: null, reward: { green: 0, red: 0 }, drops: [] });
      if (room.townHp <= 0) { endPhase(room, 'lost'); break; }
    }

    // broadcast hp player khi đổi số nguyên
    for (const p of room.players.values()) {
      const hpInt = Math.max(0, Math.round(p.hp));
      if (hpInt !== p.lastBroadcastHp) {
        p.lastBroadcastHp = hpInt;
        broadcast(room, { t: 'playerHp', id: p.id, hp: hpInt });
      }
    }

    checkPhaseEnd(room);
  }

  // pickup hết hạn sau 120s
  for (const pk of [...room.pickups.values()]) {
    if (now - pk.createdAt > 120000) {
      room.pickups.delete(pk.id);
      broadcast(room, { t: 'pickupGone', id: pk.id, by: null });
    }
  }

  broadcast(room, {
    t: 'tick',
    enemies: [...room.enemies.values()].map(publicEnemy),
    players: [...room.players.values()].map(publicPlayer), // gồm pvpScore/profile fields
    wave: room.wave,
    maxWave: room.maxWave,
    townHp: Math.max(0, room.townHp),
    phase: room.phase,
  });
}
function ensureTick(room) {
  if (room.tickTimer) return;
  room.lastTickAt = Date.now();
  room.tickTimer = setInterval(() => {
    try { roomTick(room); } catch (e) { console.error('[tick]', room.area, e); }
  }, 100);
  if (room.tickTimer.unref) room.tickTimer.unref();
}
function stopTickIfEmpty(room) {
  if (room.players.size > 0) return;
  if (room.tickTimer) { clearInterval(room.tickTimer); room.tickTimer = null; }
  // phòng trống -> reset sạch cho lượt sau (vị trí reconnect giữ riêng ở lastPosByDevice)
  if (room.resetTimer) { clearTimeout(room.resetTimer); room.resetTimer = null; }
  if (room.trainingTimer) { clearTimeout(room.trainingTimer); room.trainingTimer = null; }
  room.wave = 0;
  room.townHp = room.townMax;
  room.lastTownBroadcast = room.townMax;
  room.phase = 'lobby';
  room.spawnQueue = [];
  room.enemies.clear();
  room.pickups.clear();
  room.raidDmg = {};
  room.winnerId = null;
}

/* ============================== Player join/leave ============================== */
function removePlayer(conn, opts) {
  const p = conn.player;
  if (!p) return;
  conn.player = null;
  const room = p.room;
  if (room.players.get(p.id) === p) room.players.delete(p.id);
  lastPosByDevice.set(p.deviceId, {
    area: room.area, x: p.x, z: p.z, ry: p.ry, weapon: p.weapon, armor: p.armor, agent: p.agent, skin: p.skin,
    hp: p.deadUntil ? PLAYER_MAX_HP : Math.max(1, p.hp), at: Date.now(),
  });
  if (!opts || !opts.silent) broadcast(room, { t: 'playerLeave', id: p.id });
  stopTickIfEmpty(room);
}

function handleJoin(conn, msg) {
  const area = typeof msg.area === 'string' ? msg.area : '';
  if (!AREAS.includes(area)) {
    sendError(conn, 'Area không hợp lệ: ' + area);
    return;
  }
  let deviceId = cleanStr(msg.deviceId, 128);
  if (!deviceId || deviceId.startsWith('__')) deviceId = 'anon-' + uid(''); // '__clans' là key hệ thống
  const name = cleanStr(msg.name, 24) || 'Player';

  // cùng socket join lại / đổi area
  if (conn.player) removePlayer(conn);
  // cùng deviceId đang online ở socket khác -> đá socket cũ, giữ vị trí
  for (const other of [...connections]) {
    if (other !== conn && other.player && other.player.deviceId === deviceId) {
      removePlayer(other);
      closeConn(other, 1000, 'replaced');
    }
  }

  const mode = MODES[msg.mode] ? msg.mode : 'campaign';
  const difficulty = clamp(Math.round(Number(msg.difficulty) || 0), 0, 2);
  const room = getRoom(area, mode, difficulty);
  const rec = recordFor(deviceId);
  if (AGENTS[msg.agent]) rec.agent = msg.agent;
  if (typeof msg.skin === 'number') rec.skin = clamp(Math.round(msg.skin), 0, 3);
  rec.name = name;
  if (WEAPONS[msg.weapon]) rec.weapon = msg.weapon;
      if (AGENTS[msg.agent]) rec.agent = msg.agent;
      if (typeof msg.skin === 'number') rec.skin = clamp(Math.round(msg.skin), 0, 3);
  if (Array.isArray(msg.quickSlots) && msg.quickSlots.length === 3 && msg.quickSlots.every((x) => WEAPONS[x])) rec.quickSlots = msg.quickSlots;
  if (msg.weaponLv && typeof msg.weaponLv === 'object') {
    rec.weaponLv = rec.weaponLv || {};
    for (const id of Object.keys(WEAPONS)) {
      const lv = clamp(Math.round(Number(msg.weaponLv[id]) || 1), 1, 10);
      rec.weaponLv[id] = Math.max(rec.weaponLv[id] || 1, lv);
    }
  }
  if (msg.profile) applyProfile(rec, deviceId, msg.profile);
  syncClanMember(rec, deviceId);
  rec.updatedAt = Date.now();
  scheduleSave();
  conn.deviceId = deviceId;
  conn.name = name;

  const prev = lastPosByDevice.get(deviceId);
  const restore = prev && prev.area === area && Date.now() - prev.at < 5 * 60 * 1000;
  const player = {
    id: uid('p'),
    deviceId,
    name,
    x: restore ? prev.x : rand(-3, 3),
    z: restore ? prev.z : 6,
    ry: restore ? prev.ry : 180,
    weapon: restore && WEAPONS[prev.weapon] ? prev.weapon : (WEAPONS[rec.weapon] ? rec.weapon : 'pistol'),
    agent: AGENTS[rec.agent] ? rec.agent : 'rex',
    skin: clamp(rec.skin || 0, 0, 3),
    armor: restore ? (prev.armor || null) : null,
    hp: restore ? clamp(prev.hp || PLAYER_MAX_HP, 1, PLAYER_MAX_HP) : PLAYER_MAX_HP,
    lastBroadcastHp: PLAYER_MAX_HP,
    deadUntil: 0,
    room,
    conn,
    profile: rec.profile,
    clanId: rec.clanId || '',
    pvpScore: 0,
    shieldUntil: 0,
    rageUntil: 0,
    invisUntil: 0,
    skillCdUntil: 0,
    comboMilestone: 0,
    lastComboAt: 0,
    lastShotAt: {}, // weapon -> ts
    lastMoveAt: 0,
    lastChatAt: 0,
    lastInvAt: 0,
  };
  player.lastBroadcastHp = Math.round(player.hp);
  conn.player = player;
  room.players.set(player.id, player);
  ensureTick(room);

  send(conn, {
    t: 'welcome',
    id: player.id,
    area,
    players: [...room.players.values()].map(publicPlayer),
    enemies: [...room.enemies.values()].map(publicEnemy),
    pickups: [...room.pickups.values()].map(publicPickup),
    wave: room.wave,
    maxWave: room.maxWave,
    townHp: Math.max(0, room.townHp),
    townMax: room.townMax,
    phase: room.phase,
    inventory: rec.inventory,
    currency: rec.currency,
    progress: rec.progress,
    weapon: player.weapon,
    agent: player.agent,
    skin: player.skin,
    mode: room.mode,
    difficulty: room.difficulty,
    quickSlots: rec.quickSlots || null,
    weaponLv: rec.weaponLv || null,
    profile: rec.profile,
    clan: publicClan(ownClan(rec)),
    clans: clansList(),
    leaderboard: leaderboard(),
  });
  broadcast(room, { t: 'playerJoin', player: publicPlayer(player) }, conn);
}

/* ============================== Message handling ============================== */
function broadcastPlayerState(room, p, moving) {
  broadcast(room, { t: 'player', ...publicPlayer(p), moving: !!moving }, p.conn);
}
// Sát thương gốc (trước crit) dùng chung shoot/pvpShoot: cấp vũ khí, agent,
// powerMul (mods/trang bị client, clamp 1..2.6), rage x1.5.
function computeDamage(p, weapon, spec, msg, dist) {
  const lv = clamp(Math.round(Number(msg.weaponLv) || 1), 1, 10);
  const powerMul = isNum(msg.powerMul) ? clamp(msg.powerMul, 1, 2.6) : 1;
  const rageMul = p.rageUntil && Date.now() < p.rageUntil ? 1.5 : 1;
  const mul = (1 + (lv - 1) * 0.25) * (AGENTS[p.agent] || 1) * powerMul * rageMul;
  if (spec.kind === 'pellet') {
    const hitFrac = clamp(1.15 - dist / (spec.range + 2), 0.35, 1); // chùm đạn: càng xa càng ít viên trúng
    return Math.round(spec.dmg * spec.pellets * hitFrac * mul);
  }
  if (weapon === 'dualPistol') return Math.round(spec.dmg * spec.pellets * mul);
  return Math.round(spec.dmg * mul);
}
function rollCrit(msg) {
  const critBonus = isNum(msg.critBonus) ? clamp(msg.critBonus, 0, 0.25) : 0;
  return Math.random() < 0.15 + critBonus;
}

function handleShoot(conn, p, msg) {
  const weapon = WEAPONS[msg.weapon] ? msg.weapon : p.weapon;
  const spec = WEAPONS[weapon];
  const now = Date.now();
  if (now - (p.lastShotAt[weapon] || 0) < spec.cooldown * 0.82) return; // nhịp theo từng vũ khí (dung sai mạng)
  const room = p.room;
  const target = room.enemies.get(msg.target);
  if (!target || p.deadUntil) return;
  const dist = Math.hypot(target.x - p.x, target.z - p.z);
  if (dist > spec.range + 1.1) return; // ngoài tầm vũ khí (cận chiến phải áp sát, + dung sai nội suy)
  p.lastShotAt[weapon] = now;
  p.weapon = weapon;
  p.lastTarget = { id: target.id, x: target.x, z: target.z };
  const rec = recordFor(p.deviceId); rec.weapon = weapon;

  // cho người khác thấy đúng kiểu đánh/bắn của vũ khí này
  broadcast(room, { t: 'attack', by: p.id, weapon, target: target.id, x: p.x, z: p.z, tx: target.x, tz: target.z }, conn);

  const dmg = computeDamage(p, weapon, spec, msg, dist);
  const victims = [{ enemy: target, dmg }];
  if (spec.splash > 0) {
    for (const e of room.enemies.values()) {
      if (e === target) continue;
      if (Math.hypot(e.x - target.x, e.z - target.z) <= spec.splash + 0.5) {
        victims.push({ enemy: e, dmg: Math.round(dmg * (spec.kind === 'melee' ? 0.65 : 0.55)) });
      }
    }
  }
  for (const v of victims) {
    if (!room.enemies.has(v.enemy.id)) continue;
    const crit = rollCrit(msg);
    const dealt = crit ? Math.round(v.dmg * 1.8) : v.dmg;
    const hpBefore = Math.max(0, v.enemy.hp);
    v.enemy.hp -= dealt;
    if (room.mode === 'raid' && v.enemy.raidBoss) {
      const entry = room.raidDmg[p.id] || (room.raidDmg[p.id] = { deviceId: p.deviceId, name: p.name, dmg: 0 });
      entry.name = p.name;
      entry.dmg += Math.min(dealt, hpBefore); // không tính overkill vào đóng góp
    }
    if (spec.slowMs) v.enemy.slowUntil = now + spec.slowMs;
    if (spec.knock > 0 && !v.enemy.training && !v.enemy.objective) {
      const dx = v.enemy.x - p.x, dz = v.enemy.z - p.z, d = Math.max(0.4, Math.hypot(dx, dz));
      v.enemy.x = clamp(v.enemy.x + dx / d * spec.knock * 0.55, -11, 11);
      v.enemy.z = clamp(v.enemy.z + dz / d * spec.knock * 0.55, -13, 11);
    }
    broadcast(room, {
      t: 'hit', target: v.enemy.id, hp: Math.max(0, Math.round(v.enemy.hp)),
      dmg: dealt, by: p.id, weapon, crit, kind: spec.kind,
      x: v.enemy.x, z: v.enemy.z,
      // shotgun/lục đôi: mỗi viên trúng tính 1 combo như offline từng viên
      comboHits: spec.kind === 'pellet'
        ? Math.max(1, Math.round((spec.pellets || 1) * clamp(1.15 - dist / (spec.range + 2), 0.35, 1)))
        : weapon === 'dualPistol' ? 2 : 1,
    });
    if (v.enemy.hp <= 0) killEnemy(room, v.enemy, p);
  }
  checkPhaseEnd(room);
}

function handlePvpShoot(conn, p, msg) {
  const room = p.room;
  if (room.mode !== 'pvp' || room.phase !== 'fighting' || p.deadUntil) return;
  const weapon = WEAPONS[msg.weapon] ? msg.weapon : p.weapon;
  const spec = WEAPONS[weapon];
  const now = Date.now();
  if (now - (p.lastShotAt[weapon] || 0) < spec.cooldown * 0.82) return;
  const target = room.players.get(msg.target);
  if (!target || target === p || target.deadUntil || target.hp <= 0) return;
  const dist = Math.hypot(target.x - p.x, target.z - p.z);
  if (dist > spec.range + 1.1) return;
  p.lastShotAt[weapon] = now;
  p.weapon = weapon;
  recordFor(p.deviceId).weapon = weapon;
  broadcast(room, { t: 'attack', by: p.id, weapon, target: target.id, x: p.x, z: p.z, tx: target.x, tz: target.z }, conn);
  const crit = rollCrit(msg);
  let dmg = computeDamage(p, weapon, spec, msg, dist);
  if (crit) dmg = Math.round(dmg * 1.8);
  if (target.shieldUntil && now < target.shieldUntil) dmg = Math.round(dmg * 0.4); // shield giảm 60%
  target.hp = Math.max(0, target.hp - dmg);
  target.lastBroadcastHp = Math.round(target.hp);
  p.lastTarget = { id: target.id, x: target.x, z: target.z };
  broadcast(room, {
    t: 'pvpHit', target: target.id, by: p.id, dmg, crit,
    hp: Math.round(target.hp), weapon, kind: spec.kind,
    x: target.x, z: target.z,
    comboHits: spec.kind === 'pellet' ? Math.max(1, Math.round((spec.pellets || 1) * 0.7)) : weapon === 'dualPistol' ? 2 : 1,
  });
  broadcast(room, { t: 'playerHp', id: target.id, hp: Math.round(target.hp) });
  if (target.hp <= 0 && !target.deadUntil) {
    target.deadUntil = now + 3000; // roomTick hồi đầy HP tại spawn sau 3s
    p.pvpScore = (p.pvpScore || 0) + 1;
    const scores = {};
    for (const pl of room.players.values()) scores[pl.id] = pl.pvpScore || 0;
    broadcast(room, { t: 'pvpKill', by: p.id, target: target.id, scores });
    broadcast(room, { t: 'player', ...publicPlayer(target), moving: false });
    if (p.pvpScore >= PVP_WIN_SCORE && room.phase === 'fighting') {
      room.winnerId = p.id;
      endPhase(room, 'won');
    }
  }
}

function handleSkill(conn, p, msg) {
  const room = p.room;
  const skill = msg.skill;
  if (!SKILLS.includes(skill) || p.deadUntil) return;
  const now = Date.now();
  if (now < (p.skillCdUntil || 0)) {
    send(conn, { t: 'skillCd', until: p.skillCdUntil });
    return;
  }
  p.skillCdUntil = now + SKILL_COOLDOWN_MS;
  if (skill === 'heal') {
    for (const ally of room.players.values()) {
      if (ally.deadUntil || ally.hp <= 0) continue;
      if (Math.hypot(ally.x - p.x, ally.z - p.z) > 7) continue;
      ally.hp = Math.min(PLAYER_MAX_HP, ally.hp + PLAYER_MAX_HP * 0.35);
      ally.lastBroadcastHp = Math.round(ally.hp);
      broadcast(room, { t: 'playerHp', id: ally.id, hp: Math.round(ally.hp) });
    }
  } else if (skill === 'shield') {
    p.shieldUntil = now + 4000;
  } else if (skill === 'rage') {
    p.rageUntil = now + 6000;
  } else if (skill === 'smoke') {
    p.invisUntil = now + 4000;
  } else if (skill === 'dash') {
    const rad = (p.ry || 0) * Math.PI / 180; // ry độ: 180 = mặt về -z
    p.x = clamp(p.x + Math.sin(rad) * 4.5, -12, 12);
    p.z = clamp(p.z + Math.cos(rad) * 4.5, -14, 13);
  } else if (skill === 'frostnova') {
    for (const e of [...room.enemies.values()]) {
      if (Math.hypot(e.x - p.x, e.z - p.z) > 8) continue;
      e.slowUntil = now + 3000;
      const hpBefore = Math.max(0, e.hp);
      e.hp -= 80;
      if (room.mode === 'raid' && e.raidBoss) {
        const entry = room.raidDmg[p.id] || (room.raidDmg[p.id] = { deviceId: p.deviceId, name: p.name, dmg: 0 });
        entry.dmg += Math.min(80, hpBefore);
      }
      broadcast(room, {
        t: 'hit', target: e.id, hp: Math.max(0, Math.round(e.hp)),
        dmg: 80, by: p.id, weapon: 'frostnova', crit: false, kind: 'frost',
        x: e.x, z: e.z, comboHits: 1,
      });
      if (e.hp <= 0) killEnemy(room, e, p);
    }
    checkPhaseEnd(room);
  }
  broadcast(room, { t: 'skill', by: p.id, skill, x: p.x, z: p.z, name: p.name });
  if (skill === 'dash') broadcast(room, { t: 'player', ...publicPlayer(p), moving: false });
}

function handleCombo(conn, p, msg) {
  const combo = clamp(Math.floor(Number(msg.combo) || 0), 0, 100000);
  if (combo <= 0) return;
  const now = Date.now();
  // combo có thể nhảy qua mốc (shotgun +nhiều viên): nhận mốc cao nhất đã chạm
  const milestone = [...COMBO_MILESTONES].reverse().find((m) => combo >= m && m > (p.comboMilestone || 0)) || 0;
  const isMilestone = milestone > 0;
  // throttle 500ms cho combo thường; mốc mới không bị nuốt bởi message combo ngay trước
  if (!isMilestone && now - (p.lastComboAt || 0) < 500) return;
  p.lastComboAt = now;
  const rec = recordFor(p.deviceId);
  if (combo > rec.profile.maxCombo) {
    rec.profile.maxCombo = combo;
    rec.updatedAt = now;
    scheduleSave();
  }
  if (isMilestone) {
    p.comboMilestone = milestone;
    broadcast(p.room, { t: 'comboMilestone', by: p.id, name: p.name, combo: milestone,
      target: (typeof msg.target === 'string' ? msg.target : (p.lastTarget && p.lastTarget.id)) || null,
      x: isNum(msg.x) ? clamp(msg.x, -14, 14) : (p.lastTarget ? p.lastTarget.x : p.x),
      z: isNum(msg.z) ? clamp(msg.z, -16, 15) : (p.lastTarget ? p.lastTarget.z : p.z) }, conn);
  }
}

/* ---------- social / clan: dùng được ở Home (chưa join) lẫn trong phòng ---------- */
const SOCIAL_TYPES = ['social', 'clanCreate', 'clanJoin', 'clanLeave', 'clanContribute', 'clanChat', 'friendInvite', 'profile'];
function handleSocial(conn, msg) {
  // clanCreate{name,tag}: name là tên clan, va với name người chơi của message xã hội.
  // Ưu tiên clanName nếu client gửi; chỉ có name thì coi là tên clan, không ghi đè tên người chơi.
  let clanName = '';
  if (msg.t === 'clanCreate') {
    clanName = cleanStr(msg.clanName || msg.name, 32);
    if (!msg.clanName) msg = { ...msg, name: undefined };
  }
  const idn = identityFor(conn, msg);
  if (!idn) { sendError(conn, 'Thiếu deviceId hợp lệ'); return; }
  const { deviceId, rec, player } = idn;
  const now = Date.now();
  const syncRoomTag = () => { if (player) broadcastPlayerState(player.room, player, false); };

  switch (msg.t) {
    case 'profile': {
      if (msg.profile) applyProfile(rec, deviceId, msg.profile);
      if (player) { player.profile = rec.profile; player.clanId = rec.clanId || ''; syncRoomTag(); }
      send(conn, {
        t: 'profileData', profile: rec.profile,
        clan: publicClan(ownClan(rec)), clans: clansList(), leaderboard: leaderboard(),
      });
      break;
    }
    case 'social': {
      const codes = Array.isArray(msg.friendCodes)
        ? msg.friendCodes.slice(0, 100).map(cleanCode).filter(Boolean) : [];
      const friends = codes.map((code) => {
        const found = findByCode(code);
        if (!found) return { code, online: false, name: '', cp: 0, room: null };
        const c = connForDevice(found.deviceId);
        const pl = c && c.player;
        return {
          code,
          online: !!c,
          name: (pl && pl.name) || found.rec.name || 'Player',
          cp: (found.rec.profile && found.rec.profile.cp) || 0,
          room: pl ? { area: pl.room.area, mode: pl.room.mode, difficulty: pl.room.difficulty } : null,
        };
      });
      send(conn, { t: 'socialData', leaderboard: leaderboard(), clans: clansList(), friends });
      break;
    }
    case 'friendInvite': {
      const found = findByCode(msg.code);
      const targetConn = found && found.deviceId !== deviceId ? connForDevice(found.deviceId) : null;
      const roomIn = (msg.room && typeof msg.room === 'object') ? msg.room : {};
      const room = {
        area: AREAS.includes(roomIn.area) ? roomIn.area : '1-1',
        mode: MODES[roomIn.mode] ? roomIn.mode : 'campaign',
        difficulty: clamp(Math.round(Number(roomIn.difficulty) || 0), 0, 2),
      };
      if (targetConn) {
        send(targetConn, {
          t: 'invite', from: idn.name, fromCode: rec.profile.code, room,
        });
      }
      send(conn, { t: 'inviteSent', ok: !!targetConn });
      break;
    }
    case 'clanCreate': {
      if (ownClan(rec)) {
        sendError(conn, 'Đã ở trong clan, hãy rời clan trước');
        sendClanData(conn, rec);
        return;
      }
      const name = clanName;
      const tag = cleanStr(msg.tag, 8).replace(/\s+/g, '').toUpperCase();
      if (!name || !tag) { sendError(conn, 'Tên/tag clan không hợp lệ'); return; }
      const clan = {
        id: uid('clan'), name, tag, level: 1, xp: 0,
        members: { [deviceId]: { name: idn.name, code: rec.profile.code, contrib: 0, role: 'leader' } },
        createdAt: now,
      };
      clansStore()[clan.id] = clan;
      rec.clanId = clan.id;
      rec.profile.clanId = clan.id;
      if (player) player.clanId = clan.id;
      rec.updatedAt = now;
      scheduleSave();
      sendClanData(conn, rec);
      syncRoomTag();
      break;
    }
    case 'clanJoin': {
      const clan = clansStore()[cleanStr(msg.clanId, 64)];
      if (!clan) { sendError(conn, 'Clan không tồn tại'); sendClanData(conn, rec); return; }
      if (rec.clanId === clan.id) { sendClanData(conn, rec); return; }
      if (Object.keys(clan.members).length >= 50) {
        sendError(conn, 'Clan đã đầy (50 thành viên)');
        sendClanData(conn, rec);
        return;
      }
      const oldClan = removeFromClan(deviceId, rec); // đang ở clan khác thì chuyển sang
      clan.members[deviceId] = { name: idn.name, code: rec.profile.code, contrib: 0, role: 'member' };
      rec.clanId = clan.id;
      rec.profile.clanId = clan.id;
      if (player) player.clanId = clan.id;
      rec.updatedAt = now;
      scheduleSave();
      sendClanData(conn, rec);
      notifyClanMembers(clan, conn);
      if (oldClan) notifyClanMembers(oldClan);
      syncRoomTag();
      break;
    }
    case 'clanLeave': {
      const oldClan = removeFromClan(deviceId, rec);
      if (player) player.clanId = '';
      rec.updatedAt = now;
      scheduleSave();
      sendClanData(conn, rec);
      if (oldClan) notifyClanMembers(oldClan);
      syncRoomTag();
      break;
    }
    case 'clanContribute': {
      const clan = ownClan(rec);
      if (!clan || !clan.members[deviceId]) { sendError(conn, 'Chưa ở trong clan'); sendClanData(conn, rec); return; }
      const amount = clamp(Math.floor(Number(msg.amount) || 0), 0, 1000); // cap 1000/lần, điểm contrib (không trừ tiền)
      if (amount <= 0) { sendError(conn, 'Số điểm đóng góp không hợp lệ'); return; }
      clan.members[deviceId].contrib = (clan.members[deviceId].contrib || 0) + amount;
      clan.xp = (clan.xp || 0) + amount;
      clan.level = 1 + Math.floor(clan.xp / 1000);
      scheduleSave();
      sendClanData(conn, rec);
      notifyClanMembers(clan, conn);
      break;
    }
    case 'clanChat': {
      const clan = ownClan(rec);
      if (!clan) { sendError(conn, 'Chưa ở trong clan'); return; }
      if (now - (conn.lastClanChatAt || 0) < 300) return;
      const text = cleanStr(msg.text, 160);
      if (!text) return;
      conn.lastClanChatAt = now;
      for (const memberId of Object.keys(clan.members)) {
        const c = connForDevice(memberId); // thành viên online ở phòng bất kỳ / Home
        if (c) send(c, { t: 'clanChat', from: idn.name, fromCode: rec.profile.code, text, clanId: clan.id });
      }
      break;
    }
    default:
      sendError(conn, 'Message không hỗ trợ: ' + msg.t);
  }
}

function handleMessage(conn, text) {
  let msg;
  try { msg = JSON.parse(text); } catch (_) { sendError(conn, 'JSON không hợp lệ'); return; }
  if (!msg || typeof msg !== 'object' || typeof msg.t !== 'string') {
    sendError(conn, 'Message không hợp lệ');
    return;
  }
  if (msg.t === 'ping') { send(conn, { t: 'pong', ts: msg.ts }); return; }
  if (msg.t === 'join') { handleJoin(conn, msg); return; }
  // xã hội/clan/profile dùng được trước khi join (client ở Home, kèm deviceId+name)
  if (SOCIAL_TYPES.includes(msg.t)) { handleSocial(conn, msg); return; }

  const p = conn.player;
  if (!p) { sendError(conn, 'Chưa join phòng'); return; }
  const room = p.room;
  const now = Date.now();

  switch (msg.t) {
    case 'move': {
      if (now - p.lastMoveAt < 33) return; // tối đa ~30/s, client gửi ~15/s
      if (!isNum(msg.x) || !isNum(msg.z)) return;
      p.lastMoveAt = now;
      if (!p.deadUntil) {
        p.x = clamp(msg.x, -12, 12);
        p.z = clamp(msg.z, -14, 13);
        if (isNum(msg.ry)) p.ry = msg.ry;
        if (Array.isArray(msg.teammates)) p.teammates = msg.teammates.slice(0, 5)
          .filter((t) => t && ['bao','lien','tam','kiem','yuki'].includes(t.id) && isNum(t.x) && isNum(t.z))
          .map((t) => ({ id: t.id, x: clamp(t.x, -12, 12), z: clamp(t.z, -14, 13),
            ry: isNum(t.ry) ? t.ry : 180, hp: clamp(Math.round(t.hp) || 0, 0, 9999),
            maxHp: clamp(Math.round(t.maxHp) || 1, 1, 9999),
            weapon: WEAPONS[t.weapon] ? t.weapon : 'pistol' }));
      }
      broadcastPlayerState(room, p, msg.moving);
      break;
    }
    case 'shoot':
      handleShoot(conn, p, msg);
      break;
    case 'teammateShoot': {
      // Đồng đội tự đánh: server tính damage như người chơi, chặn trần powerMul,
      // nhịp riêng theo đồng đội+vũ khí, tầm tính từ vị trí đồng đội client gửi (đã clamp).
      if (!['bao','lien','tam','kiem','yuki'].includes(msg.teammate)) break;
      const key = 'tm:' + msg.teammate;
      const spec = WEAPONS[msg.weapon];
      if (!spec) break;
      if (now - (p.lastShotAt[key] || 0) < spec.cooldown * 1.15 * 0.82) break;
      const target = room.enemies.get(msg.target);
      if (!target || p.deadUntil) break;
      const tx = clamp(isNum(msg.x) ? msg.x : p.x, -12, 12);
      const tz = clamp(isNum(msg.z) ? msg.z : p.z, -14, 13);
      const dist = Math.hypot(target.x - tx, target.z - tz);
      if (dist > spec.range + 1.6) break;
      p.lastShotAt[key] = now;
      broadcast(room, { t: 'attack', by: p.id, weapon: msg.weapon, target: target.id,
        x: tx, z: tz, tx: target.x, tz: target.z, teammate: msg.teammate }, conn);
      const dmg0 = computeDamage(p, msg.weapon, spec,
        { weaponLv: msg.weaponLv, powerMul: clamp(isNum(msg.powerMul) ? msg.powerMul : 0.72, 0.3, 1.6), critBonus: 0 }, dist);
      const crit = rollCrit({});
      const dealt = crit ? Math.round(dmg0 * 1.8) : dmg0;
      target.hp -= dealt;
      broadcast(room, { t: 'hit', target: target.id, hp: Math.max(0, Math.round(target.hp)),
        dmg: dealt, by: p.id, weapon: msg.weapon, crit, kind: spec.kind,
        x: target.x, z: target.z, teammate: msg.teammate, comboHits: 1 });
      if (target.hp <= 0) killEnemy(room, target, p);
      checkPhaseEnd(room);
      break;
    }
    case 'pvpShoot':
      handlePvpShoot(conn, p, msg);
      break;
    case 'skill':
      handleSkill(conn, p, msg);
      break;
    case 'combo':
      handleCombo(conn, p, msg);
      break;
    case 'weapon': {
      if (!WEAPONS[msg.weapon]) { sendError(conn, 'Weapon không hợp lệ'); return; }
      p.weapon = msg.weapon;
      recordFor(p.deviceId).weapon = msg.weapon; scheduleSave();
      broadcastPlayerState(room, p, false);
      break;
    }
    case 'agent': {
      if (AGENTS[msg.agent]) p.agent = msg.agent;
      if (typeof msg.skin === 'number') p.skin = clamp(Math.round(msg.skin), 0, 3);
      const rec2 = recordFor(p.deviceId); rec2.agent = p.agent; rec2.skin = p.skin; scheduleSave();
      broadcastPlayerState(room, p, false);
      break;
    }
    case 'equip': {
      if (msg.armor !== null && typeof msg.armor !== 'string') { sendError(conn, 'Armor không hợp lệ'); return; }
      p.armor = msg.armor === null ? null : cleanStr(msg.armor, 64) || null;
      broadcastPlayerState(room, p, false);
      break;
    }
    case 'dropItem': {
      const it = msg.item;
      if (!it || typeof it !== 'object' || !PICKUP_KINDS.includes(it.kind)) {
        sendError(conn, 'Item không hợp lệ');
        return;
      }
      const item = {
        uid: cleanStr(it.uid, 64) || uid('it'),
        kind: it.kind,
        name: cleanStr(it.name, 64) || DROP_NAMES[it.kind],
        rarity: RARITIES.includes(it.rarity) ? it.rarity : (it.rarity === 'legendary' ? 'epic' : 'common'),
      };
      const rec = recordFor(p.deviceId);
      const idx = rec.inventory.findIndex((x) => x && x.uid === item.uid);
      if (idx >= 0) rec.inventory.splice(idx, 1);
      rec.updatedAt = now;
      scheduleSave();
      spawnPickup(room, p.x, p.z, item); // broadcast pickupSpawn cho cả phòng
      break;
    }
    case 'pickup': {
      const pk = room.pickups.get(msg.id);
      if (!pk) { sendError(conn, 'Pickup không còn tồn tại'); return; }
      if (Math.hypot(pk.x - p.x, pk.z - p.z) > PICKUP_RANGE) {
        sendError(conn, 'Pickup ở quá xa');
        return;
      }
      room.pickups.delete(pk.id);
      const rec = recordFor(p.deviceId);
      if (rec.inventory.length < 200) rec.inventory.push(pk.item);
      rec.updatedAt = now;
      scheduleSave();
      broadcast(room, { t: 'pickupGone', id: pk.id, by: p.id });
      send(conn, { t: 'pickupGrant', pickup: publicPickup(pk) });
      break;
    }
    case 'inv': {
      if (now - p.lastInvAt < 100) return; // tối đa 10/s
      p.lastInvAt = now;
      const rec = recordFor(p.deviceId);
      if (msg.inventory !== undefined) {
        if (!Array.isArray(msg.inventory) || msg.inventory.length > 200 ||
            JSON.stringify(msg.inventory).length > 65536) {
          sendError(conn, 'Inventory không hợp lệ');
          return;
        }
        rec.inventory = msg.inventory;
      }
      if (msg.currency !== undefined) rec.currency = normalizeCurrency(msg.currency);
      if (WEAPONS[msg.weapon]) rec.weapon = msg.weapon;
      if (Array.isArray(msg.quickSlots) && msg.quickSlots.length === 3 && msg.quickSlots.every((x) => WEAPONS[x])) rec.quickSlots = msg.quickSlots;
      if (msg.weaponLv && typeof msg.weaponLv === 'object') {
        rec.weaponLv = rec.weaponLv || {};
        for (const id of Object.keys(WEAPONS)) rec.weaponLv[id] = clamp(Math.round(Number(msg.weaponLv[id]) || rec.weaponLv[id] || 1), 1, 10);
      }
      if (msg.progress !== undefined) {
        if (JSON.stringify(msg.progress || {}).length > 65536) {
          sendError(conn, 'Progress quá lớn');
          return;
        }
        rec.progress = msg.progress;
      }
      rec.updatedAt = now;
      scheduleSave();
      break;
    }
    case 'chat': {
      if (now - p.lastChatAt < 300) return;
      const text = cleanStr(msg.text, 120);
      if (!text) return;
      p.lastChatAt = now;
      broadcast(room, { t: 'chat', from: p.name, fromId: p.id, text });
      break;
    }
    case 'start': {
      if (!startWave(room)) sendError(conn, 'Chưa thể bắt đầu wave (phase=' + room.phase + ')');
      break;
    }
    default:
      sendError(conn, 'Message không hỗ trợ: ' + msg.t);
  }
}

/* ============================== WebSocket RFC6455 ============================== */
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_PAYLOAD = 256 * 1024;

function sendFrame(conn, opcode, payload) {
  if (conn.closed || !conn.socket.writable) return;
  if (conn.socket.writableLength > 2 * 1024 * 1024) { closeConn(conn, 1011, 'slow'); return; }
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  header[0] = 0x80 | opcode; // FIN + opcode, server không mask
  try { conn.socket.write(Buffer.concat([header, payload])); } catch (_) { /* socket chết, close handler lo */ }
}

function closeConn(conn, code, reason) {
  if (conn.closed) return;
  conn.closed = true;
  try {
    const payload = Buffer.alloc(2 + Buffer.byteLength(reason || ''));
    payload.writeUInt16BE(code || 1000, 0);
    if (reason) payload.write(reason, 2);
    sendFrameForce(conn, 0x8, payload);
  } catch (_) {}
  try { conn.socket.end(); } catch (_) {}
  cleanupConn(conn);
}
function sendFrameForce(conn, opcode, payload) {
  // như sendFrame nhưng bỏ qua cờ closed (dùng khi gửi close frame)
  const len = payload.length;
  const header = Buffer.alloc(len < 126 ? 2 : 4);
  header[0] = 0x80 | opcode;
  if (len < 126) header[1] = len;
  else { header[1] = 126; header.writeUInt16BE(len, 2); }
  conn.socket.write(Buffer.concat([header, payload]));
}
function cleanupConn(conn) {
  if (conn.cleaned) return;
  conn.cleaned = true;
  conn.closed = true;
  connections.delete(conn);
  removePlayer(conn);
}

function handleWsData(conn, chunk) {
  conn.buffer = conn.buffer.length ? Buffer.concat([conn.buffer, chunk]) : chunk;
  for (;;) {
    const buf = conn.buffer;
    if (buf.length < 2) return;
    const fin = (buf[0] & 0x80) !== 0;
    const opcode = buf[0] & 0x0f;
    const masked = (buf[1] & 0x80) !== 0;
    let len = buf[1] & 0x7f;
    let offset = 2;
    if (len === 126) {
      if (buf.length < offset + 2) return;
      len = buf.readUInt16BE(offset); offset += 2;
    } else if (len === 127) {
      if (buf.length < offset + 8) return;
      const big = buf.readBigUInt64BE(offset); offset += 8;
      if (big > BigInt(MAX_PAYLOAD)) { closeConn(conn, 1009, 'too big'); return; }
      len = Number(big);
    }
    if (len > MAX_PAYLOAD) { closeConn(conn, 1009, 'too big'); return; }
    let maskKey = null;
    if (masked) {
      if (buf.length < offset + 4) return;
      maskKey = buf.subarray(offset, offset + 4); offset += 4;
    }
    if (buf.length < offset + len) return; // chưa đủ frame
    let payload = buf.subarray(offset, offset + len);
    conn.buffer = buf.subarray(offset + len);
    if (masked) {
      const unmasked = Buffer.alloc(len);
      for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ maskKey[i & 3];
      payload = unmasked;
    }

    if (opcode === 0x8) { // close
      closeConn(conn, 1000, '');
      return;
    }
    if (opcode === 0x9) { sendFrame(conn, 0xa, payload); continue; } // ping -> pong
    if (opcode === 0xa) continue; // pong
    if (opcode === 0x1 || opcode === 0x2) { // text / binary
      if (fin) {
        if (opcode === 0x1) safeHandleMessage(conn, payload.toString('utf8'));
      } else {
        conn.fragOpcode = opcode;
        conn.fragParts = [payload];
        conn.fragSize = len;
      }
      continue;
    }
    if (opcode === 0x0) { // continuation
      if (!conn.fragParts) continue;
      conn.fragParts.push(payload);
      conn.fragSize += len;
      if (conn.fragSize > MAX_PAYLOAD) { closeConn(conn, 1009, 'too big'); return; }
      if (fin) {
        const full = Buffer.concat(conn.fragParts);
        const wasText = conn.fragOpcode === 0x1;
        conn.fragParts = null; conn.fragOpcode = 0; conn.fragSize = 0;
        if (wasText) safeHandleMessage(conn, full.toString('utf8'));
      }
      continue;
    }
    closeConn(conn, 1002, 'bad opcode');
    return;
  }
}
function safeHandleMessage(conn, text) {
  try { handleMessage(conn, text); } catch (e) {
    console.error('[msg]', e);
    sendError(conn, 'Lỗi server');
  }
}

/* ============================== HTTP static ============================== */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.webp': 'image/webp', '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/__rooms') {
      const list = [...rooms.values()].filter((r) => r.players.size > 0).map((r) => ({
        area: r.area, mode: r.mode, difficulty: r.difficulty, players: r.players.size,
        wave: r.wave, maxWave: r.maxWave, phase: r.phase,
      }));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, rooms: list }));
      return;
    }
    if (url.pathname === '/__leaderboard') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, leaderboard: leaderboard() }));
      return;
    }
    if (url.pathname === '/__clans') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, clans: clansList() }));
      return;
    }
    if (url.pathname === '/__health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, rooms: rooms.size, connections: connections.size }));
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405); res.end('Method Not Allowed'); return;
    }
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    // không phục vụ source server + data/players.json qua static
    if (rel === '/server' || rel.startsWith('/server/')) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    const filePath = path.resolve(ROOT, '.' + rel);
    if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    fs.stat(filePath, (err, st) => {
      if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('404 Not Found'); return; }
      const target = st.isDirectory() ? path.join(filePath, 'index.html') : filePath;
      fs.stat(target, (err2, st2) => {
        if (err2 || !st2.isFile()) { res.writeHead(404); res.end('404 Not Found'); return; }
        const type = MIME[path.extname(target).toLowerCase()] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': type,
          'Content-Length': st2.size,
          'Cache-Control': 'no-cache',
        });
        if (req.method === 'HEAD') { res.end(); return; }
        fs.createReadStream(target).pipe(res);
      });
    });
  } catch (e) {
    res.writeHead(500); res.end('Internal Server Error');
  }
});

server.on('upgrade', (req, socket, head) => {
  const key = req.headers['sec-websocket-key'];
  if (!key || String(req.headers.upgrade || '').toLowerCase() !== 'websocket') {
    socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
    socket.destroy();
    return;
  }
  const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + accept + '\r\n\r\n'
  );
  socket.setNoDelay(true);
  const conn = {
    socket,
    buffer: Buffer.alloc(0),
    fragParts: null,
    fragOpcode: 0,
    fragSize: 0,
    player: null,
    closed: false,
    cleaned: false,
  };
  connections.add(conn);
  socket.on('data', (chunk) => {
    try { handleWsData(conn, chunk); } catch (e) { console.error('[ws]', e); closeConn(conn, 1011, 'error'); }
  });
  socket.on('close', () => cleanupConn(conn));
  socket.on('error', () => cleanupConn(conn));
  if (head && head.length) handleWsData(conn, head);
});

function lanAddresses() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const ni of list || []) {
      if (ni.family === 'IPv4' && !ni.internal) out.push(ni.address);
    }
  }
  return out;
}

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log('Galacean Squad Ghost server đang chạy:');
    console.log('  Local:  http://localhost:' + PORT + '/');
    for (const ip of lanAddresses()) console.log('  LAN:    http://' + ip + ':' + PORT + '/');
    console.log('  Static: ' + ROOT);
    console.log('  Data:   ' + DATA_FILE);
  });
  const shutdown = () => { saveStoreNow(); process.exit(0); };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = { server, AREAS, WEAPONS, ENEMY_TYPES, MAX_WAVE, MODES, AGENTS, SKILLS, COMBO_MILESTONES, MAPS_BY_AREA, MONSTERS_BY_AREA };
