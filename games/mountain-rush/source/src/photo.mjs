import { clamp, mix, min, max, abs, PI, sin, cos, V } from './core.mjs'
import { height } from './land.mjs'
import { nearest } from './track.mjs'
import { U, skies } from './light.mjs'

const get = (id) => document.getElementById(id)
const options = {
  lens: [
    ['Deep focus', 'Portrait', 'Close-up'],
    ['عمق كامل', 'عزل الخلفية', 'مقرّب'],
  ],
  mode: [
    ['Orbit', 'At the wheel', 'Top down', 'Race camera'],
    ['دوران', 'قرب العجلة', 'من الأعلى', 'كاميرا السباق'],
  ],
  indirect: [
    ['Bounce off', 'Bounce on'],
    ['إضاءة مرتدة معطلة', 'إضاءة مرتدة مفعّلة'],
  ],
}
export class Photograph {
  constructor(g) {
    this.g = g
    this.prev = g.state
    this.panel = g.panel
    this.pointers = new Map()
    this.mode = 0
    this.lens = 0
    this.exposure = 0
    this.initialGI = U.uGI.value
    this.indirect = Number(this.initialGI > 0)
    this.sky = g.s.weather
    this.highRes = false
    this.allow4K = g.renderer.capabilities.maxTextureSize >= 3840 && !g.touch
    let cam = g.cam
    this.shot = {
      position: cam.position.clone(),
      orient: cam.quaternion.clone(),
      fov: cam.fov,
      visible: g.car.g.visible,
      seat: g.cabin.g.visible,
      eye: U.uSeatLook.value.clone(),
    }
    this.reset()
  }
  reset() {
    let initial = this.mode === 0,
      low = this.mode === 1
    this.yaw = initial ? 0.63 : low ? 1.13 : 0
    this.pitch = initial ? 0.18 : low ? -0.074 : 1.545
    this.dist = initial ? 6.76 : low ? 3.59 : 14.2
    this.focusHeight = low ? 0.542 : 0.787
    this.refresh()
  }
  refresh() {
    for (let key of ['mode', 'indirect', 'lens']) {
      let el = get('picture-' + key)
      el.textContent = options[key][this.g.s.ar][this[key]]
      el.dataset.active = String(+!!this[key])
    }
    get('picture-sky').textContent = this.g.ui.choice('weather', this.sky)
    get('picture-sky').dataset.active = String(+(this.g.s.weather !== this.sky))
    let output = get('picture-resolution')
    output.hidden = !this.allow4K
    output.textContent = this.highRes ? '4K PNG' : this.g.s.ar ? 'حجم الشاشة' : 'Screen PNG'
    output.dataset.active = String(+this.highRes)
    get('picture-indirect').hidden = !this.g.bounce.active
    get('picture-exp').textContent = (this.exposure >= 0 ? '+' : '') + this.exposure.toFixed(2) + ' EV'
  }
  action(k, n) {
    if (k === 'mode') {
      this.mode = (this.mode + 1) % (this.prev === 'result' ? 3 : 4)
      this.reset()
    } else if (k === 'indirect' && this.g.bounce.active) {
      this.indirect = 1 - this.indirect
      U.uGI.value = this.initialGI * this.indirect
      this.g.ref.prev.y = -1e5
    } else if (k === 'sky') {
      this.sky = (this.sky + 1) % skies.length
      this.g.changeLight(this.sky)
      U.uGI.value = this.initialGI * this.indirect
      this.g.cabin.lastDraw = -1e3
    } else if (k === 'resolution' && this.allow4K) this.highRes = !this.highRes
    else if (k === 'lens') this.lens = (this.lens + 1) % 3
    else if (k === 'exp') this.exposure = clamp(this.exposure + 0.25 * n, -2, 2)
    this.refresh()
  }
  pointerDown(e) {
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  pointerMove(e) {
    let prev = this.pointers.get(e.pointerId)
    if (!prev) return
    const dx = e.clientX - prev.x,
      dy = e.clientY - prev.y
    if (dx === 0 && dy === 0) return
    this.move()
    if (this.pointers.size === 1) {
      this.yaw += dx * 0.008
      this.pitch = clamp(this.pitch + dy * 0.008, -0.113, 1.555)
    } else {
      const other = Array.from(this.pointers.values()).find((p) => p !== prev)
      const before = Math.hypot(prev.x - other.x, prev.y - other.y)
      const after = Math.hypot(e.clientX - other.x, e.clientY - other.y)
      this.dist = clamp((this.dist * max(14, before)) / max(14, after), 2.93, 24)
    }
    this.pointerDown(e)
  }
  move() {
    if (this.mode === 3 || this.mode === 2) {
      if (this.mode === 3) {
        this.mode = 0
        this.reset()
      } else {
        this.mode = 0
        this.refresh()
      }
    }
  }
  place(cam, p, c, dt, portrait) {
    let g = this.g,
      input = g.keys
    let x = +input.has('ArrowRight') - +input.has('ArrowLeft'),
      y = +input.has('ArrowUp') - +input.has('ArrowDown')
    let z = +input.has('KeyS') - +input.has('KeyW')
    if (x || y || z) this.move()
    this.yaw += x * dt * 1.48
    this.pitch = clamp(this.pitch + y * dt, -0.113, 1.555)
    this.dist = clamp(this.dist + z * dt * 5, 2.93, 24)
    let a = V(p.x, p.y + this.focusHeight, p.z)
    g.car.g.visible = true
    if (this.mode === 3) {
      let s = this.shot
      cam.position.copy(s.position)
      cam.quaternion.copy(s.orient)
      cam.fov = s.fov
      g.car.g.visible = s.visible
      if (s.seat) {
        g.cabin.g.visible = true
        U.uSeat.value = 1
        U.uSeatLook.value.copy(s.eye)
      }
    } else {
      let b = this.dist * cos(this.pitch)
      let dir = p.yaw + this.yaw
      cam.position.set(
        a.x - sin(dir) * b,
        a.y + this.dist * sin(this.pitch) - p.grade * b * cos(this.yaw) - p.bank * b * sin(this.yaw),
        a.z + cos(dir) * b
      )
      let q = nearest(cam.position.x, cam.position.z)
      // Prevent low orbit shots from going below the tarmac or inside the
      // mountainside. When the camera crosses a wall, lift it over the cap.
      let floor = height(cam.position.x, cam.position.z) + 0.287
      if (q.d <= 6.08) floor = max(floor, q.y + 0.208)
      else if (q.d < 18) {
        let next = height(cam.position.x - sin(dir) * 3, cam.position.z + cos(dir) * 3)
        let lip = next > q.y + 0.89 ? 4.1 : 1.44
        floor = max(floor, q.y + lip)
      }
      cam.position.y = max(floor, cam.position.y)
      cam.lookAt(a)
      cam.fov = portrait ? 72 : this.mode === 1 ? 44 : 45
    }
    g.followAt = a
    let distance = cam.position.distanceTo(a)
    let focus = distance - (this.mode === 2 ? 0.4 : 1.62)
    let view = this.film ? this.film.view() : g.s.view
    if (this.mode === 3) focus = view === 5 ? 0.684 : view === 4 ? 1.57 : view >= 2 ? 16 : focus
    U.uFocus.value.set(max(0.53, focus), [0, 0.009, 0.022][this.lens], 2 ** this.exposure)
  }
  restore() {
    if (this.sky !== this.g.s.weather) {
      this.g.changeLight(this.g.s.weather)
      this.g.cabin.lastDraw = -1e3
    }
    U.uGI.value = this.initialGI
    U.uFocus.value.set(0, 0, 1)
    this.g.ref.prev.y = -1e5
    this.g.cabin.g.visible = false
    this.g.car.g.visible = true
  }
}
