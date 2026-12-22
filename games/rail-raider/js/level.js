import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CARS, LEN, PITCH } from './train.js';
import { U, V, clamp, lerp, rng, std, smooth } from './core.js';

// The endless train: which cars come next, and what is bolted, parked or waiting on them.
const HL = LEN / 2;
export const SOLID = { vent: [0.55, 0.5, 0.58], ac: [1.27, 0.64, 0.53], pipes: [1.4, 0.46, 0.38], cargo: [0.56, 0.62, 1.17] }; // half width, half length, height
const BEAM = [1.1, 1.62], LOW = 0.42, HIGH = 1.24;

// Three stretches of desert. `at` counts cars from the start of the stretch.
export const STAGES = [
  { name: 'Dune line', text: 'Run for the engine', cars: 26, kinds: [0, 1], types: ['box', 'cont', 'metro', 'box', 'cont', 'tank'], mix: { grunt: 1 }, sky: { dust: 0, fog: 0.0016, sun: 1, sand: 1 }, boss: ['heavy'], end: 'Gunship ahead',
    on: [{ at: 1, tip: 'steer' }, { at: 3, tip: 'jump' }, { at: 5, gun: 'rattler' }, { at: 7, flock: 3 }, { at: 11, gun: 'breaker' }, { at: 12, tip: 'slide' }, { at: 14, drones: 2 }, { at: 17, flock: 4 }, { at: 19, hp: 1 }, { at: 21, gantry: 1 }, { at: 23, drones: 3 }] },
  { name: 'Red canyon', text: 'They know you are here', cars: 30, kinds: [2, 3, 4, 5, 4, 5], types: ['box', 'cont', 'metro', 'gond', 'cont', 'tank', 'box'], mix: { grunt: 0.55, elite: 0.3, runner: 0.6 }, sky: { dust: 0.06, fog: 0.0019, sun: 0.95, sand: 1.2 }, boss: ['heavy', 'drone', 'drone'], end: 'Two more escorts',
    on: [{ at: 1, gun: 'coil' }, { at: 3, flock: 5 }, { at: 6, gantry: 1 }, { at: 9, drones: 3 }, { at: 11, hp: 1 }, { at: 13, flock: 4 }, { at: 15, gun: 'thumper' }, { at: 17, gantry: 2 }, { at: 19, drones: 4 }, { at: 22, hp: 1 }, { at: 24, flock: 6 }, { at: 27, gun: 'rattler' }] },
  { name: 'The sandstorm', text: 'Something big is moving in the dust', cars: 30, kinds: [0, 1, 2, 3], types: ['box', 'cont', 'gond', 'metro', 'cont', 'box'], mix: { grunt: 0.3, elite: 0.65, runner: 0.7 }, sky: { dust: 0.62, fog: 0.0046, sun: 0.5, sand: 2.6 }, boss: null,
    on: [{ at: 1, gun: 'thumper' }, { at: 2, drones: 4 }, { at: 5, flock: 6 }, { at: 8, gun: 'coil' }, { at: 10, gantry: 2 }, { at: 12, hp: 1 }, { at: 13, flock: 7 }, { at: 16, drones: 5 }, { at: 19, gun: 'breaker' }, { at: 20, gantry: 1 }, { at: 21, flock: 5 }, { at: 24, hp: 1 }, { at: 26, gun: 'rattler' }, { at: 28, gun: 'thumper' }] },
];
// ways to furnish a roof. local z runs from +7 (you arrive) to -7 (you leave)
const LAY = {
  easy: [(p) => p('vent', p.s * 0.75, 1), (p) => p('ac', 0, 0.5), (p) => p('pipes', 0, 0.5), (p) => { p('vent', -0.75, 2.4); p('vent', 0.75, -3); }, (p) => p('cargo', p.s * 0.8, 0)],
  mid: [(p) => p('beam', 0, 0), (p) => p('low', 0, 0.5), (p) => { p('cargo', p.s * 0.8, 1); p('vent', -p.s * 0.75, -3.4); }, (p) => { p('pipes', 0, 3); p('beam', 0, -3.6); }, (p) => p('high', 0, 0), (p) => { p('cargo', -0.8, 0); p('cargo', 0.8, 0); }],
  hard: [(p) => { p('low', 0, 3); p('high', 0, -3.4); }, (p) => { p('ac', 0, 3); p('beam', 0, -3.6); }, (p) => { p('high', 0, 3); p('low', 0, -3.2); }, (p) => { p('cargo', -0.8, 2.4); p('cargo', 0.8, 2.4); p('pipes', 0, -3.4); }, (p) => { p('beam', 0, 3); p('ac', 0, -3); }],
};
export class Level {
  constructor(game, models) {
    this.g = game; this.R = rng(1); this.cars = []; this.things = []; this.coins = []; this.barrels = []; this.picks = [];
    const S = game.scene, gold = std({ color: 0xffb53a, roughness: 0.24, metalness: 1, emissive: 0x4a2400 }, null, 'gold'), cg = mergeGeometries([new THREE.CylinderGeometry(0.16, 0.16, 0.03, 24).rotateX(Math.PI / 2), new THREE.TorusGeometry(0.155, 0.021, 7, 26), new THREE.CylinderGeometry(0.07, 0.07, 0.044, 4).rotateX(Math.PI / 2)]); this.coinM = new THREE.InstancedMesh(cg, gold, 120); this.coinM.frustumCulled = false; this.coinM.castShadow = true; this.coinM.count = 0; S.add(this.coinM);
    const bm = models.barrel, m = bm.material; bm.geometry.computeBoundingBox(); const bb = bm.geometry.boundingBox; this.bScale = 0.95 / (bb.max.y - bb.min.y); this.bOff = -bb.min.y * this.bScale; this.barM = new THREE.InstancedMesh(bm.geometry, std({ map: m.map, normalMap: m.normalMap, roughness: 0.5, metalness: 0.35, color: new THREE.Color(4.2, 0.62, 0.26), emissive: 0x2c0500, defines: { RR_TRAIN: 1 } }, null, 'bar'), 24); this.barM.frustumCulled = false; this.barM.castShadow = this.barM.receiveShadow = true; this.barM.count = 0; S.add(this.barM); this.o = new THREE.Object3D();
  }
  reset(seed, calm) { this.R = rng(seed); this.cars.length = this.things.length = this.coins.length = this.barrels.length = this.picks.length = 0; this.n = 0; this.filled = 1; this.calm = calm; this.stage = null; this.base = 0; this.hold = this.boss = this.calmEnd = false; this.loco = null; this.last = null; this.lay = null; this.end = 1e9; this.gants = [{}, {}, {}]; this.archT = calm ? 1e9 : 30; this.arch = [0, 0]; for (const a of [...this.g.world.arches, ...this.g.world.gantries]) a.visible = false; this.grow(0); }
  begin(k) { this.stage = STAGES[k]; this.k = k; this.base = this.filled; this.hold = false; this.onI = 0; this.bag = []; }
  type() { if (this.calm) return ['box', 'cont', 'metro', 'cont', 'box'][this.n % 5]; const s = this.boss ? ['box', 'cont', 'metro'] : (this.stage || STAGES[0]).types; let t; do t = s[(this.R() * s.length) | 0]; while (t === this.last && (t === 'tank' || t === 'gond' || this.R() < 0.7)); return (this.last = this.n < 2 ? 'box' : t); }
  grow(z) { while (-this.n * PITCH > z - 345 && this.n < this.end) { const type = this.type(), C = CARS[type]; this.cars.push({ i: this.n, type, z: -this.n * PITCH, paint: C.paint[(this.R() * C.paint.length) | 0], hw: C.hw, y: C.y }); this.n++; } }
  car(z) { const i = Math.round(-z / PITCH), c = this.cars[i - (this.cars[0]?.i ?? 0)]; return c; }
  ground(x, z) { const c = this.car(z); return !c || Math.abs(z - c.z) > HL || Math.abs(x) > 1.52 ? -99 : c.y; }
  widthAt(z) { return this.car(z)?.hw ?? 1.2; }
  // the surface under a pair of boots: roof, or the top of something solid
  under(x, y, z) { let g = this.ground(x, z); for (const t of this.near(z, 1.2)) { const s = SOLID[t.k]; if (s && Math.abs(x - t.x) < s[0] + 0.12 && Math.abs(z - t.z) < s[1] + 0.1 && y > t.y + s[2] - 0.22) g = Math.max(g, t.y + s[2]); } return g; }
  near(z, r) { const o = this._n ||= []; o.length = 0; for (const t of this.things) if (Math.abs(t.z - z) < r) o.push(t); return o; }
  // ---------------------------------------------------------------- filling a car
  put(c, k, x, lz) { const z = c.z + lz; if (k === 'low' || k === 'high') { const t = { k: 'posts', x: 0, y: c.y, z, laser: k === 'low' ? LOW : HIGH, ph: this.R() * 9 }; this.things.push(t); return t; } const t = { k, x, y: c.y, z, ry: k === 'cargo' ? (this.R() - 0.5) * 0.12 : 0 }; this.things.push(t); return t; }
  line(c, x0, x1, z0, z1, n, up = 0, y = null) { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0.5; this.coins.push({ x: lerp(x0, x1, t), y: (y ?? c.y) + 0.62 + up * Math.sin(t * Math.PI), z: c.z + lerp(z0, z1, t) }); } }
  fill(c) {
    if (this.calm) { if (c.i % 3 === 1) this.put(c, 'ac', 0, -1); if (c.i % 3 === 2) this.put(c, 'vent', 0.7, 2); return; }
    const R = this.R, g = this.g, a = c.i - this.base, narrow = c.type === 'tank' || c.type === 'gond', s = R() < 0.5 ? -1 : 1, w = c.hw - 0.3; if (!this.stage || a < 0) { if (c.i > 1) this.line(c, 0, 0, 4, -4, 5); return; }
    const S = this.stage, hard = clamp(a / S.cars) * 0.5 + this.k * 0.32 + (g.loop || 0) * 0.3; if (a >= S.cars) this.hold = true; const hold = this.hold || this.boss;
    // things to jump, slide and dodge
    let used = false; if (!narrow && a > 1 && R() < (hold ? 0.3 : 0.86)) { const pool = hold || a < 6 && this.k === 0 ? LAY.easy : R() < hard * 0.7 ? LAY.hard : R() < 0.35 + hard ? LAY.mid : LAY.easy; if (!this.bag?.length || this.bag.pool !== pool) { this.bag = pool.slice().sort(() => R() - 0.5); this.bag.pool = pool; } const L = this.bag.pop(); const p = (k, x, z) => { const t = this.put(c, k, clamp(x, -w, w), z); used = true; if (k === 'ac' || k === 'pipes' || k === 'low') { if (R() < 0.6) this.line(c, 0, 0, z + 2, z - 2, 5, 1.1); } else if (k === 'beam' || k === 'high') { if (R() < 0.6) this.line(c, 0, 0, z + 2, z - 2, 4, -0.25); } else if (R() < 0.5) this.line(c, -Math.sign(x) * 0.7, -Math.sign(x) * 0.7, z + 2, z - 2, 4); return t; }; p.s = s; if (a === 3 && this.k === 0) p('pipes', 0, 0.5); else if (a === 12 && this.k === 0) p('beam', 0, 0); else L(p); }
    if (!used && R() < 0.75) this.line(c, s * w * 0.7, -s * w * 0.7, 4.5, -4.5, 7);
    // who is waiting
    if (!hold && a > 3) { const n = R() < 0.42 + hard * 0.3 ? (R() < hard * 0.55 ? 2 : 1) : 0; for (let i = 0; i < n; i++) { const M = S.mix, tot = Object.values(M).reduce((p, q) => p + q, 0); let q = R() * tot, k = 'grunt'; for (const m in M) { q -= M[m]; if (q <= 0) { k = m; break; } } const lz = -5.6 + i * 1.2, x = clamp(n > 1 ? (i ? 0.75 : -0.75) : (R() - 0.5) * 1.6, -w, w); g.foes.add(k, x, c.y, c.z + lz, { group: 'roof' }); if (k === 'runner' && R() < 0.6) g.foes.add('runner', -x * 0.8 || 0.6, c.y, c.z + lz - 1.3, { group: 'roof' }); }
      if (!narrow && n && R() < 0.34) this.barrels.push({ x: (R() < 0.5 ? -1 : 1) * Math.min(w, 0.95), y: c.y, z: c.z - 4.4 + R(), hp: 20 }); }
    for (const e of S.on) if (e.at === a) { if (e.gun) this.picks.push({ k: 'gun', gun: e.gun, x: 0, y: c.y, z: c.z + (used ? 5.6 : 0) }); if (e.hp) this.picks.push({ k: 'hp', x: s * w * 0.6, y: c.y, z: c.z + 5.4 }); if (e.flock || e.drones || e.gantry || e.tip) (this.cue ||= []).push({ ...e, z: c.z + 6 }); }
    if (hold && c.i % 4 === 0) this.picks.push({ k: R() < 0.5 ? 'hp' : 'ammo', x: s * w * 0.6, y: c.y, z: c.z + 1 });
  }
  finish(z) { // the last cars, then the engine
    const i = Math.round(-z / PITCH) + 5; this.end = i + 1; this.boss = false; this.calmEnd = true; const f = this.cars[0].i; this.cars.length = Math.min(this.cars.length, i + 1 - f); const c = this.cars[i - f]; Object.assign(c, { type: 'loco', paint: CARS.loco.paint[0], hw: CARS.loco.hw, y: CARS.loco.y, z: -i * PITCH }); this.n = i + 1; this.loco = c; const lim = z - 14; for (const k of ['things', 'coins', 'barrels', 'picks']) this[k] = this[k].filter((t) => t.z > lim); for (const q of this.cars) if (q.z < lim && q !== c) this.line(q, 0, 0, 5, -5, 9, 0); this.filled = 1e9; }
  // ---------------------------------------------------------------- every moment
  update(dt, H, train) {
    const g = this.g; this.grow(H.z); while (this.filled < this.n && -this.filled * PITCH > H.z - 112) { const c = this.cars[this.filled - this.cars[0].i]; this.filled++; if (c) this.fill(c); } while (this.cars.length && this.cars[0].z > H.z + 40) this.cars.shift(); const cut = (L) => { let n = 0; for (const t of L) if (!t.gone && t.z < H.z + 9) L[n++] = t; L.length = n; }; cut(this.things); cut(this.coins); cut(this.barrels); cut(this.picks);
    if (this.cue?.length && H.z < this.cue[0].z) { const e = this.cue.shift(); if (e.flock) g.flock(e.flock, 'air'); if (e.drones) g.drones(e.drones); if (e.tip) g.teach(e.tip); if (e.gantry) for (let i = 0; i < e.gantry; i++) this.gantry(H, train, 300 + i * 260); }
    // what the train passes under
    const W = g.world, S = U.uShade.value; this.gants.forEach((q, i) => { const m = W.gantries[i], s = S[i]; if (!q.on) { m.visible = false; s.w = 0; return; } q.z += train * dt; m.position.set(0, 0, q.z); m.visible = true; const t = (H.z - q.z) / (train + g.speed); if (!q.said && t < 1.5 && t > 0) { q.said = true; g.tip('Slide!'); g.sound.warn(); } if (!q.done && q.z > H.z - 0.3) { q.done = true; if (q.z < H.z + 3) { if (H.y + g.p.tall > 1.34) g.hurt(24 * g.hardness, V(0, 1.6, H.z - 1), 'gantry'); else g.near(); } } if (q.z > H.z + 60) q.on = false; });
    this.archT -= dt; if (this.archT <= 0 && this.k === 1) { this.archT = 9 + this.R() * 9; const i = this.arch.findIndex((a) => !a); if (i >= 0) this.arch[i] = H.z - 620; } W.arches.forEach((m, i) => { let z = this.arch[i]; if (!z) { m.visible = false; return; } z += train * dt; this.arch[i] = z > H.z + 80 ? 0 : z; m.visible = true; m.position.set(i ? 1.5 : -1.5, -8.5, z); m.rotation.y = i ? 0.12 : -0.1; if (z > H.z - 200) { const s = S[2]; if (!this.gants[2].on) s.set(z, 6.5, 9, 0.92); } });
    if (!this.gants[2].on && !this.arch.some((z) => z && z > H.z - 200)) S[2].w = 0; this.gants.forEach((q, i) => { if (q.on) S[i].set(q.z, 0.35, 1.7, q.z > H.z - 160 ? 0.85 : 0); });
  }
  gantry(H, train, far) { // choose a moment when nothing else asks for a jump
    const v = this.g.speed, q = this.gants.find((k) => !k.on); if (!q) return; for (let k = 0; k < 40; k++) { const z = H.z - far - k * 9, t = (H.z - z) / (train + v), at = H.z - v * t, c = this.car(at); if (!c || Math.abs(at - c.z) > HL - 2.6) continue; if (this.things.some((o) => Math.abs(o.z - at) < 5.2)) continue; Object.assign(q, { on: true, z, said: false, done: false }); return; } }
  draw(time, camZ, H) {
    const o = this.o; let n = 0; for (const c of this.coins) { if (c.z < camZ - 95 || n >= 120) continue; o.position.set(c.x, c.y + Math.sin(time * 3 + c.z) * 0.04, c.z); o.rotation.set(0, time * 3.4 + c.z * 0.35, 0); o.scale.setScalar(c.s ?? 1); o.updateMatrix(); this.coinM.setMatrixAt(n++, o.matrix); } this.coinM.count = n; this.coinM.instanceMatrix.needsUpdate = true;
    n = 0; for (const b of this.barrels) { if (n >= 24) break; o.position.set(b.x, b.y + this.bOff, b.z); o.rotation.set(0, b.z, 0); o.scale.setScalar(this.bScale); o.updateMatrix(); this.barM.setMatrixAt(n++, o.matrix); } this.barM.count = n; this.barM.instanceMatrix.needsUpdate = true;
    const fx = this.g.fx, a = _a, b = _b; for (const t of this.things) if (t.laser && t.z > H.z - 85 && t.z < H.z + 3) { const y = t.y + t.laser, f = 0.8 + 0.2 * Math.sin(time * 40 + t.ph); for (const [q, w] of [[0, 0.035], [0.1, 0.02], [-0.1, 0.02]]) { a.set(-1.4, y + q, t.z); b.set(1.4, y + q, t.z); fx.streak(a, b, 6 * f, 0.25, 0.06, w); fx.streak(b, a, 6 * f, 0.25, 0.06, w); } if (t.z < H.z) for (const x of [-1.37, 1.37]) fx.sprite(0, x, y, t.z, 0.5, 2.2, 0.16, 0.04, 0.7); }
  }
}
const _a = V(), _b = V(); void smooth;
export { BEAM, LOW, HIGH };
