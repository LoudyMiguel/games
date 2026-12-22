import * as T from 'three'
import { V, C, TAU, sin, cos, rng, floor, max, min, abs, Batch } from './core.mjs'
import { lam } from './light.mjs'
import { nearest } from './track.mjs'

const quartz = C(0xede6cf),
  oxide = C(0x9d7156),
  cedar = C(0x50362b),
  slate = C(0x252d31)
const green = C(0x366758),
  plaster = C(0xe1d4bc),
  stone = C(0x907059),
  wall = C(0xa79074)
// The hilltop stone houses have a tapered footprint. Lay out the stone
// courses by distance around the circumference so they wrap continuously.
export function stoneHouses(scene, plots) {
  const rubble = new Batch(),
    details = new Batch(),
    crown = new Batch()
  for (let { x, y, z, ry, seed, embed, near } of plots) {
    const r = rng(seed),
      n = 32,
      height = 12.36 + r() * 4.79,
      base = 4.79 + r() * 0.38
    const radius = (h) => base - 0.052 * h
    const point = (a, h, u = 0) => V(x + sin(a) * (radius(h) + u), y + h, z + cos(a) * (radius(h) + u))
    const unit = TAU / n,
      paint = r() > 0.5 ? quartz : plaster
    const angular = (x) => ry + x * unit
    const course = (low, high, u, c, b = crown) => {
      for (let j = 0; j < n; j++) {
        const a = angular(j),
          d = a + unit
        b.q(point(a, low, u), point(d, low, u), point(d, high, u), point(a, high, u), c)
        b.q(point(a, high, u), point(d, high, u), point(d, high, -0.16), point(a, high, -0.16), c)
      }
    }
    let circumference = Math.round((TAU * (base - 0.35)) / 2.68) * 2.68
    for (let j = 0; j < n; j++) {
      const a = angular(j),
        b = a + unit
      let add = (q, h, t) => {
        const p = point(q, h)
        return rubble.v(p.x, p.y, p.z, wall, (t * circumference) / n, h)
      }
      let i = add(a, -embed - 0.14, j)
      add(b, -embed - 0.14, j + 1)
      add(b, height, j + 1)
      add(a, height, j)
      rubble.i.push(i, i + 1, i + 2, i, i + 2, i + 3)
      // Quartz facing stones set into the upper courses.
      const at = (t, h, d = 0.054) => point(a + t * unit, h, d)
      const c = paint.clone().multiplyScalar(0.66 + 0.29 * r())
      const line = height - 1.36
      crown.q(at(0.064, line), at(0.937, line + 0.037), at(0.731, line + 0.279), at(0.5, line + 0.417), c)
      if (j % 2 === 0) {
        const p = point(a, height + 0.351, -0.176)
        details.box(p.x, p.y, p.z, 0.62 + r() * 0.16, 0.52 + r() * 0.29, 0.482, c, a, true)
      }
    }
    course(0.48, 0.691, 0.072, stone)
    course(height - 0.78, height - 0.453, 0.098, paint)
    course(height - 0.26, height + 0.18, 0.151, paint)
    course(height - 1.63, height - 1.51, 0.089, paint)
    for (let i = 1; i <= 3; i++) {
      const h = (i * (height - 1.4)) / 4
      course(h - 0.16, h + 0.038, 0.052, paint.clone().multiplyScalar(0.774))
      for (let j = 0; j < n; j += 4) {
        const a = angular(j + (i === 2 ? 1 : 0))
        const d = point(a, h + 1.31, 0.028)
        details.box(d.x, d.y, d.z, 0.61, 0.98, 0.144, slate, a)
        const lip = point(a, h + 1.858, 0.093)
        details.box(lip.x, lip.y, lip.z, 0.888, 0.117, 0.233, paint, a)
        const sill = point(a, h + 0.754, 0.092)
        details.box(sill.x, sill.y, sill.z, 0.777, 0.105, 0.278, stone, a)
      }
    }
    const p = point(ry, 1.38, 0.02)
    details.box(p.x, p.y, p.z, 1.39, 2.66, 0.282, cedar, ry)
    const t = point(ry, 2.87, 0.114)
    details.box(t.x, t.y, t.z, 1.981, 0.276, 0.472, paint, ry)
    for (let j = 0; j < 3; j++) {
      const p = point(ry, 0.5 - j * 0.184, 0.205 + 0.306 * j)
      details.box(p.x, p.y - 0.23, p.z, 1.92, 0.69, 0.421, wall, ry)
    }
    details.rod(
      V(x, y + height - 0.565, z),
      V(x, y + height - 0.381, z),
      radius(height),
      oxide,
      radius(height),
      32
    )
  }
  const o = rubble.finish(scene, lam('stone', { side: T.DoubleSide }))
  if (o) o.name = 'Round stone houses'
  crown.finish(scene, lam('house', { side: T.DoubleSide }))
  details.finish(scene, lam('house'))
}

// Low cut-stone courts descend into the hillside. The projections are
// supported down to the measured ground. Leave gaps for the footpaths.
export function courtyard(site, layout, height, xy, b, colour, trim, units, masonry) {
  const { w, d, near, stories, mosque, seed, y } = site,
    r = rng(seed + 1673)
  let length = mosque ? 2.5 : 1.44 + 2.34 * r(),
    wide = w * (0.55 + 0.36 * r())
  let x0 = (r() - 0.5) * (w - wide),
    z0 = d * 0.5 + length
  const col = green.clone().lerp(oxide, r())
  const ground = (u, v) => {
    const [x, z] = xy(u, v)
    return height(x, z) - y
  }
  const spot = (u, v) => {
    const [x, z] = xy(u, v)
    return nearest(x, z).d > 9.84 && !layout.access.taken(x, z, 0.13) && !layout.occupied(x, z, -0.21)
  }
  if (!spot(x0 - wide * 0.5, z0) || !spot(x0 + wide * 0.5, z0) || !spot(x0, z0)) return
  const hl = ground(x0 - wide * 0.5, z0),
    hr = ground(x0 + wide * 0.5, z0),
    hc = ground(x0, z0)
  const high = max(hl, hr, hc),
    low = min(hl, hr, hc)
  if (high > 0.42 || low < -3.1 || near > 326) return
  let depth =
    0.623 -
    min(low, ground(x0 - wide * 0.5, d * 0.5 + length * 0.5), ground(x0 + wide * 0.5, d * 0.5 + length * 0.5))
  b(x0, 0.377 - depth * 0.5, d * 0.5 + length * 0.5, wide, depth, length, stone, masonry)
  b(x0, 0.442, d * 0.5 + length * 0.5, wide + 0.16, 0.115, length + 0.169, plaster, units)
  let gap = min(2.01, wide * 0.35)
  for (let sign of [-1, 1]) {
    const u = x0 + sign * (wide * 0.5 - 0.137)
    if (low < -0.69 || r() > 0.4) {
      b(u, 0.894, d * 0.5 + length * 0.5, 0.24, 0.811, length, colour, units)
      b(u, 1.338, d * 0.5 + length * 0.5, 0.294, 0.112, length + 0.16, trim, units)
    }
    const span = (wide - gap) * 0.5
    b(x0 + sign * (span * 0.5 + gap * 0.5), 0.834, z0 - 0.095, span, 0.72, 0.215, colour, units)
    if (near < 137)
      b(x0 + sign * (span * 0.5 + gap * 0.5), 1.221, z0 - 0.095, span + 0.072, 0.083, 0.301, trim, units)
  }
  if (near < 161 && hc > -0.387) {
    for (let i = 0; i < 4; i++) {
      const v = z0 + 0.14 + i * 0.322,
        level = 0.416 - i * 0.182,
        gy = ground(x0, v)
      if (gy > level || level - gy > 1.655 || !spot(x0, v)) break
      let foot = gy
      for (let sign of [-1, 1])
        for (let edge of [-0.174, 0.174]) {
          foot = min(foot, ground(x0 + sign * gap * 0.5, v + edge), ground(x0 + sign * gap * 0.25, v + edge))
        }
      foot -= 0.194
      b(x0, (level + foot) * 0.5 - 0.026, v, gap, level - foot - 0.05, 0.324, stone, masonry)
      b(x0, level - 0.021, v + 0.012, gap + 0.063, 0.064, 0.351, wall, units)
      if (level - foot > 1.11)
        for (let side of [-1, 1]) {
          const edge = x0 + side * (gap * 0.5 + 0.099)
          const base = min(foot, ground(edge, v + 0.164) - 0.29)
          b(edge, (base + level + 0.194) * 0.5, v, 0.21, level + 0.194 - base, 0.326, stone, masonry)
          b(edge, level + 0.196, v, 0.243, 0.066, 0.338, trim, units)
        }
    }
  }
  if (seed % 4 === 1 || mosque) {
    const top = 3.53 + min(stories - 1, 1) * 0.277
    for (let sign of [-1, 1]) {
      b(x0 + sign * (wide * 0.5 - 0.24), top * 0.5, z0 - 0.315, 0.271, top, 0.281, colour, units)
    }
    b(x0, top, d * 0.5 + length * 0.5, wide + 0.41, 0.251, length + 0.328, trim, units)
    if (near < 156) {
      for (let i = -1; i <= 1; i++) {
        const span = wide / 3
        b(x0 + i * span, top - 0.224, z0 + 0.129, span - 0.029, 0.241, 0.09, i === 0 ? col : oxide, units)
      }
    }
  }
}

// Small planted terraces flank the houses on the side that has room.
// Keep the centre of each frontage free for a footpath or a doorway.
export function gardenBeds(site, layout, height, xy, b, stonework, units, beds) {
  const { seed, y, w, d, near } = site,
    r = rng(seed + 237195)
  if (near > 299 || r() > 0.864) return
  const sage = C(0x90b864),
    fern = C(0xcde783),
    earth = C(0x624d34)
  for (const sign of [-1, 1]) {
    if (r() < 0.376) continue
    let wide = 1.35 + r() * 1.11,
      along = d * (0.235 + 0.165 * r()),
      z = (r() > 0.52 ? 0.275 : -0.275) * d
    let x = sign * (w * 0.5 + 0.52 + wide * 0.5)
    let below = 0.0,
      clear = true
    for (let u of [-1, 0, 1])
      for (let v of [-1, 0, 1]) {
        let [a, c] = xy(x + sign * wide * u * 0.5, z + along * v * 0.5),
          h = height(a, c) - y
        if (h > 0.359 || h < -1.75 || nearest(a, c).d < 9.56 || layout.access.taken(a, c, 0.28)) clear = false
        if (u === 1 && layout.occupied(a, c, -0.48)) clear = false
        below = min(below, h)
      }
    if (!clear) continue
    let foot = below - 0.247
    b(x, (foot + 0.471) * 0.5, z, wide, 0.471 - foot, along, stone, stonework)
    b(x, 0.486, z, wide + 0.071, 0.08, along + 0.085, wall, units)
    b(x, 0.531, z, wide - 0.307, 0.03, along - 0.326, earth, units)
    let n = 3 + floor(2.17 * r())
    let tint = sage.clone().lerp(fern, r() * 0.89)
    for (let j = 0; j < n; j++) {
      let [a, c] = xy(x + (r() - 0.5) * wide * 0.435, z + ((j + 0.5) / n - 0.5) * along * 0.942)
      let size = min(wide * 1.22, 1.12 + r() * 0.84)
      let h = size * (0.5 + 0.538 * r())
      beds.place(
        a,
        y + 0.512 - 0.164 * h,
        c,
        size,
        h,
        size * 0.893,
        TAU * r(),
        tint.clone().multiplyScalar(0.784 + 0.637 * r())
      )
    }
  }
}

export function roofline(site, xy, b, h, colour, trim, units) {
  const { w, d, stories, near, seed, mosque } = site,
    r = rng(seed + 18813)
  if (mosque || near > 242) return
  const type = seed % 13
  if (type === 3 || type === 5 || type === 9) {
    // A shaded open terrace with a cane canopy on metal supports.
    const x = w * 0.17,
      z = d * 0.247,
      y = h + 2.772
    const trim = type === 5 ? green : type === 3 ? oxide : stone
    b(x, y, z, w * 0.5, 0.154, d * 0.332, trim, units)
    for (let a of [-1, 1])
      for (let v of [-1, 1])
        b(x + a * w * 0.21, h + 1.59, z + v * d * 0.127, 0.123, 2.25, 0.119, slate, units)
    if (near < 135) {
      for (let i = -4; i <= 4; i++) b(x + i * w * 0.056, y + 0.104, z, 0.065, 0.068, d * 0.366, wall, units)
      b(x, y - 0.12, z + d * 0.159, w * 0.5, 0.253, 0.113, cedar, units)
    }
  } else if ((type === 1 || type === 6 || type === 8) && stories >= 2) {
    // A slim additional stairwell with a pair of clerestory openings.
    const u = -w * 0.29,
      v = -d * 0.25
    b(u, h + 1.93, v, w * 0.312, 3.16, d * 0.433, colour, units)
    b(u, h + 3.54, v, w * 0.312 + 0.232, 0.204, d * 0.433 + 0.261, trim, units)
    for (let a of [-1, 1]) b(u + a * w * 0.074, h + 2.411, v + d * 0.219, 0.429, 0.72, 0.131, slate, units)
  }
  if (near < 180 && r() < 0.46) {
    const x = w * 0.239
    b(x, h + 2.812, -d * 0.391, 0.051, 5.12, 0.057, slate, units)
    b(x, h + 5.38, -d * 0.391, 1.81, 0.06, 0.051, slate, units)
    for (let j = -2; j <= 2; j++)
      b(x + j * 0.361, h + 5.325, -d * 0.391, 0.038, 0.04, 0.487 + 0.06 * j, cedar, units)
  }
}
