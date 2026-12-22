import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { wire } from './core.js';

// Robots are drawn from code: hard armour over pistons. Every part belongs to
// one joint, so a robot is a single skinned mesh while it lives and a handful
// of real pieces when it is destroyed.

// joint: [name, parent, x, y, z]
const J = [
  ['hips', -1, 0, 0.98, 0], ['spine', 0, 0, 0.06, 0], ['neck', 1, 0, 0.5, 0], ['head', 2, 0, 0.068, 0.012],
  ['shR', 1, -0.215, 0.42, 0], ['elR', 4, 0, -0.29, 0], ['haR', 5, 0, -0.275, 0],
  ['shL', 1, 0.215, 0.42, 0], ['elL', 7, 0, -0.29, 0], ['haL', 8, 0, -0.275, 0],
  ['hiR', 0, -0.1, -0.04, 0], ['knR', 10, 0, -0.45, 0], ['anR', 11, 0, -0.44, 0],
  ['hiL', 0, 0.1, -0.04, 0], ['knL', 13, 0, -0.45, 0], ['anL', 14, 0, -0.44, 0],
];
const NOISE = `
float rsHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float rsNoise( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( rsHash( i ), rsHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( rsHash( i + vec3( 0, 1, 0 ) ), rsHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( rsHash( i + vec3( 0, 0, 1 ) ), rsHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( rsHash( i + vec3( 0, 1, 1 ) ), rsHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
float rsFbm( vec3 p ) { return rsNoise( p ) * 0.55 + rsNoise( p * 2.1 ) * 0.28 + rsNoise( p * 4.3 ) * 0.17; }`;
const N = Object.fromEntries(J.map((j, i) => [j[0], i]));
const WORLD = J.map((j) => { const p = [j[2], j[3], j[4]]; let k = j[1]; while (k >= 0) { p[0] += J[k][2]; p[1] += J[k][3]; p[2] += J[k][4]; k = J[k][1]; } return p; });

// finish: colour, roughness, metalness, glow (0 none, 1 eye colour, 2 core colour), takes the paint colour?
const FIN = {
  steel: [[0.3, 0.33, 0.37], 0.3, 0.95, 0, 0], dark: [[0.035, 0.04, 0.05], 0.45, 0.75, 0, 0], plate: [[1, 1, 1], 0.36, 0.3, 0, 1],
  eye: [[0, 0, 0], 1, 0, 1, 0], core: [[0, 0, 0], 1, 0, 2, 0], brass: [[0.55, 0.36, 0.13], 0.35, 0.95, 0, 0],
};

function builder() {
  const parts = [];
  const add = (joint, geo, fin, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = null) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), s ? new THREE.Vector3(...s) : new THREE.Vector3(1, 1, 1)));
    const n = g.attributes.position.count, F = FIN[fin], col = new Float32Array(n * 3), mt = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { col.set(F[0], i * 3); mt.set([F[1], F[2], F[3], F[4]], i * 4); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(mt, 4));
    parts.push([joint, g]);
  };
  const box = (w, h, d, r = 0.015) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
  const cyl = (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n);
  const ball = (r) => new THREE.SphereGeometry(r, 14, 10);
  return { parts, add, box, cyl, ball };
}
const HALF = Math.PI / 2;

function gun(b, big) {
  const { add, box, cyl } = b, j = N.haR; // barrel points down the hand (-y) when the arm hangs; +y is up the arm
  if (big) {
    add(j, cyl(0.075, 0.075, 0.2, 18), 'dark', 0, -0.08, 0.05); add(j, cyl(0.06, 0.06, 0.05, 18), 'brass', 0, 0.03, 0.05);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; add(j, cyl(0.014, 0.014, 0.44, 8), 'steel', Math.cos(a) * 0.045, -0.36, 0.05 + Math.sin(a) * 0.045); }
    add(j, cyl(0.066, 0.066, 0.025, 18), 'dark', 0, -0.32, 0.05); add(j, cyl(0.066, 0.066, 0.025, 18), 'dark', 0, -0.52, 0.05); add(j, box(0.09, 0.16, 0.13, 0.02), 'plate', 0, 0.0, 0.17);
  } else {
    add(j, box(0.05, 0.34, 0.085, 0.012), 'dark', 0, -0.13, 0.045); add(j, cyl(0.016, 0.016, 0.24, 10), 'steel', 0, -0.4, 0.05); add(j, cyl(0.025, 0.025, 0.06, 12), 'dark', 0, -0.5, 0.05);
    add(j, box(0.035, 0.07, 0.13, 0.01), 'steel', 0, -0.16, -0.03); add(j, box(0.02, 0.16, 0.02, 0.004), 'eye', 0.024, -0.1, 0.06); add(j, box(0.03, 0.1, 0.04, 0.008), 'plate', 0, -0.05, 0.1);
  }
}
function humanoid(o) {
  const b = builder(), { add, box, cyl, ball } = b, H = o.heavy ? 1.32 : 1, W = o.heavy ? 1.28 : o.slim ? 0.84 : 1;
  add(N.hips, box(0.27 * W, 0.13, 0.19 * W, 0.04), 'dark', 0, -0.01, 0); add(N.hips, box(0.13 * W, 0.15, 0.05, 0.02), 'plate', 0, -0.04, 0.095 * W, 0.18);
  for (const s of [-1, 1]) add(N.hips, box(0.06, 0.13, 0.16, 0.02), 'plate', s * 0.16 * W, -0.03, 0, 0, 0, s * 0.2);
  for (let i = 0; i < 4; i++) add(N.spine, cyl((0.082 - i * 0.004) * W, (0.086 - i * 0.004) * W, 0.032), i % 2 ? 'steel' : 'dark', 0, 0.03 + i * 0.038, 0);
  for (const s of [-1, 1]) add(N.spine, cyl(0.014, 0.014, 0.2, 8), 'steel', s * 0.105 * W, 0.1, 0.02, 0, 0, s * -0.12);
  add(N.spine, box(0.4 * W, 0.25, 0.24 * W, 0.06), 'steel', 0, 0.32, 0);
  for (const s of [-1, 1]) add(N.spine, box(0.165 * W, 0.2, 0.06, 0.03), 'plate', s * 0.1 * W, 0.345, 0.115 * W, -0.12, s * 0.16, 0);
  add(N.spine, box(0.2 * W, 0.08, 0.05, 0.02), 'dark', 0, 0.215, 0.105 * W);
  add(N.spine, new THREE.TorusGeometry(0.04, 0.011, 8, 22), 'dark', 0, 0.32, 0.142 * W); add(N.spine, cyl(0.033, 0.033, 0.02, 18), 'core', 0, 0.32, 0.14 * W, HALF);
  add(N.spine, box(0.27 * W, 0.24, 0.1, 0.03), 'dark', 0, 0.33, -0.15 * W); for (const s of [-1, 1]) add(N.spine, box(0.022, 0.15, 0.012, 0.005), 'eye', s * 0.075, 0.34, -0.15 * W - 0.052);
  if (o.heavy) for (const s of [-1, 1]) { add(N.spine, box(0.17, 0.13, 0.3, 0.03), 'plate', s * 0.2, 0.54, -0.04); for (let k = 0; k < 4; k++) add(N.spine, cyl(0.022, 0.022, 0.02, 10), 'eye', s * 0.2 + (k % 2 ? 0.035 : -0.035), 0.54 + (k > 1 ? 0.03 : -0.03), 0.112, HALF); }
  for (let i = 0; i < 3; i++) add(N.neck, cyl(0.043 * H, 0.043 * H, 0.018), i % 2 ? 'steel' : 'dark', 0, -0.03 + i * 0.026, 0);
  // head
  const hs = o.heavy ? 0.92 : 1, h = N.head;
  add(h, box(0.155 * hs, 0.19 * hs, 0.19 * hs, 0.055), 'steel', 0, 0.1, -0.005); add(h, box(0.165 * hs, 0.06, 0.2 * hs, 0.025), 'plate', 0, 0.18 * hs, -0.005);
  add(h, box(0.142 * hs, 0.052, 0.05, 0.02), 'dark', 0, 0.118, 0.078); add(h, box((o.slim ? 0.034 : 0.112) * hs, o.slim ? 0.034 : 0.018, 0.014, 0.005), 'eye', 0, 0.12, 0.104);
  add(h, box(0.095, 0.06, 0.05, 0.018), 'dark', 0, 0.04, 0.078, 0.25);
  for (const s of [-1, 1]) add(h, cyl(0.032, 0.036, 0.025, 16), 'dark', s * 0.086 * hs, 0.1, -0.01, 0, 0, HALF);
  if (o.slim) for (const s of [-1, 1]) add(h, new THREE.ConeGeometry(0.018, 0.16, 8), 'plate', s * 0.07, 0.24, -0.03, -0.4, 0, s * -0.3);
  else { add(h, cyl(0.004, 0.006, 0.13, 6), 'steel', 0.09, 0.2, -0.03, -0.25); add(h, ball(0.009), 'eye', 0.09, 0.263, -0.046); }
  for (const [s, U0, E0, Hd] of [[-1, N.shR, N.elR, N.haR], [1, N.shL, N.elL, N.haL]]) {
    add(U0, ball(0.066 * W), 'dark'); add(U0, new THREE.SphereGeometry(0.1 * W, 18, 9, 0, Math.PI * 2, 0, Math.PI * 0.52), 'plate', s * 0.018, 0.005, 0, 0, 0, s * -0.45, [1, 0.9, 1.1]);
    add(U0, cyl(0.034 * W, 0.03 * W, 0.24), 'dark', 0, -0.14, 0); add(U0, box(0.078 * W, 0.15, 0.09 * W, 0.025), 'steel', s * 0.008, -0.155, 0);
    add(E0, cyl(0.044 * W, 0.044 * W, 0.088 * W, 16), 'dark', 0, 0, 0, 0, 0, HALF); add(E0, cyl(0.02, 0.02, 0.094 * W, 12), 'eye', 0, 0, 0, 0, 0, HALF);
    add(E0, cyl(0.03 * W, 0.026 * W, 0.23), 'dark', 0, -0.13, 0); add(E0, box(0.088 * W, 0.17, 0.095 * W, 0.03), 'plate', s * 0.006, -0.14, 0); add(E0, cyl(0.011, 0.011, 0.2, 6), 'steel', s * -0.045 * W, -0.12, -0.03);
    add(Hd, box(0.066, 0.08, 0.036, 0.012), 'steel', 0, -0.04, 0.004);
    if (o.slim) for (let k = 0; k < 3; k++) add(Hd, new THREE.ConeGeometry(0.011, 0.24, 6), k === 1 ? 'eye' : 'steel', (k - 1) * 0.026, -0.18, 0.01, Math.PI + (k - 1) * 0.02);
    else for (let k = 0; k < 3; k++) add(Hd, box(0.015, 0.05, 0.03, 0.004), 'dark', (k - 1) * 0.021, -0.085, 0.02, -0.7);
  }
  if (!o.slim) gun(b, o.heavy);
  for (const [s, hp, kn, an] of [[-1, N.hiR, N.knR, N.anR], [1, N.hiL, N.knL, N.anL]]) {
    add(hp, ball(0.07 * W), 'dark'); add(hp, cyl(0.042 * W, 0.036 * W, 0.4), 'dark', 0, -0.22, 0); add(hp, box(0.12 * W, 0.27, 0.13 * W, 0.04), 'steel', s * 0.008, -0.2, 0.004); add(hp, box(0.1 * W, 0.19, 0.03, 0.014), 'plate', s * 0.01, -0.2, 0.072 * W);
    add(kn, cyl(0.054 * W, 0.054 * W, 0.1 * W, 18), 'dark', 0, 0, 0, 0, 0, HALF); add(kn, cyl(0.022, 0.022, 0.106 * W, 12), 'eye', 0, 0, 0, 0, 0, HALF); add(kn, box(0.09 * W, 0.09, 0.05, 0.022), 'plate', 0, 0, 0.055 * W);
    add(kn, cyl(0.034 * W, 0.028 * W, 0.38), 'dark', 0, -0.21, 0); add(kn, box(0.105 * W, 0.27, 0.12 * W, 0.04), 'steel', 0, -0.21, -0.002); add(kn, box(0.085 * W, 0.22, 0.028, 0.013), 'plate', 0, -0.21, 0.064 * W); add(kn, cyl(0.013, 0.013, 0.3, 6), 'steel', 0, -0.2, -0.075 * W);
    add(an, ball(0.04), 'dark'); add(an, box(0.105 * W, 0.06, 0.17, 0.022), 'steel', 0, -0.048, 0.03); add(an, box(0.115 * W, 0.045, 0.09, 0.018), 'plate', 0, -0.052, 0.125); add(an, box(0.09 * W, 0.05, 0.06, 0.018), 'dark', 0, -0.052, -0.07);
  }
  return b.parts;
}
function drone() {
  const b = builder(), { add, box, cyl, ball } = b;
  add(0, new THREE.SphereGeometry(0.2, 22, 14), 'steel', 0, 0, 0, 0, 0, 0, [1, 0.72, 1.12]); add(0, new THREE.SphereGeometry(0.208, 22, 7, 0, Math.PI * 2, 0, Math.PI * 0.36), 'plate', 0, 0, 0, 0, 0, 0, [1, 0.74, 1.12]);
  add(0, cyl(0.085, 0.1, 0.07, 20), 'dark', 0, -0.01, 0.2, HALF); add(0, new THREE.SphereGeometry(0.062, 16, 10), 'eye', 0, -0.01, 0.225); add(0, new THREE.TorusGeometry(0.086, 0.012, 8, 24), 'brass', 0, -0.01, 0.235);
  for (const s of [-1, 1]) { add(0, cyl(0.018, 0.018, 0.34, 10), 'dark', s * 0.1, -0.14, 0.12, HALF); add(0, cyl(0.026, 0.026, 0.05, 10), 'steel', s * 0.1, -0.14, 0.29, HALF); add(0, box(0.05, 0.05, 0.12, 0.012), 'plate', s * 0.1, -0.13, 0.04); }
  add(0, box(0.05, 0.09, 0.16, 0.02), 'dark', 0, 0.02, -0.24); add(0, cyl(0.003, 0.004, 0.2, 5), 'steel', 0.06, 0.2, -0.1); add(0, ball(0.01), 'eye', 0.06, 0.3, -0.1);
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([x, z], i) => {
    add(0, cyl(0.016, 0.022, 0.26, 8), 'dark', x * 0.2, 0.02, z * 0.17, HALF, 0, x * z * -0.86); add(0, new THREE.TorusGeometry(0.145, 0.014, 8, 28), 'plate', x * 0.33, 0.04, z * 0.29, HALF); add(0, cyl(0.022, 0.026, 0.06, 12), 'steel', x * 0.33, 0.03, z * 0.29);
    for (let k = 0; k < 3; k++) add(i + 1, box(0.12, 0.004, 0.024, 0.001), 'dark', Math.cos(k * 2.094) * 0.07, 0, Math.sin(k * 2.094) * 0.07, 0.24, -k * 2.094, 0);
  });
  return b.parts;
}
const DRONE_J = [['body', -1, 0, 0, 0], ['r0', 0, -0.33, 0.06, 0.29], ['r1', 0, 0.33, 0.06, 0.29], ['r2', 0, -0.33, 0.06, -0.29], ['r3', 0, 0.33, 0.06, -0.29]];

// A vulture of blades and pistons: it folds its wings to dive.
const BIRD_J = [['body', -1, 0, 0, 0], ['wL', 0, 0.13, 0.05, 0.06], ['tL', 1, 0.56, 0, 0], ['wR', 0, -0.13, 0.05, 0.06], ['tR', 3, -0.56, 0, 0], ['neck', 0, 0, 0.04, 0.3], ['head', 5, 0, 0.1, 0.2], ['tail', 0, 0, 0.02, -0.3]];
function bird() {
  const b = builder(), { add, box, cyl, ball } = b;
  add(0, new THREE.SphereGeometry(0.17, 18, 12), 'steel', 0, 0, 0, 0, 0, 0, [0.85, 0.8, 2.1]); add(0, new THREE.SphereGeometry(0.18, 18, 7, 0, Math.PI * 2, 0, Math.PI * 0.42), 'plate', 0, 0, 0, 0, 0, 0, [0.9, 0.85, 2.0]); for (let i = 0; i < 4; i++) add(0, box(0.2 - i * 0.02, 0.03, 0.07, 0.01), 'dark', 0, 0.135 - i * 0.008, 0.16 - i * 0.12); add(0, cyl(0.045, 0.045, 0.03, 16), 'core', 0, -0.12, 0.1); for (const s of [-1, 1]) { add(0, cyl(0.05, 0.07, 0.22, 12), 'dark', s * 0.1, -0.02, -0.26, HALF); add(0, cyl(0.036, 0.036, 0.01, 12), 'eye', s * 0.1, -0.02, -0.375, HALF); add(0, cyl(0.014, 0.018, 0.16, 6), 'steel', s * 0.07, -0.16, 0.02, 0.5); for (let k = -1; k < 2; k++) add(0, new THREE.ConeGeometry(0.011, 0.09, 5), 'steel', s * 0.07 + k * 0.022, -0.24, 0.0, Math.PI + 0.5); }
  for (const [s, a, c] of [[1, 1, 2], [-1, 3, 4]]) { add(a, ball(0.06), 'dark'); add(a, cyl(0.024, 0.03, 0.56, 8), 'steel', s * 0.28, 0, 0.03, 0, 0, HALF); add(a, box(0.5, 0.03, 0.12, 0.012), 'plate', s * 0.3, 0.02, 0.04); for (let i = 0; i < 6; i++) add(a, box(0.085, 0.006, 0.34 + i * 0.015, 0.002), i % 2 ? 'steel' : 'dark', s * (0.1 + i * 0.085), -0.005, -0.17); add(c, ball(0.036), 'dark'); add(c, cyl(0.012, 0.022, 0.6, 7), 'steel', s * 0.3, 0, 0.02, 0, 0, HALF); add(c, box(0.42, 0.024, 0.08, 0.01), 'plate', s * 0.22, 0.014, 0.03); for (let i = 0; i < 7; i++) { const t = i / 6; add(c, box(0.075, 0.005, 0.42 - t * 0.1, 0.002), i % 2 ? 'dark' : 'steel', s * (0.06 + i * 0.09), -0.004, -0.19 + t * 0.1, 0, s * (0.05 + t * 0.75), 0); } add(c, box(0.02, 0.012, 0.03, 0.004), 'eye', s * 0.62, 0.01, 0.02); }
  for (let i = 0; i < 4; i++) add(5, cyl(0.045 - i * 0.004, 0.045 - i * 0.004, 0.035, 10), i % 2 ? 'steel' : 'dark', 0, 0.01 + i * 0.024, 0.03 + i * 0.045, 1.0);
  add(6, new THREE.SphereGeometry(0.07, 14, 10), 'steel', 0, 0, 0.02, 0, 0, 0, [0.9, 0.85, 1.3]); add(6, box(0.1, 0.035, 0.13, 0.012), 'plate', 0, 0.045, 0.01); add(6, new THREE.ConeGeometry(0.036, 0.2, 9), 'brass', 0, -0.012, 0.17, HALF + 0.15); for (const s of [-1, 1]) add(6, ball(0.019), 'eye', s * 0.05, 0.012, 0.075);
  for (let i = -2; i < 3; i++) add(7, box(0.07, 0.006, 0.36 - Math.abs(i) * 0.04, 0.002), i % 2 ? 'dark' : 'steel', i * 0.045, 0, -0.17, 0, i * -0.16, 0); return b.parts;
}
// the hover sled that carries a heavy gunner
function sled() {
  const b = builder(), { add, box, cyl } = b; add(0, box(1.7, 0.14, 2.0, 0.05), 'dark', 0, 0, 0); add(0, box(1.5, 0.06, 1.7, 0.02), 'plate', 0, 0.09, 0); for (const s of [-1, 1]) { add(0, box(0.16, 0.3, 2.1, 0.05), 'plate', s * 0.9, 0.06, 0); for (const z of [-0.75, 0.75]) { add(0, cyl(0.24, 0.3, 0.26, 18), 'steel', s * 0.95, -0.14, z); add(0, cyl(0.2, 0.2, 0.02, 18), 'core', s * 0.95, -0.28, z); } add(0, box(0.05, 0.05, 1.4, 0.01), 'eye', s * 0.99, 0.12, 0); } add(0, box(1.5, 0.5, 0.1, 0.04), 'plate', 0, 0.36, 0.95, -0.25); add(0, box(1.3, 0.05, 0.12, 0.01), 'eye', 0, 0.42, 1.0, -0.25); return b.parts;
}

export const TYPES = {
  vulture: { hp: 26, speed: 9, scale: 1.25, paint: [0.34, 0.2, 0.09], eye: [2.6, 0.12, 0.02], score: 120, dmg: 12, fly: 3, r: 0.62, h: 0.6 },
  sled: { hp: 1, speed: 0, scale: 1, paint: [0.3, 0.2, 0.11], eye: [2.6, 0.12, 0.02], score: 0, fly: 1, r: 1, h: 0.4 },
  grunt: { hp: 62, speed: 2.5, scale: 1, paint: [0.55, 0.075, 0.04], eye: [2.1, 0.035, 0.02], score: 100, dmg: 7, burst: 3, gap: 0.17, cool: [1.5, 2.6], near: 7, far: 15, bolt: 17, r: 0.36, h: 1.86 },
  elite: { hp: 105, speed: 3.0, scale: 1.05, paint: [0.05, 0.13, 0.27], eye: [0.02, 0.75, 2.4], score: 180, dmg: 9, burst: 5, gap: 0.12, cool: [1.2, 2.0], near: 8, far: 18, bolt: 22, r: 0.38, h: 1.95 },
  runner: { hp: 42, speed: 5.4, scale: 0.94, paint: [0.62, 0.3, 0.02], eye: [2.4, 0.42, 0.01], score: 120, dmg: 13, melee: true, r: 0.34, h: 1.76 },
  heavy: { hp: 330, speed: 1.55, scale: 1.34, paint: [0.12, 0.13, 0.14], eye: [2.2, 0.1, 0.01], score: 400, dmg: 6, burst: 16, gap: 0.075, cool: [1.6, 2.4], near: 6, far: 17, bolt: 20, spread: 0.05, r: 0.55, h: 2.5 },
  drone: { hp: 34, speed: 3.6, scale: 1, paint: [0.5, 0.48, 0.44], eye: [2.1, 0.035, 0.02], score: 130, dmg: 6, burst: 2, gap: 0.14, cool: [1.4, 2.4], near: 5, far: 12, bolt: 16, fly: 2.7, r: 0.42, h: 0.5 },
  boss: { hp: 1500, speed: 1.9, scale: 2.0, paint: [0.4, 0.03, 0.02], eye: [2.6, 0.05, 0.01], score: 2500, dmg: 8, burst: 26, gap: 0.07, cool: [1.4, 2.0], near: 8, far: 20, bolt: 22, spread: 0.06, r: 0.85, h: 3.7, boss: true },
};
const BODY = { vulture: 'bird', sled: 'sled', grunt: 'std', elite: 'std', runner: 'slim', heavy: 'heavy', boss: 'heavy', drone: 'drone' };

let cache = null;
function bodies() {
  if (cache) return cache; cache = {};
  for (const [k, parts, joints] of [['std', humanoid({}), J], ['slim', humanoid({ slim: true }), J], ['heavy', humanoid({ heavy: true }), J], ['drone', drone(), DRONE_J], ['bird', bird(), BIRD_J], ['sled', sled(), [['body', -1, 0, 0, 0]]]]) {
    const world = joints === J ? WORLD : joints.map((j) => [j[2], j[3], j[4]]);
    const byJoint = joints.map((_, i) => { const l = parts.filter((p) => p[0] === i).map((p) => p[1]); return l.length ? mergeGeometries(l) : null; });
    const all = [];
    byJoint.forEach((g, i) => {
      if (!g) return; const c = g.clone().translate(...world[i]), n = c.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
      for (let q = 0; q < n; q++) { si[q * 4] = i; sw[q * 4] = 1; }
      c.setAttribute('aBind', new THREE.BufferAttribute(c.attributes.position.array.slice(), 3)); c.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); c.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); all.push(c);
      g.setAttribute('aBind', new THREE.BufferAttribute(g.attributes.position.array.slice(), 3)); g.computeBoundingSphere();
    });
    cache[k] = { geo: mergeGeometries(all), pieces: byJoint, joints };
  }
  return cache;
}

function material(u) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1.15 });
  return wire(m, (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; attribute vec3 aBind; varying vec4 vMat; varying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat = aMat; vBind = aBind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vMat; varying vec3 vBind; uniform vec3 uPaint; uniform vec3 uEye; uniform vec3 uCore; uniform float uHit; uniform float uPower; ${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float w1 = rsFbm( vBind * 9.0 ), w2 = rsNoise( vBind * vec3( 60.0, 22.0, 60.0 ) );
        float bare = smoothstep( 0.60, 0.68, w1 + ( w2 - 0.5 ) * 0.22 ) * vMat.w;
        diffuseColor.rgb = mix( diffuseColor.rgb, uPaint, vMat.w ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.22, 0.21, 0.2 ), bare );
        diffuseColor.rgb *= 0.72 + 0.5 * rsNoise( vBind * 4.0 );`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( mix( vMat.x, 0.5, bare ) + ( w2 - 0.5 ) * 0.2, 0.08, 1.0 );')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix( vMat.y, 0.9, bare );')
      .replace('#include <emissivemap_fragment>', `float gl = vMat.z; float rim = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 ); totalEmissiveRadiance += ( vec3( 0.10, 0.13, 0.17 ) + uEye * 0.09 ) * rim * uPower; totalEmissiveRadiance += ( gl > 1.5 ? uCore : gl > 0.5 ? uEye : vec3( 0.0 ) ) * uPower + vec3( 1.0, 0.75, 0.5 ) * uHit * 0.5;`);
  }, 'robot');
}
const uniforms = (t) => ({ uPaint: { value: new THREE.Color(...t.paint) }, uEye: { value: new THREE.Color(...t.eye) }, uCore: { value: new THREE.Color(0.2, 1.7, 2.6) }, uHit: { value: 0 }, uPower: { value: 1 } });

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
let pool = {};

export class Robot {
  constructor(type) {
    this.type = type; const t = this.t = TYPES[type], B = this.body = bodies()[BODY[type]];
    this.u = uniforms(t); this.mat = material(this.u);
    this.bones = B.joints.map((j) => { const b = new THREE.Bone(); b.position.set(j[2], j[3], j[4]); return b; });
    B.joints.forEach((j, i) => { if (j[1] >= 0) this.bones[j[1]].add(this.bones[i]); });
    this.mesh = new THREE.SkinnedMesh(B.geo, this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.root = new THREE.Group(); this.root.add(this.mesh); this.mesh.add(this.bones[0]); this.mesh.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(this.bones));
    this.root.scale.setScalar(t.scale);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.aimAt = new THREE.Vector3();
  }
  static get(type) { return pool[type]?.pop() || new Robot(type); }
  release() { this.root.parent?.remove(this.root); (pool[this.type] ||= []).push(this); }
  spawn(gate, k) {
    const t = this.t;
    Object.assign(this, { hp: t.hp * k, max: t.hp * k, dead: false, yaw: gate.yaw, state: 'enter', gate, phase: Math.random() * 6, move: 0, run: 0, aim: 0, flinch: 0, cool: 0.8 + Math.random(), burst: 0, burstT: 0, strafe: Math.random() < 0.5 ? 1 : -1, strafeT: 1, lean: 0, swing: 0, seen: 0, wind: 0, tilt: 0, hover: Math.random() * 6, rockets: 5, k });
    this.pos.set(gate.x, gate.y, gate.z); this.vel.set(0, 0, 0); this.ammo = t.burst;
    this.u.uHit.value = 0; this.u.uPower.value = 1; this.root.visible = true;
  }
  get top() { return this.t.h; }
  // eye / chest / muzzle positions in the world
  chest(o) { return o.set(this.pos.x, this.pos.y + (this.t.fly ? 0 : this.t.h * 0.68), this.pos.z); }
  muzzle(o) { if (this.t.fly) return o.set(Math.sin(this.yaw) * 0.32 + this.pos.x, this.pos.y - 0.14, Math.cos(this.yaw) * 0.32 + this.pos.z); const b = this.bones[N.haR]; b.updateWorldMatrix(true, false); return b.localToWorld(o.set(0, -0.52, 0.05)); }
  hit(x, y, z) { // which hit zone a height falls in
    return !this.t.fly && y > this.pos.y + this.t.h * 0.83;
  }

  animate(dt, speed, probes) {
    const t = this.t, B = this.bones, S = t.scale;
    this.u.uHit.value = Math.max(0, this.u.uHit.value - dt * 7);
    this.flinch = Math.max(0, this.flinch - dt * 4);
    this.root.position.copy(this.pos); this.root.rotation.set(0, this.yaw, 0);
    if (this.type === 'sled') return;
    if (this.type === 'vulture') { // beat, glide, or fold for the dive
      this.hover += dt * (this.dive ? 3 : 8.5); const f = Math.sin(this.hover), g = this.fold = damp(this.fold || 0, this.dive ? 1 : 0, 9, dt), a = lerp(f * 0.55 + 0.1, 0.25, g), c = lerp(-0.25 + Math.cos(this.hover) * 0.4, -0.1, g); this.root.position.y += -f * 0.07 * (1 - g); B[0].rotation.set(this.pitch, 0, this.bank || 0); B[1].rotation.set(0, g * 0.75, a); B[2].rotation.set(0, g * 0.55, c); B[3].rotation.set(0, -g * 0.75, -a); B[4].rotation.set(0, -g * 0.55, -c); B[5].rotation.x = -this.pitch * 0.5; B[7].rotation.x = -this.pitch * 0.3 + f * 0.06; return; }
    if (t.fly) {
      this.hover += dt; this.root.position.y += Math.sin(this.hover * 2.3) * 0.07;
      const c = Math.cos(this.yaw), s = Math.sin(this.yaw), f = this.vel.x * s + this.vel.z * c, r = this.vel.x * c - this.vel.z * s;
      B[0].rotation.set(clamp(f * 0.09, -0.4, 0.4) + this.pitch * 0.6 - this.flinch * 0.4, 0, clamp(-r * 0.1, -0.45, 0.45));
      for (let i = 1; i < 5; i++) B[i].rotation.y += dt * (i % 2 ? 48 : -48);
      return;
    }
    // ---- walk and run cycle
    const slim = this.type === 'runner', big = S > 1.2;
    this.move = damp(this.move, clamp(speed / 1.4, 0, 1), 8, dt); this.run = damp(this.run, clamp((speed - 2.4) / 2.6, 0, 1), 6, dt);
    const m = this.move, r = this.run, stride = lerp(1.4, 2.5, r) * S; this.phase += (speed / stride) * Math.PI * 2 * dt; const p = this.phase;
    const back = this.reverse ? -1 : 1;
    B[N.hips].position.y = 0.98 + (Math.abs(Math.cos(p)) - 0.5) * lerp(0.035, 0.075, r) * m - 0.03 - this.wind * 0.12;
    B[N.hips].rotation.set(0, Math.sin(p) * 0.13 * m, Math.cos(p) * 0.045 * m);
    this.lean = damp(this.lean, 0.05 * m * back + (slim ? 0.42 : 0.18) * r + (big ? 0.06 : 0), 6, dt);
    this.aim = damp(this.aim, this.aiming ? 1 : 0, 9, dt); const a = this.aim;
    B[N.spine].rotation.set(this.lean - this.flinch * 0.5 + Math.sin(p * 0.31) * 0.015, -Math.sin(p) * 0.2 * m + a * 0.16 + this.swing * 0.5, 0);
    B[N.neck].rotation.set(-this.lean * 0.7 - this.flinch * 0.3 + this.pitch * 0.5, -a * 0.16, 0); B[N.head].rotation.set(this.pitch * 0.3, Math.sin(this.phase * 0.17 + this.hover) * 0.1 * (1 - a), 0);
    for (const [s, hp, kn, an] of [[0, N.hiR, N.knR, N.anR], [Math.PI, N.hiL, N.knL, N.anL]]) {
      const ph = p * back + s, sw = Math.sin(ph) * lerp(0.42, 0.9, r) * m, kb = Math.max(0, -Math.cos(ph)) * lerp(0.75, 1.5, r) * m + 0.09 + this.wind * 0.45;
      B[hp].rotation.set(-sw - this.wind * 0.25 - 0.04, 0, s ? 0.05 : -0.05); B[kn].rotation.x = kb; B[an].rotation.x = Math.max(0, Math.sin(ph)) * 0.24 * m - kb * 0.3 + sw * 0.2;
    }
    for (const [s, sh, el] of [[1, N.shR, N.elR], [-1, N.shL, N.elL]]) { const sw = Math.sin(p + (s < 0 ? 0 : Math.PI)) * lerp(0.35, 0.85, r) * m; B[sh].rotation.set(-sw * 0.9 - 0.05, 0, s * -0.12); B[el].rotation.x = -(0.25 + r * 1.1 * m); }
    if (slim) { // blades held back, then a slash
      const w = this.swing; for (const [s, sh, el] of [[1, N.shR, N.elR], [-1, N.shL, N.elL]]) { B[sh].rotation.x = lerp(B[sh].rotation.x + 0.5 * r, -1.9 + w * 2.2, clamp(w * 3, 0, 1)); B[sh].rotation.z = s * -(0.3 + w * 0.3); B[el].rotation.x = lerp(B[el].rotation.x, -0.5, clamp(w * 3, 0, 1)); }
    } else if (a > 0.01) {
      const up = -HALF + this.pitch - this.lean + this.kick * 0.12;
      B[N.shR].rotation.set(lerp(B[N.shR].rotation.x, up + 0.42, a), lerp(0, -0.12, a), lerp(B[N.shR].rotation.z, 0.1, a)); B[N.elR].rotation.x = lerp(B[N.elR].rotation.x, -0.42, a);
      B[N.shL].rotation.set(lerp(B[N.shL].rotation.x, up + 0.62, a), lerp(0, -0.62, a), lerp(B[N.shL].rotation.z, -0.2, a)); B[N.elL].rotation.x = lerp(B[N.elL].rotation.x, -0.85, a);
    }
    this.kick = Math.max(0, (this.kick || 0) - dt * 9); this.swing = Math.max(0, this.swing - dt * 2.4);
  }
}
Robot.prototype.pitch = 0; Robot.prototype.kick = 0;
export { damp, clamp, lerp, wrap };

// ---------------------------------------------------------------- wreckage
export class Debris {
  constructor(scene, max) { this.scene = scene; this.max = max; this.live = []; this.spare = []; }
  burst(r, dir, power, bounce) { const u0 = r.u; r.root.updateMatrixWorld(true); r.body.pieces.forEach((geo, i) => { if (geo) this.piece(geo, r.bones[i].matrixWorld, r.t.scale, u0, r.t, dir, power, bounce, i); }); }
  piece(geo, matrix, scale, u0, t, dir, power, bounce, i = 0) {
    if (this.live.length > this.max * 0.6 && i % 2) return; if (this.live.length >= this.max) this.drop(0);
    const p = this.spare.pop() || (() => { const u = uniforms(t), m = new THREE.Mesh(geo, material(u)); m.castShadow = true; m.frustumCulled = false; return { m, u, v: new THREE.Vector3(), w: new THREE.Vector3() }; })(); if (!geo.boundingSphere) geo.computeBoundingSphere();
    p.m.geometry = geo; matrix.decompose(p.m.position, p.m.quaternion, p.m.scale); p.u.uPaint.value.copy(u0.uPaint.value).multiplyScalar(0.7); p.u.uEye.value.copy(u0.uEye.value); p.v.set((Math.random() - 0.5) * 5, 2 + Math.random() * 4.5, (Math.random() - 0.5) * 5).addScaledVector(dir, power * (0.5 + Math.random())); p.w.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(18);
    p.r = Math.min(0.16, geo.boundingSphere.radius * 0.45) * scale; p.t = 0; p.on = Math.random() * 1.2; p.bounce = bounce; this.scene.add(p.m); this.live.push(p);
  }
  drop(i) { const p = this.live.splice(i, 1)[0]; this.scene.remove(p.m); this.spare.push(p); }
  // ground(x, z) gives the roof height, or -99 where there is none
  update(dt, ground) {
    for (let i = this.live.length - 1; i >= 0; i--) {
      const p = this.live[i], m = p.m; p.t += dt; p.u.uPower.value = p.t > p.on ? Math.max(0.02, p.u.uPower.value - dt * 3) : 1; if (p.t > 4 || m.position.y < -5) { this.drop(i); continue; }
      p.v.y -= 15 * dt; p.v.z += (16 - p.v.z) * dt * 0.7; m.position.addScaledVector(p.v, dt); const w = p.w.length(); if (w > 0.01) { _q.setFromAxisAngle(_v.copy(p.w).divideScalar(w), w * dt); m.quaternion.premultiply(_q); }
      const g = ground(m.position.x, m.position.z); if (m.position.y < g + p.r && m.position.y > g - 0.6 && p.v.y < 0) { const hard = -p.v.y; m.position.y = g + p.r; p.v.y *= -0.4; p.v.x *= 0.7; p.w.multiplyScalar(0.7); if (hard > 2.2) p.bounce?.(m.position, hard); }
    }
  }
  clear() { while (this.live.length) this.drop(0); }
}
const _q = new THREE.Quaternion(), _v = new THREE.Vector3();
export { material as robotMaterial, uniforms as robotUniforms, builder, N as JOINT };
