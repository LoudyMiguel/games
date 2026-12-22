import * as T from 'three'
import { V, min, max, abs, floor, round } from './core.mjs'
import { W, H, IX, IZ, NX, NZ, xs, zs, ix, iz } from './range.mjs'

// Alternate index buffers share the original vertex data. A full-resolution
// border is retained on all four sides so neighbours can choose any level
// independently. The centre fans close the stitches, without hiding cracks
// with a drop skirt. Very narrow boundary cells retain every triangle.
const cache = new Map()
function reduced(width, height, step) {
  const key = width * 8192 + height * 8 + step
  if (cache.has(key)) return cache.get(key)
  let a = []
  const k = (x, y) => y * width + x
  // Join a final one-cell remainder to its neighbour. Subdividing only
  // that strip would leave T-junctions along its interior edge.
  function stops(n) {
    const out = [0]
    for (let j = step; j < n - 1; j += step) if (step === 1 || j !== n - 2) out.push(j)
    out.push(n - 1)
    return out
  }
  const cols = stops(width),
    rows = stops(height)
  for (let j = 1; j < rows.length; j++)
    for (let i = 1; i < cols.length; i++) {
      const x = cols[i - 1],
        y = rows[j - 1],
        u = cols[i],
        v = rows[j]
      if (u - x < 2 || v - y < 2) {
        for (let j = y; j < v; j++)
          for (let i = x; i < u; i++) {
            const p = k(i, j)
            a.push(p, p + width, p + width + 1, p, p + width + 1, p + 1)
          }
      } else if (x === 0 || y === 0 || u === width - 1 || v === height - 1) {
        let center = k((x + u) >> 1, (y + v) >> 1)
        let prev = k(x, y)
        const add = (i, j) => {
          const q = k(i, j)
          a.push(center, prev, q)
          prev = q
        }
        if (x === 0) for (let j = y + 1; j < v; j++) add(x, j)
        add(x, v)
        if (v === height - 1) for (let i = x + 1; i < u; i++) add(i, v)
        add(u, v)
        if (u === width - 1) for (let j = v - 1; j > y; j--) add(u, j)
        add(u, y)
        if (y === 0) for (let i = u - 1; i > x; i--) add(i, y)
        add(x, y)
      } else a.push(k(x, y), k(x, v), k(u, v), k(x, y), k(u, v), k(u, y))
    }
  const buf = new T.Uint16BufferAttribute(a, 1)
  cache.set(key, buf)
  return buf
}

// All complete patches of the same shape share their index array.
export function fieldIndex(width, height) {
  return reduced(width, height, 1)
}

function fieldVariants(o, w, h, limit) {
  let g = o.geometry
  g.computeBoundingBox()
  g.computeBoundingSphere()
  const levels = [g]
  for (let step of [2, 4, 7]) {
    const m = new T.BufferGeometry()
    for (let name in g.attributes) m.setAttribute(name, g.getAttribute(name))
    m.setIndex(reduced(w, h, step))
    m.boundingBox = g.boundingBox
    m.boundingSphere = g.boundingSphere
    levels.push(m)
  }
  return levels
}

// A conservative 1-D horizon in four directions. Each cross section lies
// on a real mesh row or column. Its minimum over a bin is a lower bound on
// the blocking elevation of every ray in the bin, including the spaces
// between samples. The road does not act as an occluder on viaducts.
const bins = 128,
  scale = bins / 4
const distances = [46, 70, 100, 134, 176, 223, 278, 340, 419, 517, 655, 825, 1081, 1472, 1924]
export class Sight {
  constructor(grid) {
    this.grid = grid
    this.groups = []
    this.pos = V(0, -1e6, 0)
    this.profiles = Array.from({ length: 4 }, () => distances.map(() => new Float32Array(bins)))
  }
  watch(o, w = 0, h = 0, limit = 4) {
    if (!o) return
    const levels = w ? fieldVariants(o, w, h, limit) : null
    let box
    if (o.isInstancedMesh) {
      o.computeBoundingBox()
      o.computeBoundingSphere()
      box = o.boundingBox
    } else {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
      box = o.geometry.boundingBox
    }
    const maxLevel = limit === 4 ? 2 : limit === 2 ? 1 : 0
    this.groups.push({ box, o, levels, maxLevel })
  }
  reset() {
    for (let { o, levels } of this.groups) {
      o.visible = true
      if (levels) o.geometry = levels[0]
    }
    this.pos.y = -1e6
  }
  skyline(side) {
    const { grid, pos } = this,
      flip = side >= 2,
      sign = side % 2 ? -1 : 1
    const matrix = this.profiles[side],
      along = flip ? pos.z : pos.x,
      offset = flip ? pos.x : pos.z
    const axis = flip ? zs : xs,
      station = flip ? iz : ix,
      intersect = flip ? ix : iz
    const step = flip ? 1 : W
    for (let j = 0; j < distances.length; j++) {
      const index = round(station(along + sign * distances[j])),
        line = matrix[j]
      const d = (axis[index] - along) * sign
      if (d < 12) {
        line.fill(-1e8)
        continue
      }
      const k = flip ? W * index : index
      let a = floor(intersect(offset - 2 * d))
      for (let i = 0; i < bins; i++) {
        let b = intersect(offset + ((i + 1) / scale - 2) * d)
        let lowest = Infinity
        for (let n = a; n <= Math.ceil(b); n++) lowest = min(lowest, grid[k + n * step])
        let ratio = (lowest - pos.y - 4.8) / (d + (lowest > pos.y + 4.8 ? 2 : -2))
        line[i] = j ? max(matrix[j - 1][i], ratio) : ratio
        a = floor(b)
      }
    }
  }
  blocked(side, a, b, u, v, h) {
    if (a < 91) return false
    let j = distances.length - 1
    while (j >= 0 && distances[j] + 34 >= a) j--
    if (j < 0) return false
    // Bounding box of all rays through this cell, plus an envelope for
    // the local reflection camera, a short movement and branch sway.
    let span = (2 + min(u / a, u / b) - 11 / min(a, distances[0])) * scale
    let end = (2 + max(v / a, v / b) + 11 / min(a, distances[0])) * scale
    if (span < 0.1 || end > bins - 0.1) return false
    const threshold = (h + 1.89) / (h + 1.89 > 0 ? a - 7 : b + 7)
    const mask = this.profiles[side][j]
    for (let i = floor(span); i <= floor(end); i++) if (mask[i] <= threshold) return false
    return true
  }
  update(camera, lite, compact = false) {
    const p = this.pos
    if (p.distanceToSquared(camera) < 5.76 && lite === this.lite && compact === this.compact) return
    this.lite = lite
    this.compact = compact
    p.copy(camera)
    for (let k = 0; k < 4; k++) this.skyline(k)
    let hidden = 0,
      detailed = 0,
      soft = 0
    for (let { o, box, levels, maxLevel } of this.groups) {
      const x0 = box.min.x - p.x,
        x1 = box.max.x - p.x,
        z0 = box.min.z - p.z,
        z1 = box.max.z - p.z
      const x = max(x0, -x1, 0),
        z = max(z0, -z1, 0),
        top = box.max.y - p.y
      const occluded =
        x > z
          ? this.blocked(x0 > 0 ? 0 : 1, x, max(x1, -x0), z0, z1, top)
          : this.blocked(z0 > 0 ? 2 : 3, z, max(z1, -z0), x0, x1, top)
      o.visible = !occluded
      if (occluded) {
        hidden++
        continue
      }
      if (!levels) continue
      const range = x * x + z * z
      let i =
        range < (compact ? 85 : lite ? 201 : 375) ** 2
          ? 0
          : range < (compact ? 213 : lite ? 474 : 847) ** 2
            ? 1
            : 2
      if (compact && range > 686 ** 2 && maxLevel > 0) i = 3
      // The outer belt uses a nonuniform grid. Its first cells are
      // small and can be seen at close range from the western ridge.
      const cap = compact ? (maxLevel === 0 && range < 442 ** 2 ? 1 : 3) : maxLevel
      o.geometry = levels[min(i, cap)]
      if (i === 0) detailed++
      else soft++
    }
    this.last = { hidden, detailed, soft, total: this.groups.length }
  }
}
