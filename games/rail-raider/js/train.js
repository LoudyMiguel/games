import * as THREE from 'three';
import { Kit, V, rng, trainMaterial, lerp, clamp } from './core.js';

// The train. The roofs are the ground of the game (y = 0); everything else hangs below.
export const LEN = 15, GAP = 1.75, PITCH = LEN + GAP, RAIL = -4.35;
const HALF = Math.PI / 2, low = (x, y) => lerp(0.3, 1, clamp((y - RAIL) / 3.4)), shade = { ao: low };

// a sheet of corrugated steel in the plane x = const (side) or y = const (roof)
function corrugated(len, h, depth, folds, top) {
  const n = folds * 4, pos = [], nor = [], idx = []; const prof = []; for (let i = 0; i <= folds; i++) { const p = len / folds, z = -len / 2 + i * p; if (i === folds) { prof.push([z, 0]); break; } prof.push([z, 0], [z + p * 0.28, 0], [z + p * 0.42, depth], [z + p * 0.86, depth]); }
  for (let i = 0; i < prof.length - 1; i++) { const [z0, d0] = prof[i], [z1, d1] = prof[i + 1], dz = z1 - z0, dd = d1 - d0, l = Math.hypot(dz, dd), b = pos.length / 3; for (const [z, d] of [[z0, d0], [z1, d1]]) for (const y of [-h / 2, h / 2]) { pos.push(d, y, z); nor.push(dz / l, 0, -dd / l); } idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } void n;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx.map((_, i, a) => a[i - (i % 3) + [0, 2, 1][i % 3]])); if (top) g.rotateZ(HALF); return g;
}
function bogie(k, z) {
  for (const s of [-1, 1]) { for (const d of [-0.95, 0.95]) { k.cyl('steel', 0.46, 0.14, s * 0.76, RAIL + 0.46, z + d, { rz: HALF, n: 18, ao: () => 0.5 }); k.cyl('dark', 0.52, 0.03, s * 0.69, RAIL + 0.46, z + d, { rz: HALF, n: 18, ao: () => 0.4 }); k.box('dark', 0.24, 0.26, 0.34, s * 1.0, RAIL + 0.46, z + d, { ao: () => 0.6 }); } k.box('dark', 0.12, 0.34, 2.5, s * 1.0, RAIL + 0.66, z, { ao: () => 0.55 }); for (const d of [-0.18, 0, 0.18]) k.cyl('steel', 0.075, 0.3, s * 1.03, RAIL + 0.52, z + d, { n: 8, ao: () => 0.6 }); }
  k.box('dark', 1.9, 0.24, 0.5, 0, RAIL + 0.72, z, { ao: () => 0.35 });
}
function under(k, w = 2.7) { k.box('dark', w, 0.28, LEN - 0.3, 0, -3.36, 0, shade); for (const s of [-1, 1]) { k.box('dark', 0.12, 0.34, LEN, s * w / 2, -3.3, 0, shade); k.box('dark', 0.5, 0.4, 0.3, 0, -3.42, s * (LEN / 2 + 0.1), shade); k.box('steel', 0.22, 0.2, GAP * 0.62, 0, -3.42, s * (LEN / 2 + GAP * 0.28), shade); } bogie(k, -4.9); bogie(k, 4.9); k.box('dark', 1.6, 0.5, 2.6, 0.1, -3.7, 0, shade); k.cyl('steel', 0.22, 2, -0.9, -3.72, 0.4, { rx: HALF, ao: low }); }
function ladder(k, x, z, y0, y1, s) { for (const d of [-0.2, 0.2]) k.cyl('yellow', 0.02, y1 - y0, x + d, (y0 + y1) / 2, z, { n: 6 }); for (let y = y0 + 0.15; y < y1; y += 0.32) k.cyl('yellow', 0.016, 0.4, x, y, z + s * 0.01, { rz: HALF, n: 6 }); }

const BUILD = {
  box() { // old boxcar: riveted ribs, sliding door, plank walk on the roof
    const k = new Kit(), W = 1.52, top = -0.06, bot = -3.2, h = top - bot, cy = (top + bot) / 2; under(k); k.box('paint', W * 2, h, LEN - 0.1, 0, cy, 0, shade);
    for (const s of [-1, 1]) { for (let i = 0; i <= 16; i++) { const z = -LEN / 2 + 0.12 + (i * (LEN - 0.24)) / 16; if (Math.abs(z) < 1.5) continue; k.box('paint', 0.07, h - 0.06, 0.09, s * (W + 0.03), cy, z, shade); } k.box('paint2', 0.09, h - 0.3, 2.7, s * (W + 0.05), cy - 0.05, 0, shade); for (const z of [-1.4, 1.4]) k.box('steel', 0.07, h - 0.2, 0.08, s * (W + 0.1), cy, z, shade); k.box('steel', 0.08, 0.07, 5.2, s * (W + 0.1), top - 0.14, 0.9); for (const y of [-0.9, -1.6, -2.3]) k.box('paint2', 0.05, 0.08, 2.5, s * (W + 0.11), y, 0, shade); k.box('steel', 0.08, 0.5, 0.05, s * (W + 0.13), -1.7, -1.2); k.box('paint', 0.1, 0.12, LEN, s * W, top, 0); }
    for (let i = 0; i <= 10; i++) k.box('paint2', W * 2 + 0.06, 0.035, 0.12, 0, top + 0.045, -LEN / 2 + 0.1 + (i * (LEN - 0.2)) / 10); k.box('paint', W * 2 + 0.1, 0.06, LEN - 0.02, 0, top + 0.02, 0);
    for (const x of [-0.21, 0, 0.21]) k.box('wood', 0.19, 0.045, LEN + 0.24, x, 0.035, 0); for (const s of [-1, 1]) { ladder(k, 1.1 * s, s * (LEN / 2 + 0.02), -3.1, 0.0, s); k.cyl('steel', 0.18, 0.03, -0.9 * s, -0.7, s * (LEN / 2 + 0.1), { rx: HALF, n: 18 }); }
    return k.done();
  },
  cont() { // shipping container on a flat wagon
    const k = new Kit(), W = 1.44, top = -0.05, bot = -2.95, h = top - bot, cy = (top + bot) / 2; under(k); k.box('dark', 2.9, 0.16, LEN, 0, -3.08, 0, shade); k.box('paint', W * 2 - 0.12, h - 0.1, LEN - 0.4, 0, cy, 0, shade);
    for (const s of [-1, 1]) { const g = corrugated(LEN - 0.5, h - 0.3, 0.045, 34); if (s < 0) g.rotateY(Math.PI); k.add(g, 'paint', s * (W - 0.05), cy, 0, 0, 0, 0, low); for (const y of [top - 0.07, bot + 0.07]) k.box('paint', 0.14, 0.16, LEN - 0.3, s * (W - 0.03), y, 0, shade); for (const z of [-1, 1]) { k.box('paint', 0.18, h, 0.16, s * (W - 0.05), cy, z * (LEN / 2 - 0.22), shade); k.box('steel', 0.2, 0.13, 0.2, s * (W - 0.05), top - 0.03, z * (LEN / 2 - 0.22)); } }
    { const g = corrugated(LEN - 0.6, W * 2 - 0.3, 0.02, 46, true); k.add(g, 'paint', 0, top + 0.03, 0); k.box('paint', W * 2, 0.06, LEN - 0.32, 0, top, 0); } for (const s of [-1, 1]) for (const x of [-0.95, -0.4, 0.4, 0.95]) { k.cyl('steel', 0.022, h - 0.3, x, cy, s * (LEN / 2 - 0.12), { n: 6, ao: low }); k.box('steel', 0.09, 0.22, 0.05, x, cy - 0.2, s * (LEN / 2 - 0.1), shade); }
    return k.done();
  },
  tank() { // tank wagon with a grated walkway along the top
    const k = new Kit(); under(k, 2.4); const cy = -1.76, R = 1.5; k.add(new THREE.CylinderGeometry(R, R, LEN - 1.6, 34, 1, true).rotateX(HALF), 'paint', 0, cy, 0, 0, 0, 0, (x, y) => lerp(0.4, 1, clamp((y + 3.3) / 2.2))); for (const s of [-1, 1]) { const g = new THREE.SphereGeometry(R, 34, 10, 0, Math.PI * 2, 0, HALF); g.scale(1, 0.32, 1); g.rotateX(s * HALF); k.add(g, 'paint', 0, cy, s * (LEN / 2 - 0.8), 0, 0, 0, low); }
    for (const z of [-5.4, -2.7, 0, 2.7, 5.4]) k.add(new THREE.TorusGeometry(R + 0.015, 0.035, 6, 44), 'steel', 0, cy, z, 0, 0, 0, low); for (const z of [-5.2, 5.2]) for (const s of [-1, 1]) k.box('dark', 0.3, 1.0, 0.5, s * 0.95, -2.95, z, shade);
    k.box('steel', 1.86, 0.05, LEN, 0, -0.025, 0); for (let i = 0; i < 40; i++) k.box('dark', 1.7, 0.012, 0.05, 0, 0.004, -LEN / 2 + 0.2 + i * (LEN - 0.4) / 39); for (const s of [-1, 1]) { k.box('yellow', 0.06, 0.12, LEN, s * 0.93, 0.0, 0); for (let i = 0; i < 7; i++) k.box('steel', 0.05, 0.4, 0.05, s * 0.7, -0.2, -6.6 + i * 2.2); }
    ladder(k, 1.35, 0.5, -3.1, -0.3, 1); return k.done();
  },
  metro() { // a stainless subway car, far from any city
    const k = new Kit(), W = 1.5, s = new THREE.Shape(), r = 0.42, t = -0.03, b = -3.2; s.moveTo(-W, b); s.lineTo(-W, t - r); s.quadraticCurveTo(-W, t, -W + r, t); s.lineTo(W - r, t); s.quadraticCurveTo(W, t, W, t - r); s.lineTo(W, b); s.closePath(); under(k); k.add(new THREE.ExtrudeGeometry(s, { depth: LEN - 0.1, bevelEnabled: false, curveSegments: 7 }).translate(0, 0, -(LEN - 0.1) / 2), 'bright', 0, 0, 0, 0, 0, 0, low);
    for (const q of [-1, 1]) { for (let i = 0; i < 7; i++) k.box('bright', 0.03, 0.03, LEN - 0.2, q * (W + 0.008), -2.05 - i * 0.16, 0, shade); k.box('red', 0.02, 0.16, LEN - 0.12, q * (W + 0.012), -0.62, 0); k.box('paint', 0.02, 0.08, LEN - 0.12, q * (W + 0.012), -0.78, 0); for (const z of [-5, 0, 5]) { k.box('steel', 0.05, 2.2, 1.5, q * (W + 0.005), -1.95, z, shade); for (const d of [-0.37, 0.37]) { k.box('bright', 0.06, 2.1, 0.7, q * (W + 0.012), -1.95, z + d, shade); k.box('glass', 0.07, 0.8, 0.46, q * (W + 0.014), -1.42, z + d); } } for (const z of [-2.5, 2.5]) for (const d of [-0.78, 0.78]) { k.box('steel', 0.04, 0.95, 1.36, q * (W + 0.006), -1.42, z + d); k.box('glass', 0.05, 0.83, 1.24, q * (W + 0.012), -1.42, z + d); } }
    for (let i = 0; i <= 8; i++) k.box('steel', 2.5, 0.022, 0.07, 0, -0.018, -LEN / 2 + 0.3 + i * (LEN - 0.6) / 8); for (const x of [-0.98, 0.98]) k.box('steel', 0.05, 0.03, LEN - 0.4, x, -0.015, 0); for (const q of [-1, 1]) { k.box('steel', 0.9, 2.1, 0.06, 0, -2, q * (LEN / 2 - 0.03), shade); k.box('glass', 0.5, 0.7, 0.08, 0, -1.5, q * (LEN / 2 - 0.03)); k.cyl('lampR', 0.07, 0.05, -1.0, -0.6, q * (LEN / 2 - 0.03), { rx: HALF }); k.cyl('lampR', 0.07, 0.05, 1.0, -0.6, q * (LEN / 2 - 0.03), { rx: HALF }); }
    return k.done();
  },
  gond() { // open wagon heaped with ore: a drop down, and a wall to clear
    const k = new Kit(), W = 1.52; under(k); const R = rng(5); for (const s of [-1, 1]) { k.box('paint', 0.1, 2.55, LEN - 0.1, s * W, -1.95, 0, shade); k.box('paint2', 0.2, 0.12, LEN, s * W, -0.66, 0); for (let i = 0; i <= 10; i++) k.box('paint', 0.12, 2.4, 0.12, s * (W + 0.08), -1.95, -LEN / 2 + 0.2 + i * (LEN - 0.4) / 10, shade); k.box('paint', W * 2, 2.55, 0.12, 0, -1.95, s * (LEN / 2 - 0.08), shade); k.box('paint2', W * 2 + 0.1, 0.12, 0.2, 0, -0.66, s * (LEN / 2 - 0.08)); }
    const g = new THREE.PlaneGeometry(W * 2 - 0.1, LEN - 0.2, 14, 60).rotateX(-HALF), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (R() - 0.5) * 0.09 - Math.abs(p.getX(i)) * 0.05); g.computeVertexNormals(); k.add(g, 'ore', 0, -1.12, 0); for (let i = 0; i < 70; i++) { const q = new THREE.IcosahedronGeometry(0.05 + R() * 0.12, 0); k.add(q, 'ore', (R() - 0.5) * 2.7, -1.12, (R() - 0.5) * 14, R() * 6, R() * 6, 0); } return k.done();
  },
  loco() { // the machines' engine at the head of it all
    const k = new Kit(), W = 1.5; under(k); k.box('paint', W * 2, 3.0, LEN - 1.2, 0, -1.7, 0.5, { ao: low, r: 0.12 }); k.box('paint2', W * 2 + 0.06, 0.4, LEN - 1, 0, -2.6, 0.5, shade); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) k.box('dark', 0.05, 1.3, 0.9, s * (W + 0.01), -1.35, -3.6 + i * 1.2); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) k.box('steel', 0.04, 0.04, 0.86, s * (W + 0.03), -1.85 + j * 0.2, -3.6 + i * 1.2); k.box('lampC', 0.03, 0.06, LEN - 2, s * (W + 0.04), -0.5, 0.5); }
    const n = new THREE.CylinderGeometry(0.75, 1.55, 2.4, 4, 1); n.rotateY(Math.PI / 4); n.rotateX(-HALF); k.add(n, 'paint', 0, -1.95, -LEN / 2 - 0.35, 0, 0, 0, low); k.box('glass', 2.2, 0.7, 0.1, 0, -0.75, -LEN / 2 + 1.05, { rx: -0.25 }); for (const x of [-0.6, 0.6]) k.cyl('lampA', 0.16, 0.1, x, -1.6, -LEN / 2 - 1.5, { rx: HALF }); for (const z of [-2, 1, 4]) { k.cyl('dark', 0.75, 0.05, 0, -0.17, z, { n: 26 }); } k.box('steel', 2.9, 0.06, LEN - 1.4, 0, -0.18, 0.5); for (const s of [-1, 1]) k.box('steel', 0.5, 0.16, LEN - 2, s * 1.1, -0.08, 0.5); k.box('steel', 1.5, 0.05, LEN - 1.6, 0, -0.03, 0.5); return k.done();
  },
};
// half width you can run on, height of the running surface, paint colours
export const CARS = { box: { hw: 1.42, y: 0.03, paint: [[0.3, 0.075, 0.035], [0.17, 0.13, 0.09], [0.1, 0.14, 0.13]] }, cont: { hw: 1.36, y: 0.02, paint: [[0.42, 0.16, 0.03], [0.05, 0.14, 0.24], [0.3, 0.05, 0.03], [0.08, 0.18, 0.13], [0.42, 0.34, 0.2]] }, tank: { hw: 0.84, y: 0.0, paint: [[0.45, 0.42, 0.36], [0.07, 0.07, 0.08], [0.4, 0.24, 0.05]] }, metro: { hw: 1.2, y: 0.0, paint: [[0.05, 0.16, 0.3], [0.45, 0.24, 0.03]] }, gond: { hw: 1.3, y: -1.1, paint: [[0.2, 0.12, 0.07], [0.09, 0.13, 0.16]] }, loco: { hw: 1.3, y: 0.0, paint: [[0.05, 0.05, 0.06]] } };

// ---------------------------------------------------------------- things bolted to the roofs
const THING = {
  vent() { const k = new Kit(); k.box('steel', 1.05, 0.5, 0.9, 0, 0.25, 0, { ao: (x, y) => 0.55 + y }); k.box('steel', 1.2, 0.07, 1.05, 0, 0.56, 0); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.box('dark', 0.86, 0.05, 0.04, 0, 0.12 + i * 0.1, s * 0.46, { rx: s * 0.6 }); k.box('yellow', 1.07, 0.05, 0.92, 0, 0.5, 0); return k.done(); },
  ac() { const k = new Kit(); k.box('white', 2.5, 0.46, 1.25, 0, 0.26, 0, { r: 0.05, ao: (x, y) => 0.55 + y }); for (const x of [-0.62, 0.62]) { k.cyl('dark', 0.46, 0.05, x, 0.5, 0, { n: 28 }); k.add(new THREE.TorusGeometry(0.46, 0.03, 6, 28).rotateX(HALF), 'steel', x, 0.52, 0); for (let i = 0; i < 5; i++) k.box('steel', 0.86, 0.012, 0.05, x, 0.525, 0, { ry: i * 0.628 }); } for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.box('dark', 2.1, 0.03, 0.03, 0, 0.12 + i * 0.07, s * 0.64); return k.done(); },
  pipes() { const k = new Kit(); for (const [z, y, r] of [[-0.24, 0.17, 0.12], [0.06, 0.2, 0.15], [0.34, 0.15, 0.1]]) { k.cyl('rust', r, 2.8, 0, y, z, { rz: HALF, n: 16 }); for (const x of [-1.15, 0, 1.15]) k.cyl('steel', r + 0.03, 0.09, x, y, z, { rz: HALF, n: 16 }); } for (const x of [-1.2, 1.2]) k.box('yellow', 0.1, 0.34, 0.95, x, 0.17, 0.05); k.add(new THREE.TorusGeometry(0.13, 0.02, 6, 18).rotateX(HALF), 'red', 0.5, 0.45, 0.06); k.cyl('steel', 0.02, 0.16, 0.5, 0.38, 0.06, { n: 6 }); return k.done(); },
  cargo() { const k = new Kit(); k.box('wood', 1.1, 0.1, 1.2, 0, 0.05, 0); k.box('cloth', 1.05, 1.05, 1.12, 0, 0.62, 0, { r: 0.12, ao: (x, y) => 0.5 + y * 0.45 }); for (const x of [-0.3, 0.3]) { k.box('dark', 0.05, 1.08, 1.16, x, 0.62, 0); } k.box('dark', 1.09, 1.08, 0.05, 0, 0.62, 0.1); return k.done(); },
  beam() { const k = new Kit(); for (const s of [-1, 1]) { k.box('yellow', 0.13, 1.75, 0.16, s * 1.46, 0.87, 0); for (let i = 0; i < 4; i++) k.box('dark', 0.135, 0.12, 0.165, s * 1.46, 0.3 + i * 0.4, 0); k.box('steel', 0.08, 0.6, 0.5, s * 1.46, 0.3, 0.2, { rx: -0.6 }); } k.box('red', 2.9, 0.44, 0.24, 0, 1.36, 0); for (let i = 0; i < 6; i++) k.box('white', 0.24, 0.45, 0.25, -1.2 + i * 0.48, 1.36, 0, { rz: 0.0 }); k.box('steel', 2.9, 0.07, 0.3, 0, 1.13, 0); k.cyl('lampR', 0.07, 0.06, -0.5, 1.68, 0.05); k.cyl('lampR', 0.07, 0.06, 0.5, 1.68, 0.05); return k.done(); },
  posts() { const k = new Kit(); for (const s of [-1, 1]) { k.box('dark', 0.2, 1.5, 0.2, s * 1.46, 0.75, 0, { r: 0.03 }); k.box('steel', 0.3, 0.12, 0.3, s * 1.46, 0.06, 0); k.box('yellow', 0.21, 0.1, 0.21, s * 1.46, 1.4, 0); } return k.done(); },
  crate() { const k = new Kit(); k.box('dark', 0.74, 0.5, 0.52, 0, 0.29, 0, { r: 0.04 }); for (const s of [-1, 1]) { k.box('steel', 0.08, 0.54, 0.56, s * 0.28, 0.29, 0, { r: 0.02 }); } k.box('lampC', 0.4, 0.05, 0.54, 0, 0.36, 0); k.box('lampA', 0.14, 0.12, 0.55, 0, 0.24, 0); return k.done(); },
};
export class Train {
  constructor(tex, scene) {
    this.mat = trainMaterial(tex); this.group = new THREE.Group(); scene.add(this.group); this.im = {}; const N = 26; for (const k in BUILD) { const m = new THREE.InstancedMesh(BUILD[k](), this.mat, N); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.setColorAt(0, new THREE.Color(1, 1, 1)); m.instanceColor.setUsage(THREE.DynamicDrawUsage); this.im[k] = m; this.group.add(m); }
    this.th = {}; for (const k of ['vent', 'ac', 'pipes', 'cargo', 'beam', 'posts', 'crate']) { const m = new THREE.InstancedMesh(THING[k](), this.mat, 40); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; this.th[k] = m; this.group.add(m); }
    this.o = new THREE.Object3D(); this.c = new THREE.Color();
  }
  // cars: [{type, z, paint}], things: [{k, x, y, z, ry}]
  show(cars, things, camZ) {
    const o = this.o; for (const k in this.im) this.im[k].count = 0; for (const k in this.th) this.th[k].count = 0;
    for (const c of cars) { if (c.z > camZ + 14 || c.z < camZ - 330) continue; const m = this.im[c.type]; if (m.count >= 26) continue; o.position.set(0, 0, c.z); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(m.count, o.matrix); m.setColorAt(m.count, this.c.setRGB(...c.paint)); m.count++; }
    for (const t of things) { const m = this.th[t.k]; if (!m || t.gone || t.z > camZ + 8 || t.z < camZ - 200 || m.count >= 40) continue; o.position.set(t.x, t.y, t.z); o.rotation.set(0, t.ry || 0, 0); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix); }
    for (const m of [...Object.values(this.im), ...Object.values(this.th)]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
}
