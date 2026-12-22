import * as T from 'three'
import { V, PI, clamp, cos, group } from './core.mjs'
import { path, cylinder, rounded, collapse } from './auto.mjs'

// The windscreen uses driver-relative coordinates measured on the rake.
// Blade travel and the droplet test share these pivots, radii and timing.
export const pivots = [
  { x: 0.312, y: -0.53, r0: 0.139, r1: 0.788, rest: 0.096, swing: 1.646 },
  { x: 1.018, y: -0.53, r0: 0.124, r1: 0.703, rest: 0.102, swing: 1.564 },
]
const rake = 1.31,
  k = Math.hypot(1, rake)
export const wipeTime = 1.142
export const wipeTurn = 0.569
export const angleAt = (p, time) => {
  if (time < 0 || time >= wipeTime) return p.rest
  let u = clamp(time <= wipeTurn ? time / wipeTurn : (wipeTime - time) / (wipeTime - wipeTurn))
  return p.rest + p.swing * 0.5 * (1 - cos(PI * u))
}
export function touched(x, y, from, to, margin = 0.009) {
  for (let p of pivots) {
    let dx = p.x - x,
      dy = y - p.y,
      d = Math.hypot(dx, dy)
    if (d < p.r0 - margin || d > p.r1 + margin) continue
    let a = angleAt(p, from),
      b = angleAt(p, to)
    let low = Math.min(a, b),
      high = from <= wipeTurn && to >= wipeTurn ? p.rest + p.swing : Math.max(a, b)
    let angle = Math.atan2(dy, dx)
    if (angle >= low - margin / d && angle <= high + margin / d) return true
  }
  return false
}
export class Wipers {
  constructor(parent, driver, m) {
    let rubber = m.black,
      arm = m.metal,
      shine = m.silver
    this.blades = pivots.map((p) => {
      let g = group(parent, driver + p.x, 1.174 + p.y / k, -0.714 + (rake * p.y) / k)
      g.rotation.x = Math.atan(rake)
      const w = group(g)
      let mid = (p.r0 + p.r1) / 2
      cylinder(w, arm, V(0, 0, -0.023), V(0, 0, 0.003), 0.023, 0.021, 14)
      cylinder(w, rubber, V(0, 0, -0.02), V(0, 0, -0.029), 0.015, 0.015, 12)
      path(
        w,
        arm,
        [
          [0, 0, -0.014],
          [-0.105, -0.013, -0.026],
          [-mid * 0.47, -0.029, -0.041],
          [-mid * 0.89, -0.021, -0.047],
          [-mid, 0.001, -0.028],
        ],
        0.008
      )
      path(
        w,
        rubber,
        [
          [-p.r0, 0, 0],
          [-mid, 0, -0.002],
          [-p.r1, 0.001, 0],
        ],
        0.0066
      )
      path(
        w,
        arm,
        [
          [-p.r0 - 0.006, 0, -0.009],
          [-mid, 0, -0.021],
          [-p.r1 + 0.005, 0, -0.009],
        ],
        0.0055
      )
      rounded(w, arm, -mid, 0, -0.024, 0.077, 0.019, 0.028, 0.004)
      for (let s of [-1, 1]) {
        let t = s * (p.r1 - p.r0)
        path(
          w,
          arm,
          [
            [-mid, 0, -0.027],
            [-mid + t * 0.145, 0, -0.023],
            [-mid + t * 0.296, 0, -0.006],
          ],
          0.0031
        )
        rounded(w, rubber, -mid + t * 0.346, 0, -0.006, 0.03, 0.014, 0.009, 0.003)
      }
      cylinder(w, shine, V(-mid, 0, -0.045), V(-mid, 0, -0.049), 0.0053, 0.0047, 8)
      collapse(w)
      return w
    })
    this.pose(-1)
  }
  pose(t) {
    this.blades.forEach((w, i) => (w.rotation.z = -angleAt(pivots[i], t)))
  }
}
