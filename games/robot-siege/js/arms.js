import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ambUniform, setAmb } from './shading.js';

// Hands and weapons. They are drawn after the world with their own depth, so a
// barrel never pokes into a wall. The glove and sleeve shapes are adapted from
// Solana Bay by oxomkbk (MIT, see CREDITS.md).

export const WEAPONS = {
  pistol: { name: 'Sidearm', mag: 14, rpm: 380, dmg: 27, pellets: 1, spread: 0.004, recoil: 0.016, reload: 1.05, auto: false, reserve: Infinity, kick: 0.9, zoom: 0.85 },
  rifle: { name: 'Pulse rifle', mag: 36, rpm: 640, dmg: 17, pellets: 1, spread: 0.011, recoil: 0.0075, reload: 1.5, auto: true, reserve: 180, max: 288, kick: 0.55, zoom: 0.78 },
  shotgun: { name: 'Breaker', mag: 7, rpm: 84, dmg: 14, pellets: 9, spread: 0.05, recoil: 0.05, reload: 1.8, auto: false, reserve: 28, max: 56, kick: 2.1, zoom: 0.88 },
  cannon: { name: 'Plasma cannon', mag: 4, rpm: 74, dmg: 150, pellets: 0, spread: 0, recoil: 0.045, reload: 2.1, auto: false, reserve: 8, max: 24, kick: 2.2, zoom: 0.85, blast: 3.8 },
};
const V = (x, y, z) => new THREE.Vector3(x, y, z), HALF = Math.PI / 2;
const HOLD = {
  pistol: { gun: [0.115, -0.115, -0.33], ads: [0, -0.066, -0.3], muzzle: [0, 0.028, -0.185], grip: V(0, -0.048, 0.004), rake: 0.22, support: V(-0.016, -0.064, 0.006), supRake: 0.22, rw: V(0.01, -0.1, 0.05), re: V(0.16, -0.36, 0.42), lw: V(-0.03, -0.1, 0.05), le: V(-0.2, -0.36, 0.4) },
  rifle: { gun: [0.145, -0.15, -0.4], ads: [0, -0.1035, -0.3], muzzle: [0, 0.03, -0.7], grip: V(0, -0.055, 0.0), rake: 0.25, support: V(0, -0.012, -0.36), supRake: 1.45, rw: V(0.01, -0.105, 0.05), re: V(0.17, -0.37, 0.42), lw: V(-0.02, -0.04, -0.34), le: V(-0.24, -0.34, 0.02) },
  shotgun: { gun: [0.15, -0.155, -0.4], ads: [0, -0.078, -0.32], muzzle: [0, 0.036, -0.73], grip: V(0, -0.045, 0.02), rake: 0.25, support: V(0, -0.036, -0.42), supRake: 1.45, rw: V(0.01, -0.095, 0.07), re: V(0.17, -0.36, 0.44), lw: V(-0.02, -0.066, -0.4), le: V(-0.24, -0.34, 0) },
  cannon: { size: 0.8, gun: [0.19, -0.19, -0.44], ads: [0.05, -0.135, -0.4], muzzle: [0, 0.03, -0.6], grip: V(0, -0.07, 0.0), rake: 0.2, support: V(-0.004, -0.05, -0.3), supRake: 1.45, rw: V(0.01, -0.12, 0.05), re: V(0.17, -0.38, 0.42), lw: V(-0.02, -0.08, -0.28), le: V(-0.24, -0.36, 0.06) },
};

function capsule(a, b, r, mat, seg = 10) {
  const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, d.length()), 5, seg), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m;
}
function sleeve(a, b, r0, r1, mat) {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r1, r0, d.length(), 18, 8, true), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = Math.atan2(z, x), f = 1 + 0.05 * Math.sin(q * 3 + y * 40) * Math.sin(y * 25) + 0.025 * Math.sin(q * 7 - y * 70); p.setXYZ(i, x * f, y, z * f); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m;
}
function pad(x, y, z, mat) {
  const g = new THREE.BoxGeometry(x, y, z, 6, 6, 6), p = g.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = V(v.x / (x / 2), v.y / (y / 2), v.z / (z / 2)), k = n.clone().normalize().lerp(n, 0.45); p.setXYZ(i, k.x * x / 2, k.y * y / 2, k.z * z / 2); }
  g.computeVertexNormals(); return new THREE.Mesh(g, mat);
}
function fist(c, rake, side, M, trigger) {
  const g = new THREE.Group(); g.position.copy(c); g.rotation.x = -rake;
  const b = pad(0.05, 0.088, 0.07, M.glove); b.position.set(0.002 * side, -0.004, 0.016); g.add(b);
  for (let k = 0; k < (trigger ? 3 : 4); k++) { const y = (trigger ? 0.004 : 0.02) - k * 0.021; g.add(capsule(V(0.022 * side, y, -0.012), V(-0.02 * side, y - 0.002, -0.016), 0.0115, M.glove)); const p = pad(0.018, 0.014, 0.012, M.guard); p.position.set(0.021 * side, y, -0.006); g.add(p); }
  g.add(capsule(V(-0.024 * side, 0.02, 0.03), V(-0.022 * side, 0.034, -0.022), 0.0105, M.glove));
  if (trigger) g.add(capsule(V(0.02 * side, 0.03, 0.012), V(0.018 * side, 0.034, -0.03), 0.0098, M.glove));
  const k = pad(0.046, 0.014, 0.034, M.guard); k.position.set(0.004 * side, 0.03, 0.038); g.add(k); return g;
}
function forearm(w, e, M) {
  const g = new THREE.Group(), d = e.clone().sub(w).normalize(), c = w.clone().addScaledVector(d, 0.06);
  g.add(sleeve(w, c, 0.029, 0.034, M.guard), sleeve(c.clone().addScaledVector(d, -0.01), e, 0.041, 0.058, M.sleeve));
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.006, 8, 24), M.guard); r.position.copy(c).addScaledVector(d, 0.004); r.quaternion.setFromUnitVectors(V(0, 0, 1), d); g.add(r);
  const p = pad(0.05, 0.014, 0.12, M.plate); p.position.copy(c).addScaledVector(d, 0.11); p.quaternion.setFromUnitVectors(V(0, 0, 1), d); p.translateY(0.05); g.add(p); return g;
}

function gunModel(kind, M) {
  const P = { metal: [], poly: [], plate: [], glow: [] };
  const box = (m, sx, sy, sz, x, y, z, b = 0.004) => {
    const s = new THREE.Shape(), w = sx / 2, h = sy / 2; b = Math.min(b, w * 0.45, h * 0.45);
    s.moveTo(-w + b, -h); s.lineTo(w - b, -h); s.lineTo(w, -h + b); s.lineTo(w, h - b); s.lineTo(w - b, h); s.lineTo(-w + b, h); s.lineTo(-w, h - b); s.lineTo(-w, -h + b); s.closePath();
    const bz = Math.min(0.0025, sz * 0.2), g = new THREE.ExtrudeGeometry(s, { depth: sz - bz * 2, bevelEnabled: true, bevelThickness: bz, bevelSize: bz * 0.8, bevelOffset: -bz * 0.8, bevelSegments: 2 }); g.translate(x, y, z - sz / 2 + bz); P[m].push(g.index ? g.toNonIndexed() : g);
  };
  const cyl = (m, r, l, x, y, z, seg = 18, r2 = r) => P[m].push(new THREE.CylinderGeometry(r2, r, l, seg).rotateX(-HALF).translate(x, y, z).toNonIndexed());
  if (kind === 'rifle') {
    box('metal', 0.044, 0.062, 0.36, 0, 0.022, -0.1, 0.01); box('poly', 0.05, 0.056, 0.26, 0, 0.022, -0.4, 0.014); for (let i = 0; i < 6; i++) { box('metal', 0.054, 0.012, 0.018, 0, 0.038, -0.3 - i * 0.038, 0.004); }
    for (const s of [-1, 1]) box('glow', 0.002, 0.008, 0.2, s * 0.0262, 0.012, -0.4, 0.0005);
    cyl('metal', 0.0125, 0.2, 0, 0.03, -0.6); cyl('metal', 0.021, 0.075, 0, 0.03, -0.665); for (let i = 0; i < 3; i++) box('poly', 0.046, 0.007, 0.01, 0, 0.03, -0.645 - i * 0.018, 0.002);
    box('poly', 0.03, 0.115, 0.046, 0, -0.056, 0.0, 0.01); box('plate', 0.032, 0.15, 0.062, 0, -0.075, -0.165, 0.008); box('glow', 0.034, 0.07, 0.012, 0, -0.07, -0.165, 0.002); box('poly', 0.036, 0.03, 0.09, 0, -0.012, -0.165, 0.006);
    box('poly', 0.04, 0.074, 0.2, 0, 0.002, 0.2, 0.014); box('metal', 0.024, 0.026, 0.08, 0, 0.024, 0.09, 0.006); box('metal', 0.044, 0.1, 0.02, 0, -0.008, 0.3, 0.008);
    box('metal', 0.02, 0.01, 0.4, 0, 0.058, -0.2, 0.002); for (let i = 0; i < 16; i++) box('metal', 0.022, 0.005, 0.011, 0, 0.0645, -0.02 - i * 0.022, 0.001);
    // red-dot sight: a frame you can look through
    box('metal', 0.034, 0.012, 0.062, 0, 0.072, -0.1, 0.003); for (const s of [-1, 1]) box('metal', 0.004, 0.046, 0.05, s * 0.019, 0.1, -0.1, 0.0015); box('metal', 0.042, 0.005, 0.05, 0, 0.1235, -0.1, 0.002); box('plate', 0.012, 0.012, 0.03, 0.026, 0.085, -0.1, 0.003);
    box('plate', 0.046, 0.02, 0.12, 0, 0.034, 0.0, 0.005); cyl('metal', 0.006, 0.03, 0.03, 0.03, 0.02, 10);
  } else if (kind === 'shotgun') {
    box('metal', 0.048, 0.066, 0.3, 0, 0.018, -0.1, 0.012); cyl('metal', 0.0165, 0.46, 0, 0.036, -0.48); cyl('metal', 0.0145, 0.38, 0, -0.001, -0.44); box('metal', 0.05, 0.07, 0.022, 0, 0.018, -0.64, 0.01); cyl('poly', 0.021, 0.05, 0, 0.036, -0.7);
    box('poly', 0.056, 0.05, 0.17, 0, -0.002, -0.42, 0.016); for (let i = 0; i < 7; i++) box('metal', 0.059, 0.034, 0.006, 0, -0.004, -0.36 - i * 0.02, 0.01);
    box('poly', 0.032, 0.115, 0.05, 0, -0.05, 0.02, 0.012); box('poly', 0.042, 0.09, 0.24, 0, -0.012, 0.19, 0.02); box('plate', 0.044, 0.1, 0.018, 0, -0.014, 0.315, 0.012); box('plate', 0.051, 0.03, 0.14, 0, 0.022, -0.06, 0.006);
    for (let i = 0; i < 4; i++) { P.plate.push(new THREE.CylinderGeometry(0.0095, 0.0095, 0.056, 12).translate(-0.034, 0.012, -0.01 - i * 0.025).toNonIndexed()); }
    box('metal', 0.014, 0.008, 0.34, 0, 0.057, -0.2, 0.002); box('glow', 0.005, 0.009, 0.006, 0, 0.066, -0.66, 0.001); box('metal', 0.02, 0.014, 0.01, 0, 0.066, -0.02, 0.002);
  } else if (kind === 'cannon') {
    cyl('metal', 0.05, 0.34, 0, 0.03, -0.16, 26); cyl('poly', 0.058, 0.08, 0, 0.03, 0.03, 26); cyl('metal', 0.04, 0.2, 0, 0.03, -0.42, 26); cyl('plate', 0.056, 0.05, 0, 0.03, -0.35, 26); cyl('plate', 0.05, 0.03, 0, 0.03, -0.53, 26, 0.058); cyl('glow', 0.034, 0.006, 0, 0.03, -0.545, 24);
    for (let i = 0; i < 4; i++) { P.glow.push(new THREE.TorusGeometry(0.043, 0.0045, 8, 28).translate(0, 0.03, -0.4 - i * 0.03).toNonIndexed()); }
    for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; box('poly', 0.012, 0.018, 0.24, Math.sin(a) * 0.052, 0.03 + Math.cos(a) * 0.052, -0.16, 0.004); }
    box('poly', 0.032, 0.12, 0.05, 0, -0.07, 0.0, 0.012); box('poly', 0.034, 0.034, 0.16, -0.004, -0.038, -0.3, 0.01); box('metal', 0.05, 0.08, 0.14, 0, 0.0, 0.14, 0.014); box('plate', 0.03, 0.04, 0.12, 0.062, 0.04, -0.12, 0.008); box('glow', 0.004, 0.02, 0.08, 0.079, 0.04, -0.12, 0.001);
  }
  const g = new THREE.Group();
  for (const [k, l] of Object.entries(P)) if (l.length) { l.forEach((q) => { for (const a of Object.keys(q.attributes)) if (a !== 'position' && a !== 'normal') q.deleteAttribute(a); }); g.add(new THREE.Mesh(mergeGeometries(l), M[k])); }
  return g;
}

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), ease = (x) => x * x * (3 - 2 * x);

export class Arms {
  constructor(assets, probes, camera) {
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(52, 1, 0.01, 5); this.probes = probes; this.world = camera;
    this.amb = ambUniform(); const amb = this.amb;
    const lit = (m) => { m.defines = { ...(m.defines || {}), RS_AMB: 1, RS_VIEWMODEL: 1 }; m.onBeforeCompile = (s) => { s.uniforms.uAC = amb; }; m.customProgramCacheKey = () => 'arms'; return m; };
    const std = (o) => lit(new THREE.MeshStandardMaterial(o));
    const M = this.M = {
      metal: std({ color: 0x2b2f35, roughness: 0.34, metalness: 0.92, envMapIntensity: 1.2 }), poly: std({ color: 0x17181b, roughness: 0.62, metalness: 0.1 }), plate: std({ color: 0xa8380f, roughness: 0.42, metalness: 0.25 }),
      glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 2.4, 3.2) }), glove: std({ color: 0x1c1d20, roughness: 0.72 }), guard: std({ color: 0x34373d, roughness: 0.45, metalness: 0.35 }), sleeve: std({ color: 0x2c3a40, roughness: 0.9 }),
    };
    this.root = new THREE.Group(); this.pivot = new THREE.Group(); this.root.add(this.pivot); this.scene.add(this.root);
    this.sun = new THREE.DirectionalLight(0xffc48a, 0); this.scene.add(this.sun, this.sun.target);
    this.flashLight = new THREE.PointLight(0xffb060, 0, 3, 1.6); this.root.add(this.flashLight);
    this.guns = {};
    for (const [k, H] of Object.entries(HOLD)) {
      const g = new THREE.Group();
      if (k === 'pistol') { const src = assets.models.pistol; const m = new THREE.Mesh(src.geometry, lit(src.material.clone())); m.rotation.y = HALF; m.position.set(0, -0.042, -0.02); g.add(m); } else g.add(gunModel(k, M));
      const hands = new THREE.Group(); hands.add(fist(H.grip, H.rake, 1, M, true), forearm(H.rw, H.re, M));
      const sup = new THREE.Group(); sup.add(fist(H.support, H.supRake, -1, M, false), forearm(H.lw, H.le, M)); hands.add(sup); g.add(hands); g.userData.sup = sup; g.scale.setScalar(H.size || 1);
      g.traverse((o) => { o.frustumCulled = false; }); g.visible = false; this.pivot.add(g); this.guns[k] = g;
    }
    // muzzle flash: a hot star that never looks the same twice
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), im = x.createImageData(128, 128);
    for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const dx = (i - 63.5) / 64, dy = (j - 63.5) / 64, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), s = 0.42 + 0.3 * Math.pow(Math.abs(Math.cos(a * 2.5 + 0.4)), 6) + 0.16 * Math.pow(Math.abs(Math.sin(a * 3.5)), 10), v = Math.max(0, 1 - r / s) ** 1.6, o = (j * 128 + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = v * 255; im.data[o + 3] = 255; }
    x.putImageData(im, 0, 0);
    this.flash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: new THREE.Color(9, 5, 2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.flash.visible = false; this.pivot.add(this.flash);
    this.pass = new RenderPass(this.scene, this.camera); this.pass.clear = false; this.pass.clearDepth = true;
    Object.assign(this, { cur: null, show: 0, kick: 0, kv: 0, sway: new THREE.Vector2(), sv: new THREE.Vector2(), phase: 0, flashT: 0, ly: 0, lp: 0, ads: 0, roll: 0 });
  }
  fired(w, plasma) { this.kv += 7.5 * w.kick; this.flashT = 0.045; this.flash.material.color.setRGB(...(plasma ? [2, 7, 9] : [9, 5, 2])); this.flash.rotation.z = Math.random() * 6; const s = 0.13 + Math.random() * 0.07 + w.kick * 0.045; this.flash.scale.set(s, s, 1); }
  muzzle(o) { const H = HOLD[this.cur || 'pistol']; this.pivot.updateWorldMatrix(true, false); this.pivot.localToWorld(o.set(...H.muzzle)); // from the hands' lens to the world's lens
    const c = this.world, k = Math.tan((this.camera.fov * Math.PI) / 360) / Math.tan((c.fov * Math.PI) / 360); c.worldToLocal(o); o.x /= k; o.y /= k; return c.localToWorld(o); }
  update(dt, s) {
    const cam = this.world, C = this.camera; C.position.copy(cam.position); C.quaternion.copy(cam.quaternion); C.aspect = cam.aspect; C.fov = cam.aspect < 1 ? 66 : 52; C.updateProjectionMatrix(); this.root.position.copy(cam.position); this.root.quaternion.copy(cam.quaternion);
    setAmb(this.amb, this.probes, cam.position.x, cam.position.y, cam.position.z, Math.min(1, dt * 8));
    this.sun.position.copy(cam.position).add(s.sunDir); this.sun.target.position.copy(cam.position); this.sun.intensity = damp(this.sun.intensity, s.inSun ? 9 : 0, 10, dt);
    if (s.weapon !== this.cur) { this.show -= dt * 6.5; if (this.show <= 0 || !this.cur) { this.show = 0; if (this.cur) this.guns[this.cur].visible = false; this.cur = s.weapon; this.guns[this.cur].visible = true; } } else this.show = Math.min(1, this.show + dt * 4.2);
    const H = HOLD[this.cur], dy = Math.atan2(Math.sin(s.yaw - this.ly), Math.cos(s.yaw - this.ly)), dp = s.pitch - this.lp; this.ly = s.yaw; this.lp = s.pitch;
    const cl = (v, m) => Math.max(-m, Math.min(m, v)), tx = cl((dy / Math.max(dt, 1e-3)) * 0.011, 0.045), ty = cl((-dp / Math.max(dt, 1e-3)) * 0.009, 0.035);
    this.sv.x += ((tx - this.sway.x) * 130 - this.sv.x * 18) * dt; this.sv.y += ((ty - this.sway.y) * 130 - this.sv.y * 18) * dt; this.sway.addScaledVector(this.sv, dt);
    this.ads = damp(this.ads, s.ads ? 1 : 0, 14, dt); const a = ease(Math.min(1, this.ads)), mv = s.grounded ? Math.min(1, s.speed / 5) : 0; this.phase += dt * (s.speed > 0.4 && s.grounded ? 3 + s.speed * 1.15 : 0);
    const step = Math.min(dt, 0.02); for (let t = dt; t > 0; t -= step) { this.kv += (-this.kick * 270 - this.kv * 21) * Math.min(t, step); this.kick += this.kv * Math.min(t, step); }
    const rl = s.reload > 0 ? 1 - s.reload : 0, rk = rl > 0 ? Math.sin(Math.min(1, rl) * Math.PI) : 0, low = 1 - ease(Math.max(0, this.show));
    this.roll = damp(this.roll, cl(s.side * 0.05, 0.06), 6, dt);
    const g = this.pivot.position; g.set(...H.gun).lerp(V(...H.ads), a); if (C.aspect < 1) g.x *= 1 - 0.42 * (1 - a);
    g.x += Math.sin(this.phase) * 0.011 * mv * (1 - a * 0.85) + this.sway.x * (1 - a * 0.7); g.y += -Math.abs(Math.cos(this.phase)) * 0.011 * mv * (1 - a * 0.85) + Math.sin(s.time * 1.6) * 0.0018 + this.sway.y * (1 - a * 0.7) - low * 0.3 - rk * 0.075 + cl(-s.vy * 0.004, 0.025); g.z += this.kick * 0.075;
    this.pivot.rotation.set(this.kick * 0.11 * (1 - a * 0.6) + low * -0.7 - rk * 0.35, this.sway.x * 1.2 + rk * 0.25, this.roll - this.sway.x * 1.4 + rk * 0.5);
    const sup = this.guns[this.cur].userData.sup, d = rk > 0 ? Math.sin(Math.min(1, rl * 1.15) * Math.PI) : 0; sup.position.set(-0.02 * d, -0.16 * d, 0.12 * d); if (this.cur === 'shotgun') sup.position.z += Math.max(0, this.kick) * 0.09;
    this.flashT -= dt; const on = this.flashT > 0; this.flash.visible = on; if (on) this.flash.position.set(...H.muzzle); this.flashLight.intensity = on ? 0.32 : 0; this.flashLight.position.copy(g).add(V(H.muzzle[0], H.muzzle[1] + 0.09, H.muzzle[2] - 0.06));
    this.M.glow.color.setRGB(0.35, 2.4, 3.2).multiplyScalar(s.empty ? 0.12 : 0.85 + 0.15 * Math.sin(s.time * 5));
  }
}
