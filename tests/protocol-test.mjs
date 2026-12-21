// Protocol test cho server Galacean Town Defense Online.
// Tự spawn server ở cổng riêng (8799, bận thì thử cổng kế), 2 client WebSocket
// tự viết tối thiểu bằng net + crypto (frame có mask như trình duyệt).
// Chạy: node tests/protocol-test.mjs   (từ thư mục gốc game)
import { spawn } from 'node:child_process';
import net from 'node:net';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverJs = path.join(here, '..', 'server', 'server.js');
const dataFile = path.join(os.tmpdir(), `town-defense-test-${process.pid}.json`);

let pass = 0, fail = 0;
function check(name, ok, extra = '') {
  if (ok) { pass++; console.log(`PASS  ${name}${extra ? ' — ' + extra : ''}`); }
  else { fail++; console.log(`FAIL  ${name}${extra ? ' — ' + extra : ''}`); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- WS client tối thiểu ---------------- */
class WsClient {
  constructor(name) {
    this.name = name;
    this.messages = [];
    this.waiters = [];
    this.buffer = Buffer.alloc(0);
    this.handshaken = false;
    this.closed = false;
  }
  connect(port) {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString('base64');
      this.socket = net.connect(port, '127.0.0.1', () => {
        this.socket.write(
          'GET / HTTP/1.1\r\n' +
          `Host: 127.0.0.1:${port}\r\n` +
          'Upgrade: websocket\r\nConnection: Upgrade\r\n' +
          `Sec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
        );
      });
      const timer = setTimeout(() => reject(new Error(this.name + ': handshake timeout')), 5000);
      this.socket.on('data', (chunk) => {
        if (!this.handshaken) {
          const text = chunk.toString('latin1');
          const idx = text.indexOf('\r\n\r\n');
          if (idx === -1) return;
          if (!text.includes('101')) { clearTimeout(timer); reject(new Error(this.name + ': handshake fail: ' + text.split('\r\n')[0])); return; }
          this.handshaken = true;
          clearTimeout(timer);
          resolve();
          const rest = chunk.subarray(Buffer.byteLength(text.slice(0, idx + 4), 'latin1'));
          if (rest.length) this.onFrames(rest);
          return;
        }
        this.onFrames(chunk);
      });
      this.socket.on('error', (e) => { if (!this.handshaken) { clearTimeout(timer); reject(e); } });
      this.socket.on('close', () => { this.closed = true; });
    });
  }
  onFrames(chunk) {
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    for (;;) {
      const buf = this.buffer;
      if (buf.length < 2) return;
      const opcode = buf[0] & 0x0f;
      let len = buf[1] & 0x7f;
      let offset = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); offset = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); offset = 10; }
      if (buf.length < offset + len) return;
      const payload = buf.subarray(offset, offset + len);
      this.buffer = buf.subarray(offset + len);
      if (opcode === 0x9) { this.sendFrame(0xa, payload); continue; }
      if (opcode === 0x8) { this.closed = true; continue; }
      if (opcode !== 0x1) continue;
      let msg;
      try { msg = JSON.parse(payload.toString('utf8')); } catch { continue; }
      this.messages.push(msg);
      this.waiters = this.waiters.filter((w) => !w(msg));
    }
  }
  sendFrame(opcode, payload) {
    const mask = crypto.randomBytes(4);
    const len = payload.length;
    let header;
    if (len < 126) { header = Buffer.alloc(2); header[1] = 0x80 | len; }
    else if (len < 65536) { header = Buffer.alloc(4); header[1] = 0x80 | 126; header.writeUInt16BE(len, 2); }
    else { header = Buffer.alloc(10); header[1] = 0x80 | 127; header.writeBigUInt64BE(BigInt(len), 2); }
    header[0] = 0x80 | opcode;
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i & 3];
    this.socket.write(Buffer.concat([header, mask, masked]));
  }
  send(obj) { this.sendFrame(0x1, Buffer.from(JSON.stringify(obj), 'utf8')); }
  mark() { return this.messages.length; }
  waitFor(pred, timeout = 6000, from = 0) {
    for (let i = from; i < this.messages.length; i++) {
      if (pred(this.messages[i])) return Promise.resolve(this.messages[i]);
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(this.name + ': waitFor timeout')), timeout);
      this.waiters.push((msg) => {
        if (pred(msg)) { clearTimeout(timer); resolve(msg); return true; }
        return false;
      });
    });
  }
  close() {
    try { this.sendFrame(0x8, Buffer.from([0x03, 0xe8])); } catch {}
    try { this.socket.end(); } catch {}
  }
}

/* ---------------- spawn server ---------------- */
async function startServer() {
  for (let port = 8799; port <= 8803; port++) {
    const child = spawn(process.execPath, [serverJs], {
      env: { ...process.env, PORT: String(port), DATA_FILE: dataFile },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '', err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    const ok = await new Promise((resolve) => {
      const timer = setTimeout(() => resolve(false), 4000);
      const iv = setInterval(() => {
        if (out.includes('đang chạy')) { clearInterval(iv); clearTimeout(timer); resolve(true); }
      }, 50);
      child.once('exit', () => { clearInterval(iv); clearTimeout(timer); resolve(false); });
    });
    if (ok) return { child, port, getErr: () => err };
    try { child.kill('SIGKILL'); } catch {}
  }
  throw new Error('Không spawn được server ở cổng 8799-8803');
}

async function httpGet(port, p) {
  return new Promise((resolve, reject) => {
    const req = net.connect(port, '127.0.0.1', () => {
      req.write(`GET ${p} HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n`);
    });
    let data = '';
    req.on('data', (d) => { data += d.toString('latin1'); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
    setTimeout(() => { req.destroy(); resolve(data); }, 3000);
  });
}

/* ---------------- test chính ---------------- */
const watchdog = setTimeout(() => {
  console.log('FAIL  watchdog timeout 40s');
  process.exit(1);
}, 40000);

let server = null;
try {
  try { fs.unlinkSync(dataFile); } catch {}
  server = await startServer();
  const { port } = server;
  console.log(`Server test chạy ở cổng ${port}, data tạm ${dataFile}`);

  const health = await httpGet(port, '/__health');
  check('HTTP health/static server phản hồi', health.includes('200') && health.includes('"ok":true'));
  const traversal = await httpGet(port, '/../server/server.js');
  check('HTTP không lộ source server/data qua static', traversal.includes('403') && !traversal.includes('WS_GUID'),
    traversal.split('\r\n')[0]);

  const A = new WsClient('A');
  const B = new WsClient('B');
  await A.connect(port);
  await B.connect(port);
  check('WebSocket handshake 2 client', A.handshaken && B.handshaken);

  // join cùng room, thấy nhau
  A.send({ t: 'join', deviceId: 'test-device-a', name: 'Alice', area: '1-1', mode: 'campaign', difficulty: 0, agent: 'nova', skin: 1 });
  const welcomeA = await A.waitFor((m) => m.t === 'welcome');
  check('A welcome đủ trường', welcomeA.area === '1-1' && welcomeA.maxWave === 5 &&
    welcomeA.phase === 'lobby' && Array.isArray(welcomeA.players) && Array.isArray(welcomeA.enemies) &&
    Array.isArray(welcomeA.pickups) && Array.isArray(welcomeA.inventory) &&
    welcomeA.currency && welcomeA.currency.green === 850 && welcomeA.currency.red === 60 && welcomeA.townHp === welcomeA.townMax,
    `id=${welcomeA.id} townHp=${welcomeA.townHp}/${welcomeA.townMax}`);
  const aSpawn = welcomeA.players.find((p) => p.id === welcomeA.id);
  check('A spawn z=6 + agent nova/skin trong welcome', aSpawn && aSpawn.z === 6 && aSpawn.hp === 1700 && welcomeA.agent === 'nova' && welcomeA.skin === 1 && welcomeA.mode === 'campaign', aSpawn ? `x=${aSpawn.x.toFixed(2)} z=${aSpawn.z}` : 'không thấy mình');

  const markA = A.mark();
  B.send({ t: 'join', deviceId: 'test-device-b', name: 'Bob', area: '1-1' });
  const welcomeB = await B.waitFor((m) => m.t === 'welcome');
  check('B welcome thấy A trong players', welcomeB.players.some((p) => p.id === welcomeA.id) &&
    welcomeB.players.some((p) => p.id === welcomeB.id), `players=${welcomeB.players.length}`);
  const joinSeen = await A.waitFor((m) => m.t === 'playerJoin' && m.player.id === welcomeB.id, 6000, markA);
  check('A nhận playerJoin của B', joinSeen.player.name === 'Bob');

  const roomsRes = await httpGet(port, '/__rooms');
  check('/__rooms liệt kê phòng đang mở', roomsRes.includes('"area":"1-1"') && roomsRes.includes('"players":2'), roomsRes.slice(0, 120));
  // agent broadcast
  const markAgent = B.mark();
  A.send({ t: 'agent', agent: 'blaze', skin: 2 });
  const agentSeen = await B.waitFor((m) => m.t === 'player' && m.id === welcomeA.id && m.agent === 'blaze', 6000, markAgent);
  check('agent/skin broadcast cho người kia', agentSeen.skin === 2);
  A.send({ t: 'agent', agent: 'nova', skin: 1 });

  // ping/pong
  const ts = Date.now();
  A.send({ t: 'ping', ts });
  const pong = await A.waitFor((m) => m.t === 'pong' && m.ts === ts);
  check('ping -> pong giữ ts', pong.ts === ts);

  // move broadcast
  let mark = B.mark();
  A.send({ t: 'move', x: 1.5, z: 5, ry: 0.5, moving: true });
  const moved = await B.waitFor((m) => m.t === 'player' && m.id === welcomeA.id && m.x === 1.5 && m.z === 5, 6000, mark);
  check('move broadcast cho người kia', moved.moving === true && moved.ry === 0.5);

  // weapon + equip broadcast
  mark = B.mark();
  A.send({ t: 'weapon', weapon: 'katana' });
  A.send({ t: 'equip', armor: 'armor-iron' });
  const equipped = await B.waitFor((m) => m.t === 'player' && m.id === welcomeA.id && m.armor === 'armor-iron', 6000, mark);
  check('weapon/equip broadcast (katana)', equipped.weapon === 'katana' && equipped.armor === 'armor-iron');
  A.send({ t: 'weapon', weapon: 'pistol' });

  // chat
  mark = B.mark();
  A.send({ t: 'chat', text: 'Chào Bob, giữ town nhé!' });
  const chat = await B.waitFor((m) => m.t === 'chat', 6000, mark);
  check('chat broadcast kèm tên người gửi', chat.from === 'Alice' && chat.text.includes('giữ town'));

  // inv + dropItem -> người kia nhặt
  const item = { uid: 'test-item-1', kind: 'potion', name: 'Thuốc hồi máu', rarity: 'rare' };
  A.send({ t: 'inv', inventory: [item], currency: { green: 10, red: 1 }, progress: { cleared: ['1-1'] } });
  await sleep(150);
  mark = B.mark();
  const markA2 = A.mark();
  A.send({ t: 'dropItem', item });
  const spawned = await B.waitFor((m) => m.t === 'pickupSpawn' && m.pickup.item.uid === 'test-item-1', 6000, mark);
  check('dropItem tạo pickupSpawn tại vị trí người thả',
    spawned.pickup.x === 1.5 && spawned.pickup.z === 5 && spawned.pickup.item.kind === 'potion',
    `pickup=${spawned.pickup.id} (${spawned.pickup.x},${spawned.pickup.z})`);

  // B đi lại gần pickup rồi nhặt
  B.send({ t: 'move', x: 2.5, z: 5, ry: 0, moving: false });
  await sleep(120);
  const markB2 = B.mark();
  B.send({ t: 'pickup', id: spawned.pickup.id });
  const grant = await B.waitFor((m) => m.t === 'pickupGrant' && m.pickup.id === spawned.pickup.id, 6000, markB2);
  check('pickupGrant chỉ cấp cho người nhặt', grant.pickup.item.uid === 'test-item-1');
  const gone = await A.waitFor((m) => m.t === 'pickupGone' && m.id === spawned.pickup.id, 6000, markA2);
  check('pickupGone broadcast kèm người nhặt', gone.by === welcomeB.id);

  // start wave -> phase + spawn + tick
  mark = A.mark();
  A.send({ t: 'start' });
  const phase = await A.waitFor((m) => m.t === 'phase' && m.phase === 'fighting', 6000, mark);
  check('start -> phase fighting wave 1', phase.wave === 1, `townHp=${phase.townHp}`);
  const spawnMsg = await A.waitFor((m) => m.t === 'spawn', 6000, mark);
  check('spawn quái z≈-12', spawnMsg.enemy.z <= -11 && spawnMsg.enemy.z >= -13 &&
    spawnMsg.enemy.hp === spawnMsg.enemy.maxHp && spawnMsg.enemy.state === 'walk',
    `${spawnMsg.enemy.kind} hp=${spawnMsg.enemy.maxHp} x=${spawnMsg.enemy.x.toFixed(1)} z=${spawnMsg.enemy.z.toFixed(1)}`);
  const tick = await A.waitFor((m) => m.t === 'tick' && m.enemies.length > 0 && m.phase === 'fighting', 6000, mark);
  check('tick 10Hz có enemies/wave/townHp', tick.wave === 1 && tick.maxWave === 5 && tick.townHp > 0,
    `enemies=${tick.enemies.length}`);

  // shoot trúng: đi tới gần quái (trong tầm 16) rồi bắn pistol
  const targetId = spawnMsg.enemy.id;
  const tick2 = await A.waitFor((m) => m.t === 'tick' && m.enemies.some((e) => e.id === targetId), 6000, A.mark());
  const foe = tick2.enemies.find((e) => e.id === targetId);
  A.send({ t: 'move', x: foe.x, z: Math.min(foe.z + 4, 10), ry: Math.PI, moving: false });
  await sleep(150);
  mark = A.mark();
  A.send({ t: 'shoot', target: targetId, weapon: 'pistol' });
  const hit = await A.waitFor((m) => m.t === 'hit' && m.target === targetId, 6000, mark);
  check('shoot pistol trúng, dmg 41 (NOVA +22%)', hit.dmg === 41 && hit.hp === foe.maxHp - 41 && hit.by === welcomeA.id,
    `hp ${foe.maxHp} -> ${hit.hp}`);
  // attack broadcast: B thấy kiểu đánh của A
  const atkSeen = await B.waitFor((m) => m.t === 'attack' && m.by === welcomeA.id && m.weapon === 'pistol', 3000, 0).catch(() => null);
  check('attack broadcast cho người kia thấy kiểu bắn', !!atkSeen);
  // cận chiến ngoài tầm bị server từ chối, trong tầm mới trúng
  A.send({ t: 'weapon', weapon: 'katana' });
  await sleep(120);
  const tick3 = await A.waitFor((m) => m.t === 'tick' && m.enemies.some((e) => e.id === targetId), 6000, A.mark());
  const foe3 = tick3.enemies.find((e) => e.id === targetId);
  A.send({ t: 'move', x: foe3.x, z: Math.min(foe3.z + 9, 11), ry: Math.PI, moving: false });
  await sleep(500);
  const farMark2 = A.mark();
  A.send({ t: 'shoot', target: targetId, weapon: 'katana' });
  await sleep(450);
  const farHit = A.messages.slice(farMark2).some((m) => m.t === 'hit' && m.weapon === 'katana');
  check('katana ngoài tầm: server không tính sát thương', !farHit);
  const tick4 = await A.waitFor((m) => m.t === 'tick' && m.enemies.some((e) => e.id === targetId), 6000, A.mark());
  const foe4 = tick4.enemies.find((e) => e.id === targetId);
  A.send({ t: 'move', x: foe4.x, z: foe4.z + 1.6, ry: Math.PI, moving: false });
  await sleep(500);
  const nearMark = A.mark();
  A.send({ t: 'shoot', target: targetId, weapon: 'katana' });
  const meleeHit = await A.waitFor((m) => m.t === 'hit' && m.weapon === 'katana', 3000, nearMark).catch(() => null);
  check('katana trong tầm: server tính dmg 112 (NOVA)', !!meleeHit && meleeHit.dmg === 112, meleeHit ? `dmg=${meleeHit.dmg}` : 'không trúng');
  A.send({ t: 'weapon', weapon: 'pistol' });
  await sleep(420);

  // bắn tiếp tới khi quái chết (tôn trọng cooldown 350ms), kiểm reward/drops
  let died = A.messages.find((m) => m.t === 'enemyDie' && m.id === targetId) || null; // có thể đã chết bởi katana ở trên
  const dieMark = A.mark();
  for (let i = 0; i < 12 && !died; i++) {
    await sleep(380);
    A.send({ t: 'shoot', target: targetId, weapon: 'pistol' });
    try {
      died = await A.waitFor((m) => m.t === 'enemyDie' && m.id === targetId, 450, dieMark);
    } catch { /* chưa chết, bắn tiếp */ }
  }
  check('bắn chết quái -> enemyDie + reward', !!died && died.by === welcomeA.id &&
    died.reward && died.reward.green > 0 && Array.isArray(died.drops),
    died ? `reward green=${died.reward.green} red=${died.reward.red} drops=${died.drops.length}` : 'không chết sau 12 phát');

  // B leave -> A thấy playerLeave
  mark = A.mark();
  B.close();
  const leave = await A.waitFor((m) => m.t === 'playerLeave' && m.id === welcomeB.id, 6000, mark);
  check('leave broadcast playerLeave', leave.id === welcomeB.id);

  // reconnect cùng deviceId: giữ currency/progress/vị trí, inventory đã bỏ item
  const lastPos = { x: foe.x, z: Math.min(foe.z + 4, 10) };
  A.close();
  await sleep(300);
  const A2 = new WsClient('A2');
  await A2.connect(port);
  A2.send({ t: 'join', deviceId: 'test-device-a', name: 'Alice', area: '1-1' });
  const welcomeA2 = await A2.waitFor((m) => m.t === 'welcome');
  const me2 = welcomeA2.players.find((p) => p.id === welcomeA2.id);
  check('reconnect giữ currency (10 + reward) + progress',
    welcomeA2.currency.green > 10 && welcomeA2.currency.red >= 1 &&
    welcomeA2.progress && Array.isArray(welcomeA2.progress.cleared),
    `currency=${JSON.stringify(welcomeA2.currency)}`);
  check('reconnect inventory không còn item đã thả',
    !welcomeA2.inventory.some((i) => i && i.uid === 'test-item-1'));
  check('reconnect giữ vị trí cũ trong phòng + vũ khí',
    me2 && Math.abs(me2.x - lastPos.x) < 3.5 && me2.weapon === 'pistol',
    me2 ? `(${me2.x.toFixed(2)},${me2.z.toFixed(2)})` : 'không thấy mình');
  A2.close();

  // file persistence
  await sleep(700); // chờ debounce ghi
  let saved = null;
  try { saved = JSON.parse(fs.readFileSync(dataFile, 'utf8')); } catch {}
  check('players.json đã ghi theo deviceId',
    !!saved && !!saved['test-device-a'] && !!saved['test-device-b'] &&
    saved['test-device-b'].inventory.some((i) => i.uid === 'test-item-1'),
    saved ? `devices=${Object.keys(saved).join(',')}` : 'không đọc được file');

  if (server.getErr()) console.log('Server stderr:', server.getErr().trim());
} catch (e) {
  fail++;
  console.log('FAIL  ngoại lệ:', e && e.message ? e.message : e);
  if (server && server.getErr()) console.log('Server stderr:', server.getErr().trim());
} finally {
  clearTimeout(watchdog);
  if (server) { try { server.child.kill('SIGTERM'); } catch {} }
  await sleep(200);
  try { fs.unlinkSync(dataFile); } catch {}
  console.log(`\nTổng: ${pass} PASS / ${fail} FAIL`);
  process.exit(fail === 0 ? 0 : 1);
}
