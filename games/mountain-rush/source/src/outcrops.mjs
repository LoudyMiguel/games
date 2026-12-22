import * as T from 'three'
import {
  C,
  V,
  TAU,
  clamp,
  cos,
  sin,
  abs,
  noise,
  rng,
  atan2,
  smooth,
  min,
  max,
  hypot,
  floor,
  Batch,
  Instances,
} from './core.mjs'
import { nearest, onBridge } from './track.mjs'
import { lam } from './light.mjs'

// A jointed rock lip. Its two fracture planes are carried through every
// section, with some faces broken away. The lowest layer is buried.
function tor(index) {
  const r = rng(1011 + 839 * index),
    b = new Batch(),
    face = C(0xffffff)
  const topCut = 0.12 + 0.23 * r(),
    pitch = r() * 0.39 - 0.185,
    lean = 0.18 * (r() - 0.5),
    skew = 0.19 * (2 * r() - 1)
  const n = 8,
    angles = []

  for (let i = 0; i < n; i++) {
    let a = ((i - 0.5 + (r() - 0.5) * 0.51) * TAU) / n
    let power = (x) => Math.sign(x) * Math.pow(abs(x), 0.58)
    let x = power(sin(a)) * (0.48 + r() * 0.126),
      z = power(cos(a)) * (0.46 + r() * 0.12)
    angles.push({ x, z, shear: 0.22 * (0.5 - r()), split: r() > 0.79 ? 0.13 + 0.12 * r() : 0 })
  }
  const rings = [
    [-0.68, 0.59, 0.54],
    [-0.12 - r() * 0.16, 1, 0.84],
    [0.5 - topCut, 0.94, 1.04],
    [0.5, 0.48 + r() * 0.38, 1.18],
  ]
  if (index % 3 === 2) rings.splice(2, 0, [0.064, 0.889, 0.67])
  let prev, shade
  for (let j = 0; j < rings.length; j++) {
    let [t, f, g] = rings[j],
      lip = j === rings.length - 1
    let next = angles.map(({ x, z, shear, split }) => {
      let scale = f + (0.5 - r()) * 0.143 - (j === 2 ? split : 0)
      return V(
        x * scale + lean * t,
        t + x * pitch - z * 0.123 + shear * (lip ? 0.58 : 1) + (r() - 0.5) * 0.103,
        z * scale + skew * t - 0.173 * t
      )
    })
    let current = face.clone().multiplyScalar(g)
    if (prev)
      for (let i = 0; i < n; i++) {
        let k = (i + 1) % n
        b.q(prev[i], prev[k], next[k], next[i], shade, 1, 1, current)
      }
    if (lip || !prev) {
      let center = b.v(lean * t, t + (lip ? 0.046 : -0.088), skew * t, current)
      for (let p of next) b.v(p.x, p.y, p.z, current)
      for (let i = 0; i < n; i++) {
        let u = center + i + 1,
          v = center + 1 + ((i + 1) % n)
        b.i.push(center, lip ? u : v, lip ? v : u)
      }
    }
    prev = next
    shade = current
  }
  // The UVs of the rock are world projected. Average a fraction of the
  // adjacent normals so that the fractured arrises catch a ribbon of sky.
  const geo = b.geometry(),
    P = geo.attributes.position,
    N = geo.attributes.normal,
    group = new Map()
  for (let i = 0; i < P.count; i++) {
    const id = V()
      .fromBufferAttribute(P, i)
      .toArray()
      .map((v) => v.toFixed(4))
      .join('_')
    if (!group.has(id)) group.set(id, [])
    group.get(id).push(i)
  }
  for (let g of group.values()) {
    let mean = V()
    for (let i of g) mean.add(V().fromBufferAttribute(N, i))
    mean.normalize()
    for (let i of g) {
      const q = V().fromBufferAttribute(N, i).lerp(mean, 0.29).normalize()
      N.setXYZ(i, q.x, q.y, q.z)
    }
  }
  return geo
}

export function escarpments(scene, height, slope, water, built, farm, understory, watch) {
  const R = rng(548442),
    mat = lam('crag', { side: T.DoubleSide })
  const models = Array.from({ length: 6 }, (_, i) => new Instances(tor(i), mat))
  const ash = C(0xaabac3),
    basalt = C(0x716967),
    ocher = C(0xbb9c76)
  let count = 0
  // Keep variations in size, strike and tilt correlated within an outcrop.
  // A spur gets long ribs while the foot of the same face gets scree.
  function spur(x, z) {
    const q = slope(x, z, 3.8)
    if (q.grade < 0.51) return
    const wet = water(x, z)
    const band = noise(x * 0.014 + 8.2, z * 0.018) + 0.46 * noise(x * 0.032 - 0.6, z * 0.041)
    let intensity = smooth(0.62, 1.07, q.grade + band * 0.34 - 0.23 * wet)
    if (R() > 0.61 * intensity || farm(x, z, q.grade, wet) > 0.43) return
    const n = nearest(x, z)
    if (n.d < 12 || (n.d < 24 && onBridge(n.s, 7)) || built(x, z, 3.8)) return
    const a = atan2(-q.x, -q.z),
      c = cos(a),
      s = sin(a)
    const scale = min(6.61 + R() ** 1.11 * 15.1, 1.02 * (n.d - 8.56))
    const tint = ash
      .clone()
      .lerp(ocher, smooth(-0.73, 0.57, noise(x * 0.009, z * 0.008)))
      .lerp(basalt, 0.114 + R() * 0.38)
    let tilt = 0.153 * noise(x * 0.002, z * 0.003) + 0.17 * (R() - 0.5),
      depth = 0.258 + R() * 0.16
    let joints = 1 + floor(R() * 2.71 + 0.6 * intensity),
      delta = R() > 0.5 ? -1 : 1
    for (let i = 0; i < joints; i++) {
      const along = (i ? (0.14 + 0.28 * i) * delta : 0) * scale,
        out = (i ? 0.254 * (R() - 0.3) : 0) * scale
      const px = x + along * c + out * s,
        pz = z - along * s + out * c
      const w = scale * (i ? 0.31 + 0.49 * R() : 0.88 + 0.22 * R())
      if (i && (nearest(px, pz).d < 8.94 + w * 0.69 || built(px, pz, 0.52 * w))) continue
      const y = height(px, pz),
        d = w * depth,
        h = w * (0.186 + R() * 0.196 + min(1.1, q.grade - 0.46) * 0.354)
      const local = tint.clone().multiplyScalar((0.85 + R() * 0.38) * 2.03)
      const angle = a + 0.21 * noise(x * 0.04, z * 0.037) + 0.46 * (R() - 0.5)
      models[floor(R() * models.length)].place(
        px,
        y - h * (0.199 + 0.279 * R()),
        pz,
        w,
        h,
        d,
        angle,
        local,
        -0.13 - R() * 0.145,
        tilt + (R() - 0.5) * 0.196
      )
      count++
      if (R() < 0.77) {
        let rx = px + 0.26 * w * c * delta - 0.15 * d * s,
          rz = pz - 0.26 * w * s * delta - 0.15 * d * c
        if (!built(rx, rz, 1) && nearest(rx, rz).d > 10.8)
          understory(rx, rz, min(5.6, w * (0.34 + R() * 0.31)))
      }
    }
  }
  for (let bi = -3; bi < 3; bi++) {
    for (let bj = -2; bj < 2; bj++) {
      for (let k = 0; k < 805; k++) spur((bi + R()) * 325, (bj + R()) * 404)
      for (let model of models) {
        const o = model.finish(scene, false, true)
        if (o) {
          o.name = 'Exposed bedrock'
          watch(o)
        }
      }
    }
  }
  return count
}
