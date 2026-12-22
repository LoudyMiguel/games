import * as T from 'three'
export const { sin, cos, sqrt, abs, round, min, max, pow, floor, exp, PI, atan2, hypot } = Math
export const TAU = PI * 2,
  rad = PI / 180
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  C = (c) => new T.Color(c)
export const mix = (a, b, t) => a + (b - a) * t,
  clamp = (x, a = 0, b = 1) => max(a, min(b, x))
export const hermite = (x) => x * x * (3 - 2 * x)
export const smooth = (a, b, x) => hermite(clamp((x - a) / (b - a)))
export const damp = (x, y, k, dt) => mix(x, y, 1 - exp(-k * dt))
export const wrap = (x) => x - TAU * floor(x / TAU + 0.5)
export const rng = (s) => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296
const rand = rng(91281),
  table = Float32Array.from({ length: 65536 }, () => rand() * 2 - 1)
export function noise(x, y) {
  let i = floor(x),
    j = floor(y)
  x = hermite(x - i)
  y = hermite(y - j)
  let a = i & 255,
    b = (i + 1) & 255,
    c = (j & 255) << 8,
    d = ((j + 1) & 255) << 8
  return mix(mix(table[a + c], table[b + c], x), mix(table[a + d], table[b + d], x), y)
}
export const fbm = (x, z) =>
  noise(x, z) +
  0.5 * noise(x * 2.01 - z * 0.73, z * 2.01 + x * 0.73) +
  0.25 * noise(x * 4.67, z * 4.67) +
  0.13 * noise(x * 9.57, z * 9.57)
export function makeCanvas(w, h, paint) {
  let c = document.createElement('canvas')
  c.width = w
  c.height = h
  let g = c.getContext('2d', { willReadFrequently: false })
  paint(g, w, h, c)
  return c
}
export function texture(w, h, paint, srgb = true) {
  let t = new T.CanvasTexture(makeCanvas(w, h, paint))
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace
  t.anisotropy = 8
  return t
}
export function planeTex(w, h, paint, lit = false) {
  let map = texture(w, h, paint),
    m = new (lit ? T.MeshLambertMaterial : T.MeshBasicMaterial)({ map, alphaTest: 0.25, side: T.DoubleSide })
  return m
}
export function obj(parent, geo, mat, x = 0, y = 0, z = 0, sh = true) {
  let o = new T.Mesh(geo, mat)
  o.position.set(x, y, z)
  o.castShadow = o.receiveShadow = sh
  parent.add(o)
  return o
}
export function group(parent, x = 0, y = 0, z = 0) {
  let g = new T.Group()
  g.position.set(x, y, z)
  if (parent) parent.add(g)
  return g
}
export const boxGeo = new T.BoxGeometry(1, 1, 1)
export function box(g, m, x, y, z, w, h, d, sh = true) {
  let o = obj(g, boxGeo, m, x, y, z, sh)
  o.scale.set(w, h, d)
  return o
}
export function meshGeometry(p, i, c = null, uv = null, n = null) {
  let g = new T.BufferGeometry()
  function set(k, v, d) {
    if (v) g.setAttribute(k, new T.Float32BufferAttribute(v, d))
  }
  set('position', p, 3)
  set('color', c, 3)
  set('uv', uv, 2)
  if (i) g.setIndex(i)
  if (n) set('normal', n, 3)
  else g.computeVertexNormals()
  return g
}
export class Batch {
  constructor() {
    this.p = []
    this.c = []
    this.uv = []
    this.i = []
    this.n = []
  }
  v(x, y, z, c, u = 0, v = 0, n = null) {
    this.p.push(x, y, z)
    this.c.push(c.r, c.g, c.b)
    this.uv.push(u, v)
    if (n) this.n.push(n.x, n.y, n.z)
    return this.p.length / 3 - 1
  }
  q(a, b, c, d, col, u = 1, v = 1, col2 = col) {
    let k = this.v(a.x, a.y, a.z, col, 0, 0)
    this.v(b.x, b.y, b.z, col, u, 0)
    this.v(c.x, c.y, c.z, col2, u, v)
    this.v(d.x, d.y, d.z, col2, 0, v)
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3)
  }
  box(x, y, z, w, h, d, col, yaw = 0, bottom = false) {
    let u = (cos(yaw) * w) / 2,
      v = (-sin(yaw) * w) / 2,
      a = (sin(yaw) * d) / 2,
      b = (cos(yaw) * d) / 2
    let l = y - h / 2,
      r = y + h / 2,
      p = V(x - u - a, l, z - v - b),
      q = V(x - u + a, l, z - v + b),
      s = V(x + u + a, l, z + v + b),
      t = V(x + u - a, l, z + v - b)
    let P = V(p.x, r, p.z),
      Q = V(q.x, r, q.z),
      S = V(s.x, r, s.z),
      R = V(t.x, r, t.z)
    this.q(P, Q, S, R, col, w, d)
    this.q(p, q, Q, P, col, d, h)
    this.q(q, s, S, Q, col, w, h)
    this.q(s, t, R, S, col, d, h)
    this.q(t, p, P, R, col, w, h)
    if (bottom) this.q(t, s, q, p, col, w, d)
  }
  rod(a, b, w, col, t = w, sides = 6, cap = true) {
    let dir = b.clone().sub(a).normalize(),
      u = V()
        .crossVectors(dir, abs(dir.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0))
        .normalize(),
      v = V().crossVectors(dir, u)
    let k, first
    for (let i = 0; i <= sides; i++) {
      let f = (TAU * i) / sides,
        delta = u.clone().multiplyScalar(cos(f)).addScaledVector(v, sin(f))
      let aa = a.clone().addScaledVector(delta, w),
        bb = b.clone().addScaledVector(delta, t)
      k = this.v(aa.x, aa.y, aa.z, col, 0, i / sides)
      this.v(bb.x, bb.y, bb.z, col, 1, i / sides)
      if (i) {
        this.i.push(k - 2, k, k + 1, k - 2, k + 1, k - 1)
        if (cap && i > 1) this.i.push(first + 1, k - 1, k + 1, first, k, k - 2)
      } else first = k
    }
  }
  geometry() {
    return meshGeometry(this.p, this.i, this.c, this.uv, this.n.length ? this.n : null)
  }
  finish(g, m, sh = true) {
    if (this.p.length) {
      let o = obj(g, this.geometry(), m, 0, 0, 0, sh)
      this.p = []
      this.c = []
      this.uv = []
      this.i = []
      this.n = []
      return o
    }
  }
}
export class Instances {
  constructor(geo, mat) {
    this.geo = geo
    this.mat = mat
    this.m = []
    this.c = []
  }
  place(x, y, z, w, h, d, ry, c, rx = 0, rz = 0) {
    let mat = new T.Matrix4()
      .makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ'))
      .scale(V(w, h, d))
      .setPosition(x, y, z)
    this.m.push(mat)
    this.c.push(c)
  }
  finish(g, cast = true, receive = true) {
    if (!this.m.length) return
    let o = new T.InstancedMesh(this.geo, this.mat, this.m.length)
    for (let i = 0; i < this.m.length; i++) {
      o.setMatrixAt(i, this.m[i])
      if (this.c[i]) o.setColorAt(i, this.c[i])
    }
    o.castShadow = cast
    o.receiveShadow = receive
    g.add(o)
    this.m = []
    this.c = []
    return o
  }
}
