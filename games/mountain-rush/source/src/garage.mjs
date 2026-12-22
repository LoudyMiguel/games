import { V, PI, sin, cos, rad, clamp, abs, min, max, exp, damp, mix, wrap } from './core.mjs'

// A studio camera at the same location, in the same light, as the
// title screen. All offsets are in the actual car's local coordinate frame.
// Yaw, eye height, radius, aiming point and half angle tangent.
export const lenses = [
  [37, 1.37, 7.68, 0, 0.67, 0, 0.288],
  [146, 1.044, 7.56, 0, 0.641, 0, 0.279],
  [90, 1.135, 8.63, 0, 0.659, 0, 0.248],
  [78, 0.568, 2.497, -0.89, 0.432, -1.354, 0.264],
  [19, 0.919, 3.682, 0, 0.646, 1.864, 0.254],
  [128, 5.74, 5.867, 0, 0.69, 0, 0.382],
]
const passto = ([yaw, height, r, x, y, z, field]) => [yaw * rad, height, r, x, y, z, field]

export class Garage {
  constructor(game) {
    this.g = game
    this.angle = 0
    this.spin = false
    this.zoom = 1
    this.pointers = new Map()
    this.pose = passto(lenses[0])
    this.to = this.pose.slice()
    this.reveal = true
  }
  cue(n) {
    this.spin = false
    this.zoom = 1
    this.reveal = false
    this.angle = (this.angle + n + lenses.length) % lenses.length
    this.to = passto(lenses[this.angle])
    this.g.ui.showroom()
  }
  free() {
    const a = this.angle
    if (a > 0) {
      const h = this.to[0]
      this.angle = 0
      this.to = passto(lenses[0])
      this.to[0] = h
      if (a < 3) this.to[1] = this.pose[1]
    }
    if (this.reveal || a) {
      this.reveal = false
      this.g.ui.showroom()
    }
  }
  rotate() {
    this.free()
    this.spin = !this.spin
    this.g.ui.showroom()
  }
  down(e) {
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  move(e) {
    let old = this.pointers.get(e.pointerId)
    if (!old) return
    const dx = e.clientX - old.x,
      dy = e.clientY - old.y
    if (dx === 0 && dy === 0) return
    if (this.spin) {
      this.spin = false
      this.g.ui.showroom()
    }
    if (this.pointers.size > 1) {
      const other = [...this.pointers.values()].find((p) => p !== old)
      const before = Math.hypot(old.x - other.x, old.y - other.y)
      const after = Math.hypot(e.clientX - other.x, e.clientY - other.y)
      this.magnify(before / max(10, after))
    } else {
      this.free()
      const d = this.g.display
      this.to[0] += (dx * 6.2) / max(460, d.w)
      this.to[1] = clamp(this.to[1] + (dy * 7) / d.h, 0.284, 5.9)
    }
    old.x = e.clientX
    old.y = e.clientY
  }
  magnify(k) {
    this.zoom = clamp(this.zoom * k, 0.568, 1.4)
    this.reveal = false
    this.g.ui.showroom()
  }
  place(cam, dt) {
    const { car, keys, display } = this.g,
      d = this.to
    const yaw = +keys.has('KeyD') - +keys.has('KeyA')
    const lift = +keys.has('KeyW') - +keys.has('KeyS')
    if (yaw || lift) {
      this.free()
      this.to[0] += yaw * 1.71 * dt
      this.to[1] = clamp(this.to[1] + lift * 2.84 * dt, 0.284, 5.9)
    }
    if (this.spin) this.to[0] += dt * 0.276
    let p = this.pose
    p[0] += wrap(this.to[0] - p[0]) * (1 - exp(-10 * dt))
    for (let j = 1; j < p.length; j++) p[j] = damp(p[j], this.to[j] * (j === 6 ? this.zoom : 1), 10, dt)
    const [a, up, r, x, y, z, k] = p
    const root = car.g
    root.updateMatrixWorld(true)
    const target = root.localToWorld(V(x, y, z))
    cam.position.copy(root.localToWorld(V(x - sin(a) * r, up, z + cos(a) * r)))
    cam.lookAt(target)
    const { w, h } = display
    const aspect = w / h,
      tall = aspect < 1.115
    const fit = max(1, 1.456 / aspect)
    cam.fov = (2 * Math.atan(k * fit)) / rad
    cam.setViewOffset(w, h, 0, h * (tall ? 0.113 : 0.062), w, h)
    return root.position.clone()
  }
}
