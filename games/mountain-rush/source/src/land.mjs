import * as T from 'three'
import {
  V,
  C,
  PI,
  TAU,
  clamp,
  mix,
  smooth,
  noise,
  fbm,
  rng,
  abs,
  pow,
  sin,
  cos,
  exp,
  min,
  max,
  floor,
  round,
  obj,
  texture,
  group,
  meshGeometry,
  Batch,
  Instances,
} from './core.mjs'
import { nearest, road, length, HW, bridges, onBridge, marks } from './track.mjs'
import { lam, air, U } from './light.mjs'
import { benchFarms } from './terraces.mjs'
import { escarpments } from './outcrops.mjs'
import { roadsideTrees } from './branches.mjs'
import { treeBatch, verges } from './botany.mjs'
import { relief } from './materials.mjs'
import { Sight, fieldIndex } from './sight.mjs'
import { packSurface } from './compact.mjs'
import { accessPlan } from './paths.mjs'
import { settlements } from './sites.mjs'
export let layout
import { W, H, xs, zs, sampleGrid, CELL, IX, IZ } from './range.mjs'
let grid, wet, view
export function height(x, z) {
  return sampleGrid(grid, x, z)
}
export function dampness(x, z) {
  return sampleGrid(wet, x, z) / 31
}
export function slope(x, z, r = 3.5) {
  let a = (height(x + r, z) - height(x - r, z)) / (2 * r)
  let b = (height(x, z + r) - height(x, z - r)) / (2 * r)
  return { x: a, z: b, grade: Math.sqrt(a * a + b * b) }
}
// Tillage is restricted to the deeper soil on moderate slopes. This same
// mask controls the colour of the soil, retaining walls and forest clearance.
export function farm(x, z, grade, water) {
  const field = noise(x * 0.0079 + 14.34, z * 0.0081 + 3.71)
  const cut = noise(x * 0.0165 + 1.1, z * 0.0158 + 2.1)
  const plot = smooth(-0.026, 0.279, field * 0.72 + cut * 0.28 + noise(x * 0.031, z * 0.027) * 0.14)
  const selected = (cx, cz, w, d) => max(0, 1 - ((x - cx) / w) ** 2 - ((z - cz) / d) ** 2)
  let chosen = max(
    selected(-570, 466, 104, 60),
    selected(-314, 313, 142, 91),
    selected(402, 426, 111, 60),
    selected(-41, -415, 125, 72),
    selected(436, -184, 85, 55)
  )
  let p = max(plot, smooth(0.19, 0.705, chosen + 0.16 * cut))
  return p * smooth(0.064, 0.224, grade) * (1 - smooth(0.741, 1.131, grade)) * (1 - smooth(0.63, 0.92, water))
}
export function land(scene, data = relief, phone = false) {
  grid = data.h.slice()
  wet = data.wet
  layout = settlements(grid, wet)
  layout.access = accessPlan(grid, layout)
  view = new Sight(grid)
  const landMat = lam('terrain', { side: T.DoubleSide })
  const grass1 = C(0x578943),
    grass2 = C(0x81a54b),
    grass3 = C(0x26643f),
    bush = C(0x1d5635),
    dark = C(0x24533d)
  const scrub = C(0x927c4b),
    crop = C(0x7fa33c)
  const col = C(),
    n = V(),
    seed = rng(247)
  const chunk = 84
  for (let aj = 0; aj < H - 1; aj += chunk)
    for (let ai = 0; ai < W - 1; ai += chunk) {
      const width = min(chunk, W - ai - 1) + 1,
        h = min(chunk, H - 1 - aj) + 1
      const P = new Float32Array(width * h * 3),
        N = new Float32Array(P.length),
        B = new Float32Array(P.length)
      const uv = new Float32Array(width * h * 2)
      let v = 0
      for (let j = aj; j < aj + h; j++)
        for (let i = ai; i < ai + width; i++, v++) {
          let k = i + j * W,
            x = xs[i],
            z = zs[j],
            y = grid[k],
            water = wet[k] / 31
          let x1 = max(0, i - 1),
            x2 = min(W - 1, i + 1),
            z1 = max(0, j - 1),
            z2 = min(H - 1, j + 1)
          let dx = (grid[x2 + j * W] - grid[x1 + j * W]) / (xs[x2] - xs[x1]),
            dz = (grid[i + z2 * W] - grid[i + z1 * W]) / (zs[z2] - zs[z1])
          n.set(-dx, 1, -dz).normalize()
          let grade = Math.sqrt(dx * dx + dz * dz)
          let low = noise(x * 0.006 + 13, z * 0.006 - 8),
            cover = noise(x * 0.024 - 9, z * 0.021 + 5),
            fine = noise(x * 0.103, z * 0.077 + 4)
          let farms = farm(x, z, grade, water)
          let a = 0.23 + 0.6 * low + 0.59 * cover + 0.28 * fine - 0.44 * water + 0.16 * n.z
          col
            .copy(grass1)
            .lerp(grass2, clamp(a))
            .lerp(grass3, clamp(0.41 - a))
            .lerp(bush, smooth(0.23, 0.81, water) * 0.75)
          col.lerp(scrub, clamp((0.49 * cover + 0.28 * fine + 0.47 * low - 0.11) * 0.76))
          col.lerp(crop, farms * 0.55)
          col.lerp(dark, smooth(741, 2410, max(abs(x), abs(z))) * 0.62)
          let occ = 0
          if (i > 9 && i < W - 10 && j > 9 && j < H - 10) {
            const close = grid[k + 2] + grid[k - 2] + grid[k - W * 2] + grid[k + W * 2] - 4 * y
            const far = grid[k + 9] + grid[k - 9] + grid[k - W * 9] + grid[k + W * 9] - 4 * y
            occ = clamp(
              (close * 0.083 + far * 0.024) * min(1, 8 / (xs[i + 1] - x + zs[j + 1] - z)),
              -0.19,
              0.47
            )
          }
          let rock = grade + 0.208 * cover + 0.161 * fine + 0.25 * low - 0.31 * water
          col.multiplyScalar(
            (0.84 + 0.34 * seed() - occ) *
              (0.98 + 0.28 * noise(x * 0.054 + 54, z * 0.051)) *
              (1 - layout.contact[k] * 0.00235)
          )
          const a3 = v * 3
          P[a3] = x
          P[a3 + 1] = y
          P[a3 + 2] = z
          N[a3] = n.x
          N[a3 + 1] = n.y
          N[a3 + 2] = n.z
          B[a3] = col.r
          B[a3 + 1] = col.g
          B[a3 + 2] = col.b
          uv[2 * v] = clamp(rock * 0.644)
          uv[2 * v + 1] = farms
        }
      const g = new T.BufferGeometry()
      const add = (name, a, d = 3) => g.setAttribute(name, new T.BufferAttribute(a, d))
      add('position', P)
      add('normal', N)
      add('color', B)
      add('uv', uv, 2)
      g.setIndex(fieldIndex(width, h))
      if (phone) packSurface(g)
      let o = obj(scene, g, landMat)
      o.name = 'Highland relief'
      const resolution = max((xs[ai + width - 1] - xs[ai]) / (width - 1), (zs[aj + h - 1] - zs[aj]) / (h - 1))
      view.watch(o, width, h, resolution < 3 ? 4 : resolution < 9 ? 2 : 1)
    }
  return view
}
const built = (x, z, margin = 0) => layout.occupied(x, z, margin) || layout.access.taken(x, z, margin)
export function forest(scene) {
  let r = rng(5438),
    roadside = roadsideTrees(scene, (o) => view.watch(o))
  const distant = [0, 1, 2, 3].map((i) => treeBatch(i, true))
  const close = [0, 1, 2, 3].map((i) => treeBatch(i, false))
  let clusters = []
  const c1 = C(0x7cbd9b),
    c2 = C(0xe6ffe2),
    c3 = C(0xb3e987)
  const olive = C(0xd7ce84),
    fig = C(0x88cd81),
    juniper = C(0x6fae9c)
  function hue() {
    return c1
      .clone()
      .lerp(c2, r() * 0.91)
      .multiplyScalar(0.79 + r() * 0.51)
  }
  function grow(tree, x, y, z, width, h, c, species = -1) {
    const d = width * (0.82 + r() * 0.31),
      angle = r() * PI * 2,
      rx = 0.093 * (r() - 0.5),
      rz = 0.076 * (r() - 0.5)
    if (species >= 0 && roadside.plant(species, x, y, z, width, h, d, angle, c, rx, rz)) return
    tree.place(x, y, z, width, h, d, angle, c, rx, rz)
  }
  // Low shrubs sit against the rocks and under thinning tree cover. Keep
  // the saplings at the same level as the surface underneath their roots.
  const young = rng(68431)
  function understory(x, z, w) {
    let t = young() < 0.69 ? 2 : 3,
      h = w * (0.51 + 0.39 * young())
    let c = fig
      .clone()
      .lerp(olive, young() * 0.67)
      .lerp(juniper, young() * 0.54)
      .multiplyScalar(0.89 + 0.79 * young())
    grow(distant[t], x, height(x, z) - h * (t === 2 ? 0.32 : 0.15), z, w, h, c)
  }
  // Young trees cling to the sheltered portions of the steep walls in
  // patches instead of following the regular spacing of orchard crops.
  const clump = rng(179371)
  const colonise = (x, z, grade, shade, water) => {
    if (grade < 0.971 || shade + 0.48 * water < 0.012 || clump() > 0.5) return
    const count = 1 + clump() * 3
    for (let i = 0; i < count; i++) {
      const a = TAU * clump(),
        d = 2 + clump() * 6,
        h = 2.3 + clump() * 4
      const px = x + d * sin(a),
        pz = z + d * cos(a)
      if (nearest(px, pz).d > 14 && !built(px, pz, 0.26 * h)) {
        const t = clump() < 0.63 ? 2 : 3
        const tint = fig
          .clone()
          .lerp(juniper, clump() * 0.83)
          .lerp(olive, clump() * 0.31)
          .multiplyScalar(1 + clump() * 0.4)
        distant[t].place(
          px,
          height(px, pz) - h * (t === 2 ? 0.26 : 0.11),
          pz,
          h * 1.49,
          h,
          h * 1.37,
          clump() * TAU,
          tint
        )
      }
    }
  }
  let crags = escarpments(scene, height, slope, dampness, built, farm, understory, (o) => view.watch(o))
  for (let t of distant) view.watch(t.finish(scene, false, true))
  let trees = 0
  for (let bx = -9; bx < 9; bx++)
    for (let bz = -8; bz < 8; bz++) {
      let mid = abs(bx + 0.5) > 5 || abs(bz + 0.5) > 4,
        area = 204
      for (let j = 0; j < (mid ? 358 : 1464); j++) {
        let x = (bx + r()) * area,
          z = (bz + r()) * area
        let nn = nearest(x, z),
          d = nn.d
        if (d < 11.91 || (d < 24 && onBridge(nn.s, 2)) || (!mid && built(x, z, 0.8))) continue
        let y = height(x, z),
          water = dampness(x, z)
        let f =
          0.68 * noise(x * 0.017 + 17, z * 0.018 - 7) +
          noise(x * 0.061, z * 0.069) * 0.37 +
          0.49 * noise(x * 0.005 - 8.39, z * 0.006 + 4.8)
        let grade = mid ? 0.5 : slope(x, z).grade
        let bare = smooth(0.78, 1.65, grade),
          clear = mid ? 0 : farm(x, z, grade, water)
        let outlying = smooth(857, 1378, max(abs(x), abs(z)))
        if (!mid) colonise(x, z, grade, f, water)
        let fitness = 0.691 + 0.61 * f + 0.39 * water - 0.653 * clear - 0.126 * bare
        if (r() > fitness) {
          if (!mid && clear < 0.59 && r() < 0.29 + bare * 0.37) understory(x, z, 2.4 + r() * 4.6)
          continue
        }
        let dry = noise(x * 0.018 + 39, z * 0.015 - 15),
          heat = smooth(-0.36, 0.793, 0.6 * dry - 0.34 * water + 0.37 * noise(x * 0.008 + 3, z * 0.011))
        let typ = r() < 0.44 ? 0 : r() < 0.45 + 0.21 * dry ? 1 : 2
        let scale =
          (0.51 + r() * 0.83) *
          (0.9 + 0.73 * outlying + 0.14 * max(-0.56, f) + water * 0.22) *
          (1 - 0.139 * bare)
        let h = [9.4, 10.2, 6.94][typ] * scale,
          w = h * [1.14, 0.87, 1.24][typ]
        if (!mid) {
          if (w > 4 && built(x, z, 0.344 * w)) continue
          if (d < 68) {
            let limit = (d - 6.6) * 1.74
            if (y < nn.y - 0.5 && d < 35) limit = min(limit, max(1.9, (nn.y - y + 0.71) * 1.05))
            if (w > limit) {
              h *= limit / w
              w = limit
            }
          }
        }
        let tint = hue()
          .lerp(olive, heat * 0.71)
          .lerp(juniper, (1 - heat) * 0.33)
          .multiplyScalar((1 - 0.37 * outlying) * (typ === 1 ? 1.09 : 1.29))
        grow(distant[typ], x, y - 0.112 * h, z, w, h, tint, d < 38 ? typ : -1)
        if (!mid && r() < 0.42 + f * 0.31) {
          let px = x + w * (r() - 0.5) * 0.91,
            pz = z + w * (r() - 0.5) * 0.91
          if (!built(px, pz, 0.27) && nearest(px, pz).d > 10.1) understory(px, pz, w * (0.45 + 0.36 * r()))
        }
        trees++
      }
      if (bz % 2 !== 0 || bz === -1)
        for (let t of distant) {
          const o = t.finish(scene, !mid, !mid)
          if (o) {
            o.name = 'Highland canopy'
            view.watch(o)
          }
        }
    }
  function flush(start) {
    let grp = group(scene)
    for (let t of close) t.finish(grp, true, true)
    clusters.push({ o: grp, p: road(start) })
  }
  for (let s = 0; s < length; s++) {
    if (s > 0 && s % 92 === 0) flush(s - 46)
    if (onBridge(s, 4)) continue
    for (let sign of [-1, 1]) {
      let off = sign * (9.14 + r() * 10.7),
        v = road(s, off),
        x = v.x,
        z = v.z,
        y = height(x, z)
      let exposed = y - v.y < 0.58
      if (!built(x, z) && r() < (exposed ? 0.125 : 0.47)) {
        let scale = min((abs(off) - 6.7) * 1.67, exposed ? 1.6 + r() * 2.35 : 3.3 + r() * 6.7)
        let typ = r() < 0.6 ? 0 : r() < 0.6 ? 1 : 2
        let h = scale * (typ === 1 ? 1.4 : 0.92),
          c = hue().multiplyScalar(1.32)
        grow(close[typ], x, y - 0.18 * h, z, scale, h, c, typ)
        if (r() > 0.26) grow(close[2], x, y - 0.34 * h, z, scale * 0.88, h * 0.71, c)
      }
      for (let j = 0; j < 2; j++) {
        let q = road(s + r(), sign * (7.38 + r() * 3.4)),
          h = 0.59 + r() * 1.55
        let y = height(q.x, q.z)
        if (abs(y - q.y) < 4.32)
          grow(
            close[3],
            q.x,
            y - 0.18 * h,
            q.z,
            h * 1.65,
            h,
            c3
              .clone()
              .lerp(c2, r() * 0.8)
              .multiplyScalar(1.01 + r() * 0.37)
          )
      }
    }
  }
  flush(length - 36)
  const benches = benchFarms(scene, height, built, farm, dampness)
  const edge = verges(scene, height, built),
    scans = roadside.finish()
  return {
    benches,
    crags,
    trees,
    view,
    scans,
    reset() {
      view.reset()
      roadside.reset()
    },
    update(pos, lite, compact = false) {
      roadside.update(pos, lite, compact)
      view.update(pos, lite, compact)
      edge(pos, lite)
      for (let { o, p } of clusters)
        o.visible = (pos.x - p.x) ** 2 + (pos.y - p.y) ** 2 + (pos.z - p.z) ** 2 < (lite ? 140 : 312) ** 2
    },
  }
}
