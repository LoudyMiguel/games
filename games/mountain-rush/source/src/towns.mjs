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
  group,
  meshGeometry,
  Batch,
  Instances,
  texture,
  planeTex,
  boxGeo,
} from './core.mjs'
import {
  nearest,
  road,
  length,
  HW,
  bridges,
  onBridge,
  marks,
  at,
  START,
  END,
  bends,
  checkpoints,
} from './track.mjs'
import { lam, air, U } from './light.mjs'
import { courtyard, roofline, stoneHouses, gardenBeds } from './compounds.mjs'
import { treeBatch } from './botany.mjs'
import { villageLanes } from './lanes.mjs'
import { villageStairs } from './terraces.mjs'
import { height, layout } from './land.mjs'
const paint = [
  '#f2e4c7',
  '#f4cac0',
  '#e6c597',
  '#fff1da',
  '#f4e3cd',
  '#e4e3d9',
  '#ffecb9',
  '#c59165',
  '#edb493',
  '#dbd5c5',
  '#f7f0db',
  '#ffe0a7',
  '#d4e3d9',
]
const rim = C(0xeee2c7),
  glass = C(0x203540),
  base = C(0x928371),
  wood = C(0x704c32),
  green = C(0x167768),
  slate = C(0x49525b)
export function towns(scene) {
  let seed = rng(2937),
    r = seed
  let wall = new Batch(),
    units = new Batch(),
    block = lam('house'),
    detail = lam(''),
    lightM = lam('window', { vertexColors: false }),
    win = new Instances(boxGeo, lightM)
  const beds = treeBatch(3, true)
  const section = (p) => floor(p.x / 401) * 20 + floor(p.z / 428)
  let spots = layout.homes.slice().sort((a, b) => section(a) - section(b))
  let trimPattern = texture(512, 96, (g, w, h) => {
    g.fillStyle = '#40382d'
    g.fillRect(0, 0, w, h)
    for (let k = 0; k < 2; k++) {
      g.fillStyle = '#d8a552'
      g.fillRect(0, k ? 88 : 0, w, 8)
      g.fillStyle = '#f9eed6'
      g.fillRect(0, k ? 79 : 12, w, 5)
    }
    for (let j = 0; j < 8; j++) {
      let x = j * 64
      g.fillStyle = j % 2 ? '#eabb57' : '#dd6740'
      g.beginPath()
      g.moveTo(x + 2, 74)
      g.lineTo(x + 32, 24)
      g.lineTo(x + 62, 74)
      g.fill()
      g.fillStyle = '#154b4c'
      g.beginPath()
      g.moveTo(x + 16, 68)
      g.lineTo(x + 32, 40)
      g.lineTo(x + 48, 68)
      g.fill()
      g.fillStyle = '#ebf3dd'
      g.beginPath()
      g.moveTo(x + 3, 25)
      g.lineTo(x + 24, 25)
      g.lineTo(x + 3, 58)
      g.fill()
      g.beginPath()
      g.moveTo(x + 61, 25)
      g.lineTo(x + 40, 25)
      g.lineTo(x + 61, 58)
      g.fill()
    }
  })
  trimPattern.wrapS = T.RepeatWrapping
  let frieze = lam('house', { map: trimPattern, side: T.DoubleSide }),
    bands = new Batch(),
    stairs = new Batch()
  let accent = lam('stone', { side: T.DoubleSide })
  const tiny = lam('house', { vertexColors: false })
  const uprights = new Instances(boxGeo, tiny)
  const hardware = new Batch(),
    rd = rng(93059)
  const zinc = C(0x9da39e),
    shade = C(0x272c31),
    lintel = C(0xc5b297),
    clay = C(0x9c5038),
    copper = C(0x7d6b55)
  const leaves = new Instances(new T.IcosahedronGeometry(1, 1), lam('herb', { vertexColors: false }))
  function life(xy, b, w, d, h, stories, y, mosque, dist, seed) {
    const Y = (dx, dy, dz) => {
      const [x, z] = xy(dx, dz)
      return V(x, y + dy, z)
    }
    const run = (x, y, z, u, v, w, r, tint = zinc) => hardware.rod(Y(x, y, z), Y(u, v, w), r, tint, r, 6)
    // Vents, cable trunking, parapet coping, solar-water piping and rooftop dishes.
    if (dist < 153) {
      for (let s of [-1, 1]) {
        b(0, h + 1.041, s * (d / 2 - 0.14), w + 0.155, 0.146, 0.411, lintel, units)
        b(s * (w / 2 - 0.14), h + 1.041, 0, 0.404, 0.144, d + 0.089, lintel, units)
        b(s * (w / 2 - 0.421), h * 0.51, s * (d / 2 + 0.062), 0.091, h + 0.27, 0.14, copper, units)
        b(s * (w / 2 + 0.069), h * 0.5, -s * (d / 2 - 0.437), 0.137, h, 0.083, rim, units)
      }
      if (!mosque && rd() < 0.59) {
        let x = w * 0.21,
          z = d * 0.176
        run(x, h + 0.41, z, x, h + 2.12, z, 0.049)
        hardware.rod(Y(x, h + 1.78, z), Y(x + 0.29, h + 2.12, z + 0.21), 0.114, rim, 0.66, 14)
        hardware.rod(Y(x + 0.29, h + 2.12, z + 0.21), Y(x + 0.33, h + 2.16, z + 0.25), 0.646, base, 0.657, 14)
        run(x, h + 1.87, z, x + 0.68, h + 2.53, z + 0.53, 0.029, shade)
        b(x + 0.68, h + 2.53, z + 0.53, 0.115, 0.111, 0.13, zinc, hardware)
      }
    }
    if (mosque || dist > 77) return
    let awning = [green, clay, C(0x876038), C(0x24505d), C(0xb29d83)][Math.floor(rd() * 5)]
    for (let s of [-1, 1]) {
      let count = floor(w / 3)
      for (let j = 0; j < count; j++) {
        let x = (j + 0.5 - count / 2) * (w / count)
        for (let k = 0; k < stories; k++) {
          let y0 = 2.13 + 3.36 * k
          if (j === 1 && s === 1 && k === 0) continue
          if (rd() < 0.29) {
            let z = s * (d / 2 + 0.45)
            b(x, y0 + 1.01, z, 1.87, 0.115, 1.03, awning, units)
            b(x, y0 + 0.91, z + s * 0.476, 1.87, 0.153, 0.083, awning, units)
            for (let t of [-1, 1])
              run(x + t * 0.78, y0 + 0.44, z - s * 0.44, x + t * 0.78, y0 + 0.96, z + s * 0.21, 0.016, shade)
          } else if (rd() < 0.61) {
            let z = s * (d / 2 + 0.09)
            for (let t of [-1, 1]) {
              b(x + t * 0.728, y0, z, 0.095, 1.734, 0.21, lintel, units)
              if (k % 2 === 0) b(x + t * 0.948, y0, z, 0.321, 1.571, 0.096, awning, units)
            }
            b(x, y0 + 0.862, z, 1.58, 0.118, 0.226, lintel, units)
          }
          if (k > 0 && rd() < 0.3) {
            let z = s * (d * 0.5 + 0.192)
            b(x, y0 - 0.826, z, 1.041, 0.312, 0.35, clay, units)
            for (let j = -1; j <= 1; j++) {
              let [u, v] = xy(x + 0.367 * j, z)
              leaves.place(
                u,
                y + y0 - 0.63,
                v,
                0.27,
                0.17 + rd() * 0.23,
                0.241,
                rd(),
                C(0x628538).multiplyScalar(0.68 + rd() * 0.56)
              )
            }
          }
        }
      }
    }
    // Vents and mounting brackets on the service face.
    for (let k = 0; k < stories; k++) {
      let s = k % 2 === 0 ? -1 : 1
      let x = s * (w * 0.5 + 0.31),
        z = d * 0.331
      b(x, 1.33 + 3.36 * k, z, 0.582, 0.612, 0.91, rim, units)
      for (let j = 0; j < 6; j++)
        b(x + s * 0.312, 1.134 + 3.36 * k + j * 0.068, z, 0.033, 0.03, 0.736, slate, units)
      run(x, 1.4 + 3.36 * k, z + 0.42, x, 1.4 + 3.36 * k, z + 0.68, 0.03)
      run(x, 1.4 + 3.36 * k, z + 0.68, x, 0.15 + 3.36 * k, z + 0.68, 0.03)
    }
  }
  function localDetail(x, z, y, w, d, h, ry, xy, b, nn, stories, trim, mosque) {
    // Small balconies and geometric trim on buildings close to the road.
    let colored = abs(floor(x + z)) % 4 === 0 || mosque
    if (nn.d > 137) return
    for (let e of [-1, 1]) {
      if (colored) {
        let A = (a, t, k) => {
          let [xx, zz] = xy(a, t)
          return V(xx, k, zz)
        }
        let p = e * (d * 0.5 + 0.023),
          q = e * (w * 0.5 + 0.023),
          l = y + h - 0.99,
          r = l + 0.49
        bands.q(
          A(-w * 0.5, p, l),
          A(w * 0.5, p, l),
          A(w * 0.5, p, r),
          A(-w * 0.5, p, r),
          C(0xffffff),
          round(w / 4)
        )
        bands.q(
          A(q, -d * 0.5, l),
          A(q, d * 0.5, l),
          A(q, d * 0.5, r),
          A(q, -d * 0.5, r),
          C(0xffffff),
          round(d / 4)
        )
      }
      for (let f of [-1, 1]) b(e * (w / 2 - 0.05), h * 0.5, f * (d / 2 - 0.05), 0.341, h, 0.34, trim, units)
    }
    if (stories > 1 && floor(abs(x * 3)) % 3 !== 0) {
      let zoff = d * 0.5 + 1.29,
        wide = w * 0.65
      b(0, 3.75, d * 0.5 + 0.54, wide + 0.25, 0.27, 1.71, trim, units)
      b(0, 4.69, zoff, wide, 0.08, 0.066, slate, units)
      b(0, 4.29, zoff, wide, 0.048, 0.052, slate, units)
      for (let j = 0; j <= 14; j++) {
        let [xx, zz] = xy((j / 14 - 0.5) * wide, zoff)
        uprights.place(xx, y + 4.29, zz, 0.054, 0.83, 0.05, ry, slate)
      }
      for (let sign of [-1, 1]) {
        b((sign * wide) / 2, 4.69, zoff - 0.65, 0.067, 0.077, 1.31, slate, units)
      }
    }
    for (let j = 1; j < stories; j++) b(0, j * 3.36 + 0.4, 0, w + 0.16, 0.13, d + 0.16, trim, units)
  }
  const tower = (x, z, h, ry) => {
    let X = V(x, h, z)
    function ring(y, r1, r2, l, c, steps = 12) {
      units.rod(V(x, h + y, z), V(x, h + y + l, z), r1, c, r2, steps)
    }
    wall.box(x, h, z, 4.8, 17, 4.8, rim, ry)
    for (let j of [4, 7.9]) wall.box(x, h + j, z, 5.05, 0.34, 5.05, base, ry)
    ring(8, 2.39, 1.65, 10, rim, 8)
    for (let j = 0; j < 3; j++) ring(15 + j * 0.93, 2, 1.85, 0.24, green, 8)
    ring(17.7, 2.35, 2.75, 0.82, rim)
    ring(18.5, 1.6, 1.1, 5.4, rim, 8)
    ring(18.7, 2.6, 2.55, 0.83, green)
    ring(23.5, 1.73, 1.73, 0.55, rim)
    ring(24, 1.3, 1.12, 0.84, green)
    ring(24.84, 1.22, 0.115, 1.91, green)
    ring(26.6, 0.1, 0.065, 1.56, rim)
    for (let j = 0; j < 8; j++) {
      let y = j * PI * 0.25
      win.place(x + sin(y) * 1.32, h + 21.36, z + cos(y) * 1.32, 0.58, 2.46, 0.25, y, C(0x894d13))
    }
  }
  function house(site) {
    const { x, z, ry, y, w, d, stories, mosque, embed } = site,
      nn = { d: site.near },
      h = stories * 3.36 + 0.4
    const distant = nn.d > 144
    const r = rng(site.seed)
    let col = mosque ? rim : C(paint[floor(r() * paint.length)]),
      trim = r() > 0.7 ? base : rim
    const xy = (dx, dz) => [x + dx * cos(ry) + dz * sin(ry), z - dx * sin(ry) + dz * cos(ry)]
    function b(dx, dy, dz, width, hh, dd, c, batch = wall) {
      let [xx, zz] = xy(dx, dz)
      batch.box(xx, y + dy, zz, width, hh, dd, c, ry)
    }
    const footing = C(0x685d4c).lerp(base, r() * 0.6)
    b(0, (0.4 - embed) * 0.5, 0, w + 1.23, 0.43 + embed, d + 1.23, footing, stairs)
    b(0, 0.389, 0, w + 1.43, 0.11, d + 1.43, trim, units)
    if (!mosque && site.seed % 9 === 3) {
      const first = stories > 1 ? 3.771 : h
      b(0, first * 0.5, 0, w, first, d, base, stairs)
      if (h > first) b(0, (first + h) * 0.5, 0, w, h - first, d, col)
      b(0, first - 0.052, 0, w + 0.33, 0.172, d + 0.33, rim, units)
    } else b(0, h / 2, 0, w, h, d, col)
    courtyard(site, layout, height, xy, b, col, trim, units, stairs)
    gardenBeds(site, layout, height, xy, b, stairs, units, beds)
    roofline(site, xy, b, h, col, trim, units)
    b(0, h - 0.18, 0, w + 0.46, 0.46, d + 0.46, trim)
    b(0, h + 0.22, 0, w + 0.08, 0.52, d + 0.08, col)
    let g = r()
    if (g > 0.41) b(w * 0.18, h + 1.48, -d * 0.18, w * 0.5, 2.3, d * 0.4, col)
    // Complete the silhouettes of the upper villages in the wide cameras.
    // A separate seed keeps the building plan independent of roof detail.
    let outer = nn.d > 220
    if (nn.d < 220) {
      let local = rng(floor(75129 + x * 1949 + z * 89453))
      if (distant) {
        for (let sign of [-1, 1]) {
          b(sign * (w / 2 - 0.143), h + 0.718, 0, 0.33, 0.71, d, trim, units)
          b(0, h + 0.718, sign * (d / 2 - 0.141), w, 0.71, 0.33, trim, units)
        }
        if (local() > 0.296) {
          let [qx, qz] = xy(-w * 0.274, d * 0.25)
          units.rod(
            V(qx, y + h + 0.42, qz),
            V(qx, y + h + 2.07, qz),
            0.845,
            local() > 0.2 ? rim : slate,
            0.81,
            9
          )
          units.rod(V(qx, y + h + 2.05, qz), V(qx, y + h + 2.29, qz), 0.811, base, 0.618, 9)
        }
      }
      if (g > 0.41) {
        b(w * 0.18, h + 2.689, -d * 0.18, w * 0.5 + 0.29, 0.144, d * 0.4 + 0.29, trim, units)
        b(w * 0.179, h + 1.539, d * 0.028, 0.957, 1.991, 0.079, wood, units)
        b(w * 0.18, h + 2.626, d * 0.064, 1.48, 0.12, 0.73, base, units)
      }
      if (!mosque && ![3, 5, 9].includes(site.seed % 13) && local() < 0.438) {
        let x0 = w * 0.196,
          z0 = d * 0.297
        let color = local() < 0.56 ? slate : C(0x34495b)
        b(x0, h + 0.74, z0, w * 0.333, 0.53, d * 0.179, base, units)
        for (let i = -1; i <= 1; i++)
          b(x0 + i * w * 0.116, h + 1.07, z0, w * 0.108, 0.146, d * 0.181, color, units)
      }
    }
    if (outer) {
      if (nn.d < 675)
        for (let side of [-1, 1])
          for (let k = 0; k < stories; k++) {
            for (let i = -1; i <= 1; i++) {
              let [xx, zz] = xy(i * w * 0.302, side * (d * 0.5 + 0.05))
              win.place(xx, y + 2.13 + k * 3.36, zz, 1.36, 1.46, 0.12, ry, glass)
              let [u, v] = xy(side * (w * 0.5 + 0.05), i * d * 0.302)
              win.place(u, y + 2.13 + k * 3.36, v, 0.12, 1.46, 1.36, ry, glass)
            }
          }
      return
    }
    for (let j = 0; j < 4; j++) {
      let X = j % 2 === 0,
        L = X ? w : d,
        D = X ? d : w,
        side = j < 2 ? 1 : -1
      if (!distant) {
        b(
          X ? 0 : side * (w / 2 - 0.14),
          h + 0.72,
          X ? side * (d / 2 - 0.14) : 0,
          X ? w : 0.28,
          0.65,
          X ? 0.28 : d,
          trim,
          units
        )
      }
      let count = floor(L / 3)
      for (let a = 0; a < count; a++)
        for (let k = 0; k < stories; k++) {
          let dx = (a + 0.5 - count / 2) * (L / count),
            zoff = (D * 0.5 + 0.041) * side
          let [xx, zz] = xy(X ? dx : zoff, X ? zoff : dx)
          let entry = k === 0 && a === 1 && j === 0
          let co = entry
            ? wood
            : r() < 0.18
              ? C(0xaf7540).multiplyScalar(0.51)
              : glass.clone().multiplyScalar(0.38 + r() * 0.85)
          win.place(
            xx,
            y + k * 3.36 + (entry ? 1.78 : 2.13),
            zz,
            X ? 1.33 : 0.119,
            entry ? 2.61 : 1.56,
            X ? 0.119 : 1.33,
            ry,
            co
          )
          if (!distant && !entry) {
            b(
              X ? dx : zoff,
              k * 3.36 + 1.26,
              X ? zoff : dx,
              X ? 1.62 : 0.37,
              0.16,
              X ? 0.37 : 1.62,
              trim,
              units
            )
            if (r() < 0.2)
              b(
                X ? dx : zoff,
                k * 3.36 + 0.89,
                X ? zoff : dx,
                X ? 0.89 : 0.62,
                0.5,
                X ? 0.62 : 0.89,
                rim,
                units
              )
          }
        }
    }
    if (!distant) {
      localDetail(x, z, y, w, d, h, ry, xy, b, nn, stories, trim, mosque)
      life(xy, b, w, d, h, stories, y, mosque, nn.d, rd)
      if (r() > 0.29) {
        let [tx, tz] = xy(-w * 0.28, d * 0.24)
        units.rod(V(tx, y + h + 0.41, tz), V(tx, y + h + 2.04, tz), 0.82, r() < 0.38 ? slate : rim, 0.82, 10)
        units.rod(V(tx, y + h + 1.92, tz), V(tx, y + h + 2.21, tz), 0.83, trim, 0.51, 10)
      }
      if (r() > 0.62) {
        let [tx, tz] = xy(w * 0.33, d * 0.32)
        units.rod(V(tx, y + h + 0.42, tz), V(tx, y + h + 4.9, tz), 0.046, slate)
      }
    }
    if (mosque) {
      let [xx, zz] = xy(-w * 0.41, -d * 0.45)
      tower(xx, zz, y, ry)
    }
  }
  const metal = lam('steel', { side: T.DoubleSide })
  function finishStreet() {
    wall.finish(scene, block)
    units.finish(scene, detail)
    win.finish(scene, false, true)
    hardware.finish(scene, metal)
    leaves.finish(scene, true, true)
    beds.finish(scene, false, true)
    bands.finish(scene, frieze, false)
    uprights.finish(scene, false, true)
    stairs.finish(scene, accent, true)
  }
  for (let i = 0; i < spots.length; i++) {
    house(spots[i])
    if (i === spots.length - 1 || section(spots[i]) !== section(spots[i + 1])) finishStreet()
  }
  const gates = villageLanes(scene, layout.access, height)
  villageStairs(scene, layout.homes, height, layout.access.taken, gates)
  stoneHouses(scene, layout.rounds)
  let b = new Batch()
  // Power lines on the village side
  const lines = []
  for (let [s, n, dir] of [
    [42, 8, -1],
    [1839, 8, 1],
    [3120, 7, -1],
    [4695, 10, 1],
    [6560, 9, -1],
  ]) {
    let prev
    for (let i = 0; i < n; i++) {
      let a = road(s + i * 36, dir * 8.6),
        y = max(a.y, height(a.x, a.z))
      b.rod(V(a.x, a.y - 3, a.z), V(a.x, y + 9, a.z), 0.137, base, 0.089)
      b.box(a.x, y + 8.58, a.z, 3.4, 0.14, 0.15, slate, -a.yaw)
      for (let j = -1; j <= 1; j++) {
        let p = V(a.x + j * 1.4 * a.rx, y + 8.87, a.z + j * 1.4 * a.rz)
        b.rod(p.clone().add(V(0, -0.3, 0)), p, 0.084, slate)
        if (prev) {
          let q = V(prev.x + j * 1.4 * prev.rx, prev.y + 8.87, prev.z + j * 1.4 * prev.rz)
          let last = q
          for (let m = 1; m <= 8; m++) {
            let t = m / 8,
              v = q.clone().lerp(p, t)
            v.y -= t * (1 - t) * 5.2
            lines.push(last, v)
            last = v
          }
        }
      }
      prev = { ...a, y }
    }
  }
  b.finish(scene, detail)
  scene.add(
    new T.LineSegments(
      new T.BufferGeometry().setFromPoints(lines),
      air(new T.LineBasicMaterial({ color: 0x282826, opacity: 0.6, transparent: true }))
    )
  )
  return spots.length
}
