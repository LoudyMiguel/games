import * as T from 'three'
import { V, C, clamp, smooth, noise, rng, sin, cos, floor, PI, Batch, Instances, group } from './core.mjs'
import { road, at } from './track.mjs'
import { lam } from './light.mjs'
import { treeBatch } from './botany.mjs'
import { maps } from './materials.mjs'

// Build several bunches of trailing leaves in a tangent frame. X follows
// the road, Y follows the rake of the wall, Z faces into the lane.
// The same parts can be planted on either side, at different scales.
export function creeper(seed, n, vigor) {
  const rand = rng(seed)
  const b = new Batch()
  function blade(p, q, dir, w, tint) {
    // Select the pale midrib and veined area of one leaf from the shrub scan.
    const points = [
      p,
      p.clone().lerp(q, 0.47).addScaledVector(dir, -w),
      q,
      p.clone().lerp(q, 0.47).addScaledVector(dir, w),
      p.clone().lerp(q, 0.46),
    ]
    points[4].z += 0.028
    const coords = [
      [0.607, 0.441],
      [0.557, 0.513],
      [0.558, 0.617],
      [0.594, 0.547],
      [0.581, 0.542],
    ]
    const j = b.p.length / 3
    for (let i = 0; i < points.length; i++) {
      let k = points[i],
        col = tint.clone().multiplyScalar([0.52, 1.07, 0.83, 0.82, 1.19][i])
      b.v(k.x, k.y, k.z, col, ...coords[i])
    }
    b.i.push(j, j + 1, j + 4, j + 1, j + 2, j + 4, j + 2, j + 3, j + 4, j + 3, j, j + 4)
  }
  for (let i = 0; i < n; i++) {
    let off = (i + 0.5 + rand() * 0.7) / n - 0.5,
      a = rand() * 2 * PI,
      drift = rand() * 0.28 - 0.14
    let l = (0.5 + 0.55 * rand()) * (1 - 0.82 * Math.abs(off)),
      t = 7 + floor(rand() * 8 * vigor)
    let base = rand() * 0.151
    const stem = (k) =>
      V(
        off * 0.91 + drift * k + 0.052 * sin(k * 6 + a),
        0.036 - l * k,
        0.067 + base + 0.043 * cos(k * 11 + a) + k * 0.052
      )
    let p = stem(0)
    for (let j = 1; j <= t; j++) {
      let k = j / t,
        q = stem(k),
        d = j % 2 === 0 ? 1 : -1
      const w = 0.007 * (1 - k * 0.68)
      b.q(
        p.clone().add(V(w, 0, 0)),
        q.clone().add(V(w, 0, 0)),
        q.clone().sub(V(w, 0, 0)),
        p.clone().sub(V(w, 0, 0)),
        C(0x79603b),
        0.23,
        0.25
      )
      const len = (0.071 + rand() * 0.14) * (1 - k * 0.43) * vigor
      const bend = d * (0.42 + rand() * 0.98)
      const tip = q.clone().add(V(len * sin(bend), -len * cos(bend), 0.015 + rand() * len * 0.7))
      const tint = C(0x89c757)
        .lerp(C(0xffef8d), 0.055 + rand() * 0.4)
        .multiplyScalar((0.48 + 0.84 * rand()) * (0.7 + 0.65 * base + 0.26 * k) * 1.93)
      blade(q, tip, V(cos(bend), sin(bend), rand() - 0.5), len * (0.24 + 0.191 * rand()), tint)
      if (rand() > 0.44) {
        const y = q.clone().add(V(-len * 0.77 * sin(bend), -len * 0.71 * cos(bend), 0.073))
        blade(q, y, V(cos(bend), -sin(bend), rand() - 0.5), len * 0.26, tint.clone().multiplyScalar(0.89))
      }
      p = q
    }
  }
  return b.geometry()
}
const iron = C(0x646b67),
  rim = C(0x988d79),
  hole = C(0x131815),
  dark = C(0x30362e)
export class Runoff {
  constructor() {
    const m = lam('ivy', { side: T.DoubleSide, map: maps.thicket, alphaTest: 0 })
    m.shadowSide = T.DoubleSide
    this.hangs = [
      new Instances(creeper(24933, 7, 1.21), m),
      new Instances(creeper(64861, 5, 0.87), m),
      new Instances(creeper(12396, 4, 1.03), m),
    ]
    this.outlets = new Batch()
    this.holes = new Batch()
    this.iron = lam('steel', { side: T.DoubleSide })
    this.dark = lam('', { side: T.DoubleSide })
    this.groups = []
    this.rand = rng(69583)
    this.growth = rng(31072)
    this.edge = treeBatch(3)
  }
  row(s, side, h) {
    let x2 = 7.29 + h * 0.21
    const r = this.rand,
      a = this.growth
    if (a() < 0.46 || s % 12 === 0 || s % 12 === 11) {
      let x = x2 + 0.15 + a() * 0.85,
        y = h - 0.29
      const p = road(s + a(), x * side, y)
      let w = 1.69 + 2.61 * a()
      this.edge.place(
        p.x,
        p.y,
        p.z,
        w,
        0.69 + a() * 1.41,
        w * 0.71,
        a() * PI * 2,
        C(0xebffd0).multiplyScalar(0.68 + 0.63 * a())
      )
    }
    if (s % 4 === 2) {
      let t = s + 0.9375 * side
      let x = 6.95 + ((x2 - 6.95) * 2.31) / (h + 1)
      const pt = (d) => at(t, side * (x - d), 1.31 - d * 0.12)
      let len = 0.121 + 0.026 * r()
      this.outlets.rod(pt(-0.055), pt(0.034), 0.153, dark, 0.139, 10)
      this.outlets.rod(pt(0.02), pt(len), 0.097, iron, 0.098, 10)
      this.outlets.rod(pt(len - 0.012), pt(len + 0.006), 0.11, rim, 0.11, 10)
      this.holes.rod(pt(len + 0.006), pt(len + 0.009), 0.079, hole, 0.078, 10)
    }
    let value = noise(s * 0.064, 349 + side * 7) + noise(s * 0.42, side * 67) * 0.42
    let amount = smooth(-0.45, 0.72, value)
    if (r() > 0.049 + 0.85 * amount) return
    let count = 1 + floor((0.71 + amount) * r() * 2.04)
    for (let i = 0; i < count; i++) {
      let t = s + (i + r()) / count
      let p = road(t, x2 * side, h + 0.038)
      let width = 0.78 + r() * 0.96
      let drop = (0.4 + r() ** 1.26 * (h * 0.857 - 0.21)) * (0.69 + 0.42 * amount)
      let slope = (x2 - 6.95) / (h + 1),
        depth = 0.69 + r() * 0.62
      let entry = this.hangs[floor(r() * this.hangs.length)]
      let k = entry.m.length
      let tint = C(0xe3f799)
        .lerp(C(0x9ac78c), r() * 0.91)
        .multiplyScalar(0.76 + r() * 0.53)
      entry.place(0, 0, 0, 1, 1, 1, 0, tint)
      let along = V(p.rz, p.grade, -p.rx).multiplyScalar(width * side)
      let outward = V(p.rx * side, 0, p.rz * side)
      let grade = V(0, 1, 0).addScaledVector(outward, slope).multiplyScalar(drop)
      entry.m[k].makeBasis(along, grade, outward.multiplyScalar(-depth)).setPosition(p.x, p.y, p.z)
    }
  }
  flush(scene, s) {
    const g = group(scene)
    this.edge.finish(g, true, true)
    for (let x of this.hangs) x.finish(g, true, true)
    this.outlets.finish(g, this.iron, true)
    const holes = this.holes.finish(g, this.dark, false)
    if (holes) holes.receiveShadow = true
    g.visible = false
    this.groups.push({ g, p: road(s) })
  }
  update(eye, lite) {
    for (let { g, p } of this.groups)
      g.visible = (p.x - eye.x) ** 2 + (p.z - eye.z) ** 2 + (p.y - eye.y) ** 2 < (lite ? 123 : 258) ** 2
  }
}
