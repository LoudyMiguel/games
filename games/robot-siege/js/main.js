import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U } from './shading.js';
import { Level } from './level.js';
import { Robot, Debris, TYPES, clamp, damp, lerp, wrap } from './robots.js';
import { Arms, WEAPONS } from './arms.js';
import { Fx } from './fx.js';
import { Sound } from './audio.js';
import { Post, Mirror } from './post.js';
import { Input } from './input.js';

const $ = (s) => document.querySelector(s), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('robot-siege-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('robot-siege-' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
const COARSE = matchMedia('(pointer: coarse)').matches;
const Q = { low: { dpr: 1.35, msaa: 2, mirror: 0.3, every: 2, shadow: 1024, alive: 8, debris: 34 }, medium: { dpr: 1.4, msaa: 4, mirror: 0.4, every: 1, shadow: 2048, alive: 10, debris: 60 }, high: { dpr: 1.75, msaa: 4, mirror: 0.6, every: 1, shadow: 2048, alive: 12, debris: 90 } };
const cfg = Object.assign({ quality: 'auto', sound: 0.8, music: 0.5, sens: 1, auto: true }, store.get('settings', {}));

const PERKS = [
  { id: 'dmg', t: 'Hot rounds', d: '+20% weapon damage', max: 5 }, { id: 'rate', t: 'Light trigger', d: '+15% rate of fire', max: 4 }, { id: 'mag', t: 'Deep magazines', d: '+30% rounds before reloading', max: 3 },
  { id: 'load', t: 'Quick hands', d: 'Reload 25% faster', max: 3 }, { id: 'hp', t: 'Thicker vest', d: '+30 health, and heal up', max: 5 }, { id: 'shield', t: 'Shield coil', d: '+25 shield, recharges sooner', max: 4 },
  { id: 'speed', t: 'Light boots', d: 'Move 10% faster', max: 3 }, { id: 'head', t: 'Weak-point scanner', d: '+50% damage to heads', max: 3 }, { id: 'leech', t: 'Salvage', d: 'Every robot destroyed heals 3', max: 3 },
  { id: 'dash', t: 'Dash cell', d: 'Dash recharges 35% faster', max: 2 }, { id: 'arc', t: 'Arc rounds', d: 'Hits jump to a robot nearby', max: 3 }, { id: 'boom', t: 'Unstable cores', d: 'Destroyed robots explode', max: 2 },
];

class Game {
  constructor() {
    this.state = 'load'; this.sound = new Sound(); this.sound.vol = cfg.sound; this.sound.musicVol = cfg.music; this.time = 0;
    this.p = { pos: V(-3, 0, 9), vel: V(), yaw: 0, pitch: 0, ground: true };
    this.robots = []; this.bolts = []; this.picks = []; this.shake = 0; this.trauma = 0; this.combo = 1; this.comboT = 0; this.tier = cfg.quality === 'auto' ? (COARSE ? 'low' : (navigator.hardwareConcurrency || 4) >= 8 ? 'high' : 'medium') : cfg.quality; this.q = Q[this.tier]; this.scale = 1;
  }
  async load() {
    const steps = 24; let n = 0; const tick = () => { n++; $('#bar i').style.width = `${Math.min(100, (n / steps) * 100)}%`; };
    const r = this.r = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false }); r.setPixelRatio(1); r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.setClearColor(0x04050a, 1); $('#view').appendChild(r.domElement);
    r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); $('#oops').hidden = false; });
    const TL = new THREE.TextureLoader(), an = Math.min(8, r.capabilities.getMaxAnisotropy()), A = { tex: {}, models: {}, image: (u) => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { tick(); ok(i); }; i.onerror = () => no(new Error(u)); i.src = u; }) };
    const T = ['floor_diff', 'floor_nor', 'floor_arm', 'wall_diff', 'wall_nor', 'wall_arm', 'rust_diff', 'rust_nor', 'metal_nor', 'metal_rough'].map(async (k) => { const t = await TL.loadAsync(`./assets/tex/${k}.webp`); t.anisotropy = an; if (k.endsWith('diff')) t.colorSpace = THREE.SRGBColorSpace; A.tex[k] = t; tick(); });
    const GL = new GLTFLoader(), Ms = ['barrel', 'crate', 'barrier', 'pistol'].map(async (k) => {
      const g = await GL.loadAsync(`./assets/models/${k}.glb`); g.scene.updateMatrixWorld(true); const gs = []; let mat; g.scene.traverse((o) => { if (o.isMesh) { const c = o.geometry.clone().applyMatrix4(o.matrixWorld); for (const a of Object.keys(c.attributes)) if (!['position', 'normal', 'uv'].includes(a)) c.deleteAttribute(a); gs.push(c); mat = o.material; } });
      for (const q of ['map', 'normalMap', 'roughnessMap']) if (mat[q]) mat[q].anisotropy = an; A.models[k] = { geometry: gs.length > 1 ? mergeGeometries(gs) : gs[0], material: mat }; tick(); });
    await Promise.all([...T, ...Ms]);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(74, 1, 0.06, 90); this.cam.rotation.order = 'YXZ';
    this.level = await new Level().load(A, tick); tick(); this.scene.add(this.level.group); this.level.sun.shadow.mapSize.set(this.q.shadow, this.q.shadow);
    this.fx = new Fx(this.scene, this.level, this.tier === 'low'); this.debris = new Debris(this.scene, this.level, this.q.debris); tick();
    this.arms = new Arms(A, this.level.probes, this.cam); this.mirror = new Mirror(this.level); this.post = new Post(r, this.scene, this.cam, this.arms.pass, this.q.msaa); tick(); await wait();
    this.reflections(); tick(); await wait();
    this.input = new Input(r.domElement, this); this.bind(); this.resize(); addEventListener('resize', () => this.resize());
    // one of everything on screen once, so nothing stutters later
    this.cam.position.set(0, 1.6, 9); this.cam.rotation.set(0, 0, 0); const warm = ['grunt', 'elite', 'runner', 'heavy', 'drone', 'boss'].map((k, i) => { const b = new Robot(k); b.spawn(this.level.gates[0], 1); b.pos.set(-5 + i * 2, k === 'drone' ? 2 : 0, 2); this.scene.add(b.root); b.animate(0.016, 0, this.level.probes); return b; });
    this.debris.burst(warm[0], V(), 0, this.level.probes); this.fx.explode(V(0, 1, 4), 1); this.fx.update(0.016, 600); this.fx.flush(); this.arms.guns.pistol.visible = this.arms.guns.rifle.visible = this.arms.guns.shotgun.visible = this.arms.guns.cannon.visible = true; this.arms.flash.visible = true;
    r.shadowMap.needsUpdate = true; r.compile(this.scene, this.cam); r.compile(this.arms.scene, this.arms.camera); this.post.render(0.016); tick();
    for (const k in this.arms.guns) this.arms.guns[k].visible = false; warm.forEach((b) => b.release()); this.debris.clear(); this.fx.clear();
    this.last = performance.now(); this.menu(); r.setAnimationLoop((t) => this.tick(t)); $('#load').classList.add('gone');
  }
  // what shiny things reflect: a real picture of the hall
  reflections() {
    const rt = new THREE.WebGLCubeRenderTarget(COARSE ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), c = new THREE.CubeCamera(0.1, 80, rt); c.position.set(0, 2.4, 1); this.level.beam.visible = false; this.r.shadowMap.needsUpdate = true; c.update(this.r, this.scene); this.level.beam.visible = true;
    const g = new THREE.PMREMGenerator(this.r), e = g.fromCubemap(rt.texture); this.scene.environment = this.arms.scene.environment = e.texture; g.dispose(); rt.dispose();
  }
  resize() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.scale; this.w = Math.round(w * d); this.h = Math.round(h * d); this.r.setSize(this.w, this.h, false); this.post.size(this.w, this.h); this.mirror.size(this.w * this.q.mirror, this.h * this.q.mirror);
    const a = w / h; this.cam.aspect = a; this.fov = a < 1 ? 82 : a > 2 ? 62 : 70; this.cam.fov = this.fov; this.cam.updateProjectionMatrix();
  }

  // ================================================================ screens
  bind() {
    const on = this.input.on; on.jump = () => { this.jumpBuf = 0.14; }; on.dash = () => this.dash(); on.reload = () => this.reload(); on.pause = () => (this.state === 'play' ? this.pause() : this.state === 'pause' ? this.resume() : 0);
    on.next = (_, d = 1) => { if (this.state !== 'play') return; const l = this.owned; this.equip(l[(l.indexOf(this.weapon) + d + l.length) % l.length]); }; ['pistol', 'rifle', 'shotgun', 'cannon'].forEach((k, i) => { on['w' + i] = () => this.state === 'play' && this.owned.includes(k) && this.equip(k); });
    on.mute = () => { cfg.sound = cfg.sound ? 0 : 0.8; this.sound.set(cfg.sound, cfg.music); store.set('settings', cfg); };
    $('#play').onclick = () => { this.sound.start(); this.start(); }; $('#resume').onclick = () => this.resume(); $('#again').onclick = () => { this.sound.start(); this.start(); }; $('#quit').onclick = $('#home').onclick = () => this.menu(); $('#hpause').onclick = () => this.pause();
    document.querySelectorAll('[data-open]').forEach((b) => { b.onclick = () => { $('#set').hidden = false; }; }); $('#setok').onclick = () => { $('#set').hidden = true; };
    const S = [['#s-sound', 'sound'], ['#s-music', 'music'], ['#s-sens', 'sens']]; for (const [s, k] of S) { const e = $(s); e.value = cfg[k]; e.oninput = () => { cfg[k] = +e.value; this.sound.set(cfg.sound, cfg.music); store.set('settings', cfg); }; }
    const a = $('#s-auto'); a.checked = cfg.auto; a.onchange = () => { cfg.auto = a.checked; store.set('settings', cfg); }; const q = $('#s-quality'); q.value = cfg.quality; q.onchange = () => { cfg.quality = q.value; store.set('settings', cfg); $('#s-note').hidden = false; };
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.state === 'play') this.pause(); });
  }
  show(id) { for (const s of ['#menu', '#pause', '#over', '#cards']) $(s).hidden = s !== id; document.body.dataset.state = this.state; }
  menu() {
    this.state = 'menu'; this.input?.unlock(); this.clear(); this.show('#menu'); const b = store.get('best', null); $('#best').textContent = b ? `Best: ${b.score.toLocaleString('en')} points, wave ${b.wave}` : 'Hold the factory against wave after wave of robots.';
    [['grunt', -4.4, -1.8, 0.5], ['elite', -6.6, -3.6, 0.7], ['heavy', -8.6, -1.2, 0.95], ['drone', -5.2, -4.4, 0.6]].forEach(([k, x, z, y]) => { const r = Robot.get(k); r.spawn(this.level.gates[0], 1); r.pos.set(x, k === 'drone' ? 2.6 : 0, z); r.yaw = y; r.state = 'pose'; this.scene.add(r.root); this.robots.push(r); });
  }
  clear() { for (const r of this.robots) r.release(); this.robots.length = 0; this.bolts.length = 0; for (const p of this.picks) this.scene.remove(p.m); this.picks.length = 0; this.debris.clear(); this.fx.clear(); for (const g of this.level.gates) { g.want = 0; } this.resetBarrels(); }
  resetBarrels() { const o = new THREE.Object3D(); for (const b of this.level.booms) { if (!b.keep) { b.keep = new THREE.Matrix4(); this.level.boomMesh.getMatrixAt(b.i, b.keep); } b.alive = true; b.hp = 30; b.fuse = 0; this.level.boomMesh.setMatrixAt(b.i, b.keep); } this.level.boomMesh.instanceMatrix.needsUpdate = true; void o; }
  start() {
    this.clear(); Object.assign(this.p, { yaw: 0, pitch: 0, hp: 100, max: 100, shield: 50, smax: 50, sT: 0, dashT: 0, inv: 0, ground: true, bob: 0, land: 0, alive: true }); this.p.pos.set(0, 0, 7.4); this.p.vel.set(0, 0, 0);
    this.perk = {}; this.owned = ['pistol', 'rifle']; this.ammo = {}; for (const k in WEAPONS) this.ammo[k] = { mag: WEAPONS[k].mag, res: WEAPONS[k].reserve }; this.weapon = 'rifle'; this.cool = 0; this.rel = 0; this.bloomK = 0;
    this.score = 0; this.kills = 0; this.heads = 0; this.shots = 0; this.hits = 0; this.wave = 0; this.queue = []; this.combo = 1; this.comboT = 0; this.hurtK = 0; this.state = 'play'; this.show(null); this.input.lock(); this.nextWave();
  }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.input.unlock(); this.show('#pause'); }
  resume() { this.state = this.after || 'play'; this.show(null); this.sound.start(); this.input.lock(); this.last = performance.now(); }
  over() {
    this.state = 'over'; this.input.unlock(); const b = store.get('best', { score: 0, wave: 0 }), rec = this.score > b.score; if (rec) store.set('best', { score: this.score, wave: this.wave });
    $('#o-title').textContent = rec ? 'New best score' : 'The hall is lost'; $('#o-score').textContent = this.score.toLocaleString('en'); $('#o-stats').textContent = `Wave ${this.wave} · ${this.kills} robots destroyed · ${this.shots ? Math.round((this.hits / this.shots) * 100) : 0}% accuracy · ${this.heads} head shots`; this.show('#over');
  }

  // ================================================================ waves
  nextWave() {
    const w = ++this.wave, l = [], add = (k, n) => { for (let i = 0; i < n; i++) l.push(k); }; const boss = w % 5 === 0;
    if (boss) { add('grunt', 3 + (w / 5) * 2); add('drone', 2 + w / 5); if (w > 5) add('elite', w / 5 + 1); } else { add('grunt', Math.min(9, 3 + Math.ceil(w * 0.8))); if (w >= 2) add('runner', Math.min(8, Math.floor(w * 0.9))); if (w >= 3) add('drone', Math.min(6, Math.floor(w / 1.7))); if (w >= 4) add('elite', Math.min(8, Math.floor((w - 1) / 2.2))); if (w >= 4) add('heavy', Math.min(4, Math.floor(w / 4))); }
    for (let i = l.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [l[i], l[j]] = [l[j], l[i]]; } if (boss) l.unshift('boss');
    this.queue = l; this.total = l.length; this.spawnT = 2.6; this.maxAlive = Math.min(this.q.alive, 3 + w); this.hpk = 1 + (w - 1) * 0.07; this.resetBarrels(); this.sound.horn();
    const got = w === 2 ? 'shotgun' : w === 4 ? 'cannon' : null; this.banner(boss ? 'Colossus' : `Wave ${w}`, got ? `New weapon: ${WEAPONS[got].name}` : boss ? 'Something heavy is coming' : `${l.length} robots`); if (got) { this.owned.push(got); setTimeout(() => this.state === 'play' && this.equip(got), 900); }
    this.p.hp = Math.min(this.p.max, this.p.hp + 25);
  }
  banner(a, b) { const e = $('#banner'); e.firstElementChild.textContent = a; e.lastElementChild.textContent = b; e.classList.remove('show'); void e.offsetWidth; e.classList.add('show'); }
  spawner(dt) {
    this.spawnT -= dt; const alive = this.robots.filter((r) => !r.dead).length;
    if (this.queue.length && this.spawnT <= 0 && alive < this.maxAlive) {
      const G = this.level.gates.filter((g) => Math.hypot(g.x - this.p.pos.x, g.z - this.p.pos.z) > 9), g = this.queue[0] === 'boss' ? G.reduce((a, b) => (Math.hypot(a.x - this.p.pos.x, a.z - this.p.pos.z) > Math.hypot(b.x - this.p.pos.x, b.z - this.p.pos.z) ? a : b)) : G[(Math.random() * G.length) | 0];
      const n = this.queue[0] === 'boss' ? 1 : Math.min(this.queue.length, 1 + ((Math.random() * 2.4) | 0), this.maxAlive - alive); for (let i = 0; i < n; i++) { const r = Robot.get(this.queue.shift()); r.spawn(g, this.hpk); if (r.t.boss) r.max = r.hp = r.t.hp * (0.7 + this.wave * 0.06); this.scene.add(r.root); this.robots.push(r); r.wait = 0.55 + i * 0.7; }
      if (g.want === 0) this.sound.gate(this.pan(g)); g.want = 1; g.hold = 2.2 + n * 0.8; this.spawnT = Math.max(0.9, 3.4 - this.wave * 0.16);
    }
    for (const g of this.level.gates) if (g.want) { g.hold -= dt; if (g.hold <= 0 && !this.robots.some((r) => r.gate === g && r.state === 'enter' && !r.dead)) g.want = 0; }
    if (!this.queue.length && !alive && this.state === 'play') { this.endT = (this.endT || 0) + dt; if (this.endT > 1.5) { this.endT = 0; this.cards(); } } else this.endT = 0;
  }
  cards() {
    this.state = 'cards'; this.input.unlock(); this.score += this.wave * 250; const pool = PERKS.filter((p) => (this.perk[p.id] || 0) < p.max).sort(() => Math.random() - 0.5).slice(0, 3); const el = $('#picks'); el.textContent = '';
    pool.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; const t = document.createElement('strong'), d = document.createElement('span'), n = document.createElement('small'); t.textContent = p.t; d.textContent = p.d; const have = this.perk[p.id] || 0; n.textContent = have ? `Level ${have + 1}` : 'New'; b.append(t, d, n); b.onclick = () => this.take(p); el.append(b); if (!i && !this.input.touch) setTimeout(() => b.focus(), 50); });
    $('#c-title').textContent = `Wave ${this.wave} cleared`; this.show('#cards'); this.sound.pick(1);
  }
  take(p) { if (this.state !== 'cards') return; this.perk[p.id] = (this.perk[p.id] || 0) + 1; const P = this.p; if (p.id === 'hp') { P.max += 30; P.hp = P.max; } if (p.id === 'shield') { P.smax += 25; P.shield = P.smax; } this.sound.pick(3); this.state = 'play'; this.show(null); this.input.lock(); this.last = performance.now(); this.nextWave(); }

  // ================================================================ player
  lv(k) { return this.perk?.[k] || 0; }
  magOf(k) { return Math.round(WEAPONS[k].mag * (1 + this.lv('mag') * 0.3)); }
  equip(k) { if (k === this.weapon) return; this.weapon = k; this.rel = 0; this.cool = 0.28; this.sound.reload(true); }
  reload() { const w = WEAPONS[this.weapon], a = this.ammo[this.weapon]; if (this.state !== 'play' || this.rel > 0 || a.mag >= this.magOf(this.weapon) || a.res <= 0) return; this.rel = this.relMax = w.reload * 0.75 ** this.lv('load'); this.sound.reload(); }
  dash() { const P = this.p; if (this.state !== 'play' || P.dashT > 0 || !P.alive) return; P.dashT = 1.7 * 0.65 ** this.lv('dash'); let x = this.mv?.x || 0, y = this.mv?.y || 0; if (Math.hypot(x, y) < 0.2) { x = 0; y = 1; } const s = Math.sin(P.yaw), c = Math.cos(P.yaw), l = Math.hypot(x, y); P.dx = (x * c - y * s) / l; P.dz = (-x * s - y * c) / l; P.dash = 0.17; P.inv = Math.max(P.inv, 0.24); this.sound.dash(); this.fovK = 1; }
  hurt(n, from) {
    const P = this.p; if (!P.alive || P.inv > 0 || this.state !== 'play') return; P.sT = Math.max(1.6, 3.6 - this.lv('shield') * 0.6); const s = Math.min(P.shield, n); P.shield -= s; P.hp -= n - s; this.hurtK = Math.min(1, this.hurtK + 0.18 + n * 0.022); this.trauma = Math.min(1, this.trauma + n * 0.018); this.sound.hurt(); if (navigator.vibrate) try { navigator.vibrate(18); } catch { /* not allowed */ }
    if (from) { const a = Math.atan2(from.x - P.pos.x, from.z - P.pos.z); this.dirs = (this.dirs || []).filter((d) => d.t > 0).slice(-3); this.dirs.push({ a, t: 1.1 }); }
    if (P.hp <= 0) { P.hp = 0; P.alive = false; this.slow = 1.5; this.sound.explode(0); setTimeout(() => { if (!this.p.alive && this.state === 'play') this.over(); }, 1500); }
  }
  player(dt, I) {
    const P = this.p, L = this.level, w = WEAPONS[this.weapon], a = this.ammo[this.weapon]; this.mv = I;
    const zoom = lerp(1, w.zoom, this.arms.ads), sens = cfg.sens * zoom; if (P.alive) { P.yaw -= I.lx * 0.0021 * sens; P.pitch = clamp(P.pitch - I.ly * 0.0021 * sens, -1.35, 1.35); }
    const s = Math.sin(P.yaw), c = Math.cos(P.yaw), sp = (I.aim ? 3.6 : 5.7) * (1 + this.lv('speed') * 0.1) * (P.alive ? 1 : 0); let tx = (I.x * c - I.y * s) * sp, tz = (-I.x * s - I.y * c) * sp; const k = P.ground ? 13 : 3.6;
    P.vel.x = damp(P.vel.x, tx, k, dt); P.vel.z = damp(P.vel.z, tz, k, dt); P.dashT = Math.max(0, P.dashT - dt); P.inv = Math.max(0, P.inv - dt); if (P.dash > 0) { P.dash -= dt; P.vel.x = P.dx * 19; P.vel.z = P.dz * 19; if (P.dash <= 0) { P.vel.x *= 0.35; P.vel.z *= 0.35; } }
    this.jumpBuf = (this.jumpBuf || 0) - dt; P.coyote = P.ground ? 0.1 : (P.coyote || 0) - dt; if (this.jumpBuf > 0 && P.coyote > 0 && P.alive) { P.vel.y = 5.6; P.ground = false; P.coyote = 0; this.jumpBuf = 0; }
    const step = P.ground ? 0.42 : 0.12, g = L.move(P.pos, P.vel.x * dt, P.vel.z * dt, 0.34, 1.7, step); P.vel.y -= 15.5 * dt; const was = P.pos.y; P.pos.y += P.vel.y * dt;
    if (P.vel.y > 0) for (const b of L.playerSolids) if (b.a[1] >= was + 1.68 && P.pos.y + 1.7 > b.a[1] && P.pos.x + 0.3 > b.a[0] && P.pos.x - 0.3 < b.b[0] && P.pos.z + 0.3 > b.a[2] && P.pos.z - 0.3 < b.b[2]) { P.pos.y = b.a[1] - 1.7; P.vel.y = 0; }
    if (P.pos.y <= g || (P.ground && P.vel.y <= 0 && P.pos.y - g < 0.45)) { if (!P.ground && P.vel.y < -3) { P.land = Math.min(0.2, -P.vel.y * 0.02); this.sound.step(true); } P.up = (P.up || 0) + (P.pos.y - g); P.pos.y = g; P.vel.y = 0; P.ground = true; } else P.ground = false;
    P.up = damp(P.up || 0, 0, 14, dt); P.land = damp(P.land, 0, 9, dt); const v = Math.hypot(P.vel.x, P.vel.z); if (P.ground && v > 1) { P.bob += v * dt; if (P.bob > 2.3) { P.bob -= 2.3; this.sound.step(v > 4); } }
    P.sT -= dt; if (P.sT <= 0 && P.shield < P.smax && P.alive) P.shield = Math.min(P.smax, P.shield + dt * (22 + this.lv('shield') * 8));
    // ---- weapon
    this.cool -= dt; this.bloomK = Math.max(0, this.bloomK - dt * 3.2);
    if (this.rel > 0) { this.rel -= dt; if (this.rel <= 0) { const n = Math.min(this.magOf(this.weapon) - a.mag, a.res); a.mag += n; a.res -= n; } }
    let fire = I.fire; if (this.input.touch && P.alive) fire = this.assist(dt, I) || fire; if (!fire) this.held = false;
    if (fire && P.alive && this.cool <= 0 && this.rel <= 0 && this.arms.show > 0.75 && this.arms.cur === this.weapon) { if (a.mag > 0) { if (w.auto || !this.held || this.input.touch) { this.shoot(w, a); this.held = true; } } else if (!this.held || w.auto) { if (a.res > 0) this.reload(); else { this.sound.dry(); this.cool = 0.3; const alt = this.owned.find((q) => this.ammo[q].mag + this.ammo[q].res > 0 && q !== 'pistol') || 'pistol'; if (this.input.touch || a.res <= 0) this.equip(alt); } this.held = true; } }
    if (a.mag === 0 && a.res > 0 && this.rel <= 0 && this.cool < -0.25) this.reload();
  }
  // phones: ease the view onto the robot nearest the crosshair and fire when lined up
  assist(dt, I) {
    const f = _a.set(0, 0, -1).applyQuaternion(this.cam.quaternion), o = this.cam.position; let best = null, ba = I.fire ? 0.36 : 0.13;
    for (const r of this.robots) { if (r.dead || r.state === 'enter' && r.wait > 0) continue; r.chest(_b); const d = _c.copy(_b).sub(o), l = d.length(); if (l > 42) continue; d.divideScalar(l); const a = Math.acos(clamp(d.dot(f), -1, 1)), s = a - Math.min(0.1, r.t.r / l); if (s < ba && this.level.sees(o, _b, true)) { ba = s; best = { d: d.clone(), a, w: (r.t.r * 0.8) / l }; } }
    if (!best) return false; const P = this.p, yaw = Math.atan2(-best.d.x, -best.d.z), pit = Math.asin(best.d.y), k = 1 - Math.exp(-dt * (I.fire ? 8 : 3.2)); P.yaw += wrap(yaw - P.yaw) * k; P.pitch += (pit - P.pitch) * k; return cfg.auto && best.a < best.w + 0.012;
  }
  shoot(w, a) {
    const P = this.p, A = this.arms, o = this.cam.position; a.mag--; this.shots++; this.cool = 60 / (w.rpm * (1 + this.lv('rate') * 0.15)); const plasma = this.weapon === 'cannon'; A.fired(w, plasma); this.sound.shot(this.weapon); this.trauma = Math.min(1, this.trauma + w.kick * 0.035);
    A.muzzle(_m); this.fx.flash(_m.clone().addScaledVector(_a.set(0, 0, -1).applyQuaternion(this.cam.quaternion), 0.5), plasma); const f = V(0, 0, -1).applyQuaternion(this.cam.quaternion), R = V(1, 0, 0).applyQuaternion(this.cam.quaternion), up = V().crossVectors(R, f);
    if (plasma) { this.bolts.push({ mine: true, p: _m.clone(), v: this.aimPoint(o, f, 60).sub(_m).normalize().multiplyScalar(34), t: 0, dmg: w.dmg * this.dmg(), r: 0.24 }); } else {
      const mv = Math.hypot(P.vel.x, P.vel.z) / 6, sp = w.spread * (1 + mv * 0.8 + this.bloomK * 1.6 + (P.ground ? 0 : 0.8)) * lerp(1, 0.4, A.ads); this.bloomK = Math.min(1, this.bloomK + (w.auto ? 0.13 : 0.3)); let any = false;
      for (let i = 0; i < w.pellets; i++) { const q = Math.random() * 6.283, z = Math.sqrt(Math.random()) * sp, d = f.clone().addScaledVector(R, Math.cos(q) * z).addScaledVector(up, Math.sin(q) * z).normalize(); if (this.bullet(o, d, w, _m)) any = true; } if (any) this.hits++; }
    P.pitch = Math.min(1.35, P.pitch + w.recoil * lerp(1, 0.6, A.ads)); P.yaw += (Math.random() - 0.5) * w.recoil * 0.7;
  }
  dmg() { return 1 + this.lv('dmg') * 0.2; }
  aimPoint(o, d, max) { const h = this.trace(o, d, max); return V().copy(o).addScaledVector(d, h.t); }
  trace(o, d, max) {
    const n = V(); let t = this.level.ray(o.x, o.y, o.z, d.x, d.y, d.z, max, true, n), hit = null, kind = t < max ? 'wall' : null;
    if (d.y < 0) { const q = -o.y / d.y; if (q < t && q > 0) { t = q; kind = 'wall'; n.set(0, 1, 0); } }
    for (const r of this.robots) { if (r.dead) continue; const rr = r.t.r, y0 = r.t.fly ? r.pos.y - 0.3 : r.pos.y, y1 = r.t.fly ? r.pos.y + 0.32 : r.pos.y + r.t.h; const x = o.x - r.pos.x, z = o.z - r.pos.z, A = d.x * d.x + d.z * d.z, B = x * d.x + z * d.z, C = x * x + z * z - rr * rr, D = B * B - A * C; if (D < 0 || A < 1e-8) continue; const s = (-B - Math.sqrt(D)) / A, q = s > 0 ? s : C < 0 ? 0.01 : -1; if (q < 0 || q > t) continue; const y = o.y + d.y * q; if (y < y0 || y > y1) continue; if (!r.t.fly && y > r.pos.y + r.t.h * 0.86) { const lat = Math.sqrt(Math.max(0, x * x + z * z - (B * B) / A)); if (lat > rr * 0.62) continue; } t = q; hit = r; kind = 'robot'; }
    for (const b of this.level.booms) { if (!b.alive) continue; const x = o.x - b.x, z = o.z - b.z, A = d.x * d.x + d.z * d.z, B = x * d.x + z * d.z, D = B * B - A * (x * x + z * z - 0.1); if (D < 0) continue; const q = (-B - Math.sqrt(D)) / A; if (q > 0 && q < t && o.y + d.y * q < 0.93 && o.y + d.y * q > 0) { t = q; hit = b; kind = 'barrel'; } }
    return { t, hit, kind, n };
  }
  bullet(o, d, w, from) {
    const h = this.trace(o, d, 80), e = V().copy(o).addScaledVector(d, h.t); if (Math.random() < (w.pellets > 1 ? 0.5 : 0.8)) this.fx.tracer(from, e);
    if (h.kind === 'wall') { this.fx.impact(e, h.n, w.pellets > 1); return false; } if (h.kind === 'barrel') { this.fx.sparks(e, null, 5, 4); this.barrel(h.hit, 34); return true; }
    if (h.kind === 'robot') { const head = h.hit.hit(e.x, e.y, e.z), fall = w.pellets > 1 ? clamp(1.35 - h.t * 0.045, 0.25, 1.1) : 1; this.fx.sparks(e, _c.copy(d).negate(), head ? 7 : 4, 4.5, head ? [6, 4, 2] : [4, 2.6, 1.2]); this.damage(h.hit, w.dmg * this.dmg() * fall * (head ? 1.9 + this.lv('head') * 0.5 : 1), d, head, e); return true; } return false;
  }
  damage(r, n, d, head, at) {
    if (r.dead) return; r.hp -= n; r.u.uHit.value = 0.16; r.flinch = Math.min(1, r.flinch + (n / r.max) * 2.4); if (r.t.hp < 200) r.pos.addScaledVector(_c.set(d.x, 0, d.z), Math.min(0.1, n * 0.0016)); this.mark = { t: 0.16, kill: r.hp <= 0, head }; this.sound.ping(r.hp <= 0, head);
    if (this.lv('arc') && at && !this.arcing) { this.arcing = true; let left = this.lv('arc'); for (const q of this.robots) { if (!left || q === r || q.dead) continue; if (q.pos.distanceTo(r.pos) < 5) { left--; q.chest(_b); for (let i = 0, a = at.clone(); i < 4; i++) { const b = at.clone().lerp(_b, (i + 1) / 4); if (i < 3) b.add(_c.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.5)); this.fx.tracer(a, b, [1, 4, 6]); a = b; } this.damage(q, n * 0.35, d, false, null); } } this.arcing = false; }
    if (r.hp <= 0) this.kill(r, d, head);
  }
  kill(r, d, head) {
    r.dead = true; this.kills++; if (head) this.heads++; this.combo = Math.min(9, this.combo + (this.comboT > 0 ? 1 : 0)); this.comboT = 4; const pts = Math.round(r.t.score * this.combo * (head ? 1.5 : 1)); this.score += pts; this.pop(`+${pts}`, this.combo > 1 ? `x${this.combo}` : '');
    const big = r.t.scale > 1.2 || r.t.boss, c = r.chest(V()); this.debris.burst(r, d, big ? 2.5 : 4.5, this.level.probes, (p, h) => this.sound.clank(p.distanceTo(this.p.pos) + 10 / h)); this.fx.explode(c, r.t.boss ? 2.8 : big ? 1.6 : 0.85, false); this.sound.explode(c.distanceTo(this.p.pos) + (big ? 0 : 7)); this.trauma = Math.min(1, this.trauma + (big ? 0.4 : 0.1));
    if (this.lv('boom')) this.blast(c, 2.4 + this.lv('boom') * 0.7, 26 + this.lv('boom') * 22, true); if (this.lv('leech') && this.p.alive) this.p.hp = Math.min(this.p.max, this.p.hp + 3 * this.lv('leech'));
    r.release(); this.robots.splice(this.robots.indexOf(r), 1); const u = Math.random(); if (r.t.boss) { for (let i = 0; i < 5; i++) this.drop(i % 2 ? 'ammo' : 'med', r.pos.x + (Math.random() - 0.5) * 3, r.pos.z + (Math.random() - 0.5) * 3); } else if (u < 0.17 || (this.p.hp < 45 && u < 0.32)) this.drop('med', r.pos.x, r.pos.z); else if (u < 0.52) this.drop('ammo', r.pos.x, r.pos.z);
  }
  blast(c, R, dmg, mine) {
    for (const r of [...this.robots]) { if (r.dead) continue; r.chest(_b); const d = _b.distanceTo(c); if (d < R + r.t.r) this.damage(r, dmg * clamp(1.15 - d / (R + r.t.r), 0.25, 1), _d.copy(_b).sub(c).normalize().clone(), false, null); }
    for (const b of this.level.booms) if (b.alive && Math.hypot(b.x - c.x, b.z - c.z) < R) { b.fuse = b.fuse || 0.08 + Math.random() * 0.14; }
    if (!mine) { const d = Math.hypot(this.p.pos.x - c.x, this.p.pos.y + 0.9 - c.y, this.p.pos.z - c.z); if (d < R) this.hurt(44 * (1 - d / R), c); }
  }
  barrel(b, n) { b.hp -= n; if (b.hp <= 0 && !b.fuse) b.fuse = 0.01; }
  barrels(dt) { for (const b of this.level.booms) { if (!b.alive || !b.fuse) continue; b.fuse -= dt; if (b.fuse > 0) continue; b.alive = false; b.fuse = 0; this.level.boomMesh.setMatrixAt(b.i, _m4.makeScale(0, 0, 0)); this.level.boomMesh.instanceMatrix.needsUpdate = true; const c = V(b.x, 0.6, b.z); this.fx.explode(c, 2.1); this.sound.explode(c.distanceTo(this.p.pos)); this.trauma = Math.min(1, this.trauma + 0.55 * clamp(1.3 - c.distanceTo(this.p.pos) / 16, 0, 1)); this.blast(c, 4.4, 175, false); } }

  // ================================================================ pick-ups
  drop(k, x, z) {
    const L = this.level; if (!L.free(x, z)) return; const g = this.pg ||= { med: new THREE.BoxGeometry(0.34, 0.2, 0.24), ammo: new THREE.BoxGeometry(0.36, 0.17, 0.2) }, M = this.pm ||= { med: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.5, 0.6) }), ammo: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.1, 0.25) }), shell: new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.4, metalness: 0.7 }) };
    const m = new THREE.Group(), a = new THREE.Mesh(g[k], M.shell), b = new THREE.Mesh(g[k], M[k]); b.scale.set(1.03, 0.22, 1.04); m.add(a, b); m.position.set(clamp(x, -L.hx + 0.6, L.hx - 0.6), 0.5, clamp(z, -L.hz + 0.6, L.hz - 0.6)); this.scene.add(m); this.picks.push({ k, m, t: 0 }); if (this.picks.length > 14) { this.scene.remove(this.picks.shift().m); }
  }
  pickups(dt) {
    for (let i = this.picks.length - 1; i >= 0; i--) { const q = this.picks[i], P = this.p; q.t += dt; q.m.rotation.y += dt * 1.6; const d = Math.hypot(q.m.position.x - P.pos.x, q.m.position.z - P.pos.z, (q.m.position.y - P.pos.y) * 0.4); q.m.position.y = 0.5 + Math.sin(q.t * 2.4) * 0.06; const c = q.k === 'med' ? [0.12, 0.75, 0.3] : [0.85, 0.5, 0.12]; this.fx.sprite(0, q.m.position.x, 0.5, q.m.position.z, 1.1, ...c, 0.5);
      if (d < 2.4 && P.alive) { q.m.position.x = damp(q.m.position.x, P.pos.x, 9, dt); q.m.position.z = damp(q.m.position.z, P.pos.z, 9, dt); }
      if (d < 0.75 && P.alive) { if (q.k === 'med') { P.hp = Math.min(P.max, P.hp + 25); this.pop('+25 health', ''); } else { for (const k of this.owned) { const w = WEAPONS[k]; if (w.max) this.ammo[k].res = Math.min(w.max, this.ammo[k].res + Math.ceil(w.mag * (k === 'rifle' ? 1.5 : k === 'cannon' ? 0.5 : 1))); } this.pop('Ammo', ''); } this.sound.pick(); this.scene.remove(q.m); this.picks.splice(i, 1); } else if (q.t > 28) { this.scene.remove(q.m); this.picks.splice(i, 1); } }
  }

  // ================================================================ robots
  think(r, dt) {
    const t = r.t, P = this.p, L = this.level, dx = P.pos.x - r.pos.x, dz = P.pos.z - r.pos.z, dist = Math.hypot(dx, dz) || 0.01; let vx = 0, vz = 0, face = Math.atan2(dx, dz); r.aiming = false; r.reverse = false;
    if (r.state === 'pose') { r.pitch = 0; r.aiming = r.type !== 'runner'; r.animate(dt, 0, L.probes); return; }
    if (r.state === 'enter') { r.wait -= dt; if (r.wait <= 0 && r.gate.open > 0.7) { const gx = r.gate.in.x - r.pos.x, gz = r.gate.in.z - r.pos.z, l = Math.hypot(gx, gz); if (l < 0.7) r.state = 'fight'; vx = (gx / l) * t.speed; vz = (gz / l) * t.speed; face = r.gate.yaw; } else face = r.gate.yaw; } else {
      r.see = (r.see || 0) - dt; if (r.see <= 0) { r.see = 0.18 + Math.random() * 0.12; r.los = L.sees(r.chest(_a), _b.set(P.pos.x, P.pos.y + 1.45, P.pos.z)); if (r.los) r.seen = 1.2; } r.seen -= dt; const inSight = r.los && P.alive;
      r.strafeT -= dt; if (r.strafeT <= 0) { r.strafe = Math.random() < 0.6 ? -r.strafe : r.strafe; r.strafeT = 1 + Math.random() * 2.2; }
      const nx = dx / dist, nz = dz / dist;
      if (t.fly) { const a = this.time * 0.35 * r.strafe + r.hover, wx = P.pos.x + Math.sin(a) * 8 - r.pos.x, wz = P.pos.z + Math.cos(a) * 8 - r.pos.z, l = Math.hypot(wx, wz) || 1, k = Math.min(1, l / 3); vx = (wx / l) * t.speed * k; vz = (wz / l) * t.speed * k; const hi = L.ground({ x: r.pos.x, y: 9, z: r.pos.z }, 0.8, 0) + 0.9, want = Math.max(t.fly + Math.sin(this.time * 0.7 + r.hover) * 0.6, hi, P.pos.y + 1.7); r.pos.y = damp(r.pos.y, Math.min(want, 6.6), 1.8, dt); }
      else if (t.melee) { if (dist > 1.75 || Math.abs(P.pos.y - r.pos.y) > 1.6) { const f = L.steer(r.pos.x, r.pos.z, _f); if (f < 6 && r.los && dist > 0.8) { _f.x = nx; _f.z = nz; } const wob = Math.sin(this.time * 3 + r.hover) * (dist > 6 ? 0.45 : 0); vx = (_f.x - _f.z * wob) * t.speed; vz = (_f.z + _f.x * wob) * t.speed; if (Math.hypot(vx, vz) > 0.1) face = Math.atan2(vx, vz); if (f === 0 && P.pos.y > 1.2) { vx = vz = 0; } } r.cool -= dt; if (r.wind > 0) { vx *= 0.2; vz *= 0.2; r.wind -= dt * 4; if (r.wind <= 0) { r.wind = 0; r.swing = 1; if (dist < 2.3 && Math.abs(P.pos.y - r.pos.y) < 1.5 && P.alive) this.hurt(t.dmg * (1 + this.wave * 0.03), r.pos); } } else if (dist < 1.95 && r.cool <= 0 && P.alive && Math.abs(P.pos.y - r.pos.y) < 1.6) { r.wind = 1; r.cool = 1.05; } }
      else { r.aiming = r.seen > 0; let go = 0; const far = this.few ? Math.min(t.far, t.near + 2) : t.far; if (!inSight || dist > far) { L.steer(r.pos.x, r.pos.z, _f); vx = _f.x * t.speed; vz = _f.z * t.speed; if (!r.aiming && (vx || vz)) face = Math.atan2(vx, vz); } else { go = dist < t.near ? -0.75 : dist > (t.near + far) / 2 ? 0.45 : 0; const st = r.burst > 0 ? 0.25 : 0.62; vx = (nx * go - nz * r.strafe * st) * t.speed; vz = (nz * go + nx * r.strafe * st) * t.speed; r.reverse = go < 0; } }
      if (!t.melee) this.gunner(r, dt, dist, inSight);
      for (const o of this.robots) { if (o === r || o.dead || !!o.t.fly !== !!t.fly) continue; const ox = r.pos.x - o.pos.x, oz = r.pos.z - o.pos.z, m = t.r + o.t.r + 0.35, d2 = ox * ox + oz * oz; if (d2 < m * m && d2 > 1e-4) { const d = Math.sqrt(d2), f = ((m - d) / m) * 5; vx += (ox / d) * f; vz += (oz / d) * f; } }
    }
    const sl = 1 - Math.min(0.75, r.flinch); r.vel.x = damp(r.vel.x, vx * sl, 7, dt); r.vel.z = damp(r.vel.z, vz * sl, 7, dt); const nx = r.pos.x + r.vel.x * dt, nz = r.pos.z + r.vel.z * dt;
    if (r.state === 'enter') { r.pos.x = nx; r.pos.z = nz; } else if (t.fly) { r.pos.x = clamp(nx, -L.hx + 0.8, L.hx - 0.8); r.pos.z = clamp(nz, -L.hz + 0.8, L.hz - 0.8); } else { if (L.free(nx, r.pos.z)) r.pos.x = nx; else { r.vel.x *= 0.3; r.strafe *= Math.random() < 0.05 ? -1 : 1; } if (L.free(r.pos.x, nz)) r.pos.z = nz; else r.vel.z *= 0.3; if (!L.free(r.pos.x, r.pos.z)) { L.steer(r.pos.x, r.pos.z, _f); r.pos.x -= Math.sign(r.pos.x) * dt; r.pos.z -= Math.sign(r.pos.z) * dt * 0.4; } }
    if (r.state === 'fight' && !t.fly) { // bodies take up room: nobody walks through a wall or through you
      const wx = L.hx - t.r, wz = L.hz - t.r; r.pos.x = clamp(r.pos.x, -wx, wx); r.pos.z = clamp(r.pos.z, -wz, wz);
      let ox = r.pos.x - P.pos.x, oz = r.pos.z - P.pos.z; const m = t.r + 0.5, d = Math.hypot(ox, oz) || 0.01;
      if (P.alive && d < m && P.pos.y < r.pos.y + t.h * 0.85) { ox /= d; oz /= d; const k = m - d, x = r.pos.x + ox * k, z = r.pos.z + oz * k; if (L.free(x, z) && Math.abs(x) < wx && Math.abs(z) < wz) { r.pos.x = x; r.pos.z = z; } else L.move(P.pos, -ox * Math.min(k, dt * 5), -oz * Math.min(k, dt * 5), 0.34, 1.7, 0.42); }
    }
    r.yaw += wrap(face - r.yaw) * (1 - Math.exp(-dt * (t.boss ? 3.5 : 7))); const cy = t.fly ? r.pos.y : r.pos.y + t.h * 0.68; r.pitch = clamp(Math.atan2(cy - (P.pos.y + 1.25), dist), -0.8, 0.8); r.animate(dt, Math.hypot(r.vel.x, r.vel.z), L.probes);
    if (r.hp < r.max * 0.35 && Math.random() < dt * 7) { r.chest(_a); this.fx.smoke(_a, 1, 0.3, 0.05, 1.1); if (Math.random() < 0.4) this.fx.sparks(_a, null, 2, 3); }
  }
  gunner(r, dt, dist, sight) {
    const t = r.t; r.cool -= dt; if (r.burst <= 0) { if (sight && r.cool <= 0 && dist < t.far + 8 && Math.abs(wrap(Math.atan2(this.p.pos.x - r.pos.x, this.p.pos.z - r.pos.z) - r.yaw)) < 0.35) { r.burst = t.burst; r.burstT = 0.32; r.u.uPower.value = 2.2; if (t.boss && Math.random() < 0.45) { r.burst = 0; r.cool = 2.4; this.rockets(r); } } return; }
    r.u.uPower.value = damp(r.u.uPower.value, 1, 4, dt); r.burstT -= dt; if (r.burstT > 0) return; r.burstT = t.gap; r.burst--; if (r.burst <= 0) r.cool = (lerp(t.cool[0], t.cool[1], Math.random())) * Math.max(0.6, 1 - this.wave * 0.02); const o = r.muzzle(V()), P = this.p, sp = (t.spread || 0.022) + 0.012, tt = dist / t.bolt, e = _b.set(P.pos.x + P.vel.x * tt * 0.45, P.pos.y + 1.15, P.pos.z + P.vel.z * tt * 0.45).sub(o).normalize(); e.x += (Math.random() - 0.5) * sp * 2; e.y += (Math.random() - 0.5) * sp * 1.4; e.z += (Math.random() - 0.5) * sp * 2;
    const c = r.t.eye.map((q) => q * 1.35 + 0.08); this.bolts.push({ p: o, v: e.normalize().multiplyScalar(t.bolt).clone(), t: 0, dmg: t.dmg * (1 + this.wave * 0.03), c, from: r.pos }); r.kick = 1; this.fx.add({ k: 'gl', p: o.clone(), t: 0, l: 0.08, s: 0.55, c }); this.sound.laser(dist, this.pan(r.pos));
  }
  rockets(r) { for (let i = 0; i < 6; i++) setTimeout(() => { if (r.dead || this.state !== 'play') return; const o = r.chest(V()); o.y += 0.9; o.x += (i % 2 ? 0.4 : -0.4) * Math.cos(r.yaw); this.bolts.push({ p: o, v: V((Math.random() - 0.5) * 6, 6.5, (Math.random() - 0.5) * 6), t: 0, dmg: 20, home: true, c: [3, 0.9, 0.2], from: r.pos }); this.sound.laser(6, this.pan(r.pos)); }, i * 130); }
  shotsFly(dt) {
    const P = this.p, L = this.level;
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i]; b.t += dt; if (b.home) { const k = clamp((b.t - 0.35) * 1.6, 0, 1); _a.set(P.pos.x, P.pos.y + 0.9, P.pos.z).sub(b.p).normalize().multiplyScalar(13); b.v.lerp(_a, 1 - Math.exp(-dt * 3 * k)); if (Math.random() < dt * 40) this.fx.smoke(b.p, 1, 0.14, 0.12, 0.2); } const sp = b.v.length(), st = sp * dt, d = _a.copy(b.v).divideScalar(sp || 1); let gone = b.t > 5, at = null;
      if (b.mine) { const h = this.trace(b.p, d, st + 0.2); if (h.kind) { gone = true; at = V().copy(b.p).addScaledVector(d, Math.max(0, h.t - 0.1)); } } else { const wall = L.ray(b.p.x, b.p.y, b.p.z, d.x, d.y, d.z, st, false); if (wall < st || b.p.y + d.y * st < 0.02) { gone = true; at = V().copy(b.p).addScaledVector(d, Math.min(wall, st)); if (!b.home) this.fx.sparks(at, null, 3, 3, b.c); }
        if (P.alive) { const x = b.p.x - P.pos.x, z = b.p.z - P.pos.z, y = clamp(b.p.y, P.pos.y + 0.2, P.pos.y + 1.65), tt = clamp(-(x * d.x + z * d.z + (b.p.y - y) * d.y), 0, st), cx = x + d.x * tt, cz = z + d.z * tt, cy = b.p.y + d.y * tt - clamp(b.p.y + d.y * tt, P.pos.y + 0.2, P.pos.y + 1.65); if (cx * cx + cz * cz + cy * cy < (b.home ? 0.5 : 0.17)) { gone = true; at = b.p.clone(); if (!b.home) this.hurt(b.dmg, b.from); } } }
      if (gone) { this.bolts.splice(i, 1); if (at && b.mine) { this.fx.explode(at, 1.7, true); this.sound.explode(at.distanceTo(P.pos)); this.trauma = Math.min(1, this.trauma + 0.2); const n = this.kills, h0 = this.robots.length; this.blast(at, WEAPONS.cannon.blast, b.dmg, true); if (this.kills > n || h0) this.hits++; } else if (at && b.home) { this.fx.explode(at, 1.1); this.sound.explode(at.distanceTo(P.pos) + 3); const q = Math.hypot(P.pos.x - at.x, P.pos.y + 0.9 - at.y, P.pos.z - at.z); if (q < 2.3) this.hurt(b.dmg * (1.1 - q / 2.6), at); } continue; }
      b.p.addScaledVector(d, st); if (b.mine) { this.fx.sprite(4, b.p.x, b.p.y, b.p.z, 1.15, 0.5, 2.8, 4.2, 1); this.fx.streak(_c.copy(b.p).addScaledVector(d, -1.4), b.p, 0.5, 2.6, 4, 0.09); } else { const s = b.home ? 0.6 : 0.42; this.fx.sprite(4, b.p.x, b.p.y, b.p.z, s, ...b.c, 1); this.fx.streak(_c.copy(b.p).addScaledVector(d, b.home ? -0.4 : -0.75), b.p, ...b.c, 0.04); }
    }
  }
  pan(o) { const a = Math.atan2(o.x - this.p.pos.x, o.z - this.p.pos.z) - this.p.yaw; return clamp(-Math.sin(a) * -0.8, -0.8, 0.8); }

  // ================================================================ frame
  tick(now) {
    const raw = clamp((now - this.last) / 1000, 0, 0.25); this.last = now; this.adapt(raw); if (this.state === 'pause' && !this.dirty) return; this.step(Math.min(raw, 0.05)); this.draw(raw);
  }
  adapt(raw) { this.ema = this.ema ? this.ema * 0.95 + raw * 0.05 : raw; this.at = (this.at || 0) + raw; if (this.at < 2.2 || document.hidden || this.fixed) return; this.at = 0; const s = this.scale; if (this.ema > 1 / 48 && s > 0.55) this.scale = Math.max(0.55, s - 0.1); else if (this.ema < 1 / 57 && s < 1) this.scale = Math.min(1, s + 0.05); if (s !== this.scale) this.resize(); }
  step(dt) {
    if (this.slow > 0) { this.slow -= dt; dt *= 0.3; } this.time += dt; U.time.value = this.time; const L = this.level, P = this.p, C = this.cam; L.update(dt); const playing = this.state === 'play';
    if (playing) {
      const I = this.input.axes(dt); this.player(dt, I); this.I = I; this.flowT = (this.flowT || 0) - dt; if (this.flowT <= 0) { this.flowT = 0.2; L.updateFlow(P.pos.x, P.pos.z); } this.spawner(dt); this.few = !this.queue.length && this.robots.length < 4; for (const r of [...this.robots]) if (!r.dead) this.think(r, dt); this.shotsFly(dt); this.barrels(dt); this.pickups(dt); this.comboT -= dt; if (this.comboT <= 0) this.combo = 1;
    } else if (this.state === 'menu') for (const r of this.robots) { r.t && this.think(r, dt); }
    this.debris.update(dt); this.fx.update(dt, this.h);
    // ---- camera
    this.trauma = Math.max(0, this.trauma - dt * 1.5); const k = this.trauma ** 2, T = this.time * 31; this.hurtK = Math.max(0, (this.hurtK || 0) - dt * 2.2);
    if (this.state === 'menu') { const a = Math.sin(this.time * 0.07) * 0.22 + 0.45, port = C.aspect < 1; C.position.set(-6 + Math.sin(a) * (port ? 8.6 : 6.8), 1.35, -2.6 + Math.cos(a) * (port ? 8.6 : 6.8)); C.lookAt(-6.2 + (port ? 0 : -1.5), port ? 0.6 : 1.7, -2.6); C.fov = this.fov * 0.86; C.updateProjectionMatrix(); } else {
      this.deadK = damp(this.deadK || 0, P.alive ? 0 : 1, 4, dt); const v = Math.hypot(P.vel.x, P.vel.z), b = P.ground ? Math.min(1, v / 5) : 0, ph = ((P.bob || 0) / 2.3) * Math.PI; C.position.set(P.pos.x, P.pos.y + 1.62 + (P.up || 0) - (P.land || 0) - Math.abs(Math.sin(ph)) * 0.035 * b - this.deadK * 1.15, P.pos.z);
      C.rotation.set(P.pitch + k * 0.05 * Math.sin(T), P.yaw + k * 0.045 * Math.sin(T * 1.3 + 2), k * 0.05 * Math.sin(T * 0.9 + 4) + this.deadK * 0.7 - (this.I?.x || 0) * 0.008); this.fovK = damp(this.fovK || 0, 0, 7, dt); const f = this.fov * lerp(1, WEAPONS[this.weapon || 'rifle'].zoom, this.arms.ads) + this.fovK * 9; if (Math.abs(f - C.fov) > 0.02) { C.fov = f; C.updateProjectionMatrix(); } }
    C.updateMatrixWorld();
    if (this.state !== 'menu') { const o = C.position, h = 9 - o.y, d = U.sunDir.value, sx = o.x + (d.x / d.y) * h, sz = o.z + (d.z / d.y) * h; const inSun = Math.abs(sx) < 11 && Math.abs(sz) < 6.5 && L.ray(o.x, o.y, o.z, d.x, d.y, d.z, 40) >= 40; const a = this.ammo?.[this.weapon]; this.arms.update(dt, { sunDir: d, inSun, weapon: this.weapon || 'rifle', yaw: P.yaw, pitch: P.pitch, ads: this.I?.aim && P.alive, grounded: P.ground, speed: Math.hypot(P.vel.x, P.vel.z), reload: this.rel > 0 ? this.rel / this.relMax : 0, side: this.I?.x || 0, time: this.time, vy: P.vel.y, empty: a && a.mag === 0 }); }
    const near = this.robots.length; this.sound.tick(this.state === 'play' ? clamp(0.25 + near * 0.09 + (this.robots.some((r) => r.t.boss) ? 0.4 : 0), 0, 1) : this.state === 'menu' ? 0.1 : 0.15);
    if (playing || this.state === 'over') this.hud(dt);
  }
  draw(raw) {
    const r = this.r, q = this.q; this.frame = (this.frame || 0) + 1; this.fx.flush(); this.arms.pass.enabled = this.state !== 'menu' && this.p.alive !== false; if (q.every === 1 || this.frame % 2 === 0) r.shadowMap.needsUpdate = true;
    const R = this.level.refl; if (this.frame % q.every === 0 || !R.on.value) { R.on.value = 0; this.mirror.render(r, this.scene, this.cam, [this.level.floor, this.fx.marks, this.fx.dust]); R.on.value = 1; }
    const f = this.post.fin.uniforms; f.uT.value = this.time % 100; f.uHurt.value = this.hurtK || 0; const P = this.p; f.uLow.value = damp(f.uLow.value, this.state !== 'menu' && P.max ? clamp(1 - P.hp / 35, 0, 1) : 0, 5, raw); this.post.render(raw);
  }

  // ================================================================ on-screen information
  pop(a, b) { const e = document.createElement('span'); e.textContent = a; if (b) { const i = document.createElement('b'); i.textContent = b; e.append(' ', i); } const l = $('#feed'); l.prepend(e); while (l.children.length > 4) l.lastChild.remove(); setTimeout(() => e.remove(), 1400); }
  hud(dt) {
    const P = this.p, a = this.ammo[this.weapon], set = (id, v) => { const e = (this.el ||= {})[id] ||= $(id); if (e._v !== v) { e._v = v; e.textContent = v; } }, bar = (id, v) => { const e = (this.el ||= {})[id] ||= $(id); const q = Math.round(v * 200) / 2; if (e._v !== q) { e._v = q; e.style.transform = `scaleX(${q / 100})`; } };
    bar('#hp i', P.hp / P.max); bar('#sh i', P.shield / P.smax); set('#hpn', Math.ceil(P.hp)); set('#mag', a.mag); set('#res', a.res === Infinity ? '∞' : a.res); set('#wname', this.rel > 0 ? 'Reloading' : WEAPONS[this.weapon].name); set('#score', this.score.toLocaleString('en')); set('#combo', this.combo > 1 ? `x${this.combo}` : ''); const left = this.queue.length + this.robots.length; set('#wavet', `Wave ${this.wave}`); set('#left', left ? `${left} left` : 'Clear'); document.body.classList.toggle('lowammo', a.mag <= this.magOf(this.weapon) * 0.25); bar('#dash i', 1 - P.dashT / (1.7 * 0.65 ** this.lv('dash')));
    const B = this.robots.find((r) => r.t.boss), be = $('#boss'); if (be.hidden === !!B) be.hidden = !B; if (B) bar('#boss i', B.hp / B.max);
    const x = $('#cross'); x.style.setProperty('--g', `${(5 + (WEAPONS[this.weapon].spread * 260 + this.bloomK * 9 + Math.hypot(P.vel.x, P.vel.z) * 0.9) * (1 - this.arms.ads * 0.7)).toFixed(1)}px`); x.style.opacity = 1 - this.arms.ads * (this.weapon === 'cannon' ? 0 : 0.75);
    if (this.mark) { this.mark.t -= dt; const h = $('#hit'); h.className = this.mark.t > 0 ? `on${this.mark.kill ? ' kill' : ''}${this.mark.head ? ' head' : ''}` : ''; if (this.mark.t <= 0) this.mark = null; }
    // where damage came from, and who is outside the view
    const D = $('#dirs'); while (D.children.length < 8) { const i = document.createElement('i'); D.append(i); } let n = 0; for (const d of this.dirs || []) { d.t -= dt; if (d.t > 0 && n < 4) { const e = D.children[n++]; e.className = 'hurt'; e.style.opacity = Math.min(1, d.t * 1.6); e.style.transform = `rotate(${(Math.PI - (d.a - P.yaw)) * -1 + Math.PI * 2}rad)`; e.style.transform = `rotate(${-(wrap(d.a - P.yaw - Math.PI))}rad)`; } }
    const lim = Math.atan(Math.tan((this.cam.fov * Math.PI) / 360) * this.cam.aspect); const off = this.robots.filter((r) => !r.dead && r.state === 'fight').map((r) => ({ a: wrap(Math.atan2(r.pos.x - P.pos.x, r.pos.z - P.pos.z) - P.yaw - Math.PI), d: r.pos.distanceTo(P.pos) })).filter((o) => Math.abs(o.a) > lim * 0.95).sort((p, q) => p.d - q.d).slice(0, 4); for (const o of off) { const e = D.children[n++]; if (!e) break; e.className = 'near'; e.style.opacity = clamp(1.2 - o.d / 26, 0.25, 0.9); e.style.transform = `rotate(${-o.a}rad)`; } for (; n < 8; n++) if (D.children[n].className) D.children[n].className = '';
  }
}
const wait = () => new Promise((r) => setTimeout(r, 0)), _a = V(), _b = V(), _c = V(), _d = V(), _m = V(), _f = { x: 0, z: 0 }, _m4 = new THREE.Matrix4();
const game = window.game = new Game();
game.load().catch((e) => { console.error(e); $('#load p').textContent = 'The game could not start. It needs a browser with WebGL 2, such as a current Chrome, Safari, Edge or Firefox.'; $('#bar').hidden = true; });
