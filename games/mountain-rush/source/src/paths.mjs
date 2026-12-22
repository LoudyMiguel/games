import { V, sin, cos, PI, abs, max, min, smooth, floor, round, mix, hypot, clamp } from './core.mjs'
import { nearest, onBridge } from './track.mjs'
import { W, xs, zs, IX, IZ, ix, iz, sampleGrid } from './range.mjs'

// Endpoints of village access lanes in metres. The route between two
// entrances depends on the actual slope, courtyards and the race corridor.
const villages = [
  [-647, 458, -511, 430],
  [646, 174, 756, 83],
  [-271, -544, -419, -399],
  [-295, -605, 54, -596],
  [278, 538, 449, 471],
  [103, -158, 227, -161],
  [163, 374, 204, 253],
  [-350, 736, -181, 614],
  [-36, -500, 44, -592],
  [363, -290, 544, -383],
  [376, 209, 382, 345],
  [-474, -260, -284, -297],
  [554, 680, 644, 608],
  [-698, 656, -588, 699],
  [-652, -626, -510, -512],
  [-104, 165, 20, 140],
  [-26, -360, 161, -383],
  [-450, -55, -385, -151],
  [-466, 465, -260, 414],
  [49, 125, 351, 107],
  [353, -139, 476, -176],
  [271, 623, 369, 683],
  [-191, -226, 68, -79],
  [591, -456, 740, -568],
  [-434, 275, -330, 211],
  [-273, -529, -164, -474],
  [-533, 726, -399, 695],
  [234, -400, 272, -267],
  [-278, 294, -72, 353],
  [-120, 685, 165, 639],
  [-686, -384, -457, -205],
  [278, 460, 496, 444],
  [-210, -354, -26, -360],
]
const offsets = []
for (let i = -2; i <= 2; i++)
  for (let j = -2; j <= 2; j++) {
    if (abs(i) + abs(j) === 1 || abs(i * j) === 1 || abs(i * j) === 2)
      offsets.push([i * 2 + W * j * 2, hypot(i, j) * 4])
  }

class Frontier {
  constructor() {
    this.nodes = []
  }
  put(index, f) {
    const q = this.nodes,
      item = { index, f }
    let k = q.length
    while (k) {
      const parent = (k - 1) >> 1
      if (q[parent].f <= f) break
      q[k] = q[parent]
      k = parent
    }
    q[k] = item
  }
  take() {
    const q = this.nodes,
      best = q[0].index,
      end = q.pop()
    if (q.length) {
      let k = 0
      while (true) {
        let c = k * 2 + 1
        if (c >= q.length) break
        if (c + 1 < q.length && q[c + 1].f < q[c].f) c++
        if (q[c].f >= end.f) break
        q[k] = q[c]
        k = c
      }
      q[k] = end
    }
    return best
  }
}

export function landingEdge(p, t, span, foot, sign) {
  const angle = t * PI
  const along = sign * span * sin(angle) * (foot ? 1.19 : 1.47)
  const across = span * cos(angle) * (1 + 0.42 * sin(angle))
  return V(p.x + p.u * across - p.v * along, p.y, p.z + p.v * across + p.u * along)
}

export function accessPlan(grid, sites) {
  const { occupied, contact, footprint } = sites
  const allowed = new Int8Array(grid.length),
    dist = new Float32Array(grid.length),
    marker = new Uint8Array(grid.length)
  const from = new Int32Array(grid.length),
    paths = [],
    border = new Uint8Array(grid.length)
  const X = (k) => xs[k % W],
    Z = (k) => zs[(k / W) | 0]
  const valid = (k) => {
    if (allowed[k]) return allowed[k] === 1
    const x = X(k),
      z = Z(k)
    let ok = abs(x) < 848 && abs(z) < 746 && !occupied(x, z, 5.04)
    if (ok) {
      let n = nearest(x, z)
      ok = n.d > 12.4 && (!onBridge(n.s, 9) || n.d > 24)
    }
    allowed[k] = ok ? 1 : -1
    return ok
  }
  function plot(x, z) {
    let best = Infinity,
      k = -1
    for (let u = -20; u <= 20; u += 4)
      for (let v = -20; v <= 20; v += 4) {
        let index = IX + 2 * round((x + u) * 0.25) + (IZ + 2 * round((z + v) * 0.25)) * W
        let d = (X(index) - x) ** 2 + (Z(index) - z) ** 2
        if (d < best && valid(index)) {
          best = d
          k = index
        }
      }
    return k
  }
  const avoid = (k) => border[k] > 12
  const Y = (x, z) => sampleGrid(grid, x, z)
  function route(k0, k1, id) {
    if (k0 < 0 || k1 < 0 || k0 === k1) return
    const tx = X(k1),
      tz = Z(k1),
      q = new Frontier()
    const heuristic = (k) => 1.14 * hypot(X(k) - tx, Z(k) - tz) + 0.82 * abs(grid[k1] - grid[k])
    const limit = heuristic(k0) * 3.5 + 50
    q.put(k0, 0)
    dist[k0] = 0
    marker[k0] = id
    from[k0] = -1
    let tried = 0
    while (q.nodes.length && tried++ < 16100) {
      const k = q.take()
      if (k === k1) {
        let trace = []
        for (let i = k1; i !== -1; i = from[i]) trace.push({ x: X(i), y: grid[i], z: Z(i) })
        return trace
      }
      if (marker[k] === id + 128) continue
      marker[k] = id + 128
      const prev = from[k]
      for (let [dk, l] of offsets) {
        const j = k + dk
        if (marker[j] === id + 128 || !valid(j)) continue
        const slope = abs(grid[k] - grid[j]) / l
        if (slope > 0.722 || avoid(j)) continue
        const mid = (k + j) * 0.5
        if (
          contact[mid] > 23 ||
          occupied(X(mid), Z(mid), 4.375) ||
          border[mid] > 6 ||
          abs(grid[mid] - (grid[k] + grid[j]) * 0.5) > 1.57
        )
          continue
        let corner = 0
        if (prev >= 0) {
          const dx = X(k) - X(prev),
            dz = Z(k) - Z(prev)
          corner = 1 - (dx * (X(j) - X(k)) + dz * (Z(j) - Z(k))) / (l * hypot(dx, dz))
          if (corner > 1.13) continue
        }
        let g = dist[k] + l * (1 + slope * slope * 4.1 + max(0, slope - 0.255) ** 2 * 32) + corner * 11
        if (g > limit || (marker[j] === id && g >= dist[j])) continue
        marker[j] = id
        from[j] = k
        dist[j] = g
        q.put(j, g + heuristic(j))
      }
    }
  }
  // Round the curves, then cut a shallow, level bed under the surface.
  // The main route and the flat patches under the buildings are protected.
  function add(trace) {
    if (!trace || trace.length < 6) return
    for (let j = 0; j < 3; j++)
      trace = trace.map((p, i) => {
        if (!i || i === trace.length - 1) return p
        let a = trace[i - 1],
          b = trace[i + 1]
        const x = p.x * 0.52 + 0.24 * (a.x + b.x),
          z = p.z * 0.52 + 0.24 * (a.z + b.z)
        if (occupied(x, z, 4.49)) return p
        let y = mix((a.y + p.y * 2 + b.y) * 0.25, Y(x, z), 0.26)
        return { x, y: clamp(y, Y(x, z) - 0.75, Y(x, z) + 0.75), z }
      })
    let route = [],
      length = 0,
      maxGrade = 0,
      steep = 0
    for (let i = 1; i < trace.length; i++) {
      const a = trace[i - 1],
        b = trace[i],
        l = hypot(b.x - a.x, b.z - a.z),
        step = Math.ceil(l / 1.13),
        grade = abs(a.y - b.y) / l
      maxGrade = max(maxGrade, grade)
      if (grade > 0.323) steep += l
      for (let j = 0; j < step; j++) {
        const t = j / step,
          x = mix(a.x, b.x, t),
          z = mix(a.z, b.z, t)
        if (occupied(x, z, 3.674) || nearest(x, z).d < 10.75) return
        route.push({ x, z, y: mix(a.y, b.y, t), run: length + l * t })
      }
      length += l
    }
    route.push({ ...trace.at(-1), run: length })
    if (maxGrade > 0.802 || steep > 0.361 * length) return
    const foot = maxGrade > 0.405 || steep > length * 0.083
    const radius = foot ? 1.21 : 2.12
    for (let i = 0; i < route.length; i++) {
      const a = route[max(i - 1, 0)],
        b = route[min(i + 1, route.length - 1)],
        p = route[i]
      const d = hypot(b.x - a.x, b.z - a.z)
      p.u = (b.z - a.z) / d
      p.v = (a.x - b.x) / d
      let cx = round(ix(p.x)),
        cz = round(iz(p.z))
      for (let j = cz - 6; j <= cz + 6; j++)
        for (let x = cx - 6; x <= cx + 6; x++) {
          const k = x + j * W,
            dx = xs[x] - p.x,
            dz = zs[j] - p.z,
            edge = hypot(dx, dz) - radius
          if (edge > 9.9) continue
          const code = clamp(round(107 - 10 * edge), 1, 255)
          if (code <= border[k]) continue
          border[k] = code
        }
    }
    paths.push({ route, radius, foot, length, maxGrade })
  }
  for (let i = 0; i < villages.length; i++) {
    let [x, z, u, v] = villages[i]
    add(route(plot(x, z), plot(u, v), i + 1))
  }
  const copy = grid.slice(),
    weights = new Float32Array(grid.length)
  for (let { route, radius } of paths)
    for (let p of route) {
      let cx = round(ix(p.x)),
        cz = round(iz(p.z))
      for (let j = cz - 3; j <= cz + 3; j++)
        for (let x = cx - 3; x <= cx + 3; x++) {
          const k = x + j * W,
            dx = xs[x] - p.x,
            dz = zs[j] - p.z
          if (footprint[k] || hypot(dx, dz) > 6.2) continue
          const weight = 1 - smooth(1.47, 4.44, hypot(dx, dz) - radius)
          if (weight <= 0 || nearest(xs[x], zs[j]).d < 8.91) continue
          const score = 18 * weight - hypot(dx, dz)
          if (weights[k] && score <= weights[k]) continue
          weights[k] = score
          grid[k] = mix(copy[k], p.y - 0.468, weight)
        }
    }
  // Some of the ground is protected by an adjacent foundation. In those
  // spots carry the path slightly higher, tapering the rise in both
  // directions to respect the grade of the approach.
  for (let lane of paths) {
    const { route, radius, foot } = lane
    for (const p of route) {
      let level = p.y
      for (let j = -10; j <= 10; j++) {
        const u = radius * j * 0.1
        level = max(level, Y(p.x + p.u * u, p.z + p.v * u) + 0.126)
      }
      p.y = level
    }
    for (const sign of [-1, 1]) {
      const end = sign < 0 ? route[0] : route.at(-1)
      for (let k = 0; k <= 32; k++)
        for (let j = 1; j <= 4; j++) {
          const q = landingEdge(end, k / 32, j * radius * 0.25, foot, sign)
          end.y = max(end.y, Y(q.x, q.z) + 0.117)
        }
    }
    const limit = foot ? 0.791 : 0.405
    for (let k = 1; k < route.length; k++) {
      let p = route[k],
        q = route[k - 1]
      p.y = max(p.y, q.y - limit * (p.run - q.run))
    }
    for (let k = route.length - 2; k >= 0; k--) {
      let p = route[k],
        q = route[k + 1]
      p.y = max(p.y, q.y - limit * (q.run - p.run))
    }
    lane.maxGrade = 0
    for (let k = 1; k < route.length; k++) {
      let p = route[k],
        q = route[k - 1]
      lane.maxGrade = max(lane.maxGrade, abs(p.y - q.y) / (p.run - q.run))
    }
  }
  function taken(x, z, margin = 0) {
    return sampleGrid(border, x, z) > 101 - 10 * min(margin, 9.4)
  }
  return { paths, taken }
}
