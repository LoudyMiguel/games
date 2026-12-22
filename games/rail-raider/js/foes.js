import * as THREE from 'three';
import { Robot, TYPES } from './robots.js';
import { V, clamp, damp, lerp, smooth, wrap } from './core.js';

// Everyone who does not want you on their train.
const _a = V(), _b = V(), _c = V();
Object.assign(TYPES.grunt, { hp: 40, dmg: 9, burst: 3, gap: 0.16, cool: [1.1, 2.0], bolt: 24, paint: [0.42, 0.24, 0.1] }); Object.assign(TYPES.elite, { hp: 92, dmg: 11, burst: 5, gap: 0.11, cool: [0.9, 1.6], bolt: 30, paint: [0.1, 0.16, 0.22] }); Object.assign(TYPES.runner, { hp: 34, dmg: 18, paint: [0.55, 0.12, 0.04] }); Object.assign(TYPES.drone, { hp: 30, dmg: 8, burst: 3, gap: 0.13, cool: [1.2, 2.2], bolt: 24 }); Object.assign(TYPES.heavy, { hp: 1300, dmg: 7, burst: 18, gap: 0.075, cool: [1.4, 2.2], bolt: 26, spread: 0.05, paint: [0.26, 0.16, 0.08] });

export class Foes {
  constructor(game) { this.g = game; this.list = []; }
  clear() { for (const r of this.list) { r.release(); r.sled?.release(); r.sled = null; } this.list.length = 0; }
  add(type, x, y, z, o = {}) {
    const g = this.g, r = Robot.get(type); r.spawn({ yaw: 0, x, y, z }, (o.k ?? 1) * g.toughness); Object.assign(r, { mode: o.mode || (r.t.fly ? 'come' : 'wait'), group: o.group || 0, life: 0, slot: o.slot || 0, n: o.n || 0, dive: false, bank: 0, pitch: 0, sled: null, seenT: 0, side: Math.random() < 0.5 ? -1 : 1, tx: x, wait: o.wait || 0, rockT: 3 + Math.random() * 2 }); g.scene.add(r.root); r.root.traverse((q) => { q.castShadow = true; }); if (o.sled) { r.sled = Robot.get('sled'); r.sled.spawn({ yaw: 0, x, y, z }, 1); g.scene.add(r.sled.root); } this.list.push(r); return r;
  }
  core(r, o) { return r.boss ? r.core(o) : o.set(r.pos.x, r.pos.y + (r.t.fly ? 0 : r.t.h * (r.type === 'heavy' ? 0.62 : 0.7)), r.pos.z); }
  alive(group) { return this.list.some((r) => !r.dead && (!group || r.group === group)); }
  remove(i) { const r = this.list[i]; r.release(); r.sled?.release(); r.sled = null; this.list.splice(i, 1); }
  // nearest thing along a ray: {t, r, head}
  ray(o, d, max) {
    let best = max, hit = null, head = false; for (const r of this.list) { if (r.dead) continue; if (r.boss) { const h = r.trace(o, d, best); if (h) { best = h.t; hit = r; head = h.k; } continue; }
      if (r.t.fly) { const c = _a.copy(r.pos).sub(o), t = c.dot(d); if (t < 0 || t > best) continue; if (c.lengthSq() - t * t < (r.t.r + 0.12) ** 2) { best = t; hit = r; head = false; } continue; }
      const x = o.x - r.pos.x, z = o.z - r.pos.z, R = r.t.r + 0.1, A = d.x * d.x + d.z * d.z, B = x * d.x + z * d.z, D = B * B - A * (x * x + z * z - R * R); if (D < 0 || A < 1e-8) continue; const t = (-B - Math.sqrt(D)) / A; if (t < 0 || t > best) continue; const y = o.y + d.y * t; if (y < r.pos.y || y > r.pos.y + r.t.h + 0.08) continue; best = t; hit = r; head = y > r.pos.y + r.t.h * 0.83; }
    return hit ? { t: best, r: hit, head } : null;
  }
  shootAt(r, from, spread = 0.02) {
    const g = this.g, P = g.p.pos, t = r.t, tt = from.distanceTo(P) / (t.bolt + g.speed * 0.8); const e = _b.set(P.x + g.p.vx * tt * 0.35, P.y + 1.05, P.z - g.speed * tt).sub(from).normalize(); e.x += (Math.random() - 0.5) * spread * 2; e.y += (Math.random() - 0.5) * spread; const c = t.eye.map((q) => q * 1.4 + 0.1); g.bolts.push({ p: from.clone(), v: e.clone().multiplyScalar(t.bolt), dmg: t.dmg * g.hardness, c, t: 0 }); g.fx.add({ k: 'gl', p: from.clone(), t: 0, l: 0.08, s: 0.6, c }); g.sound.laser(from.distanceTo(P), clamp(from.x * 0.12, -0.7, 0.7)); r.kick = 1;
  }
  burst(r, dt, ready, from) { const t = r.t; r.cool -= dt; if (r.burst <= 0) { if (ready && r.cool <= 0) { r.burst = t.burst; r.burstT = 0.3; r.u.uPower.value = 2.4; } return; } r.u.uPower.value = damp(r.u.uPower.value, 1, 4, dt); r.burstT -= dt; if (r.burstT > 0) return; r.burstT = t.gap; r.burst--; if (r.burst <= 0) r.cool = lerp(t.cool[0], t.cool[1], Math.random()) / this.g.hardness ** 0.5; this.shootAt(r, from(V()), t.spread || 0.025); }
  update(dt) {
    const g = this.g, P = g.p, H = P.pos; for (let i = this.list.length - 1; i >= 0; i--) {
      const r = this.list[i]; if (r.boss) { r.update(dt); continue; } if (r.dead) { this.remove(i); continue; } r.life += dt; const t = r.t, ahead = H.z - r.pos.z; if (ahead < -7 && r.mode !== 'come') { this.remove(i); continue; }
      const dx = H.x - r.pos.x, dy = H.y + 1 - r.pos.y, dist = Math.hypot(dx, ahead);
      if (r.type === 'vulture') this.bird(r, dt, ahead); else if (r.type === 'drone') {
        const w = r.life * 0.9 + r.slot * 2.1, tx = Math.sin(w) * 3.4 + (r.slot - (r.n - 1) / 2) * 1.6, ty = 2.5 + Math.sin(w * 1.7) * 0.6 + (r.slot % 2) * 0.7, tz = H.z - 13 - (r.slot % 3) * 1.8; const k = 2.4 * smooth(0, 1.5, r.life) + 0.4; r.vel.set((tx - r.pos.x) * k, (ty - r.pos.y) * k, (tz - r.pos.z) * k); r.vel.clampLength(0, 26); r.pos.addScaledVector(r.vel, dt); r.pos.z -= g.speed * dt * smooth(0, 1, r.life) * 0.9; r.yaw = Math.atan2(dx, ahead); r.pitch = clamp(Math.atan2(r.pos.y - H.y - 1, dist), -0.6, 0.6); this.burst(r, dt, r.life > 1.6 && P.alive, (o) => o.set(r.pos.x, r.pos.y - 0.15, r.pos.z + 0.35)); r.animate(dt, 0);
      } else if (r.type === 'heavy') {
        const w = r.life * 0.55, tz = H.z - 15 - Math.sin(w * 1.3) * 2, tx = Math.sin(w) * 2.3, ty = lerp(5, 0.75 + Math.sin(r.life * 2.1) * 0.12, smooth(0, 2.2, r.life)), k = r.life < 2.2 ? 1.6 : 3; r.pos.x += (tx - r.pos.x) * dt * k; r.pos.y += (ty - r.pos.y) * dt * 4; r.pos.z += (tz - r.pos.z) * dt * k - g.speed * dt; r.yaw += wrap(Math.atan2(dx, ahead) - r.yaw) * Math.min(1, dt * 6); r.pitch = clamp(Math.atan2(r.pos.y + 1.6 - H.y - 1, dist), -0.5, 0.5); r.aiming = true; r.animate(dt, 0); this.burst(r, dt, r.life > 2.6 && P.alive, (o) => r.muzzle(o)); if (r.life > 4) { r.rockT -= dt; if (r.rockT <= 0) { r.rockT = 4.5 + Math.random() * 2; g.lob(_c.set(r.pos.x, r.pos.y + 2.6, r.pos.z), 3); } }
        const s = r.sled; if (s) { s.pos.set(r.pos.x, r.pos.y - 0.12, r.pos.z); s.yaw = r.yaw * 0.6; s.root.position.copy(s.pos); s.root.rotation.set(0, s.yaw, clamp((r.pos.x - tx) * 0.2, -0.3, 0.3)); s.u.uHit.value = r.u.uHit.value; for (const q of [-1, 1]) g.fx.sprite(0, r.pos.x + q * 0.95, r.pos.y - 0.5, r.pos.z + 0.4, 0.9, 0.15, 0.9, 1.4, 0.7); }
      } else { // on the roof
        const ground = g.level.ground(r.pos.x, r.pos.z); if (ground > -50) r.pos.y = damp(r.pos.y, ground, 14, dt);
        if (r.type === 'runner') { const go = ahead < 34 && r.life > 0.2; let v = 0; if (go && ahead > -1) { v = 6.6; r.pos.z += v * dt; const wl = g.level.widthAt(r.pos.z); r.pos.x += clamp(dx, -1, 1) * dt * 2.6; r.pos.x = clamp(r.pos.x, -wl, wl); } const gap = g.level.ground(r.pos.x, r.pos.z) < -50; if (gap) { r.pos.y = damp(r.pos.y, 0.7, 10, dt); } r.yaw = Math.atan2(dx, Math.max(0.5, ahead)) * 0.7; r.vel.set(0, 0, v); if (ahead < 1.7 && ahead > -0.6 && Math.abs(dx) < 0.95 && !r.struck && H.y < r.pos.y + 1.5) { r.struck = true; r.swing = 1; g.hurt(t.dmg * g.hardness, r.pos); } r.animate(dt, v); }
        else { const see = ahead < 46 && ahead > 1.2; if (see && r.seenT <= 0) { r.seenT = 1; r.cool = 0.35 + Math.random() * 0.7; } r.yaw = damp(r.yaw, clamp(Math.atan2(dx, Math.max(0.3, ahead)), -1.2, 1.2), 7, dt); r.pitch = clamp(Math.atan2(r.pos.y + 1.3 - H.y - 1.05, dist), -0.5, 0.5); r.aiming = see; const wl = g.level.widthAt(r.pos.z) - 0.25; r.strafeT -= dt; if (r.strafeT <= 0) { r.strafeT = 0.8 + Math.random() * 1.6; r.tx = clamp((Math.random() - 0.5) * 2.6, -wl, wl); } const v = see ? clamp((r.tx - r.pos.x) * 3, -1.6, 1.6) : 0; if (!r.cover) r.pos.x += v * dt; r.vel.set(v, 0, 0); r.animate(dt, Math.abs(r.cover ? 0 : v)); this.burst(r, dt, see && ahead < 40 && P.alive, (o) => r.muzzle(o)); }
      }
      if (r.hp < r.max * 0.4 && Math.random() < dt * 6) { r.chest(_a); g.fx.smoke(_a, 1, 0.3, 0.05, 1.1); }
    }
  }
  bird(r, dt, ahead) { // sweep in from the side, line up ahead, then fold and dive
    const g = this.g, H = g.p.pos; r.wait -= dt; if (r.mode === 'come') { const a = r.life * 1.3 + r.slot * 0.9, tx = Math.sin(a) * 3.2 + (r.slot - (r.n - 1) / 2) * 1.3, ty = 4.2 + Math.cos(a * 1.3) * 0.7 + (r.slot % 2) * 0.9, tz = H.z - 17 - (r.slot % 3) * 2; const vx = (tx - r.pos.x) * 2.2, vy = (ty - r.pos.y) * 2.2, vz = (tz - r.pos.z) * 2.2; r.pos.x += clamp(vx, -16, 16) * dt; r.pos.y += clamp(vy, -9, 9) * dt; r.pos.z += clamp(vz, -34, 34) * dt - g.speed * dt; r.bank = damp(r.bank, clamp(-vx * 0.09, -0.8, 0.8), 6, dt); r.pitch = damp(r.pitch, 0.1, 6, dt); r.yaw = 0; if (r.life > 1.5 + r.slot * 0.75 + r.wait && r.wait <= 0 && Math.abs(vz) < 14 && g.p.alive) { r.mode = 'dive'; r.dive = true; r.struck = false; r.t0 = 0; r.from = r.pos.clone(); g.sound.screech(clamp(r.pos.x * 0.15, -0.8, 0.8)); r.u.uPower.value = 2.6; } }
    else if (r.mode === 'dive') { r.t0 += dt; const k = r.t0 / 1.0; if (r.t0 < 0.5) r.aimX = damp(r.aimX ?? H.x, H.x + g.p.vx * 0.2, 9, dt); const y1 = 0.95 + Math.min(H.y, 0.6) * 0.4; r.pos.x = lerp(r.from.x, r.aimX, smooth(0, 0.9, k)); r.pos.y = lerp(r.from.y, y1, smooth(0.1, 0.95, k)); r.pos.z = H.z - lerp(17, -4, k); r.pitch = lerp(0.65, 0, smooth(0.6, 1, k)); r.bank = (r.aimX - r.from.x) * 0.12; if (!r.struck && Math.abs(ahead) < 1.0 && Math.abs(r.pos.x - H.x) < 0.75 && H.y + g.p.tall > r.pos.y - 0.25 && H.y < r.pos.y + 0.4) { r.struck = true; g.hurt(r.t.dmg * g.hardness, r.pos); } if (k > 1.25) { r.mode = 'back'; r.t0 = 0; r.dive = false; r.u.uPower.value = 1; } }
    else { r.t0 += dt; r.pos.y += dt * 6; r.pos.x += r.side * dt * 7; r.pos.z += dt * (4 - r.t0 * 14) - g.speed * dt; r.bank = -r.side * 0.6; r.pitch = -0.4; if (r.t0 > 1.5) { r.mode = 'come'; r.life = 1; r.wait = 0.4 + Math.random() * 1.2; } }
    r.animate(dt, 0);
  }
}
