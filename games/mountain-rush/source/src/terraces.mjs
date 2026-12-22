import * as T from 'three'
import {
  V,
  C,
  abs,
  max,
  min,
  noise,
  floor,
  hypot,
  sin,
  cos,
  mix,
  rng,
  clamp,
  smooth,
  Batch,
} from './core.mjs'
import { lam } from './light.mjs'
import { groves } from './groves.mjs'
import { nearest, onBridge } from './track.mjs'

const base = C(0x5e4933),
  sill = C(0xae9070),
  clay = C(0x815838),
  green = C(0x768641),
  moss = C(0x42632a)
const stone = lam('stone', { side: T.DoubleSide }),
  earth = lam('', { side: T.DoubleSide })
const cast = lam('concrete', { side: T.DoubleSide })
const cell = 2,
  seedW = 870,
  seedH = 748
function flush(b, g, m, shadow = false) {
  const o = b.finish(g, m, shadow)
  if (o) o.receiveShadow = true
}
// Trace irregular contour lines across the two triangles of each DEM
// cell. Join coincident crossings before emitting geometry. Short fragments
// under the tree canopy are discarded, and the ends run into the slope.
export function terraceLines(height, built, farm, water) {
  const cols = seedW + 1,
    extent = cols * (seedH + 1)
  const nodes = new Map(),
    survey = new Float32Array(extent),
    raw = new Float32Array(extent)
  for (let j = 0, k = 0; j <= seedH; j++)
    for (let i = 0; i <= seedW; i++, k++) {
      const x = i * cell - seedW,
        z = j * cell - seedH,
        y = height(x, z)
      raw[k] = y
      const offset = 3.62 * noise(x * 0.0054 + 3.28, z * 0.005) + 0.64 * noise(x * 0.019 + 9, z * 0.018)
      survey[k] = (y + offset + 0.741 * sin(y * 0.271) + 0.592 * sin(y * 0.133)) / 3.62
    }
  function crossing(a, b, band) {
    if (b < a) [a, b] = [b, a]
    const which = b - a === 1 ? 0 : b - a === cols ? 1 : 2
    const key = a * 9 + which * 3 + (((band % 3) + 3) % 3)
    const known = nodes.get(key)
    if (known) return known
    const t = clamp((band - survey[a]) / (survey[b] - survey[a]))
    const x = mix(a % cols, b % cols, t) * cell - seedW,
      z = mix(floor(a / cols), floor(b / cols), t) * cell - seedH
    const q = { x, z, y: mix(raw[a], raw[b], t), links: [], seen: false }
    nodes.set(key, q)
    return q
  }
  function face(a, b, c) {
    if (survey[b] < survey[a]) [a, b] = [b, a]
    if (survey[c] < survey[b]) [b, c] = [c, b]
    if (survey[b] < survey[a]) [a, b] = [b, a]
    for (let band = floor(survey[a]) + 1; band <= survey[c]; band++) {
      const p = crossing(a, c, band),
        q = band <= survey[b] ? crossing(a, b, band) : crossing(b, c, band)
      p.links.push(q)
      q.links.push(p)
    }
  }
  for (let j = 0; j < seedH; j++)
    for (let i = 0; i < seedW; i++) {
      let a = j * cols + i,
        b = a + 1,
        d = a + cols,
        c = d + 1
      const low = min(survey[a], survey[b], survey[c], survey[d]),
        high = max(survey[a], survey[b], survey[c], survey[d])
      if (floor(low) === floor(high)) continue
      const x = i * cell - seedW + 1,
        z = j * cell - seedH + 1
      const dx = (height(x + 3, z) - height(x - 3, z)) / 6,
        dz = (height(x, z + 3) - height(x, z - 3)) / 6,
        grade = hypot(dx, dz)
      if (grade < 0.176 || grade > 1.083 || farm(x, z, grade, water(x, z)) < 0.412 || built(x, z, 3.41))
        continue
      const n = nearest(x, z)
      if (n.d < 15 || (onBridge(n.s, 9) && n.d < 24)) continue
      face(a, d, c)
      face(a, c, b)
    }
  const arcs = []
  function walk(start) {
    let track = [],
      p = start,
      l = 0
    while (p && !p.seen) {
      track.push({ ...p, run: l })
      p.seen = true
      const q = p.links.find((t) => !t.seen)
      if (q) l += hypot(q.x - p.x, q.z - p.z)
      p = q
    }
    if (l < 9.61) return
    const trace = []
    let j = 1,
      n = Math.ceil(l / 2.041)
    for (let i = 0; i <= n; i++) {
      let run = (l * i) / n
      while (j < track.length - 1 && track[j].run < run) j++
      const a = track[j - 1],
        b = track[j],
        t = (run - a.run) / max(0.0001, b.run - a.run)
      trace.push({ x: mix(a.x, b.x, t), z: mix(a.z, b.z, t), y: mix(a.y, b.y, t), run })
    }
    arcs.push(trace)
  }
  for (let q of nodes.values()) if (q.links.length === 1 && !q.seen) walk(q)
  for (let q of nodes.values()) if (!q.seen) walk(q)
  return arcs
}
export function benchFarms(scene, height, built, farm, water) {
  const face = new Batch(),
    top = new Batch(),
    plots = groves(scene)
  const traces = terraceLines(height, built, farm, water),
    r = rng(4432)
  const cropMat = lam('garden', { side: T.DoubleSide }),
    blocks = lam('terrace', { side: T.DoubleSide })
  const south = C(0x919e3d),
    loam = C(0x746533),
    mid = C(0x689147),
    lime = C(0xc8b790)
  const key = (line) => floor(line[0].x / 294) * 12 + floor(line[0].z / 338)
  traces.sort((a, b) => key(a) - key(b))
  let batch
  function finish() {
    flush(face, scene, blocks)
    flush(top, scene, cropMat)
    plots.flush()
  }
  for (let path of traces) {
    let k = key(path)
    if (k !== batch) {
      finish()
      batch = k
    }
    let length = path.at(-1).run
    let tint = mid.clone().lerp(r() < 0.23 ? loam : south, 0.16 + r() * 0.76)
    let delta = 1.12 + r() * 0.894
    let bank = [],
      pattern = r() * 101
    for (let i = 0; i < path.length; i++) {
      let { x, z, y, run } = path[i]
      let prev = path[max(0, i - 1)],
        next = path[min(path.length - 1, i + 1)]
      let dx = prev.z - next.z,
        dz = next.x - prev.x,
        m = max(0.01, hypot(dx, dz))
      dx /= m
      dz /= m
      const gx = height(x + 2, z) - height(x - 2, z),
        gz = height(x, z + 2) - height(x, z - 2)
      if (dx * gx + dz * gz < 0) {
        dx = -dx
        dz = -dz
      }
      const grade = clamp(hypot(gx, gz) * 0.25, 0.253, 1.1)
      const rise =
        smooth(0, 4.55, min(run, length - run)) *
        (0.84 + 0.223 * noise(x * 0.068, z * 0.071) + 0.122 * noise(x * 0.26, z * 0.29) + 0.084 * r()) *
        min(delta, grade * 5.26)
      const y0 = height(x, z),
        h0 = y0 - 0.489
      const h1 = mix(y, y0, 0.23) + rise
      const floorPos = V(x, h0, z)
      const rim = V(x + dx * 0.136, h1, z + dz * 0.136)
      let width = clamp(rise / grade + 0.69, 0.41, 4.95)
      const innerX = x + dx * width,
        innerZ = z + dz * width
      const inside = V(innerX, min(h1 - 0.06, height(innerX, innerZ) - 0.135), innerZ)
      const lip = rim.clone().lerp(inside, min(0.81, 0.38 / width))
      lip.y = h1 + 0.061
      bank.push({ rim, inside, floorPos, lip, run, rise })
      if (!i) continue
      const q = bank[i - 1]
      function wallVertex(p, pt, c, v) {
        return face.v(pt.x, pt.y, pt.z, c, p.run + pattern, v)
      }
      const p = bank[i],
        v = wallVertex(q, q.floorPos, base, 0)
      wallVertex(p, p.floorPos, base, 0)
      wallVertex(p, rim, sill, rise + 0.53)
      wallVertex(q, q.rim, sill, q.rise + 0.53)
      face.i.push(v, v + 1, v + 2, v, v + 2, v + 3)
      const cap = lime.clone().lerp(clay, r() * 0.631)
      top.q(q.rim, rim, lip, q.lip, cap, 1, 1, tint)
      top.q(q.lip, lip, inside, q.inside, tint, 1, 1, tint.clone().lerp(moss, 0.73))
    }
    plots.row(bank)
  }
  finish()
  return traces.length
}

// Choose sparse links between neighbours at similar heights. Reject spans
// crossing the race corridor, ravines, or other homes. Slopes are reached
// on stairs, with short flights between landings.
export function villageStairs(scene, sites, height, reserved = () => false, gates = []) {
  const points = sites.filter((v) => v.near < 180),
    links = [],
    r = rng(273)
  for (let i = 0; i < points.length; i++) {
    const a = points[i]
    a.degree = 0
    for (let j = 0; j < i; j++) {
      const b = points[j],
        dx = b.x - a.x,
        dz = b.z - a.z,
        dy = b.y - a.y
      if (abs(dx) > 54 || abs(dz) > 54) continue
      const d = hypot(dx, dz)
      if (d > 54 || d < a.r + b.r + 2 || abs(dy) > d * 0.718) continue
      links.push({ a, b, d, x: dx / d, z: dz / d, cost: d + 1.8 * abs(dy) })
    }
  }
  links.sort((a, b) => a.cost - b.cost)
  const facing = new Batch(),
    pavers = new Batch(),
    rim = new Batch()
  let built = 0
  const wall = C(0x876f55),
    white = C(0xceb99a),
    rock = C(0x948372),
    dirt = C(0x876445)
  function reach(k, x, z) {
    if (k.outward) return k.radius * (k.radius > 1.9 ? 1.238 : 0.908)
    const c = cos(k.ry),
      s = sin(k.ry)
    return min(
      (k.w * 0.5 + 0.47) / max(0.001, abs(x * c - z * s)),
      (k.d * 0.5 + 0.47) / max(0.001, abs(x * s + z * c))
    )
  }
  function lane({ a, b, d, x, z }) {
    if (
      !a.outward &&
      (a.degree >= 3 || b.degree >= 3 || (a.degree >= 2 && b.degree >= 1) || (b.degree >= 2 && a.degree >= 1))
    )
      return
    let a0 = reach(a, x, z),
      a1 = d - reach(b, x, z),
      run = a1 - a0
    if (run < 1.56 || abs(a.y - b.y) > run * 0.693) return
    const along = (p, q = 0) => V(a.x + x * p - z * q, 0, a.z + z * p + x * q)
    const turn = min(3.7, run * (a.outward ? 0.09 : 0.23)) * (2 * r() - 1)
    let steps = Math.ceil(run / 1.6),
      surface = []
    for (let j = 0; j <= steps; j++) {
      let t = j / steps,
        mid = along(mix(a0, a1, t), sin(t * Math.PI) * turn)
      let n = nearest(mid.x, mid.z)
      if (
        ((!a.outward || j > 1) && reserved(mid.x, mid.z, 0.6)) ||
        n.d < 10.47 ||
        (onBridge(n.s, 2) && n.d < 13.5)
      )
        return
      const raw = height(mid.x, mid.z)
      if (abs(raw - mix(a.y, b.y, t)) > 3.53) return
      if (
        j % 2 === 0 &&
        points.some((c) => c !== a && c !== b && (c.x - mid.x) ** 2 + (c.z - mid.z) ** 2 < (c.r + 1.16) ** 2)
      )
        return
      surface.push(raw)
    }
    const wide = a.outward ? 0.733 : r() < 0.26 ? 1.29 : 0.866
    const high = abs(b.y - a.y) > 0.221 * run
    let N = Math.ceil(max(run / (high ? 0.49 : 1.17), abs(a.y - b.y) / 0.221))
    let tint = high ? white.clone().lerp(rock, r()) : rock.clone().lerp(dirt, r() * 0.62)
    let prev,
      prevY = 0
    for (let j = 0; j <= N; j++) {
      let t = j / N,
        off = sin(t * Math.PI) * turn,
        fly = mix(a0, a1, t)
      let ls = along(fly, off - wide),
        rs = along(fly, off + wide)
      ls.y = height(ls.x, ls.z)
      rs.y = height(rs.x, rs.z)
      let pt = t * steps,
        k = min(steps - 1, floor(pt))
      let ideal = mix(a.y, b.y, t) + 0.49
      let ground = mix(surface[k], surface[k + 1], pt - k)
      let bench = max(ground, ls.y, rs.y) + 0.104
      let y = max(
        bench,
        ideal + clamp(bench - ideal, -2.73, 2.98) * min(1, t * run * 0.24, (1 - t) * run * 0.24)
      )
      if (j) {
        let [pl, pr] = prev
        let yl = high ? max(prevY, y) : prevY,
          yr = high ? yl : y
        const at = (q, h) => V(q.x, h, q.z)
        const L = at(pl, yl),
          R = at(pr, yl),
          U = at(ls, yr),
          W = at(rs, yr)
        pavers.q(L, U, W, R, tint)
        if (high) {
          if (prevY < y) pavers.q(L, R, at(pr, prevY - 0.057), at(pl, prevY - 0.057), rock)
          else pavers.q(U, W, at(rs, y - 0.057), at(ls, y - 0.057), rock)
        }
        const depth = high ? 0.43 : 0.87
        facing.q(at(pl, pl.y - 0.59), at(ls, ls.y - 0.59), U, L, wall, depth, 1.2)
        facing.q(at(pr, pr.y - 0.59), at(rs, rs.y - 0.59), W, R, wall, depth, 1.2)
        if (!high) {
          for (let [v, w, q] of [
            [L, U, 1],
            [R, W, -1],
          ]) {
            const dir = V(-z * 0.19 * q, 0.089, x * 0.19 * q)
            rim.q(v, w, w.clone().add(dir), v.clone().add(dir), white)
          }
        }
      }
      prev = [ls, rs]
      prevY = y
    }
    a.degree++
    if (!a.outward) b.degree++
    built++
    if (built % 39 === 0) finish()
  }
  function finish() {
    flush(facing, scene, stone)
    flush(pavers, scene, cast)
    flush(rim, scene, earth)
  }
  for (let c of links) lane(c)
  for (let a of gates) {
    const candidates = []
    a.degree = 0
    for (let b of sites) {
      const dx = b.x - a.x,
        dz = b.z - a.z,
        d = hypot(dx, dz)
      if (d > 57 || d < 0.1) continue
      const x = dx / d,
        z = dz / d,
        alignment = x * a.outward.x + z * a.outward.z
      if (alignment < -0.635 || abs(a.y - b.y) > d * 0.69) continue
      candidates.push({ a, b, d, x, z, cost: d + abs(a.y - b.y) * 1.32 - 4 * alignment })
    }
    candidates.sort((p, q) => p.cost - q.cost)
    for (let c of candidates) {
      lane(c)
      if (a.degree) break
    }
  }
  finish()
  return built
}
