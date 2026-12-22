import { rng, mix, clamp, max, min, abs, hypot, sin, cos, PI, TAU, floor, smooth, noise } from './core.mjs'
import { length, road, nearest, onBridge } from './track.mjs'
import { W, H, ix, iz, xs, zs, sampleGrid } from './range.mjs'

// Fit a surveyed building plot before emitting any triangles or fixtures.
// Only cut and fill the lot itself. A feathered fringe meets the hillside
// and the verge of the race road is never part of a building plot.
export function settlements(grid, wet) {
  const rand = rng(261755),
    homes = [],
    rounds = [],
    all = []
  const cell = 36,
    hash = new Map()
  function key(x, z) {
    return Math.floor(x / cell) * 2000 + Math.floor(z / cell)
  }
  function index(q) {
    const k = key(q.x, q.z)
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const n = k + i * 2000 + j
        if (!hash.has(n)) hash.set(n, [])
        hash.get(n).push(q)
      }
  }
  function occupied(x, z, margin = 0) {
    let list = hash.get(key(x, z))
    if (!list) return false
    for (let p of list) {
      const u = x - p.x,
        v = z - p.z
      if (
        abs(u * p.c - v * p.s) < p.w * 0.5 + 1.1 + margin &&
        abs(u * p.s + v * p.c) < p.d * 0.5 + 1.2 + margin
      )
        return true
    }
    return false
  }
  function bare(x, z) {
    return sampleGrid(grid, x, z)
  }
  function distance(x, z) {
    const n = nearest(x, z)
    if (n.d < 92) return n.d
    let v = 1e12
    for (let i = 10; i < length; i += 32) {
      let p = road(i)
      v = min(v, (p.x - x) ** 2 + (p.z - z) ** 2)
    }
    return Math.sqrt(v)
  }
  function fit(
    x,
    z,
    { toward, mosque = false, round = false, hamlet = false, compact = false, lock = 0 } = {}
  ) {
    if (abs(x) > 938 || abs(z) > 812) return
    let nn = nearest(x, z)
    if (nn.d < 16 || (nn.d < 37 && onBridge(nn.s, 18))) return
    let a = bare(x + 5, z) - bare(x - 5, z),
      b = bare(x, z + 5) - bare(x, z - 5),
      grade = hypot(a, b) * 0.1
    if (grade > (mosque ? 0.77 : round ? 0.66 : hamlet ? 0.73 : 0.61)) return
    if (sampleGrid(wet, x, z) > 22) return
    let ry = toward ?? Math.atan2(-a, -b) + 0.35 * (rand() - 0.5)
    const c = cos(ry),
      s = sin(ry)
    let w = mosque ? 14.86 : round ? 9.84 : compact ? 7.1 + rand() * 4.44 : 7.8 + rand() * 8.41
    let d = mosque ? 11.32 : round ? 9.84 : compact ? 6.03 + rand() * 2.81 : 6.73 + rand() * 5.49
    let r = hypot(w, d) * 0.5 + 0.83
    if (nn.d < r + 9.6 || occupied(x, z, r + 2.52)) return
    let close = hash.get(key(x, z))
    if (close?.some((p) => hypot(x - p.x, z - p.z) < r + p.r + 2.32)) return
    let lo = 1e5,
      hi = -1e5,
      mean = 0
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const u = i * (w * 0.5 + 0.33),
          v = j * (d * 0.5 + 0.48)
        const cx = x + u * c + v * s,
          cz = z - u * s + v * c
        const h = bare(cx, cz)
        lo = min(lo, h)
        hi = max(hi, h)
        mean += h / 9
        if (nn.d < 35 && nearest(cx, cz).d < 10.35) return
      }
    if (hi - lo > (round ? 6.2 : mosque ? 8.81 : hamlet ? 7.44 : 6.95)) return
    let y = mix(mean, lo, 0.093)
    let stories = mosque ? 2 : round ? 3 : lock || 1 + floor(Math.pow(rand(), 1.24) * (compact ? 2.69 : 3.52))
    let site = {
      x,
      z,
      y,
      r,
      w,
      d,
      ry,
      c,
      s,
      near: distance(x, z),
      mosque,
      round,
      stories,
      grade,
      seed: floor(rand() * 1e8),
    }
    index(site)
    all.push(site)
    if (round) rounds.push(site)
    else homes.push(site)
    return site
  }
  // The watch towers and larger buildings sit on shoulders and saddles.
  function landmark(s, side, round) {
    for (let k = 0; k < 40; k++) {
      let q = road(
        s + (k ? rand() - 0.5 : 0) * min(82, 3 * k + 4),
        side * (k === 0 ? 24 : 20 + rand() * (k > 19 ? 29 : 11))
      )
      let toward = -q.yaw + (side < 0 ? 0 : PI)
      if (fit(q.x, q.z, { toward, mosque: !round, round })) return
    }
  }
  for (let [s, dir] of [
    [280, -1],
    [1854, 1],
    [3252, -1],
    [4721, 1],
    [6123, -1],
  ])
    landmark(s, dir, false)
  for (let [s, dir] of [
    [762, -1],
    [1661, -1],
    [2694, -1],
    [3618, 1],
    [4483, -1],
    [5564, 1],
    [5907, 1],
    [6691, 1],
  ])
    landmark(s, dir, true)
  // Linked hillside compounds, each with a small group of downhill frontages.
  function cluster(x, z, n, radius = 53) {
    let free = 0
    for (let i = 0; i < n * 9 && free < n; i++) {
      let a = rand() * TAU,
        d = Math.sqrt(rand()) * radius
      const p = fit(x + sin(a) * d, z + cos(a) * d * 0.862, { hamlet: true, compact: rand() < 0.65 })
      if (p) free++
    }
  }
  for (let [x, z, n, rad] of [
    [-491, 485, 6, 53],
    [-519, 427, 4, 36],
    [-353, 337, 6, 60],
    [-493, 363, 4, 46],
    [420, 10, 7, 67],
    [486, -9, 5, 50],
    [408, -181, 6, 46],
    [-619, 309, 5, 40],
    [579, 322, 6, 46],
    [178, 251, 6, 61],
    [384, 258, 6, 61],
    [-307, -271, 6, 71],
    [-220, 160, 7, 46],
    [141, -121, 8, 67],
    [-428, -27, 8, 56],
  ])
    cluster(x, z, n, rad)
  for (let [s, dir, n] of [
    [230, -1, 5],
    [574, -1, 4],
    [1210, -1, 6],
    [1819, 1, 6],
    [2335, -1, 6],
    [2795, 1, 4],
    [3255, 1, 7],
    [4148, -1, 4],
    [4794, 1, 8],
    [5141, -1, 6],
    [6053, 1, 6],
    [6607, -1, 6],
  ]) {
    for (let i = -n; i <= n; i++) {
      let q = road(s + i * 19, dir * (18 + rand() * 12))
      if (fit(q.x, q.z, { toward: -q.yaw + (dir < 0 ? 0 : PI) })) continue
      q = road(s + i * 19 + 3, dir * (31 + rand() * 21))
      fit(q.x, q.z, { compact: true })
    }
  }
  for (let i = 0; i < 73; i++) {
    let p = road(((i + 0.33 * rand()) / 73) * length, (rand() > 0.5 ? 1 : -1) * (62 + 147 * rand()))
    cluster(p.x, p.z, 4 + floor(7 * rand()), 43 + 30 * rand())
  }
  for (let i = 0; i < 61; i++) {
    let x = (rand() - 0.5) * 1820,
      z = (rand() - 0.5) * 1560
    if (nearest(x, z).d > 94) cluster(x, z, 3 + floor(7 * rand()), 38 + 28 * rand())
  }
  // Site the smaller circular stone buildings beside the compounds. Try
  // the crest first, then move towards the gentler flank of the spur.
  for (let [cx, cz] of [
    [-555, 450],
    [-349, 264],
    [502, 416],
    [19, -461],
    [451, -119],
    [-235, -309],
    [375, 228],
    [-436, -537],
  ]) {
    for (let j = 0; j < 37; j++) {
      const a = j * 2.4,
        r = 7.84 * Math.sqrt(j)
      let x = cx + sin(a) * r,
        z = cz + cos(a) * r
      if (rounds.some((k) => hypot(x - k.x, z - k.z) < 86)) continue
      if (fit(x, z, { round: true, hamlet: true })) break
    }
  }
  // Keep entrances facing the road wherever there is room to turn the
  // long side of a building towards it. A quarter turn also exchanges the
  // two dimensions so that this never alters the surveyed footprint.
  for (let site of all) {
    if (site.round || site.near > 67) continue
    const f = nearest(site.x, site.z),
      p = road(f.s)
    let dx = p.x - site.x,
      dz = p.z - site.z
    let angle = site.ry,
      k = Math.round(((Math.atan2(dx, dz) - angle) * 2) / PI)
    site.ry += k * PI * 0.5
    if (k % 2) [site.w, site.d] = [site.d, site.w]
    site.c = cos(site.ry)
    site.s = sin(site.ry)
  }
  // A pair of plots on different levels needs a strip of soil between
  // them. If that leaves no room for a stable slope, keep the older plot.
  const rejected = new Set()
  for (let p of all) {
    if (abs(p.x) > 887 || abs(p.z) > 758) {
      rejected.add(p)
      continue
    }
    for (let q of hash.get(key(p.x, p.z))) {
      if (q === p) break
      if (rejected.has(q)) continue
      let u = q.x - p.x,
        v = q.z - p.z,
        h = abs(p.y - q.y)
      if (h < 5) continue
      const delta = hypot(u, v)
      const support = (t) => ((abs(u * t.c - v * t.s) * t.w + abs(u * t.s + v * t.c) * t.d) * 0.5) / delta
      if (delta - support(p) - support(q) < 3 + h * 0.587) rejected.add(p)
    }
  }
  for (let list of [homes, rounds, all, ...hash.values()]) {
    for (let j = list.length - 1; j >= 0; j--) if (rejected.has(list[j])) list.splice(j, 1)
  }
  // Measure every site against undisturbed land before grading any of them.
  const footprint = new Uint8Array(grid.length)
  const contact = new Uint8Array(grid.length),
    best = new Float32Array(grid.length).fill(Infinity),
    base = grid.slice()
  for (let { x, z, r, y, w, d, c, s } of all) {
    const spread = r + 9
    // A node of the two-metre grid influences a hexagon made from six
    // triangles. Intersect it with the actual, rotated foundation. Reserve
    // all supporting nodes before any later cut for village roads.
    const u0 = w * 0.5 + 0.719,
      v0 = d * 0.5 + 0.719
    const sx = abs(c) * u0 + abs(s) * v0 + 2,
      sz = abs(s) * u0 + abs(c) * v0 + 2
    const skew = abs(c + s) * u0 + abs(c - s) * v0 + 2
    const hu = 0.719 + 2 * max(abs(c), abs(s), abs(c - s))
    const hv = 0.719 + 2 * max(abs(c), abs(s), abs(c + s))
    let left = floor(ix(x - spread)),
      right = Math.ceil(ix(x + spread)),
      top = floor(iz(z - spread)),
      bottom = Math.ceil(iz(z + spread))
    for (let j = top; j <= bottom; j++)
      for (let i = left; i <= right; i++) {
        let a = xs[i] - x,
          b = zs[j] - z
        let u = abs(a * c - b * s) - w * 0.5,
          v = abs(a * s + b * c) - d * 0.5
        let edge = hypot(max(0, u), max(0, v))
        if (abs(a) <= sx && abs(b) <= sz && abs(a - b) <= skew && u <= hu && v <= hv) footprint[i + j * W] = 1
        if (edge > 7.9) continue
        let f = nearest(xs[i], zs[j])
        if (f.d < 9.4) continue
        let weight =
          (1 - smooth(2.44, 7.75 + noise(xs[i] * 0.19, zs[j] * 0.19) * 0.3, edge)) * smooth(9.4, 11, f.d)
        let k = i + j * W
        if (edge >= best[k]) continue
        best[k] = edge
        const cut = y + clamp(base[k] - y, -0.17, 0.13)
        grid[k] = mix(base[k], cut, weight)
        contact[k] = max(contact[k], Math.round(255 * (1 - smooth(0.2, 4.3, edge))))
      }
  }
  // Relax the cut outside the building footprint. Hold a narrow collar
  // fixed beneath the walls and preserve the edge of the highway.
  const free = []
  for (let k = 0; k < best.length; k++) if (best[k] > 2.476 && best[k] < 7.89) free.push(k)
  for (let iter = 0; iter < 7; iter++)
    for (let k of free) {
      const mean = (grid[k - 1] + grid[k + 1] + grid[k - W] + grid[k + W]) * 0.25
      grid[k] = mix(grid[k], mean, 0.58 * smooth(2.476, 4.316, best[k]) * (1 - smooth(5.2, 7.88, best[k])))
    }
  // An outer skirt follows the surveyed edge of the pad. No standard-height
  // plinth is required, even if the building sits beside a ravine.
  for (const p of all) {
    let lowest = Infinity,
      highest = -Infinity
    for (let i = 0; i <= 12; i++)
      for (let s of [-1, 1])
        for (let axis = 0; axis < 2; axis++) {
          let t = i / 6 - 1,
            u = (p.w * 0.5 + 0.665) * (axis ? t : s),
            v = (p.d * 0.5 + 0.665) * (axis ? s : t)
          let h = bare(p.x + u * p.c + v * p.s, p.z - u * p.s + v * p.c)
          lowest = min(lowest, h)
          highest = max(highest, h)
        }
    p.low = lowest
    p.high = highest
    p.embed = max(0.48, p.y - p.low + 0.37)
  }
  return { homes, rounds, all, contact, occupied, footprint }
}
