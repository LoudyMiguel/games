import * as T from 'three'
import {
  V,
  PI,
  sin,
  cos,
  floor,
  round,
  sqrt,
  abs,
  hypot,
  min,
  max,
  clamp,
  mix,
  wrap,
  smooth,
} from './core.mjs'
// Survey in metres, expressed as east, south and elevation relative to the start.
const survey = [
  [-810, 510, -6],
  [-680, 537, 0],
  [-550, 562, 6],
  [-452, 567, 10],
  [-372, 532, 16],
  [-307, 472, 26],
  [-243, 454, 33],
  [-182, 480, 37],
  [-119, 541, 39],
  [-39, 563, 43],
  [35, 541, 51],
  [135, 508, 65],
  [224, 524, 69],
  [352, 574, 67],
  [415, 563, 72],
  [475, 503, 80],
  [569, 478, 87],
  [633, 451, 94],
  [650, 410, 99],
  [625, 377, 103],
  [572, 371, 107],
  [461, 396, 114],
  [370, 384, 121],
  [293, 326, 129],
  [259, 244, 135],
  [216, 202, 138],
  [151, 189, 141],
  [52, 219, 144],
  [-62, 290, 152],
  [-147, 300, 158],
  [-209, 274, 159],
  [-291, 244, 156],
  [-380, 264, 161],
  [-457, 310, 172],
  [-523, 320, 180],
  [-571, 301, 184],
  [-590, 264, 189],
  [-571, 228, 194],
  [-510, 214, 198],
  [-440, 189, 202],
  [-375, 118, 210],
  [-306, 79, 219],
  [-208, 87, 227],
  [-144, 65, 231],
  [-94, 5, 236],
  [-28, -23, 243],
  [54, -16, 248],
  [136, 15, 249],
  [236, 12, 252],
  [328, -34, 260],
  [362, -108, 267],
  [406, -140, 272],
  [480, -138, 275],
  [563, -128, 279],
  [599, -149, 284],
  [595, -189, 289],
  [546, -222, 294],
  [407, -265, 305],
  [337, -260, 311],
  [243, -207, 319],
  [128, -201, 325],
  [47, -249, 332],
  [-12, -319, 338],
  [-78, -338, 336],
  [-230, -305, 331],
  [-307, -326, 336],
  [-370, -376, 344],
  [-438, -387, 352],
  [-502, -367, 359],
  [-568, -374, 363],
  [-598, -403, 369],
  [-589, -446, 373],
  [-532, -470, 377],
  [-419, -503, 383],
  [-344, -562, 391],
  [-270, -572, 398],
  [-190, -544, 403],
  [-118, -490, 410],
  [-53, -479, 415],
  [38, -495, 420],
  [105, -547, 427],
  [182, -578, 432],
  [336, -595, 439],
  [495, -613, 445],
]
const curve = new T.CatmullRomCurve3(survey.map(([x, z, h]) => V(x, h, z)))
curve.arcLengthDivisions = 8000
export const length = round(curve.getLength())
export const START = 114,
  END = length - 158,
  DIST = END - START,
  HW = 6.15
// Side-specific reflectivity sampled by the audio mixer. The highway
// builder fills in rock cuts and concrete viaduct barriers.
export const walls = [new Float32Array(length + 1), new Float32Array(length + 1)]
export const samples = []
let prev = 0
for (let i = 0; i <= length; i++) {
  let p = curve.getPointAt(i / length)
  let a = curve.getPointAt(max(0, i - 2) / length),
    b = curve.getPointAt(min(length, i + 2) / length)
  let yaw = Math.atan2(b.x - a.x, a.z - b.z)
  if (i) yaw = prev + wrap(yaw - prev)
  prev = yaw
  samples.push({ x: p.x, y: p.y, z: p.z, yaw, grade: (b.y - a.y) / hypot(b.x - a.x, b.z - a.z) })
}
const get = (i) => samples[clamp(round(i), 0, length)]
for (let i = 0; i <= length; i++) {
  const p = samples[i]
  p.k = (get(i + 6).yaw - get(i - 6).yaw) / 12
  p.bank = clamp(-(get(i + 19).yaw - get(i - 19).yaw) * 0.087, -0.098, 0.098)
}
export function road(s, offset = 0, dy = 0) {
  s = clamp(s, 0, length - 0.001)
  let i = floor(s),
    a = samples[i],
    b = samples[i + 1],
    f = s - i
  let yaw = mix(a.yaw, b.yaw, f),
    rx = cos(yaw),
    rz = sin(yaw),
    bank = mix(a.bank, b.bank, f)
  return {
    x: mix(a.x, b.x, f) + rx * offset,
    y: mix(a.y, b.y, f) + dy + offset * bank,
    z: mix(a.z, b.z, f) + rz * offset,
    yaw,
    rx,
    rz,
    bank,
    k: mix(a.k, b.k, f),
    grade: mix(a.grade, b.grade, f),
  }
}
export function at(s, offset = 0, dy = 0) {
  let { x, y, z } = road(s, offset, dy)
  return V(x, y, z)
}
export function frame(s, offset = 0, dir = 1) {
  let r = road(s, offset * dir)
  r.yaw += dir < 0 ? PI : 0
  r.bank *= dir
  r.grade *= dir
  r.k *= dir
  r.rx *= dir
  r.rz *= dir
  return r
}
export const progress = (d, dir) => (dir === 1 ? START + d : END - d)
export const route = (d, x, dir) => frame(progress(d, dir), x, dir)
// The HUD traces hundreds of centreline samples per frame. It only needs
// the horizontal coordinates, without bank, heading or a new road frame.
export function mapPoint(d, dir, out) {
  const s = clamp(progress(d, dir), 0, length - 0.001)
  const i = floor(s),
    a = samples[i],
    b = samples[i + 1],
    f = s - i
  out.x = mix(a.x, b.x, f)
  out.z = mix(a.z, b.z, f)
  return out
}
export const marks = survey.map(([x, z]) => {
  let best = Infinity,
    b = 0
  for (let i = 0; i <= length; i++) {
    let p = samples[i],
      q = (p.x - x) ** 2 + (p.z - z) ** 2
    if (q < best) {
      best = q
      b = i
    }
  }
  return b
})
export const bridges = [
  [marks[10] + 12, marks[12] - 7],
  [marks[45] + 25, marks[48] - 18],
  [marks[63] + 24, marks[64] - 15],
]
export function onBridge(s, pad = 0) {
  return bridges.some(([a, b]) => s >= a - pad && s <= b + pad)
}
export const checkpoints = [marks[19], marks[36], marks[54], marks[70]]
export const sectors = ['Valley Run', 'Coffee Terraces', 'Cloud Viaduct', 'High Village', 'Summit Ridge']
export const bends = []
for (let i = START; i < END; i++) {
  let p = get(i)
  if (abs(p.k) > 0.006 && abs(p.k) >= abs(get(i - 1).k) && abs(p.k) > abs(get(i + 1).k)) {
    let last = bends[bends.length - 1]
    if (last && i - last.s < 66 && p.k * last.k > 0) {
      if (abs(last.k) > abs(p.k)) continue
      bends.pop()
    }
    bends.push({ s: i, k: p.k })
  }
}
const cell = 48,
  grid = new Map(),
  key = (x, z) => floor(x / cell) * 1000 + floor(z / cell)
for (let i = 0; i <= length; i += 3) {
  let p = samples[i],
    k = key(p.x, p.z)
  for (let x = -2; x <= 2; x++)
    for (let z = -2; z <= 2; z++) {
      let n = k + x * 1000 + z
      if (!grid.has(n)) grid.set(n, [])
      grid.get(n).push(i)
    }
}
export function nearest(x, z) {
  let ns = grid.get(key(x, z))
  if (!ns) return { d: 1000, s: 0, y: 0, u: 0 }
  let best = 1e8,
    s = 0
  for (let i = 0; i < ns.length; i++) {
    let a = samples[ns[i]],
      q = (a.x - x) ** 2 + (a.z - z) ** 2
    if (q < best) {
      best = q
      s = ns[i]
    }
  }
  let a = get(s),
    rx = cos(a.yaw),
    rz = sin(a.yaw),
    u = (x - a.x) * rx + (z - a.z) * rz
  let f = clamp((x - a.x) * rz - (z - a.z) * rx, -s, length - s)
  return { d: sqrt(max(0, best - f * f)), s: s + f, y: a.y + f * a.grade + clamp(u, -12, 12) * a.bank, u }
}
