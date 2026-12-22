import * as THREE from 'three';
import { V, clamp, damp, lerp, smooth, std, swap } from './core.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { gunModel, gunMaterials, GUNS } from './guns.js';

// The desert pirate: a scanned man moved by motion-capture clips, dressed in
// cloth and leather built here, with a scarf and coat tails that really hang,
// stream and flap in the wind of the train.
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _m = new THREE.Matrix4(), UP = V(0, 1, 0);

export class Hero {
  async load(base, tex, tick) {
    const [J, buf] = await Promise.all([fetch(base + 'hero.json').then((r) => r.json()), fetch(base + 'hero.bin').then((r) => r.arrayBuffer())]); tick?.();
    const at = J.at, n = J.verts, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buf, at[0], n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int16Array(buf, at[1], n * 3), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(buf, at[2], n * 2), 2)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buf, at[3], n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buf, at[4], n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, at[5], J.index), 1)); g.addGroup(0, J.body, 0); g.addGroup(J.body, J.index - J.body, 1);
    this.B = J.bones.length; this.clips = J.clips; this.data = new Int16Array(buf, at[6]); this.row = 3 + this.B * 4;
    this.bones = J.bones.map((b) => { const o = new THREE.Bone(); o.name = b[0]; o.position.set(b[2], b[3], b[4]); o.quaternion.set(b[5], b[6], b[7], b[8]); return o; }); this.up = J.bones.map((b) => b[1]); J.bones.forEach((b, i) => b[1] >= 0 && this.bones[b[1]].add(this.bones[i]));
    this.rest = this.bones[0].position.clone(); this.i = Object.fromEntries(J.bones.map((b, i) => [b[0], i])); const I = this.i;
    this.root = new THREE.Group(); this.turn = new THREE.Group(); this.root.add(this.turn); this.turn.add(this.bones[0]); this.root.updateMatrixWorld(true); this.bindW = this.bones.map((b) => b.matrixWorld.clone()); this.wp = this.bindW.map((m) => V().setFromMatrixPosition(m));
    const skel = this.skel = new THREE.Skeleton(this.bones); const body = std({ map: tex.body, normalMap: tex.bodyN, roughness: 0.82, metalness: 0 }), head = std({ map: tex.head, normalMap: tex.headN, roughness: 0.62, metalness: 0 });
    const mk = (geo, mat) => { const m = new THREE.SkinnedMesh(geo, mat); m.bind(skel, new THREE.Matrix4()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.turn.add(m); return m; };
    this.mesh = mk(g, [body, head]); this.gear = mk(this.outfit(), this.cloth()); tick?.();
    // which bones the upper-body layer owns, and how much
    this.mask = new Float32Array(this.B); const inherit = (i) => { for (let k = i; k >= 0; k = this.up[k]) if (k === I.Spine2 || k === I.Neck) return 1; return 0; }; for (let i = 0; i < this.B; i++) this.mask[i] = inherit(i); this.mask[I.Spine1] = 0.6;
    this.pose = new Float32Array(this.B * 4); this.old = new Float32Array(this.B * 4); this.lay = new Float32Array(this.B * 4); this.hp = V(); this.hpOld = V(); this.hpLay = V();
    this.cur = 'idle'; this.t = 0; this.prev = null; this.pt = 0; this.mix = 1; this.top = 0; this.shotT = 9; this.cut = null; this.cutT = 0; this.aimYaw = 0; this.aimPitch = 0; this.kick = 0; this.lean = 0;
    // weapons
    const M = gunMaterials(); this.guns = {}; this.hand = new THREE.Group(); this.root.add(this.hand); for (const k in GUNS) { const o = gunModel(GUNS[k].model, M); o.traverse((q) => { q.castShadow = true; }); o.visible = false; this.guns[k] = o; this.hand.add(o); }
    this.blade = this.sabre(M); this.blade.visible = false; this.turn.add(this.blade);
    this.strips = [ // [bone, rest offsets left and right, length, rows, colour, spread, stiffness]
      new Strip(this, I.Neck, V(-0.075, 0.03, -0.1), V(0.0, 0.035, -0.12), 1.25, 13, [0.42, 0.035, 0.02], 0.9), new Strip(this, I.Neck, V(0.0, 0.03, -0.12), V(0.075, 0.02, -0.095), 0.95, 11, [0.36, 0.03, 0.018], 0.75),
      new Strip(this, I.Pelvis, V(-0.17, 0.05, -0.05), V(-0.012, 0.055, -0.135), 0.62, 9, [0.028, 0.05, 0.085], 0.5, true), new Strip(this, I.Pelvis, V(0.012, 0.055, -0.135), V(0.17, 0.05, -0.05), 0.62, 9, [0.028, 0.05, 0.085], 0.5, true),
      new Strip(this, I.Pelvis, V(0.125, 0.04, 0.06), V(0.165, 0.045, -0.02), 0.55, 9, [0.42, 0.035, 0.02], 0.6),
    ]; return this;
  }
  // ---------------------------------------------------------------- clothes and kit, modelled around the standing man
  outfit() {
    const I = this.i, W = this.wp, L = []; const V3 = V;
    const add = (bone, geo, col, rough, metal, weave = 0, glow = 0) => { const g = geo.index ? geo.toNonIndexed() : geo; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); const n = g.attributes.position.count, c = new Float32Array(n * 3), m = new Float32Array(n * 4), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { c.set(col, i * 3); m.set([rough, metal, weave, glow], i * 4); si[i * 4] = bone; sw[i * 4] = 255; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(m, 4)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true)); L.push(g); };
    // a band of cloth around a centre: f(angle, height 0..1) gives [radius x, y offset, radius z]
    const wrapGeo = (c, f, nu = 56, nv = 14, a0 = 0, a1 = Math.PI * 2) => { const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5, a = a0 + (a1 - a0) * u, r = f(a, v); p.setXYZ(i, c.x + Math.sin(a) * r[0], c.y + r[1], c.z + Math.cos(a) * r[2]); } g.computeVertexNormals(); const nn = g.attributes.normal; const mid = Math.floor(p.count / 2); if (nn.getX(mid) * (p.getX(mid) - c.x) + nn.getZ(mid) * (p.getZ(mid) - c.z) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); } return g; };
    const fold = (x) => { const s = Math.abs(Math.sin(x)); return Math.pow(s, 0.55); };
    const H = W[I.Head].clone(), hc = V3(H.x, H.y + 0.085, H.z + 0.018); this.headC = hc; const cream = [0.52, 0.43, 0.31], red = [0.42, 0.035, 0.02], hide = [0.16, 0.085, 0.045], dark = [0.06, 0.045, 0.035], brass = [0.62, 0.42, 0.16];
    // head wrap: layers wound at an angle over the skull, open over the face
    add(I.Head, wrapGeo(hc, (a, v) => { const front = Math.max(0, Math.cos(a)), low = lerp(0.62, 0.36, Math.pow(front, 1.5)), th = v * Math.PI * low, r = Math.sin(th), y = Math.cos(th); const w = fold(th * 7.5 + Math.sin(a + 0.4) * 1.3 + a * 0.5) * 0.016 + Math.sin(a * 5 + th * 9) * 0.0025; const k = 1 + smooth(0, 0.25, th) * 0.04; return [(0.092 + 0.02 + w) * r * k, y * (0.118 + 0.022 + w * 0.6) + 0.018, (0.108 + 0.022 + w) * r * k]; }, 64, 34), cream, 0.95, 0, 1);
    add(I.Head, wrapGeo(V3(hc.x, hc.y + 0.052, hc.z), (a, v) => { const t = (v - 0.5) * 2, b = Math.sqrt(Math.max(0, 1 - t * t)); const w = fold(v * 5 + a * 1.5) * 0.007; return [0.114 + b * 0.02 + w, t * 0.027 + Math.sin(a * 1) * 0.012 - Math.cos(a) * 0.006, 0.13 + b * 0.02 + w]; }, 56, 12), red, 0.95, 0, 1);
    // the end of the wrap crosses the face and goes round the neck
    add(I.Head, wrapGeo(V3(hc.x, hc.y - 0.072, hc.z - 0.004), (a, v) => { const f = Math.max(0, Math.cos(a)); const w = fold(v * 8.5 + Math.sin(a * 2) * 0.8) * 0.007 + Math.sin(a * 7) * 0.0015; const y = lerp(-0.05, 0.045, v); return [0.082 + 0.012 * v + w, y + f * 0.012 * v, 0.092 + f * (0.022 + 0.014 * Math.sin(v * 3.1)) + w]; }, 52, 18), cream, 0.95, 0, 1);
    const N = W[I.Neck]; add(I.Spine2, wrapGeo(V3(N.x, N.y + 0.0, N.z + 0.006), (a, v) => { const t = v * Math.PI * 2, f = Math.cos(a); const w = fold(t * 2.5 + a * 2 + Math.sin(a * 3)) * 0.012 + Math.sin(a * 9 + t) * 0.003; const r = 0.044 + w; return [0.1 + Math.cos(t) * r, Math.sin(t) * r * 0.95 - f * 0.018 + 0.012, 0.098 + Math.cos(t) * r]; }, 60, 22), red, 0.95, 0, 1);
    // goggles
    for (const s of [-1, 1]) { const e = V3(hc.x + s * 0.034, hc.y + 0.004, hc.z + 0.098), q = new THREE.Euler(Math.PI / 2, 0, s * -0.22, 'ZXY'); const cy = (r, r2, h, off, col, ro, me, gl = 0) => { const g = new THREE.CylinderGeometry(r2, r, h, 26, 1); g.translate(0, off, 0); g.applyQuaternion(_q.setFromEuler(q)); g.translate(e.x, e.y, e.z); add(I.Head, g, col, ro, me, 0, gl); }; cy(0.031, 0.029, 0.026, 0, hide, 0.7, 0); cy(0.0285, 0.027, 0.01, 0.016, brass, 0.28, 0.95); cy(0.022, 0.022, 0.003, 0.021, [0.35, 0.12, 0.02], 0.05, 0.1, 0.12); }
    add(I.Head, wrapGeo(V3(hc.x, hc.y + 0.006, hc.z), (a, v) => [0.108, (v - 0.5) * 0.024 + 0.008 * (1 - Math.cos(a)), 0.118], 40, 1, 0.45, Math.PI * 2 - 0.45), hide, 0.7, 0);
    // belts, sash, pouches
    const P = W[I.Pelvis], S2 = W[I.Spine2], py = P.y; add(I.Pelvis, wrapGeo(V3(P.x, py + 0.062, P.z + 0.012), (a, v) => { const w = fold(v * 9 + a * 1.2 + Math.sin(a * 2)) * 0.007; return [0.181 + w, (v - 0.5) * 0.1 + Math.sin(a) * 0.008, 0.142 + w]; }, 56, 14), red, 0.95, 0, 1);
    add(I.Pelvis, wrapGeo(V3(P.x, py + 0.035, P.z + 0.012), (a, v) => [0.196, (v - 0.5) * 0.042 - Math.sin(a) * 0.03, 0.157], 44, 1), hide, 0.55, 0);
    const box = (bone, w, h, d, x, y, z, ry, rz, col, ro, me, seg = 0) => { const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position; if (seg) for (let i = 0; i < p.count; i++) { const n = V3(p.getX(i) / w * 2, p.getY(i) / h * 2, p.getZ(i) / d * 2), k = n.clone().normalize().multiplyScalar(1.25).lerp(n, 1 - seg); p.setXYZ(i, k.x * w / 2, k.y * h / 2, k.z * d / 2); } g.computeVertexNormals(); g.applyMatrix4(_m.compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, rz)), V3(1, 1, 1))); add(bone, g, col, ro, me); };
    box(I.Pelvis, 0.055, 0.05, 0.016, P.x, py + 0.035, P.z + 0.172, 0, 0, brass, 0.3, 0.95); box(I.Pelvis, 0.085, 0.09, 0.05, P.x + 0.19, py + 0.0, P.z - 0.03, 1.4, 0, hide, 0.6, 0, 0.4); box(I.Pelvis, 0.08, 0.085, 0.05, P.x - 0.13, py + 0.03, P.z - 0.115, 2.5, 0, hide, 0.6, 0, 0.4); box(I.RThigh, 0.05, 0.2, 0.075, P.x - 0.185, py - 0.13, P.z + 0.005, 0.1, 0.06, hide, 0.55, 0, 0.35);
    // bandolier across the chest and back, with brass cartridges
    const bc = V3(S2.x, S2.y + 0.01, S2.z + 0.022); add(I.Spine2, wrapGeo(bc, (a, v) => { const x = Math.sin(a), k = 1.0; return [0.186 * k, (v - 0.5) * 0.055 + x * 0.17 - 0.03, 0.156 * k]; }, 60, 1), hide, 0.55, 0);
    for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2 + 0.1, x = Math.sin(a), z = Math.cos(a); const g = new THREE.CylinderGeometry(0.0065, 0.0065, 0.044, 8); g.rotateZ(-Math.cos(a) * 0.8); g.translate(bc.x + x * 0.193, bc.y + x * 0.17 - 0.03, bc.z + z * 0.163); add(I.Spine2, g, brass, 0.3, 0.95); }
    // shoulder guard, bracers, boot shafts
    const UA = W[I.LUpperArm], FA = W[I.LForearm]; { const d = FA.clone().sub(UA).normalize(); const g = new THREE.SphereGeometry(0.088, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.52); g.scale(1, 0.8, 1.05); g.applyQuaternion(_q.setFromUnitVectors(UP, V3(0.55, 0.83, 0))); g.translate(UA.x + 0.012, UA.y + 0.0, UA.z); add(I.LUpperArm, g, hide, 0.5, 0.05); const t = new THREE.TorusGeometry(0.084, 0.007, 8, 28); t.applyQuaternion(_q.setFromUnitVectors(V3(0, 0, 1), V3(0.55, 0.83, 0))); t.translate(UA.x + 0.014, UA.y + 0.003, UA.z); add(I.LUpperArm, t, brass, 0.32, 0.95); void d; }
    const tube = (bone, a, b, r0, r1, f0, f1, col, ro, w = 0) => { const d = b.clone().sub(a), len = d.length() * (f1 - f0), g = new THREE.CylinderGeometry(r1, r0, len, 22, 8, true), p = g.attributes.position; if (w) for (let i = 0; i < p.count; i++) { const y = p.getY(i) / len, q = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + fold(y * 14 + q * 0.5) * w; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); g.applyQuaternion(_q.setFromUnitVectors(UP, d.clone().normalize())); const c = a.clone().addScaledVector(d, (f0 + f1) / 2); g.translate(c.x, c.y, c.z); add(bone, g, col, ro, 0, w ? 1 : 0); };
    for (const s of ['L', 'R']) { tube(I[s + 'Forearm'], W[I[s + 'Forearm']], W[I[s + 'Hand']], 0.05, 0.036, 0.32, 0.98, hide, 0.55); tube(I[s + 'Forearm'], W[I[s + 'Forearm']], W[I[s + 'Hand']], 0.053, 0.05, 0.3, 0.42, dark, 0.6); tube(I[s + 'Forearm'], W[I[s + 'Forearm']], W[I[s + 'Hand']], 0.042, 0.039, 0.84, 0.94, brass, 0.35); tube(I[s + 'Calf'], W[I[s + 'Calf']], W[I[s + 'Foot']], 0.088, 0.071, 0.16, 0.93, cream, 0.95, 0.07); tube(I[s + 'Calf'], W[I[s + 'Calf']], W[I[s + 'Foot']], 0.097, 0.094, 0.19, 0.27, hide, 0.6); }
    // on his back: a rolled blanket and the sheathed sabre
    { const g = new THREE.CylinderGeometry(0.062, 0.062, 0.36, 22, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), k = 1 + fold(q * 2 + y * 6) * 0.07 - (Math.abs(Math.abs(y) - 0.1) < 0.02 ? 0.09 : 0); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); g.rotateZ(Math.PI / 2 - 0.08); g.translate(S2.x, S2.y - 0.12, S2.z - 0.175); add(I.Spine1, g, [0.4, 0.27, 0.14], 0.95, 0, 1); for (const s of [-1, 1]) { const t = new THREE.TorusGeometry(0.064, 0.006, 6, 24); t.rotateY(Math.PI / 2); t.translate(S2.x + s * 0.1, S2.y - 0.12 - s * 0.008, S2.z - 0.175); add(I.Spine1, t, hide, 0.6, 0); } }
    { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(V3(S2.x + 0.2 - t * 0.5, S2.y + 0.26 - t * 0.62, S2.z - 0.155 - Math.sin(t * Math.PI) * 0.05)); } const c = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(c, 26, 0.017, 10); add(I.Spine2, g, dark, 0.45, 0.05); for (const t of [0.02, 0.4, 0.97]) { const q = c.getPointAt(t), d = c.getTangentAt(t); const r = new THREE.CylinderGeometry(0.0215, 0.0215, 0.035, 14); r.applyQuaternion(_q.setFromUnitVectors(UP, d)); r.translate(q.x, q.y, q.z); add(I.Spine2, r, brass, 0.3, 0.95); } this.sheath = pts[0]; }
    return mergeGeometries(L);
  }
  cloth() {
    return std({ vertexColors: true, roughness: 1, metalness: 1, side: THREE.DoubleSide }, (s) => {
      s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vP;'), '#include <begin_vertex>', '#include <begin_vertex>\nvMat = aMat; vP = position;');
      let f = swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec4 vMat; varying vec3 vP;');
      f = swap(f, '#include <color_fragment>', '#include <color_fragment>\nfloat wv = noise2( vP.xy * 900.0 ) * 0.5 + noise2( vP.zy * 700.0 ) * 0.5, st = noise2( vP.xy * 22.0 + vP.z * 17.0 ); diffuseColor.rgb *= mix( 0.75 + 0.5 * st, ( 0.62 + 0.45 * st ) * ( 0.8 + 0.4 * wv ), vMat.z ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.42, 0.28, 0.17 ), 0.22 * smoothstep( 0.45, 0.8, st ) );');
      f = swap(f, '#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( vMat.x + ( st - 0.5 ) * 0.2, 0.05, 1.0 );'); f = swap(f, '#include <metalnessmap_fragment>', 'float metalnessFactor = vMat.y;');
      f = swap(f, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vMat.w;'); s.fragmentShader = f;
    }, 'cloth');
  }
  sabre(M) { const g = new THREE.Group(), s = new THREE.Shape(); const n = 16, x = (t) => 0.13 * t * t, w = (t) => 0.02 * (1 + 0.25 * t) * (t > 0.86 ? (1 - t) / 0.14 : 1); for (let i = 0; i <= n; i++) { const t = i / n; s[i ? 'lineTo' : 'moveTo'](x(t) + w(t), t * 0.78); } for (let i = n; i >= 0; i--) { const t = i / n; s.lineTo(x(t) - w(t) * 0.8, t * 0.78); } const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.003, bevelSegments: 1 }), std({ color: 0xd8dade, roughness: 0.16, metalness: 1 })); b.position.y = 0.09; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.017, 0.15, 12), M.poly), k = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.007, 8, 20, 3.4), M.plate), q = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 18), M.plate); h.position.y = 0; k.position.set(0.0, 0.0, 0); k.rotation.z = -1.7; q.position.y = 0.082; g.add(b, h, k, q); g.traverse((o) => { o.castShadow = true; }); return g; }

  // ---------------------------------------------------------------- moves
  sample(name, t, loop, q, hp) {
    const c = this.clips[name], n = c.n; let f = t * c.fps; if (loop) f %= n - 1; else f = Math.min(f, n - 1.001); if (f < 0) f = 0; const a = Math.floor(f), k = f - a, D = this.data, r0 = (c.at + a) * this.row, r1 = (c.at + Math.min(a + 1, n - 1)) * this.row;
    hp.set(lerp(D[r0], D[r1], k) / 8000, lerp(D[r0 + 1], D[r1 + 1], k) / 8000, lerp(D[r0 + 2], D[r1 + 2], k) / 8000);
    for (let i = 0; i < this.B; i++) { const o = i * 4, x = r0 + 3 + o, y = r1 + 3 + o; let d = 0; for (let j = 0; j < 4; j++) d += D[x + j] * D[y + j]; const s = d < 0 ? -1 : 1; let l = 0; for (let j = 0; j < 4; j++) { const v = D[x + j] + (D[y + j] * s - D[x + j]) * k; q[o + j] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let j = 0; j < 4; j++) q[o + j] *= l; }
  }
  blend(a, b, w) { for (let i = 0; i < this.B; i++) { const o = i * 4, k = typeof w === 'number' ? w : w[i]; if (k <= 0) continue; let d = 0; for (let j = 0; j < 4; j++) d += a[o + j] * b[o + j]; const s = d < 0 ? -1 : 1; let l = 0; for (let j = 0; j < 4; j++) { const v = a[o + j] + (b[o + j] * s - a[o + j]) * k; a[o + j] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let j = 0; j < 4; j++) a[o + j] *= l; } }
  play(name, fade = 0.14, from = 0) { if (this.cur === name) return; this.prev = this.cur; this.pt = this.t; this.prevLoop = this.loop; this.cur = name; this.t = from; this.mix = 0; this.fade = fade; this.loop = /sprint|jog|idle|^air|^slide$|guard|cheer/.test(name); }
  slash(side) { this.cut = side ? 'cutB' : 'cutA'; this.cutT = 0; this.blade.visible = true; }
  // s: {rate, aim 0..1, yaw, pitch, gun, dt, wind}
  update(dt, s) {
    const B = this.bones, I = this.i; this.t += dt * (s.rate ?? 1); this.pt += dt; this.sample(this.cur, this.t, this.loop, this.pose, this.hp);
    if (this.mix < 1 && this.prev) { this.mix = Math.min(1, this.mix + dt / this.fade); this.sample(this.prev, this.pt, this.prevLoop, this.old, this.hpOld); const k = 1 - smooth(0, 1, this.mix); this.blend(this.pose, this.old, k); this.hp.lerp(this.hpOld, k); }
    this.top = damp(this.top, s.aim, 11, dt); this.kick = damp(this.kick, 0, 11, dt); const aim = this.cut ? 0 : this.top;
    // the running body first, then steady shoulders on top of it
    const P = this.pose; const set = () => { for (let i = 0; i < this.B; i++) B[i].quaternion.set(P[i * 4], P[i * 4 + 1], P[i * 4 + 2], P[i * 4 + 3]); B[0].position.set(this.rest.x + this.hp.x, this.rest.y + this.hp.y, this.rest.z + this.hp.z); };
    if (this.cut) { this.cutT += dt; const c = this.clips[this.cut], d = (c.n - 1) / c.fps, k = Math.min(1, this.cutT / 0.06) * (1 - smooth(d * 1.25, d * 1.7, this.cutT)); this.sample(this.cut, this.cutT * 1.15, false, this.lay, this.hpLay); for (let i = 0; i < this.B; i++) this.w1[i] = this.mask[i] * k; this.blend(P, this.lay, this.w1); if (this.cutT > d * 1.7) { this.cut = null; this.blade.visible = false; } }
    this.root.updateMatrixWorld(true); set(); this.turn.rotation.y = Math.PI; this.turn.rotation.z = -this.lean;
    if (aim > 0.01) {
      this.sample('aim', 0.05, false, this.lay, this.hpLay);
      // steady the chest: give Spine1 and Spine2 the aiming clip's own facing, turned to the target
      const mod = (Q, i, o) => { o.set(0, 0, 0, 1); const ch = []; for (let k = i; k >= 0; k = this.up[k]) ch.push(k); for (let k = ch.length - 1; k >= 0; k--) { const j = ch[k] * 4; o.multiply(_q2.set(Q[j], Q[j + 1], Q[j + 2], Q[j + 3])); } return o; };
      const yaw = s.yaw, pit = s.pitch + this.kick * 0.1, add = _qa.setFromAxisAngle(UP, yaw).multiply(new THREE.Quaternion().setFromAxisAngle(_a.set(1, 0, 0), -pit)); const orig = P.slice();
      for (let i = 0; i < this.B; i++) { const k = this.mask[i] * aim; if (k <= 0 || i === I.Spine1 || i === I.Spine2) continue; const j = i * 4; this.w1.fill(0); this.w1[i] = k; void j; this.blend1(P, this.lay, i, k); }
      for (const i of [I.Spine1, I.Spine2]) { const want = add.clone(), half = i === I.Spine1 ? 0.55 : 1; want.slerp(_q.identity(), 1 - half); want.multiply(mod(this.lay, i, new THREE.Quaternion())); const par = mod(P, this.up[i], new THREE.Quaternion()).invert(); want.premultiply(par); const j = i * 4; _q.set(orig[j], orig[j + 1], orig[j + 2], orig[j + 3]).slerp(want, aim * (i === I.Spine1 ? 0.75 : 1)); P[j] = _q.x; P[j + 1] = _q.y; P[j + 2] = _q.z; P[j + 3] = _q.w; }
      { // the head looks where he shoots
        const i = I.Head, par = mod(P, this.up[i], new THREE.Quaternion()).invert(), want = add.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(_m.extractRotation(this.bindW[i]))).premultiply(par), j = i * 4; _q.set(P[j], P[j + 1], P[j + 2], P[j + 3]).slerp(want, aim * 0.85); P[j] = _q.x; P[j + 1] = _q.y; P[j + 2] = _q.z; P[j + 3] = _q.w; }
      set();
    }
    this.root.updateMatrixWorld(true);
    // ---- weapon and arms
    const g = GUNS[s.gun]; for (const k in this.guns) this.guns[k].visible = k === s.gun && !this.cut; const M = this.root.matrixWorld;
    if (aim > 0.01) {
      const ch = _a.setFromMatrixPosition(B[I.Spine2].matrixWorld); this.root.worldToLocal(ch); const yaw = s.yaw, pit = s.pitch; _q.setFromEuler(_eu.set(pit, yaw, 0, 'YXZ')); const two = !!g.left; const off = _b.set(two ? 0.085 : 0.045, two ? 0.12 : 0.17, two ? -0.3 : -0.47); off.z += this.kick * 0.07; off.applyQuaternion(_q); ch.add(off); this.hand.position.copy(ch); this.hand.quaternion.copy(_q).multiply(_q2.setFromAxisAngle(_c.set(1, 0, 0), this.kick * 0.22)); this.hand.updateMatrixWorld(true);
      this.reach('R', this.hand.localToWorld(_c.set(0.012, -0.045, 0.06)), _d.set(0.55, -0.8, 0.25).applyQuaternion(_q), aim); if (two) this.reach('L', this.hand.localToWorld(_c.set(g.left[0], g.left[1] - 0.02, g.left[2] + 0.02)), _d.set(-0.75, -0.65, 0.1).applyQuaternion(_q), aim); else this.reach('L', this.hand.localToWorld(_c.set(-0.03, -0.06, 0.055)), _d.set(-0.7, -0.7, 0.1).applyQuaternion(_q), aim);
    } else { B[I.RHand].getWorldPosition(this.hand.position); this.root.worldToLocal(this.hand.position); this.hand.quaternion.setFromEuler(_eu.set(-0.9, 0.2, 0)); }
    if (this.blade.visible) { const h = B[I.RHand]; h.updateWorldMatrix(true, false); const a = _a.setFromMatrixPosition(h.matrixWorld), b = _b.setFromMatrixPosition(B[I.RFinger2].matrixWorld), c = _c.setFromMatrixPosition(B[I.RFinger1].matrixWorld), d = _d.setFromMatrixPosition(B[I.RFinger4].matrixWorld); const up = c.clone().sub(d).normalize(), out = b.clone().sub(a).normalize(); this.turn.worldToLocal(_e.copy(b).lerp(a, 0.35)); this.blade.position.copy(_e); const inv = this.turn.getWorldQuaternion(new THREE.Quaternion()).invert(); up.applyQuaternion(inv); out.applyQuaternion(inv); out.addScaledVector(up, -out.dot(up)).normalize(); _m.makeBasis(out, up, _c.crossVectors(out, up)); this.blade.quaternion.setFromRotationMatrix(_m); }
    for (const c of this.strips) c.update(dt, s); void M;
  }
  blend1(a, b, i, k) { const o = i * 4; let d = 0; for (let j = 0; j < 4; j++) d += a[o + j] * b[o + j]; const s = d < 0 ? -1 : 1; let l = 0; for (let j = 0; j < 4; j++) { const v = a[o + j] + (b[o + j] * s - a[o + j]) * k; a[o + j] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let j = 0; j < 4; j++) a[o + j] *= l; }
  // bend one arm so the hand lands exactly on the weapon
  reach(side, target, pole, k) {
    const I = this.i, U = this.bones[I[side + 'UpperArm']], F = this.bones[I[side + 'Forearm']], H = this.bones[I[side + 'Hand']]; const S = _a.setFromMatrixPosition(U.matrixWorld), E = V().setFromMatrixPosition(F.matrixWorld), W = V().setFromMatrixPosition(H.matrixWorld); const a = E.distanceTo(S), b = W.distanceTo(E), T = target.clone().sub(S), L = clamp(T.length(), 0.08, (a + b) * 0.995), dir = T.normalize(); const x = (a * a - b * b + L * L) / (2 * L), y = Math.sqrt(Math.max(0, a * a - x * x)); const pn = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize(); const E2 = S.clone().addScaledVector(dir, x).addScaledVector(pn, y);
    const rot = (bone, from, to) => { const d = new THREE.Quaternion().setFromUnitVectors(from.normalize(), to.normalize()); if (k < 1) d.slerp(_q2.identity(), 1 - k); const pw = bone.parent.getWorldQuaternion(new THREE.Quaternion()); bone.quaternion.premultiply(pw.clone().invert().multiply(d).multiply(pw)); bone.updateMatrixWorld(true); };
    rot(U, E.clone().sub(S), E2.clone().sub(S)); const e = V().setFromMatrixPosition(F.matrixWorld), w = V().setFromMatrixPosition(H.matrixWorld); rot(F, w.sub(e), S.clone().addScaledVector(dir, L).sub(e));
  }
  muzzle(gun, o) { return this.hand.localToWorld(o.set(...GUNS[gun].out)); }
  chest(o) { return this.bones[this.i.Spine2].getWorldPosition(o); }
}
const _eu = new THREE.Euler();
Hero.prototype.w1 = new Float32Array(80); Hero.prototype.loop = true; Hero.prototype.fade = 0.1;

// A strip of cloth, pinned along one edge.
let stripMat;
class Strip {
  constructor(h, bone, a, b, len, rows, col, wind, body) {
    this.h = h; this.bone = bone; this.n = rows; this.cols = 4; this.wind = wind; this.body = body; this.seg = len / (rows - 1); const c = h.wp[bone]; this.pin = []; const inv = h.bindW[bone].clone().invert(); for (let i = 0; i < this.cols; i++) this.pin.push(a.clone().lerp(b, i / (this.cols - 1)).add(c).applyMatrix4(inv)); this.w = a.distanceTo(b) / (this.cols - 1);
    const N = this.cols * rows; this.p = Array.from({ length: N }, () => V()); this.o = Array.from({ length: N }, () => V()); this.fresh = true; const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage)); const uv = new Float32Array(N * 2), C = new Float32Array(N * 3), ix = []; for (let r = 0; r < rows; r++) for (let q = 0; q < this.cols; q++) { const i = r * this.cols + q; uv.set([q / (this.cols - 1), r / (rows - 1)], i * 2); C.set(col, i * 3); if (r && q) ix.push(i - this.cols - 1, i - this.cols, i, i - this.cols - 1, i, i - 1); } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(ix);
    stripMat ||= std({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, defines: { USE_UV: '' } }, (s) => { s.fragmentShader = swap(s.fragmentShader, '#include <color_fragment>', '#include <color_fragment>\nfloat st = noise2( vUv * vec2( 7.0, 26.0 ) ), wv = noise2( vUv * vec2( 160.0, 620.0 ) ); diffuseColor.rgb *= ( 0.6 + 0.5 * st ) * ( 0.8 + 0.4 * wv ); if ( vUv.y > 0.93 && noise2( vUv * vec2( 34.0, 3.0 ) ) < ( vUv.y - 0.93 ) * 14.0 ) discard;'); s.fragmentShader = swap(s.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * pow( max( dot( normalize( ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz ), uSun ), 0.0 ), 3.0 ) * 0.9 * uGlow * uSunK;'); }, 'strip');
    this.mesh = new THREE.Mesh(g, stripMat); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.receiveShadow = true;
  }
  update(dt, s) {
    const { p, o, cols: C, n: R, h } = this, B = h.bones[this.bone].matrixWorld, T = (this.time = (this.time || Math.random() * 9) + dt); if (!this.mesh.parent) h.root.parent?.add(this.mesh); if (dt <= 0) return; const steps = Math.min(3, Math.ceil(dt / 0.017)), d = dt / steps;
    if (this.fresh || p[0].distanceToSquared(_a.copy(this.pin[0]).applyMatrix4(B)) > 4) { this.fresh = false; for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) { const i = r * C + q; p[i].copy(this.pin[q]).applyMatrix4(B); p[i].z += r * this.seg * 0.8; p[i].y -= r * this.seg * 0.4; o[i].copy(p[i]); } }
    { const y = h.root.position.y, k = (y - (this.y0 ?? y)) * 0.75; this.y0 = y; if (k && Math.abs(k) < 1) for (let i = C; i < p.length; i++) { p[i].y += k; o[i].y += k; } }
    const w = (s.wind ?? 1) * this.wind, back = h.bones[h.i.Spine1].getWorldPosition(_b), f = h.root.position; const drift = s.move || 0;
    for (let k = 0; k < steps; k++) {
      for (let i = 0; i < C; i++) { p[i].copy(this.pin[i]).applyMatrix4(B); o[i].copy(p[i]); }
      for (let r = 1; r < R; r++) for (let q = 0; q < C; q++) { const i = r * C + q, a = p[i], b = o[i], fl = Math.sin(T * 13 - r * 0.85 + this.bone) * 0.55 + Math.sin(T * 21.7 - r * 1.35 + q * 0.7) * 0.35, vx = (a.x - b.x) * 0.965, vy = (a.y - b.y) * 0.965, vz = (a.z - b.z) * 0.965; b.copy(a); a.x += vx + fl * 17 * w * d * d * (r / R + 0.25) + drift * d * d; a.y += vy + (-9.8 + fl * 10 * w + w * 5.5) * d * d; a.z += vz + 34 * w * d * d; }
      for (let it = 0; it < 4; it++) for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) { const i = r * C + q; if (r) this.link(p, i - C, i, this.seg, r === 1); if (q && r) this.link(p, i - 1, i, this.w * (this.body ? 1 + r * 0.05 : 1), false); }
      for (let r = 1; r < R; r++) for (let q = 0; q < C; q++) { const a = p[r * C + q]; const lim = back.z + (this.body ? 0.1 : 0.17); if (a.y > f.y + 0.7 && Math.abs(a.x - back.x) < 0.22 && a.z < lim && a.z > back.z - 0.2) a.z = lim; if (a.y < f.y + 0.05) a.y = f.y + 0.05; }
    }
    const P = this.g.attributes.position, N = this.g.attributes.normal; for (let i = 0; i < p.length; i++) P.setXYZ(i, p[i].x, p[i].y, p[i].z);
    for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) { const i = r * C + q; _c.copy(p[r * C + Math.min(q + 1, C - 1)]).sub(p[r * C + Math.max(q - 1, 0)]); _d.copy(p[Math.min(r + 1, R - 1) * C + q]).sub(p[Math.max(r - 1, 0) * C + q]); _c.cross(_d).normalize(); N.setXYZ(i, _c.x, _c.y, _c.z); } P.needsUpdate = N.needsUpdate = true;
  }
  link(p, i, j, len, fixed) { const a = p[i], b = p[j]; _c.copy(b).sub(a); const l = _c.length() || 1e-5, k = (l - len) / l; if (fixed) b.addScaledVector(_c, -k); else { a.addScaledVector(_c, k * 0.5); b.addScaledVector(_c, -k * 0.5); } }
}
