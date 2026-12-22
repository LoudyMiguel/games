import * as T from 'three'
import { V, TAU, PI, mix, clamp, abs, sin, cos, sqrt, min, max, floor, meshGeometry, obj } from './core.mjs'

// Parametric surfaces in the chassis frame. Nose is -Z. Each material is
// one indexed mesh, regardless of how many panels it contains.
export const steps = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))
export const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t))
export function curve(data, u) {
  const t = clamp(u) * (data.length - 1),
    k = min(floor(t), data.length - 2)
  const a = data[max(0, k - 1)],
    b = data[k],
    c = data[k + 1],
    d = data[min(k + 2, data.length - 1)]
  return cat(a, b, c, d, t - k)
}
function cat(a, b, c, d, t) {
  return b.map(
    (v, i) =>
      v +
      0.5 * t * (c[i] - a[i] + t * (2 * a[i] - 5 * v + 4 * c[i] - d[i] + t * (3 * (v - c[i]) + d[i] - a[i])))
  )
}
// Slope limited cubic interpolation. Do not overshoot at the high points
// of the wings, the crowns of the arches or the base of the glass.
export function station(A, t) {
  let i = 0
  while (i < A.length - 2 && t > A[i + 1][0]) i++
  const L = A[max(0, i - 1)],
    a = A[i],
    b = A[i + 1],
    R = A[min(i + 2, A.length - 1)]
  const h = b[0] - a[0],
    u = clamp((t - a[0]) / h)
  return a.map((v, k) => {
    if (k === 0) return t
    const diff = (b[k] - v) / h
    const slope = (p, q) => (p * q > 0 ? (2 * p * q) / (p + q) : 0)
    const m = i ? slope((v - L[k]) / (a[0] - L[0]), diff) : diff
    const n = i + 2 < A.length ? slope(diff, (R[k] - b[k]) / (R[0] - b[0])) : diff
    return mix(v, b[k], u * u * (3 - 2 * u)) + u * (1 - u) * h * ((1 - u) * m - u * n)
  })
}
export function roundedRect(x, y, w, h, r, fn = (x, y) => [x, y, 0], n = 4) {
  const out = []
  r = min(w / 2, h / 2, r)
  for (let i = 0; i < 4; i++) {
    const cx = x + (i === 0 || i === 3 ? 1 : -1) * (w * 0.5 - r),
      cy = y + (i < 2 ? 1 : -1) * (h * 0.5 - r)
    for (let j = 0; j <= n; j++) {
      const t = (i + j / n) * PI * 0.5
      out.push(fn(cx + r * cos(t), cy + r * sin(t)))
    }
  }
  return out
}
export class Coach {
  constructor() {
    this.parts = new Map()
  }
  piece(m) {
    if (!this.parts.has(m)) this.parts.set(m, { p: [], uv: [], tri: [] })
    return this.parts.get(m)
  }
  patch(m, rows, rev = false) {
    let { p, uv, tri } = this.piece(m),
      cols = rows[0].length
    for (let i = 0; i < rows.length; i++)
      for (let j = 0; j < cols; j++) {
        let a = p.length / 3,
          P = rows[i][j]
        p.push(P[0], P[1], P[2])
        uv.push(P[3] ?? j / (cols - 1), P[4] ?? i / (rows.length - 1))
        if (i && j) {
          let l = a - cols - 1,
            b = a - cols,
            c = a - 1
          if (rev) tri.push(l, c, a, l, a, b)
          else tri.push(l, b, a, l, a, c)
        }
      }
  }
  grid(m, n, k, fn, rev = false) {
    this.patch(
      m,
      steps(k, (v) => steps(n, (u) => fn(u, v))),
      rev
    )
  }
  join(m, rows) {
    this.patch(
      m,
      rows.map((a) => [...a, a[0]])
    )
  }
  face(m, pts, rev = false) {
    const { p, tri, uv } = this.piece(m)
    const start = p.length / 3
    for (let j = 0; j < pts.length; j++) {
      const a = pts[j]
      p.push(...a.slice(0, 3))
      uv.push(a[3] ?? 0, a[4] ?? 0)
      if (j > 1) {
        const k = start + j
        if (rev) tri.push(start, k, k - 1)
        else tri.push(start, k - 1, k)
      }
    }
  }
  // A planar endcap with an arbitrary, possibly concave perimeter.
  flat(m, pts, axis = 2) {
    let axes = axis === 2 ? [0, 1] : axis === 0 ? [2, 1] : [0, 2]
    const poly = pts.map((v) => new T.Vector2(v[axes[0]], v[axes[1]]))
    const edges = T.ShapeUtils.triangulateShape(poly, [])
    const { p, tri, uv } = this.piece(m),
      start = p.length / 3
    for (let a of pts) {
      p.push(...a.slice(0, 3))
      uv.push(a[3] ?? 0, a[4] ?? 0)
    }
    for (let t of edges) tri.push(start + t[0], start + t[1], start + t[2])
  }
  plate(m, pts, offset, axis = 2) {
    const back = pts.map((p) => p.map((x, i) => x + offset[i]))
    this.flat(m, pts, axis)
    this.join(m, [pts, back])
    this.flat(m, back, axis)
  }
  rod(m, a, b, r = 0.01, r2 = r, n = 8, cap = true) {
    const A = V(...a),
      B = V(...b),
      d = B.clone().sub(A).normalize(),
      s = V()
        .crossVectors(d, abs(d.y) < 0.91 ? V(0, 1, 0) : V(1, 0, 0))
        .normalize(),
      t = V().crossVectors(d, s)
    const ring = (p, width) =>
      steps(n, (u) =>
        p
          .clone()
          .addScaledVector(s, cos(TAU * u) * width)
          .addScaledVector(t, sin(TAU * u) * width)
          .toArray()
      )
    const l = ring(A, r),
      f = ring(B, r2)
    this.patch(m, [l, f])
    if (cap) {
      this.face(m, l.slice(0, n), true)
      this.face(m, f.slice(0, n))
    }
  }
  line(m, points, r = 0.004, n = 5, detail = 1, closed = false) {
    const along = points.map((p) => V(...p))
    const pts =
      detail === 1 ? along : new T.CatmullRomCurve3(along, closed).getPoints((along.length - 1) * detail)
    if (closed && detail === 1) pts.push(pts[0])
    let up = V(0, 1, 0)
    const rows = pts.map((a, i) => {
      let dir = V()
        .subVectors(pts[min(i + 1, pts.length - 1)], pts[max(i - 1, 0)])
        .normalize()
      if (abs(up.dot(dir)) > 0.992) up = abs(dir.x) > 0.55 ? V(0, 1, 0) : V(1, 0, 0)
      let s = V().crossVectors(dir, up).normalize()
      up = V().crossVectors(s, dir).normalize()
      let radius = typeof r === 'function' ? r(i / (pts.length - 1)) : r
      return steps(n, (u) =>
        a
          .clone()
          .addScaledVector(s, cos(u * TAU) * radius)
          .addScaledVector(up, sin(u * TAU) * radius)
          .toArray()
      )
    })
    this.patch(m, rows)
  }
  cuboid(m, center, half, rad = 0, rot = null) {
    const layers = rad
      ? [
          [0.001, 0],
          [0.708, 0.293],
          [1, 1],
          [1, 2],
          [0.708, 2.707],
          [0.001, 3],
        ]
      : [
          [1, 0],
          [1, 3],
        ]
    let [w, h, d] = half
    const r = min(rad, w, h, d)
    let rings = layers.map(([k, e]) => {
      const z = e <= 1 ? -d + e * r : d - (3 - e) * r
      return roundedRect(
        0,
        0,
        2 * (w - r * (1 - k)),
        2 * (h - r * (1 - k)),
        r * k,
        (x, y) => {
          let a = V(x, y, z)
          if (rot) a.applyEuler(new T.Euler(...rot))
          return a.add(V(...center)).toArray()
        },
        rad ? 2 : 0.9
      )
    })
    if (!rad) {
      rings = [-d, d].map((z) =>
        [
          [w, h, z],
          [-w, h, z],
          [-w, -h, z],
          [w, -h, z],
        ].map((a) => {
          const v = V(...a)
          if (rot) v.applyEuler(new T.Euler(...rot))
          return v.add(V(...center)).toArray()
        })
      )
    }
    this.join(m, rings)
    this.face(m, rings[0], true)
    this.face(m, rings.at(-1))
  }
  build() {
    let out = new Map()
    for (let [key, { p, tri, uv }] of this.parts) {
      if (p.some((v) => !Number.isFinite(v))) throw Error('Invalid surface on ' + key)
      const g = meshGeometry(p, tri, null, uv)
      g.computeBoundingSphere()
      out.set(key, g)
    }
    return out
  }
}
export function install(parent, model, materials, shadowKeys, include) {
  const parts = []
  for (let [key, g] of model) {
    if (include && !include(key)) continue
    const m = materials[key]
    if (!m) throw Error('Missing car material ' + key)
    let o = obj(parent, g, m, 0, 0, 0, false)
    o.name = key
    o.castShadow = !!shadowKeys?.has(key)
    o.receiveShadow = true
    parts.push(o)
  }
  return parts
}
