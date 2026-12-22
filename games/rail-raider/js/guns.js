import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { std } from './core.js';

// The pirate's five weapons. `hold` is where the hands sit on the model, `out` is the muzzle.
export const GUNS = {
  revolver: { name: 'Sandhawk', model: 'revolver', rpm: 330, dmg: 24, pellets: 1, spread: 0.006, speed: 0, ammo: Infinity, kick: 1, sound: 'pistol', color: [5, 3.2, 1.2], out: [0, 0.052, -0.27], left: null },
  rattler: { name: 'Rattler', model: 'rifle', rpm: 760, dmg: 12, pellets: 1, spread: 0.022, ammo: 150, max: 300, kick: 0.5, sound: 'rifle', color: [5, 3.4, 1.4], out: [0, 0.03, -0.72], left: [0, -0.01, -0.36] },
  breaker: { name: 'Breaker', model: 'shotgun', rpm: 105, dmg: 13, pellets: 10, spread: 0.085, ammo: 24, max: 48, kick: 2, sound: 'shotgun', color: [5, 3, 1], out: [0, 0.036, -0.75], left: [0, -0.02, -0.42] },
  coil: { name: 'Storm coil', model: 'coil', rpm: 210, dmg: 34, pellets: 1, spread: 0, ammo: 40, max: 80, kick: 0.7, sound: 'coil', chain: 4, color: [0.8, 3.4, 6], out: [0, 0.03, -0.62], left: [0, -0.04, -0.28] },
  thumper: { name: 'Thumper', model: 'thumper', rpm: 80, dmg: 130, pellets: 0, blast: 3.6, speed: 46, ammo: 8, max: 20, kick: 2.2, sound: 'cannon', color: [5, 2.4, 0.6], out: [0, 0.05, -0.66], left: [0, -0.02, -0.3] },
};
export const ORDER = ['revolver', 'rattler', 'breaker', 'coil', 'thumper'];
const HALF = Math.PI / 2;
let M;
export function gunMaterials() {
  return M ||= { metal: std({ color: 0x4a4d52, roughness: 0.32, metalness: 0.92 }), poly: std({ color: 0x2c1d13, roughness: 0.62, metalness: 0.05 }), plate: std({ color: 0x8a5a24, roughness: 0.35, metalness: 0.85 }), glow: std({ color: 0x000000, emissive: new THREE.Color(0.3, 2.2, 3.4), roughness: 1 }), hot: std({ color: 0x000000, emissive: new THREE.Color(3.4, 1.2, 0.2), roughness: 1 }) };
}
export function gunModel(kind, M) {
  const P = { metal: [], poly: [], plate: [], glow: [], hot: [] };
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
  if (kind === 'revolver') { // long barrel, brass frame, turned wooden grip
    cyl('metal', 0.0125, 0.2, 0, 0.052, -0.165); box('metal', 0.012, 0.016, 0.19, 0, 0.036, -0.16, 0.003); box('metal', 0.02, 0.008, 0.2, 0, 0.067, -0.16, 0.002); cyl('metal', 0.0265, 0.052, 0, 0.044, -0.032, 20);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; P.poly.push(new THREE.CylinderGeometry(0.0055, 0.0055, 0.053, 8).rotateX(HALF).translate(Math.cos(a) * 0.025, 0.044 + Math.sin(a) * 0.025, -0.032).toNonIndexed()); }
    box('plate', 0.022, 0.014, 0.1, 0, 0.076, -0.03, 0.003); box('plate', 0.022, 0.05, 0.03, 0, 0.044, 0.012, 0.004); box('plate', 0.02, 0.012, 0.1, 0, 0.014, -0.035, 0.003); P.metal.push(new THREE.TorusGeometry(0.021, 0.003, 6, 16).rotateY(HALF).translate(0, 0.0, -0.022).toNonIndexed());
    for (let i = 0; i < 4; i++) box('poly', 0.028 + i * 0.002, 0.032, 0.036 - i * 0.001, 0, 0.004 - i * 0.026, 0.028 + i * 0.011, 0.009); box('metal', 0.008, 0.026, 0.012, 0, 0.086, 0.03, 0.002); box('hot', 0.004, 0.008, 0.006, 0, 0.076, -0.255, 0.001);
  } else if (kind === 'coil') { // two prongs with lightning caged between them
    box('metal', 0.05, 0.07, 0.26, 0, 0.02, -0.04, 0.014); box('poly', 0.032, 0.115, 0.05, 0, -0.056, 0.02, 0.012); box('poly', 0.04, 0.08, 0.2, 0, 0.0, 0.18, 0.018); box('plate', 0.056, 0.05, 0.14, 0, 0.03, -0.24, 0.012);
    for (const s of [-1, 1]) { box('metal', 0.012, 0.028, 0.34, s * 0.036, 0.03, -0.44, 0.004); box('plate', 0.02, 0.036, 0.03, s * 0.034, 0.03, -0.6, 0.004); } for (let i = 0; i < 6; i++) P.plate.push(new THREE.TorusGeometry(0.034, 0.005, 8, 22).translate(0, 0.03, -0.31 - i * 0.045).toNonIndexed()); cyl('glow', 0.013, 0.3, 0, 0.03, -0.42, 12); box('glow', 0.004, 0.02, 0.1, 0.027, 0.03, -0.04, 0.001); box('poly', 0.034, 0.03, 0.12, 0, -0.022, -0.28, 0.008);
  } else if (kind === 'thumper') { // short, fat grenade launcher with a drum
    cyl('metal', 0.04, 0.36, 0, 0.05, -0.42, 24); cyl('plate', 0.047, 0.04, 0, 0.05, -0.6, 24); cyl('poly', 0.03, 0.005, 0, 0.05, -0.622, 20); cyl('plate', 0.082, 0.12, 0, 0.03, -0.16, 26); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.5; cyl('metal', 0.022, 0.128, Math.cos(a) * 0.054, 0.03 + Math.sin(a) * 0.054, -0.16, 14); }
    box('metal', 0.04, 0.05, 0.2, 0, 0.05, 0.0, 0.01); box('poly', 0.032, 0.115, 0.05, 0, -0.05, 0.03, 0.012); box('poly', 0.044, 0.09, 0.2, 0, 0.0, 0.19, 0.02); box('poly', 0.05, 0.05, 0.16, 0, 0.002, -0.38, 0.014); box('hot', 0.05, 0.008, 0.05, 0, 0.08, -0.02, 0.002);
  }
  const g = new THREE.Group();
  for (const [k, l] of Object.entries(P)) if (l.length) { l.forEach((q) => { for (const a of Object.keys(q.attributes)) if (a !== 'position' && a !== 'normal') q.deleteAttribute(a); }); g.add(new THREE.Mesh(mergeGeometries(l), M[k])); }
  return g;
}
