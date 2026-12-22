import * as T from 'three'
import { wipeTime, touched } from './wipers.mjs'
import { rng, clamp, abs, smooth, sin, floor, max, min } from './core.mjs'
// The swept arcs start almost dry. A nearby tyre plume seeds new beads on
// the windscreen. They run down at a stop or climb in the slipstream.
// Store coverage and a local refracting normal, in glass-space metres.
const width = 896,
  height = 448,
  pitch = 560
export class Windscreen {
  constructor(U) {
    this.U = U
    this.r = rng(26014)
    this.bytes = new Uint8Array(width * height * 4)
    const film = new T.DataTexture(this.bytes, width, height)
    film.minFilter = T.LinearFilter
    film.magFilter = T.LinearFilter
    film.needsUpdate = true
    this.texture = film
    film.name = 'Fresh windscreen impacts'
    U.uSpatter.value = film
    this.reset()
  }
  reset() {
    this.drops = []
    this.latest = null
    this.pending = 0
    this.shown = false
    this.sweep = -1
    this.amount = 0
    this.cooldown = 0.36
    this.triggered = false
    this.bytes.fill(0)
    this.texture.needsUpdate = true
  }
  startSweep() {
    if (this.sweep >= 0) return false
    this.sweep = 0
    this.cooldown = 3.3 - 1.66 * this.U.uShower.value
    this.amount = 0
    this.triggered = true
    return true
  }
  sweepGlass(dt) {
    this.cooldown = max(0, this.cooldown - dt)
    let n = 0
    for (let d of this.drops)
      if (d.y > -0.278 && d.x > -0.36 && d.x < 0.84 && d.age < 1.1) n += 0.37 + d.size * d.size * 0.19
    this.amount = clamp(this.amount + (n - 17) * dt, 0, 65)
    if (this.amount >= 18 && this.sweep < 0 && this.cooldown <= 0 && n > 16 && this.U.uSeat.value > 0.5)
      this.startSweep()
    if (this.sweep < 0) return
    const prev = this.sweep,
      next = min(wipeTime, prev + dt)
    this.sweep = next >= wipeTime ? -1 : next
    this.drops = this.drops.filter((d) => !touched(d.x, d.y, prev, next, 0.009 + d.size / pitch))
  }
  hit(cx, cy, radius) {
    let r = this.r
    this.drops.push({
      x: cx,
      y: cy,
      size: radius,
      age: 0,
      life: 0.43 + 1.02 * r(),
      offset: r() * 7,
      dy: 0,
      dx: (r() - 0.5) * 0.13,
    })
  }
  paint(q) {
    let u = (q.x + 0.5) * pitch,
      v = (q.y + 0.4) * pitch,
      r = q.size
    let t = q.age / q.life,
      strength = 1 - smooth(0.39, 1, t)
    let skew = 1 + abs(q.dy) * 0.57
    let x0 = max(0, floor(u - r)),
      x1 = min(width - 1, floor(u + r)),
      y0 = max(0, floor(v - r * skew)),
      y1 = min(height - 1, floor(v + r * skew))
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        let ny = (y - v) / (r * skew),
          nx = (x - u) / r
        let d = nx * nx + ny * ny
        if (d > 1) continue
        let k = (y * width + x) * 4
        const f = (1 - smooth(0.58, 1, d)) * strength
        if (this.bytes[k + 2] > f * 255) continue
        this.bytes[k] = 127 + nx * 118
        this.bytes[k + 1] = 127 + ny * 118
        this.bytes[k + 2] = 255 * f
        this.bytes[k + 3] = 255 * d * f
      }
  }
  advance(race, dt) {
    const c = race.you,
      rand = this.r
    if (this.latest !== null && abs(c.d - this.latest) > 9) this.reset()
    this.latest = c.d
    this.sweepGlass(dt)
    this.pending += dt
    if (this.pending < 1 / 48) return
    dt = min(0.1, this.pending)
    this.pending = 0
    const wind = smooth(11, 51, c.v)
    let wet = this.drops.length
    let shower = this.U.uShower.value
    if (shower > 0.001 && this.U.uSeat.value > 0.5) {
      let n = floor(dt * (129 + wind * 151) * shower + rand())
      while (n-- > 0 && this.drops.length < 430) {
        let x = rand() * 1.57 - 0.48,
          y = rand() * 0.72 - 0.345
        let size = 1.07 + rand() ** 3 * 3.32
        this.hit(x, y, size)
        if (size > 3.3) this.hit(x + 0.011, y + 0.013, size * 0.43)
      }
    }
    for (let rival of race.cars) {
      let gap = rival.d - c.d,
        offset = rival.x - c.x
      if (gap < 2.7 || gap > 25 || abs(offset) > 3.74 || rival.v < 11 || c.v < 10) continue
      let alignment = (1 - smooth(0.81, 3.81, abs(offset))) * (1 - smooth(6, 24, gap))
      let scale = alignment * wind * (0.21 + 1.66 * rival.water)
      let n = floor(dt * scale * 73 + rand())
      while (n-- > 0 && this.drops.length < 410) {
        let x = 0.25 + offset * 0.137 + (rand() - 0.5) * 1.25,
          y = (rand() + rand() - 0.95) * 0.37
        let size = 1.02 + rand() ** 2 * 3.67
        this.hit(x, y, size)
        if (size > 2.7)
          for (let j = 0; j < 4; j++)
            this.hit(x + (rand() - 0.5) * 0.067, y + (rand() - 0.5) * 0.052, 1.06 + rand() * 1.23)
      }
    }
    if (!wet && !this.drops.length && !this.shown) return
    this.drops = this.drops.filter((q) => {
      q.age += dt
      if (q.age > q.life || q.y > 0.407 || q.y < -0.403) return false
      let slip = smooth(0.09, 0.67, q.age) * smooth(1.2, 3.3, q.size)
      q.dy += dt * ((wind * 0.54 - 0.129) * slip - q.dy) * 4.7
      q.y += dt * q.dy
      q.x += dt * (q.dx + 0.065 * sin(q.age * 23 + q.offset) - 0.021 * c.turn) * slip * 0.49
      return true
    })
    if (this.U.uSeat.value < 0.5) return
    this.shown = !!this.drops.length
    this.bytes.fill(0)
    for (let q of this.drops) this.paint(q)
    this.texture.needsUpdate = true
  }
}
