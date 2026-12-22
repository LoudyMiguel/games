// Arena layout. Everything solid is an axis-aligned box, which keeps the light
// bake, the collisions and the robots' path-finding in perfect agreement.
// Writes: ../assets/light/level.json (for the game) and level.bin (for bake.c)
import fs from 'node:fs';

export const HX = 24, HZ = 18, H = 9; // inner half size and height (m)
const boxes = [];
// kind: which material draws it ('' = only there for light and collisions)
// solid: players and robots bump into it
function box(kind, cx, y0, cz, sx, h, sz, o = {}) {
  boxes.push({ kind, a: [cx - sx / 2, y0, cz - sz / 2], b: [cx + sx / 2, y0 + h, cz + sz / 2], albedo: o.albedo, emit: o.emit || null, solid: o.solid ?? true, tint: o.tint || null, dens: o.dens || null, skip: o.skip || '' });
}
const ALB = { floor: [0.27, 0.27, 0.28], wall: [0.46, 0.45, 0.43], roof: [0.16, 0.17, 0.19], steel: [0.2, 0.22, 0.25], crate: [0.3, 0.2, 0.11], concrete: [0.42, 0.41, 0.39], barrel: [0.25, 0.22, 0.2], door: [0.3, 0.22, 0.08] };
const B = (kind, alb, ...r) => { const o = typeof r[r.length - 1] === 'object' ? r.pop() : {}; box(kind, ...r, { albedo: ALB[alb], ...o }); };

B('floor', 'floor', 0, -0.5, 0, HX * 2 + 7, 0.5, HZ * 2 + 7, { solid: true });
// ---- gates: [axis, sign, position along the wall]
export const GATES = [['x', 1, 0], ['x', -1, 0], ['z', 1, 11], ['z', 1, -11], ['z', -1, 16], ['z', -1, -16]];
const GW = 3.6, GH = 3.4, DEEP = 3.2, T = 0.5;
function wall(axis, sign, half, len) {
  const holes = GATES.filter((g) => g[0] === axis && g[1] === sign).map((g) => g[2]).sort((p, q) => p - q);
  const at = sign * (half + T / 2);
  const put = (kind, alb, along, y, w, h, off = 0, thick = T, o = {}) => (axis === 'x' ? B(kind, alb, at + sign * off, y, along, thick, h, w, o) : B(kind, alb, along, y, at + sign * off, w, h, thick, o));
  let s = -len;
  for (const c of [...holes, null]) {
    const e = c === null ? len : c - GW / 2;
    if (e > s) put('wall', 'wall', (s + e) / 2, 0, e - s, H);
    if (c === null) break;
    put('wall', 'wall', c, GH, GW, H - GH);
    // the dark bay behind the gate, where robots wait
    put('steel', 'steel', c - GW / 2 - 0.15, 0, 0.3, GH + 0.3, DEEP / 2, DEEP);
    put('steel', 'steel', c + GW / 2 + 0.15, 0, 0.3, GH + 0.3, DEEP / 2, DEEP);
    put('steel', 'steel', c, 0, GW + 0.6, GH + 0.3, DEEP, 0.3);
    put('steel', 'steel', c, GH, GW, 0.3, DEEP / 2, DEEP);
    // frame and warning light
    for (const k of [-1, 1]) put('hazard', 'door', c + k * (GW / 2 + 0.22), 0, 0.44, GH + 0.45, -0.38, 0.32);
    put('hazard', 'door', c, GH, GW, 0.45, -0.38, 0.32);
    put('lamp', 'steel', c, GH + 0.62, 1.7, 0.13, -0.42, 0.12, { emit: [22, 1.6, 0.7], solid: false });
    s = c + GW / 2;
  }
  // pilasters and cool strip lights between them
  for (let p = -len + 3; p <= len - 2.9; p += 6) {
    if (holes.some((c) => Math.abs(c - p) < 3)) continue;
    put('concrete', 'concrete', p, 0, 0.9, H, -0.42, 0.36);
  }
  for (let p = -len + 6; p <= len - 5.9; p += 6) {
    if (holes.some((c) => Math.abs(c - p) < 2.9)) continue;
    put('steel', 'steel', p, 4.62, 2.9, 0.16, -0.36, 0.22, { solid: false });
    put('lamp', 'steel', p, 4.52, 2.7, 0.1, -0.36, 0.14, { emit: [17, 22, 26], solid: false });
  }
  // skirting beam
  let q = -len;
  for (const c of [...holes, null]) { const e = c === null ? len : c - GW / 2 - 0.44; if (e > q) put('steel', 'steel', (q + e) / 2, 0, e - q, 0.24, -0.3, 0.1, { solid: false }); if (c !== null) q = c + GW / 2 + 0.44; }
}
wall('x', 1, HX, HZ); wall('x', -1, HX, HZ); wall('z', 1, HZ, HX); wall('z', -1, HZ, HX);

// ---- roof with a long skylight, and steel trusses that cut the sunlight into bars
const SX = 11, SZ = 6.5;
B('roof', 'roof', 0, H, (HZ + SZ) / 2, HX * 2 + 1, 0.4, HZ - SZ + 0.5); B('roof', 'roof', 0, H, -(HZ + SZ) / 2, HX * 2 + 1, 0.4, HZ - SZ + 0.5);
B('roof', 'roof', (HX + SX) / 2, H, 0, HX - SX + 0.5, 0.4, SZ * 2); B('roof', 'roof', -(HX + SX) / 2, H, 0, HX - SX + 0.5, 0.4, SZ * 2);
for (let x = -20; x <= 20; x += 5) { B('steel', 'steel', x, H - 0.62, 0, 0.26, 0.1, HZ * 2, { solid: false }); B('steel', 'steel', x, H - 0.1, 0, 0.26, 0.1, HZ * 2, { solid: false }); B('steel', 'steel', x, H - 0.55, 0, 0.06, 0.48, HZ * 2, { solid: false }); }
for (const z of [-SZ, -SZ / 3, SZ / 3, SZ]) B('steel', 'steel', 0, H + 0.02, z, SX * 2, 0.22, 0.16, { solid: false });

// ---- pillars with amber lamps
for (const x of [-12, 12]) for (const z of [-7.6, 7.6]) {
  B('concrete', 'concrete', x, 0, z, 1.3, H, 1.3); B('hazard', 'door', x, 0, z, 1.44, 0.9, 1.44);
  const s = -Math.sign(x); B('steel', 'steel', x + s * 0.72, 3.02, z, 0.16, 0.36, 0.4, { solid: false }); B('lamp', 'steel', x + s * 0.82, 3.06, z, 0.06, 0.26, 0.3, { emit: [60, 29, 8.5], solid: false });
}
// ---- gallery along the back wall, stairs at both ends
const GY = 3.0, GZ = -HZ + 1.9;
B('steel', 'steel', 0, GY - 0.22, GZ, 20, 0.22, 3.8);
for (const x of [-9.6, -3.2, 3.2, 9.6]) B('steel', 'steel', x, 0, -HZ + 3.55, 0.3, GY - 0.22, 0.3);
for (const s of [-1, 1]) for (let i = 0; i < 9; i++) B('concrete', 'concrete', s * (10 + 0.21 + (8 - i) * 0.42), 0, GZ - 0.5, 0.42, ((i + 1) * GY) / 9.5, 2.6);
// ---- containers
const RUST = [0.36, 0.09, 0.05], BLUE = [0.05, 0.14, 0.25], GREEN = [0.1, 0.2, 0.13], OCHRE = [0.42, 0.25, 0.06];
const cont = (x, y, z, along, tint) => B('container', 'steel', x, y, z, along === 'x' ? 6.1 : 2.44, 2.59, along === 'x' ? 2.44 : 6.1, { albedo: tint, tint });
cont(-16.5, 0, -9.6, 'x', RUST); cont(-15.4, 2.59, -9.6, 'x', BLUE);
cont(17.4, 0, 9.2, 'z', BLUE); cont(17.4, 0, 2.2 - 11.4, 'z', OCHRE);
cont(-17, 0, 10.6, 'x', GREEN); cont(4.6, 0, 13.6, 'x', RUST);
// ---- low cover: concrete barriers, crates, barrels (drawn as models)
export const props = [];
const prop = (m, x, y, z, ry, sx, sy, sz, alb, o = {}) => { const q = Math.abs(Math.sin(ry)) > 0.7; props.push({ m, x, y, z, ry, sx, sy, sz, ...o }); if (!o.boom) box('', x, y, z, q ? sz : sx, sy, q ? sx : sz, { albedo: ALB[alb] }); };
const Q = Math.PI / 2;
for (const [x, z, r] of [[-5.6, 4.2, 0], [5.6, -4.2, 0], [-5.4, -5.6, Q], [5.8, 5.4, Q], [0, 9.4, 0], [11.5, 0, Q], [-11.5, 0.4, Q], [0, -9.6, 0]]) prop('barrier', x, 0, z, r, 2.6, 0.95, 0.62, 'concrete');
for (const [x, y, z, r] of [
  [-12.7, 0, -11, 0], [-11.8, 0, -11, 0], [-12.3, 0.71, -11, 0], [-12.5, 1.42, -11, 0], [-21.4, 0, 6.2, 0], [-20.5, 0, 6.2, 0], [-20.95, 0.71, 6.2, 0], [13.6, 0, 14.4, Q], [13.6, 0, 13.5, Q], [13.6, 0.71, 13.95, Q],
  [0.7, 0, 13, 0], [0.2, 0, 14.9, Q], [8.4, 0, -9, Q], [8.4, 0, -8.1, Q], [8.4, 0.71, -8.5, Q], [-7.4, 0, 11.6, Q], [-7.4, 0.71, 11.6, Q], [21.6, 0, -3.6, 0], [20.7, 0, -3.6, 0], [-2.6, 0, -13.4, 0], [15.4, 0, 6.4, 0], [15.4, 0, 8.4, 0], [15.4, 0.71, 7.4, 0]]) prop('crate', x, y, z, r, 0.81, 0.71, 1.8, 'crate');
export const booms = [[-9.4, 6.1], [9.2, -5.4], [-8.8, -8.2], [15.2, 5], [-14, 3], [2.4, 11.2], [20.9, -14.2], [-21.6, -14.6], [7.2, 15.9], [-10.6, 14.8]];
for (const [x, z] of booms) prop('boom', x, 0, z, 0, 0.62, 0.9, 0.62, 'barrel', { boom: true });
for (const [x, z] of [[-22.6, 13.2], [-22.5, 12.4], [22.6, 16.4], [21.8, 16.6], [-7.2, -16.2], [22.7, 5.2]]) prop('barrel', x, 0, z, x, 0.62, 0.9, 0.62, 'barrel');

// ------------------------------------------------------------------ lightmap atlas
const SIZE = 1024, DENS = { floor: 13, wall: 7.5, roof: 3, steel: 5, concrete: 7, container: 9, hazard: 6, lamp: 2 };
const F = [[0, 1], [0, 0], [1, 1], [1, 0], [2, 1], [2, 0]]; // axis, positive side
const faces = [];
boxes.forEach((b, i) => {
  if (!b.kind) return;
  for (const [ax, pos] of F) {
    const v = pos ? b.b[ax] : b.a[ax];
    if (ax === 1 && !pos && v <= 0.001 ) continue;                    // undersides on the ground
    if (b.kind === 'floor' && !(ax === 1 && pos)) continue;
    if (b.kind === 'roof' && !((ax === 1 && !pos) || (Math.abs(v) <= SX + 0.01 && ax !== 1))) continue;
    if (b.kind === 'wall') { const inner = (ax === 0 && Math.abs(v) === HX) || (ax === 2 && Math.abs(v) === HZ); const thickX = b.b[0] - b.a[0] === T; if (!inner && !(ax === 1 && !pos)) { if ((thickX && ax === 0) || (!thickX && ax === 2) || (ax === 1 && pos)) continue; } }
    // against a wall or buried in it
    if (ax !== 1 && b.kind !== 'wall' && b.kind !== 'roof') { const lim = ax === 0 ? HX : HZ; if (Math.abs(v) >= lim - 0.001 && Math.abs(v) < lim + 0.45 && (pos ? 1 : -1) === Math.sign(v)) continue; }
    if (b.kind === 'container' && ax === 1 && !pos && v < 0.01) continue;
    if (b.kind === 'lamp' ) { faces.push({ i, ax, pos, w: 2, h: 2, lamp: true }); continue; }
    const u = (ax + 1) % 3, w = (ax + 2) % 3, d = b.dens || DENS[b.kind];
    faces.push({ i, ax, pos, w: Math.max(3, Math.ceil((b.b[u] - b.a[u]) * d)), h: Math.max(3, Math.ceil((b.b[w] - b.a[w]) * d)) });
  }
});
// shelf packing, tallest first; long thin faces are turned to lie flat
for (const f of faces) if (f.h > f.w) { f.turn = true; [f.w, f.h] = [f.h, f.w]; }
const PAD = 1; let x = 0, y = 0, sh = 0;
for (const f of [...faces].sort((p, q) => q.h - p.h || q.w - p.w)) {
  if (f.w > SIZE) throw new Error('face too wide');
  if (x + f.w + PAD * 2 > SIZE) { x = 0; y += sh; sh = 0; }
  f.x = x + PAD; f.y = y + PAD; x += f.w + PAD * 2; sh = Math.max(sh, f.h + PAD * 2);
}
if (y + sh > SIZE) throw new Error(`atlas overflow ${y + sh}`);
console.log(`${boxes.length} boxes, ${faces.length} faces, atlas used ${y + sh}/${SIZE}`);

const PROBE = { nx: 25, ny: 4, nz: 19, x0: -24, z0: -18, dx: 2, dz: 2, ys: [0.4, 1.5, 3.4, 6] };
const out = [];
const f32 = (...v) => { const b = Buffer.alloc(4 * v.length); v.forEach((q, i) => b.writeFloatLE(q, i * 4)); out.push(b); };
f32(boxes.length, faces.length, SIZE, PROBE.nx, PROBE.ny, PROBE.nz, PROBE.x0, PROBE.z0, PROBE.dx, PROBE.dz, ...PROBE.ys);
for (const b of boxes) f32(...b.a, ...b.b, ...(b.albedo), ...(b.emit || [0, 0, 0]));
for (const f of faces) f32(f.i, f.ax, f.pos, f.x, f.y, f.w, f.h, f.turn ? 1 : 0);
fs.writeFileSync(new URL('./level.bin', import.meta.url), Buffer.concat(out));
const r = (v) => +v.toFixed(3);
fs.writeFileSync(new URL('../assets/light/level.json', import.meta.url), JSON.stringify({
  size: SIZE, probe: PROBE, half: [HX, HZ, H], gate: { w: GW, h: GH, deep: DEEP }, gates: GATES, props: props.map((p) => ({ ...p, ry: r(p.ry) })),
  boxes: boxes.map((b) => [b.kind, ...b.a.map(r), ...b.b.map(r), b.solid ? 1 : 0, b.tint || 0, b.emit || 0]),
  faces: faces.map((f) => [f.i, f.ax, f.pos, f.x, f.y, f.w, f.h, f.turn ? 1 : 0]),
}));
