import * as T from 'three'
import { C, PI, V, Batch, rng, cos, sin, obj } from './core.mjs'
import { road, walls } from './track.mjs'
import { lam } from './light.mjs'
const post = C(0x929da2),
  frame = C(0x91a4ad),
  steel = C(0xc0c7c4),
  pale = C(0xdce1dc),
  shadow = C(0x515d62),
  band = C(0x56616b)

// Sheet aluminium, rear channels, hangers and bolt heads share a batch.
// When the retaining wall would hide a sign, suspend it above the slow lane.
export class RoadFurniture {
  constructor() {
    this.parts = new Batch()
  }
  sign(scene, s, dir, art) {
    let hazard = false
    const side = walls[dir === 1 ? 1 : 0]
    for (let j = -5; j <= 3; j++) if (side[s + dir * j] > 0.39) hazard = true
    let lateral = hazard ? 3.31 : 8.55,
      y = hazard ? 6.44 : 3.42
    let a = road(s, dir * lateral),
      yaw = -a.yaw + (dir < 0 ? PI : 0),
      batch = this.parts
    const p = (x, h, z) =>
      V(a.x + cos(yaw) * x + sin(yaw) * z, a.y + y + h, a.z - sin(yaw) * x + cos(yaw) * z)
    function box(x, h, z, w, b, d, tint = frame) {
      let q = p(x, h, z)
      batch.box(q.x, q.y, q.z, w, b, d, tint, yaw, true)
    }
    const rod = (x, y, z, u, v, w, r, c = post, n = 9) => batch.rod(p(x, y, z), p(u, v, w), r, c, r, n)
    let q = p(0, 0, 0.023)
    let front = obj(scene, new T.PlaneGeometry(4.3, 1.97), art, q.x, q.y, q.z)
    front.rotation.y = yaw
    box(0, 0, -0.024, 4.332, 2.002, 0.064, frame)
    for (let edge of [-1, 1]) {
      box(0, edge * 0.991, -0.062, 4.365, 0.05, 0.157, steel)
      box(edge * 2.158, 0, -0.062, 0.05, 2.018, 0.157, steel)
      box(edge * 2.136, 0.005, 0.024, 0.016, 1.965, 0.007, pale)
      box(0, edge * 0.961, 0.024, 4.26, 0.014, 0.007, pale)
    }
    for (let i of [-1, 0, 1]) {
      box(0, i * 0.728, -0.088, 4.18, 0.102, 0.08, shadow)
      box(0, i * 0.728 + 0.049, -0.093, 4.22, 0.031, 0.094, steel)
      box(0, i * 0.728 - 0.049, -0.093, 4.22, 0.023, 0.104, frame)
    }
    for (let u of [-0.97, 0.97]) {
      for (let h of [-0.728, 0.728]) {
        box(u, h, -0.196, 0.18, 0.16, 0.161, band)
        rod(u, h, 0.022, u, h, 0.035, 0.037, shadow)
        rod(u, h, 0.033, u, h, 0.047, 0.024, pale, 6)
      }
      if (!hazard) {
        rod(u, -y - 3.75, -0.218, u, 0.912, -0.218, 0.077)
        for (let h of [-0.732, 0, 0.732]) box(u, h, -0.243, 0.193, 0.116, 0.149, steel)
        rod(u, 0.912, -0.218, u, 0.957, -0.218, 0.091, pale)
        rod(u, -y - 0.44, -0.218, u, -y + 0.261, -0.218, 0.129, band)
        rod(u, -y + 0.26, -0.218, u, -y + 0.312, -0.218, 0.138, steel)
      } else {
        box(u, 0, -0.226, 0.092, 1.822, 0.116, post)
        for (let i of [-1, 1]) box(u, i * 0.563, -0.34, 0.156, 0.18, 0.276, steel)
      }
    }
    if (hazard) {
      let u = 6.557 - lateral
      rod(u, -y - 0.4, -0.41, u, 0.94, -0.41, 0.149, post, 12)
      for (let h of [-y + 0.68, -y + 0.86, -y + 1.04, -0.63, 0.53, 0.93])
        rod(u, h, -0.41, u, h + 0.061, -0.41, 0.186, steel, 12)
      rod(u, -y, -0.41, u, 0.87 - y, -0.41, 0.23, band, 12)
      for (let i of [-1, 1]) {
        rod(u + 0.05, i * 0.566, -0.41, -1.97, i * 0.566, -0.41, 0.089, frame)
      }
      rod(u, -1.88, -0.41, u - 1.61, 0.548, -0.41, 0.07)
      for (let i = 0; i < 5; i++) {
        let x = u - i * 1.046,
          d = i % 2 === 0 ? -1 : 1
        rod(x, d * 0.566, -0.41, x - 1.046, -d * 0.566, -0.41, 0.048, steel, 7)
      }
    }
  }
  finish(scene) {
    this.parts.finish(scene, lam('steel', { side: T.DoubleSide }))
  }
}

export function reflectiveSheet(g, w, h) {
  const r = rng(1360)
  const shade = g.createLinearGradient(0, 0, 0, h)
  shade.addColorStop(0, '#addbc216')
  shade.addColorStop(0.36, '#35644b08')
  shade.addColorStop(0.95, '#0b1f2224')
  shade.addColorStop(1, '#070c1377')
  g.fillStyle = shade
  g.fillRect(0, 0, w, h)
  for (let i = 0; i < 112; i++) {
    let x = r() * w,
      y = r() * h * 0.12,
      len = h * (0.16 + 0.84 * r())
    g.fillStyle = i % 5 === 0 ? '#06242012' : '#042a1d08'
    g.fillRect(x, y, 0.93 + 2.41 * r(), len)
  }
  for (let i = 0; i < 4000; i++) {
    g.fillStyle = i % 3 === 0 ? '#fbebca11' : '#0115170f'
    let size = 0.64 + r() * 1.14
    g.fillRect(w * r(), h * r(), size, size)
  }
}
