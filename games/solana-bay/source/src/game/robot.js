import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createLitMaterial } from '../render/materials.js';
import { Character } from './character.js';

// ----------------------------------------------------------------------------
// Cyber robot: the enemy in every fight. It has the same joints as Character,
// so it borrows that class's walk, run, aim and crouch animation, but the body
// is hard-surface armour over pistons with glowing optics and a reactor core.
// ----------------------------------------------------------------------------

const PAINT = ['#c9372c', '#d9822b', '#d8dde2', '#2f6fb3'];

export class Robot {
  constructor(lights, { seed = 0 } = {}) {
    const mat = (hex, rough, metal, coat = 0) => createLitMaterial(lights, { color: new THREE.Color(hex), roughness: rough, metalness: metal, clearcoat: coat, clearcoatRoughness: 0.15 }, { key: 'char', wet: 0.3 });
    this.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.07, 0.04) });
    this.core = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 3.2, 4.6) });
    const M = {
      steel: mat('#59616b', 0.28, 0.95),
      dark: mat('#15181c', 0.42, 0.8),
      plate: mat(PAINT[seed % PAINT.length], 0.34, 0.35, 1),
      glow: this.glow, core: this.core,
    };
    this.root = new THREE.Group();
    this.root.name = 'robot';
    this.parts = [];
    const J = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    const add = (joint, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = null) => {
      const g = geo.index ? geo.toNonIndexed() : geo;
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), s ? new THREE.Vector3(...s) : new THREE.Vector3(1, 1, 1)));
      this.parts.push([joint, g, m]);
    };
    const box = (w, h, d, r = 0.015) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
    const cyl = (r1, r2, h, n = 18) => new THREE.CylinderGeometry(r1, r2, h, n);
    const ball = (r) => new THREE.SphereGeometry(r, 18, 12);

    // ---- pelvis and torso
    this.hips = J(this.root, 0, 0.98, 0);
    add(this.hips, box(0.27, 0.13, 0.19, 0.04), M.dark, 0, -0.01, 0);
    add(this.hips, box(0.13, 0.15, 0.05, 0.02), M.plate, 0, -0.04, 0.095, 0.18);
    this.spine = J(this.hips, 0, 0.06, 0);
    for (let i = 0; i < 4; i++) add(this.spine, cyl(0.082 - i * 0.004, 0.086 - i * 0.004, 0.032), i % 2 ? M.steel : M.dark, 0, 0.03 + i * 0.038, 0); // flexible waist
    for (const s of [-1, 1]) add(this.spine, cyl(0.014, 0.014, 0.2, 10), M.steel, s * 0.105, 0.1, 0.02, 0, 0, s * -0.12); // waist pistons
    add(this.spine, box(0.4, 0.25, 0.24, 0.06), M.steel, 0, 0.32, 0);
    add(this.spine, box(0.165, 0.2, 0.06, 0.03), M.plate, -0.1, 0.345, 0.115, -0.12, -0.16, 0);
    add(this.spine, box(0.165, 0.2, 0.06, 0.03), M.plate, 0.1, 0.345, 0.115, -0.12, 0.16, 0);
    add(this.spine, box(0.2, 0.08, 0.05, 0.02), M.dark, 0, 0.215, 0.105);
    add(this.spine, new THREE.TorusGeometry(0.04, 0.011, 10, 28), M.dark, 0, 0.32, 0.142);
    add(this.spine, cyl(0.033, 0.033, 0.02, 24), M.core, 0, 0.32, 0.14, Math.PI / 2); // reactor
    add(this.spine, box(0.27, 0.24, 0.1, 0.03), M.dark, 0, 0.33, -0.15); // power pack
    for (const s of [-1, 1]) add(this.spine, box(0.022, 0.15, 0.012, 0.005), M.glow, s * 0.075, 0.34, -0.202);
    this.chest = J(this.spine, 0, 0.44, 0);
    this.neck = J(this.chest, 0, 0.06, 0);
    for (let i = 0; i < 3; i++) add(this.neck, cyl(0.043, 0.043, 0.018), i % 2 ? M.steel : M.dark, 0, -0.03 + i * 0.026, 0);
    for (const s of [-1, 1]) add(this.neck, cyl(0.009, 0.009, 0.09, 8), M.steel, s * 0.045, 0.005, -0.015, 0.2);

    // ---- head: visor slot, brow, jaw guard, antenna
    this.head = J(this.neck, 0, 0.068, 0.012);
    add(this.head, box(0.155, 0.19, 0.19, 0.055), M.steel, 0, 0.1, -0.005);
    add(this.head, box(0.165, 0.06, 0.2, 0.025), M.plate, 0, 0.18, -0.005);
    add(this.head, box(0.142, 0.052, 0.05, 0.02), M.dark, 0, 0.118, 0.078);
    add(this.head, box(0.112, 0.016, 0.012, 0.005), M.glow, 0, 0.12, 0.104); // visor
    add(this.head, box(0.095, 0.06, 0.05, 0.018), M.dark, 0, 0.04, 0.078, 0.25);
    for (let i = -1; i <= 1; i++) add(this.head, box(0.012, 0.04, 0.01, 0.003), M.steel, i * 0.024, 0.042, 0.105, 0.25);
    for (const s of [-1, 1]) add(this.head, cyl(0.032, 0.036, 0.025, 20), M.dark, s * 0.086, 0.1, -0.01, 0, 0, Math.PI / 2);
    add(this.head, cyl(0.004, 0.006, 0.13, 8), M.steel, 0.09, 0.2, -0.03, -0.25);
    add(this.head, ball(0.009), M.glow, 0.09, 0.263, -0.046);
    this.eyes = [];

    // ---- arms
    this.arms = [];
    for (const s of [-1, 1]) {
      const sh = J(this.chest, s * 0.215, -0.02, 0);
      add(sh, ball(0.066), M.dark);
      add(sh, new THREE.SphereGeometry(0.1, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), M.plate, s * 0.018, 0.005, 0, 0, 0, s * -0.45, [1, 0.9, 1.1]);
      const upper = J(sh, 0, 0, 0);
      add(upper, cyl(0.034, 0.03, 0.24), M.dark, 0, -0.14, 0);
      add(upper, box(0.078, 0.15, 0.09, 0.025), M.steel, s * 0.008, -0.155, 0);
      const elbow = J(upper, 0, -0.29, 0);
      add(elbow, cyl(0.044, 0.044, 0.088, 20), M.dark, 0, 0, 0, 0, 0, Math.PI / 2);
      add(elbow, cyl(0.02, 0.02, 0.094, 16), M.glow, 0, 0, 0, 0, 0, Math.PI / 2);
      add(elbow, cyl(0.03, 0.026, 0.23), M.dark, 0, -0.13, 0);
      add(elbow, box(0.088, 0.17, 0.095, 0.03), M.plate, s * 0.006, -0.14, 0);
      add(elbow, cyl(0.011, 0.011, 0.2, 8), M.steel, s * -0.045, -0.12, -0.03);
      const hand = J(elbow, 0, -0.275, 0);
      add(hand, box(0.066, 0.08, 0.036, 0.012), M.steel, 0, -0.04, 0.004);
      const fingers = [];
      for (let f = 0; f < 3; f++) {
        const base = J(hand, (f - 1) * 0.021 * -s, -0.082, 0.004);
        add(base, box(0.015, 0.042, 0.018, 0.004), M.dark, 0, -0.016, 0);
        const mid = J(base, 0, -0.036, 0);
        add(mid, box(0.013, 0.036, 0.016, 0.004), M.steel, 0, -0.014, 0);
        fingers.push({ base, mid });
      }
      const thumb = J(hand, s * -0.036, -0.035, 0.016);
      add(thumb, box(0.016, 0.046, 0.018, 0.004), M.dark, 0, -0.02, 0);
      thumb.rotation.set(0.5, 0, s * 0.6);
      this.arms.push({ sh, upper, elbow, hand, fingers, thumb, side: s });
    }

    // ---- legs
    this.legs = [];
    for (const s of [-1, 1]) {
      const hip = J(this.hips, s * 0.1, -0.04, 0);
      add(hip, ball(0.07), M.dark);
      add(hip, cyl(0.042, 0.036, 0.4), M.dark, 0, -0.22, 0);
      add(hip, box(0.12, 0.27, 0.13, 0.04), M.steel, s * 0.008, -0.2, 0.004);
      add(hip, box(0.1, 0.19, 0.03, 0.014), M.plate, s * 0.01, -0.2, 0.072);
      const knee = J(hip, 0, -0.45, 0);
      add(knee, cyl(0.054, 0.054, 0.1, 22), M.dark, 0, 0, 0, 0, 0, Math.PI / 2);
      add(knee, cyl(0.022, 0.022, 0.106, 16), M.glow, 0, 0, 0, 0, 0, Math.PI / 2);
      add(knee, box(0.09, 0.09, 0.05, 0.022), M.plate, 0, 0, 0.055);
      add(knee, cyl(0.034, 0.028, 0.38), M.dark, 0, -0.21, 0);
      add(knee, box(0.105, 0.27, 0.12, 0.04), M.steel, 0, -0.21, -0.002);
      add(knee, box(0.085, 0.22, 0.028, 0.013), M.plate, 0, -0.21, 0.064);
      add(knee, cyl(0.013, 0.013, 0.3, 8), M.steel, 0, -0.2, -0.075);
      const ankle = J(knee, 0, -0.44, 0);
      add(ankle, ball(0.04), M.dark);
      add(ankle, box(0.105, 0.06, 0.17, 0.022), M.steel, 0, -0.048, 0.03);
      add(ankle, box(0.115, 0.045, 0.09, 0.018), M.plate, 0, -0.052, 0.125);
      add(ankle, box(0.09, 0.05, 0.06, 0.018), M.dark, 0, -0.052, -0.07);
      this.legs.push({ hip, knee, ankle, side: s });
    }
    this.buildMeshes();

    Object.assign(this, {
      phase: seed, blendRun: 0, blendMove: 0, air: 0, land: 0, t: seed * 1.7, lean: 0, bank: 0, prevSpeed: 0, accLean: 0, turn: 0, blinkAt: 1e9,
      lookYaw: 0, lookPitch: 0, aim: 0, twoHanded: false, crouch: 0, crouchB: 0, aimB: 0, headYaw: 0, headPitch: 0,
    });
  }

  // lights sputter and go out once the robot is destroyed
  shutDown(t) {
    const k = t > 1.1 ? 0 : Math.max(0, 1 - t / 1.1) * (Math.sin(t * 61) > -0.2 ? 1 : 0.1);
    this.glow.color.setRGB(2.6 * k + 0.02, 0.07 * k + 0.01, 0.04 * k + 0.01);
    this.core.color.setRGB(0.5 * k + 0.01, 3.2 * k + 0.02, 4.6 * k + 0.02);
  }

  dispose() {
    this.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
    this.glow.dispose(); this.core.dispose();
  }
}

for (const k of ['buildMeshes', 'animate', 'overlay', 'landed']) Robot.prototype[k] = Character.prototype[k];
