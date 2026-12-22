import * as T from 'three'
import {
  V,
  C,
  TAU,
  PI,
  cos,
  sin,
  clamp,
  rng,
  noise,
  floor,
  mix,
  abs,
  max,
  min,
  Batch,
  group,
  boxGeo,
  Instances,
} from './core.mjs'
import { lam, air } from './light.mjs'
import { road, at, onBridge } from './track.mjs'

const metal = C(0x929ca0),
  zinc = C(0x878e91),
  bright = C(0xc4c5c2),
  shadow = C(0x45484c),
  bolt = C(0x4a5252)
const white = C(0xe7e5cf),
  red = C(0xc02e13),
  amber = C(0xf6ad12)
const profile = [
  [6.34, 0.587],
  [6.234, 0.624],
  [6.224, 0.676],
  [6.303, 0.737],
  [6.303, 0.79],
  [6.224, 0.856],
  [6.234, 0.91],
  [6.349, 0.956],
  [6.358, 0.944],
]
const shades = [zinc, metal, bright, shadow, zinc, metal, bright, zinc]
export function beam(r, strip, s, side, poles, dots) {
  let patina = 0.89 + 0.091 * noise(468.9, s * 0.082) + 0.074 * noise(718.15, s * 0.26)
  for (let i = 0; i < profile.length - 1; i++) {
    const [x, y] = profile[i],
      [x1, y1] = profile[i + 1]
    strip(r, s, s + 1, x * side, y, x1 * side, y1, shades[i].clone().multiplyScalar(patina))
  }
  if (s % 3 !== 0) return
  let p = road(s)
  function fix(batch, x, y, w, h, d, c, z = 0) {
    let q = road(s + z, side * x, y)
    batch.place(q.x, q.y, q.z, w, h, d, -q.yaw, c)
  }
  fix(poles, 6.442, 0.48, 0.138, 0.946, 0.108, zinc)
  fix(poles, 6.37, 0.48, 0.023, 0.947, 0.156, metal)
  fix(poles, 6.44, 0.177, 0.192, 0.043, 0.204, shadow)
  fix(poles, 6.441, 0.952, 0.162, 0.018, 0.153, bright)
  fix(poles, 6.339, 0.767, 0.073, 0.251, 0.16, shadow)
  for (let dy of [0.655, 0.885]) fix(poles, 6.216, dy, 0.023, 0.041, 0.044, bolt)
  if (s % 9 === 0) {
    fix(poles, 6.209, 0.775, 0.052, 0.192, 0.272, shadow)
    fix(dots, 6.178, 0.785, 0.026, 0.132, 0.188, side > 0 ? white : red)
    fix(dots, 6.22, 0.77, 0.117, 0.096, 0.031, side > 0 ? white : red, -0.142)
    fix(dots, 6.22, 0.77, 0.117, 0.096, 0.031, side > 0 ? red : white, 0.142)
  }
}
export function scupper(s, side, fixtures, lights) {
  let atPoint = (b, dx, y, w, h, d, c) => {
    let a = road(s, side * dx, y)
    b.place(a.x, a.y, a.z, w, h, d, -a.yaw, c)
  }
  atPoint(fixtures, 6.974, 0.702, 0.151, 0.272, 0.28, shadow)
  atPoint(lights, 6.887, 0.695, 0.043, 0.116, 0.189, amber)
  atPoint(fixtures, 6.942, 0.472, 0.173, 0.108, 0.121, bolt)
}
// Small details are batch-built by road sector, then culled independently
// of the tall walls. Wet leaves, ballast and service covers catch the light.
const leafColors = [0x614127, 0x53391c, 0x6f4a19, 0x526922, 0x88632c, 0xb29646, 0x3a4920, 0x535b28].map(C)
const pewter = C(0x49483d),
  black = C(0x13191c)
export class Edges {
  constructor() {
    this.random = rng(5308)
    this.ground = new Batch()
    this.plates = new Batch()
    this.material = lam('', { side: T.DoubleSide })
    this.metal = lam('steel', { side: T.DoubleSide })
    this.sectors = []
  }
  patch(s, side) {
    const r = this.random,
      bank = this.ground
    let v = road(s, 6.04 * side)
    let clutter = clamp(0.52 + noise(side * 38, s * 0.052) * 0.67 + noise(3, s * 0.29) * 0.26)
    if (onBridge(s, 1)) clutter *= 0.12
    if (r() < clutter * 0.45) {
      let n = floor(3 + r() * 16 * clutter)
      for (let i = 0; i < n; i++) {
        let x = side * (6.106 - r() ** 2 * 0.95),
          s0 = s + r() * 1.94,
          st = road(s0, x)
        let a = r() * TAU,
          b = 0.018 + r() * 0.074
        let pos = (dx, dz, y) => {
          let u = (cos(a) * dx + sin(a) * dz) * b,
            w = (sin(a) * dx - cos(a) * dz) * b
          return V(
            st.x + u * st.rx + w * st.rz,
            st.y + 0.009 + st.bank * u + st.grade * w + y * b,
            st.z + u * st.rz - w * st.rx
          )
        }
        if (r() > 0.28) {
          let mat = leafColors[floor(r() * leafColors.length)],
            end = pos(0.09, 1, 0.093 + r() * 0.23),
            start = pos(0, -1, 0.03),
            mid = pos(0, 0, 0.055)
          let p = pos(-0.53, 0.17, 0.027),
            q = pos(0.47, -0.21, 0.09)
          bank.q(start, p, end, mid, mat)
          bank.q(start, mid, end, q, mat.clone().multiplyScalar(0.76))
        } else {
          let col = pewter.clone().multiplyScalar(0.58 + r() * 1.14)
          let p = pos(-0.36, -0.19, 0.01),
            q = pos(0.26, -0.33, 0.01),
            t = pos(0.32, 0.46, 0.03),
            u = pos(-0.31, 0.36, 0),
            h = pos(0, 0, 0.16 + r() * 0.24)
          bank.q(p, q, h, u, col)
          bank.q(q, t, u, h, col)
        }
      }
    }
    if ((s + (side === 1 ? 9 : 0)) % 31 === 0 && !onBridge(s)) {
      const rect = (x, z, w, d, lift, col) =>
        this.plates.q(
          at(s + z - d, side * (x - w), lift),
          at(s + z + d, side * (x - w), lift),
          at(s + z + d, side * (x + w), lift),
          at(s + z - d, side * (x + w), lift),
          col
        )
      rect(5.964, 0, 0.177, 0.466, 0.009, black)
      rect(5.964, 0, 0.153, 0.441, 0.011, pewter)
      for (let j = -5; j <= 5; j++) rect(5.964, j * 0.074, 0.12, 0.021, 0.014, black)
      rect(5.966, 0, 0.012, 0.434, 0.018, zinc)
    }
  }
  flush(scene, s) {
    let grp = group(scene)
    this.ground.finish(grp, this.material, false)
    this.plates.finish(grp, this.metal, false)
    for (let m of grp.children) m.receiveShadow = true
    this.sectors.push({ grp, p: road(s) })
  }
  update(eye, lite) {
    for (let { p, grp } of this.sectors)
      grp.visible = (p.x - eye.x) ** 2 + (p.z - eye.z) ** 2 + (p.y - eye.y) ** 2 < (lite ? 96 : 160) ** 2
  }
}
