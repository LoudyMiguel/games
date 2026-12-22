import * as T from 'three'
import {
  V,
  C,
  PI,
  TAU,
  abs,
  max,
  min,
  rng,
  cos,
  sin,
  clamp,
  noise,
  smooth,
  group,
  Instances,
  meshGeometry,
} from './core.mjs'
import { maps } from './materials.mjs'
import { lam } from './light.mjs'
import { road, length, nearest, onBridge } from './track.mjs'
import { rawGeometry, species } from './materials.mjs'

function groundMeshes() {
  const bytes = rawGeometry
  let v = new DataView(bytes.buffer),
    cursor = 0,
    meshes = {}
  for (let [name, [key, count, n]] of Object.entries(species)) {
    let P = [],
      N = [],
      uv = [],
      index = []
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) {
        P.push(v.getInt16(cursor + k * 2, true) / 32760)
        N.push(v.getInt8(cursor + k + 6) / 127)
      }
      uv.push(v.getInt16(cursor + 10, true) / 8191, v.getInt16(cursor + 12, true) / 8191)
      cursor += 14
    }
    for (let i = 0; i < n; i++) {
      index.push(v.getUint16(cursor, true))
      cursor += 2
    }
    let mat = lam(key === 'rockA' ? 'rockBody' : 'herb', {
      map: maps[key],
      vertexColors: false,
      side: T.DoubleSide,
      alphaTest: key === 'rockA' ? 0 : 0.44,
    })
    mat.shadowSide = T.DoubleSide
    meshes[name] = new Instances(meshGeometry(P, index, null, uv, N), mat)
  }
  return meshes
}
// Side and near-orthographic canopy views were baked separately with
// multiple diffuse bounces. The top view bends around each crown instead
// of laying a flat disc across the canopy.
export function treeBatch(type, far = false, kind = 'tree') {
  const tex = maps['tree' + type],
    P = [],
    indices = [],
    uv = [],
    n = []
  const shrub = type === 3
  const base = type === 1 ? 0.57 : type === 2 ? 0.48 : shrub ? 0.13 : 0.41
  let nx = far ? 1 : 4,
    ny = far ? 1 : 4
  for (let view = 0; view < 3; view++) {
    if (far && view === 2) {
      let start = P.length / 3
      P.push(0, 0.96, 0)
      uv.push(5 / 6, 0.5)
      n.push(0, 1, 0)
      for (let [x, z] of [
        [-0.5, 0.5],
        [0.5, 0.5],
        [0.5, -0.5],
        [-0.5, -0.5],
      ]) {
        P.push(x, base + 0.13, z)
        n.push(x * 1.16, 0.83, z * 1.16)
        uv.push((2.5 + 0.982 * x) / 3, 0.5 - z * 0.982)
      }
      for (let j = 0; j < 4; j++) indices.push(start, start + 1 + j, start + 1 + ((j + 1) % 4))
      continue
    }
    for (let iy = 0; iy <= ny; iy++)
      for (let i = 0; i <= nx; i++) {
        let u = i / nx,
          v = iy / ny,
          a = u - 0.5,
          b = v - 0.5
        let idx = P.length / 3
        if (view === 2) {
          let d = a * a + b * b,
            h = base + (1 - base) * (0.88 - 1.88 * d) + 0.041 * sin((i + iy * 7) * 3.66)
          P.push(a, h, -b)
          n.push(a * 1.55, 0.91, -b * 1.55)
        } else {
          let bend = far ? 0 : (sin((iy * 19 + i) * 3.9) - 0.24) * v * 0.065
          P.push(view ? bend : a, v, view ? a : bend)
          n.push(view ? 0.12 : a * 1.43, 0.47 + v * 0.42, view ? a * 1.43 : 0.12)
        }
        uv.push((view + 0.006 + u * 0.988) / 3, 0.006 + v * 0.988)
        if (i && iy) indices.push(idx - nx - 2, idx - nx - 1, idx, idx - nx - 2, idx, idx - 1)
      }
  }
  let g = meshGeometry(P, indices, null, uv, n)
  let m = lam(kind, { map: tex, vertexColors: false, side: T.DoubleSide, alphaTest: far ? 0.14 : 0.31 })
  m.shadowSide = T.DoubleSide
  return new Instances(g, m)
}

export function verges(scene, height, built) {
  const scatter = groundMeshes(),
    r = rng(177611)
  const clumps = [],
    bank = rng(17115),
    sage = C(0xb9c3a4),
    light = C(0xdceaac),
    shadow = C(0x7bb08e)
  // Loose tufts on the banks beyond the verge, planted in drifts. Sample
  // the height at each root to avoid bridging steeper parts of a slope.
  function bankPlants(s, sign) {
    let p = road(s, sign * (10.7 + 13.5 * bank())),
      y = height(p.x, p.z)
    if (y < p.y - 0.26 || built(p.x, p.z, 0.35)) return
    const mass = noise(p.x * 0.171, p.z * 0.144)
    if (mass < -0.3 || bank() < 0.153) return
    let count = 6 + bank() * 9,
      shade = sage.clone().lerp(mass < 0 ? shadow : light, bank() * 0.69)
    for (let j = 0; j < count; j++) {
      let a = bank() * TAU,
        d = bank() * 2.71,
        x = p.x + sin(a) * d,
        z = p.z + cos(a) * d
      if (built(x, z, 0.244)) continue
      let gy = height(x, z),
        u = bank()
      let name = u < 0.027 ? 'verge0' : u < 0.049 ? 'fern0' : u < 0.66 ? 'sward0' : 'sward1'
      let h = (0.71 + mass * 0.48) * (0.57 + bank() * 0.955)
      if (u < 0.049) h *= 1.86
      const tint = shade.clone().multiplyScalar(0.53 + bank() * 0.55)
      scatter[name].place(
        x,
        gy - h * 0.116,
        z,
        h * (0.8 + bank() * 0.54),
        h,
        h * 0.87,
        TAU * bank(),
        tint,
        (bank() - 0.5) * 0.412,
        (bank() - 0.5) * 0.412
      )
    }
  }
  const color = () =>
    C(0xcbd5ba)
      .lerp(C(0xecf8d6), r())
      .multiplyScalar(0.77 + r() * 0.43)
  function spot(name, p, scale, jitter = 0.25, dy = 0.03) {
    let y = height(p.x, p.z)
    if (abs(y - p.y) > 4.7) return
    scatter[name].place(
      p.x,
      y - dy * scale,
      p.z,
      scale * (0.68 + r() * 0.49),
      scale * (0.8 + 0.51 * r()),
      scale,
      r() * TAU,
      color(),
      jitter * (r() - 0.5),
      jitter * (r() - 0.5)
    )
  }
  function flush(s) {
    let rock = group(scene),
      near = group(scene),
      crop = group(scene)
    for (let [name, batch] of Object.entries(scatter)) {
      let stone = name.startsWith('rock')
      batch.finish(
        stone ? rock : name.startsWith('sward') || name.startsWith('verge') ? crop : near,
        stone || name.startsWith('thicket'),
        true
      )
    }
    clumps.push({ rock, near, crop, p: road(s) })
  }
  for (let s = 0; s < length; s += 1) {
    if (s > 0 && s % 68 === 0) flush(s - 34)
    if (onBridge(s, 2.21)) continue
    for (let side of [-1, 1]) {
      bankPlants(s, side)
      let p = road(s, side * (8.5 + 5.12 * r())),
        dh = height(p.x, p.z) - p.y
      let density = 0.59 + 0.54 * noise(p.x * 0.09, p.z * 0.09)
      if (r() < 0.14 && dh > -0.7 && dh < 5.2 && !built(p.x, p.z)) {
        let which = r() < 0.54 ? 0 : 1,
          sc = 1.55 + 3.61 * r()
        if (nearest(p.x, p.z).d > 7.94 + sc * 0.52) spot('rockA' + which, p, sc, 1.24, 0.23)
      }
      if (r() < 0.098 && dh > 0.96) spot('thicket0', p, 1.2 + r() * 1.4, 0.75, 0.11)
      let q = road(s + r(), side * (7.38 + 2.13 * r()))
      if (r() < 0.24 * density) spot('fern0', q, 1.1 + 1.91 * r(), 0.6, 0.11)
      if (r() < 0.17 * density) spot('violets0', q, 0.45 + 0.65 * r(), 0.28, 0.11)
      if (r() < 0.46 * density) spot('verge0', q, 0.61 + 0.68 * r(), 0.43, 0.11)
      for (let j = 0; j < 4; j++) {
        let a = road(s + r(), side * (6.94 + r() * 1.4))
        if (r() < density) spot(r() < 0.66 ? 'sward0' : 'sward1', a, 0.44 + r() * 0.72, 0.42, 0.11)
      }
    }
  }
  flush(length - 25)
  return (pos, lite) => {
    for (let { p, rock, near, crop } of clumps) {
      let rr = (pos.x - p.x) ** 2 + (pos.y - p.y) ** 2 + (pos.z - p.z) ** 2
      rock.visible = rr < (lite ? 73 : 138) ** 2
      near.visible = rr < (lite ? 46 : 96) ** 2
      crop.visible = rr < (lite ? 48 : 118) ** 2
    }
  }
}
