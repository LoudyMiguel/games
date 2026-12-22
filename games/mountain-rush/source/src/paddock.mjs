import * as T from 'three'
import { C, V, PI, TAU, cos, sin, group, obj, Batch, planeTex, rng } from './core.mjs'
import { road, length } from './track.mjs'
import { lam, air } from './light.mjs'

const steel = C(0x878d91),
  soot = C(0x1c262b),
  panel = C(0x29444c),
  paint = C(0xe4e6dc)
const glass = C(0x253a43),
  black = C(0x151c1f),
  accent = C(0xe3ff30),
  silver = C(0xc9cbc1),
  red = C(0xe84112)
function garageSign() {
  const m = planeTex(1536, 192, (g, w, h) => {
    g.fillStyle = '#0c252b'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#daff2e'
    g.fillRect(0, 0, w, 8)
    g.fillRect(0, h - 8, w, 8)
    g.fillStyle = '#ffffff'
    g.font = 'italic 800 118px Barlow'
    g.fillText('RUSH  //  SERVICE', 62, 136, 812)
    g.fillStyle = '#dbff29'
    g.fillRect(925, 50, 4, 94)
    g.textAlign = 'right'
    g.font = '700 99px Cairo'
    g.fillText('صيانة السباق', w - 56, 127, 492)
  })
  m.side = T.FrontSide
  return air(m)
}

// The route extends beyond both timing gates. These short stretches
// double as the service lane, leaving the timed carriageway free.
export function paddocks(scene) {
  const sign = garageSign()
  const cladding = lam('house', { side: T.DoubleSide })
  const metal = lam('steel', { side: T.DoubleSide })
  const light = lam('lamp', { side: T.DoubleSide })
  const textile = lam('', { side: T.DoubleSide })
  for (let dir of [1, -1]) {
    let endpoint = dir > 0 ? 0 : length
    let stage = group(scene),
      rng0 = rng(619 + dir)
    let shed = new Batch(),
      bars = new Batch(),
      lamps = new Batch(),
      cloth = new Batch()
    let origin = (d) => road(endpoint + dir * d)
    const yaw = (d) => -origin(d).yaw + (dir < 0 ? PI : 0)
    function p(x, y, d) {
      let q = road(endpoint + dir * d, x * dir, y)
      return V(q.x, q.y, q.z)
    }
    function box(x, y, d, w, h, len, c, b = bars) {
      let a = p(x, y, d)
      b.box(a.x, a.y, a.z, w, h, len, c, yaw(d), true)
    }
    const rod = (a, b, r, tint, w = r, n = 8) => bars.rod(p(...a), p(...b), r, tint, w, n)
    // Galvanized shutters, rain hoods and three service bays.
    box(0, 2.12, 3.8, 12.7, 6.8, 7.51, paint, shed)
    box(0, 5.64, 3.91, 13.42, 0.27, 8.25, panel)
    box(0, 4.24, 8.05, 13.08, 0.126, 1.38, soot)
    let plate = obj(stage, new T.PlaneGeometry(10.81, 1.18), sign, ...p(0, 4.875, 7.61).toArray())
    plate.rotation.y = yaw(7.61) + PI
    for (let j of [-1, 0, 1]) {
      let x = j * 4.13
      box(x, 1.978, 7.63, 3.81, 3.96, 0.18, soot)
      box(x, 1.91, 7.742, 3.45, 3.82, 0.106, steel)
      for (let k = 0; k < 26; k++) box(x, 0.09 + k * 0.145, 7.819, 3.41, 0.026, 0.049, panel)
      box(x, 2.53, 7.84, 3.42, 0.55, 0.063, soot)
      for (let u of [-1, 0, 1]) box(x + u * 1.084, 2.53, 7.883, 0.98, 0.42, 0.048, glass)
      box(x, 4.124, 8.32, 2.17, 0.082, 0.21, paint, lamps)
      for (let u of [-1, 1]) {
        box(x + u * 1.895, 1.979, 7.73, 0.09, 3.89, 0.086, silver)
        rod([x + u * 1.93, 0, 8.49], [x + u * 1.93, 0.89, 8.49], 0.093, soot)
        for (let h of [0.32, 0.67])
          rod([x + u * 1.93, h, 8.49], [x + u * 1.93, h + 0.13, 8.49], 0.097, accent)
      }
    }
    for (let j = -5; j <= 5; j++) box(j, 5.818, 3.91, 0.096, 0.115, 8.09, steel)
    for (let side of [-1, 1]) {
      const x = side * 4.86
      box(x, 6.26, 3.36, 1.54, 1.02, 2.1, steel)
      for (let i = 0; i < 6; i++) box(x, 5.923 + 0.13 * i, 4.42, 1.36, 0.057, 0.054, soot)
    }
    // Tensioned canopy roofs, collapsible frames and mechanics' equipment.
    function tent(d, side, tint) {
      let cx = side * 3.89,
        k = 1.853
      let points = [
        [-1, -1],
        [-1, 1],
        [1, 1],
        [1, -1],
      ]
      let apex = p(cx, 3.71, d)
      for (let i = 0; i < 4; i++) {
        let [x, z] = points[i],
          [u, v] = points[(i + 1) % 4]
        const X = cx + k * x,
          Z = d + k * z,
          U = cx + k * u,
          W = d + k * v
        let a = p(X, 2.813, Z),
          b = p(U, 2.813, W),
          l = a.clone().lerp(apex, 0.38),
          r = b.clone().lerp(apex, 0.38)
        l.y -= 0.082
        r.y -= 0.082
        let c = tint.clone().multiplyScalar(0.79 + 0.13 * (i % 2) + rng0() * 0.08)
        cloth.q(a, b, r, l, c)
        const n = cloth.v(l.x, l.y, l.z, c)
        cloth.v(r.x, r.y, r.z, c)
        cloth.v(apex.x, apex.y, apex.z, c)
        cloth.i.push(n, n + 1, n + 2)
        cloth.q(p(X, 2.477, Z), p(U, 2.477, W), b, a, i % 2 ? tint : panel)
        cloth.q(p(X, 2.443, Z), p(U, 2.443, W), p(U, 2.506, W), p(X, 2.506, Z), accent)
        rod([X, 0, Z], [X, 2.802, Z], 0.041, steel)
        box(X, 0.044, Z, 0.288, 0.084, 0.291, soot)
        rod([X, 2.11, Z], [X * 0.814 + U * 0.186, 2.653, Z * 0.814 + W * 0.186], 0.027, steel)
      }
      box(cx, 2.451, d, 1.24, 0.069, 0.094, paint, lamps)
      const x = cx + side * 0.981
      box(x, 0.583, d, 0.85, 1.088, 1.943, red)
      box(x, 1.176, d, 0.896, 0.109, 1.996, soot)
      for (let i = 0; i < 5; i++) box(x - side * 0.436, 0.258 + 0.169 * i, d, 0.031, 0.037, 1.82, silver)
      for (let u of [-1, 1]) box(x, 1.42, d + u * 0.571, 0.256, 0.394, 0.252, u < 0 ? panel : paint)
      let tyre = cx - side * 0.576
      for (let j = 0; j < (side > 0 ? 4 : 3); j++) {
        let h = j * 0.247
        rod([tyre, h, d - 0.814], [tyre, h + 0.238, d - 0.814], 0.37, black, 0.37, 15)
        rod([tyre, h + 0.23, d - 0.814], [tyre, h + 0.24, d - 0.814], 0.212, soot, 0.212, 15)
      }
    }
    tent(14.43, -1, paint)
    tent(18.46, -1, accent)
    tent(14.43, 1, accent)
    tent(18.46, 1, paint)
    if (dir < 0) {
      tent(25.13, -1, paint)
      tent(29.26, -1, panel)
      tent(25.13, 1, panel)
      tent(29.26, 1, paint)
    }
    for (let side of [-1, 1]) {
      const end = dir > 0 ? 33 : 61
      for (let d = 20.75; d < end; d += 2.3) {
        let x = (1.89 + (d - 20) * 0.099) * side
        box(x, 0.036, d, 0.414, 0.069, 0.414, black)
        rod([x, 0.07, d], [x, 0.664, d], 0.176, red, 0.041)
        rod([x, 0.292, d], [x, 0.437, d], 0.132, paint, 0.096)
        rod([x, 0.49, d], [x, 0.554, d], 0.089, paint, 0.074)
      }
      let s = dir > 0 ? 26.51 : 42.8
      let x = side * 4.91
      box(x, 0.51, s, 1.53, 1.01, 3.15, paint)
      for (let i = 0; i < 3; i++) {
        box(x, 1.116, s - 1.11 + i * 1.11, 1.52, 0.218, 1.072, side > 0 ? accent : panel)
        box(x - side * 0.774, 0.784, s - 1.11 + i * 1.11, 0.025, 0.12, 0.55, soot)
      }
    }
    shed.finish(stage, cladding)
    bars.finish(stage, metal)
    cloth.finish(stage, textile)
    lamps.finish(stage, light, false)
  }
}
