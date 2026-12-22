import { V, PI, TAU, rad, sin, cos, abs, clamp, round, floor, min, max, mix, smooth, wrap } from './core.mjs'
import { Race, inputs } from './race.mjs'
import { progress, road, route, at, START, END, DIST, checkpoints } from './track.mjs'
import { height } from './land.mjs'

import { sampleTyres } from './water.mjs'
const FPS = 24,
  stride = 16,
  chunk = 512
// Only the current run lives in the replay buffer. Personal bests use the compact Trace format.
export class Film {
  constructor(race) {
    this.count = race.cars.length
    this.dir = race.dir
    this.rain = race.rain
    this.pages = []
    this.num = 0
    this.last = 0
    this.shots = []
    this.write(race)
  }
  write(r) {
    this.last = r.clock
    if (this.num * 5 > round(r.clock * 120)) return
    let page = floor(this.num / chunk),
      start = (this.num % chunk) * this.count * stride
    let arr = this.pages[page] || (this.pages[page] = new Float32Array(chunk * this.count * stride))
    for (let c of r.cars) {
      arr[start++] = c.d
      arr[start++] = c.x
      arr[start++] = c.v
      arr[start++] = c.angle
      arr[start++] = c.steer
      arr[start++] = c.lean
      arr[start++] = c.nod
      arr[start++] = c.spin
      arr[start++] = c.slip
      arr[start++] = c.boost ? 2 : c.brake ? 1 : 0
      arr[start++] = c.charge
      arr[start++] = c.draft
      arr[start++] = c.gear
      arr[start++] = c.throttle
      arr[start++] = c.vx
      arr[start++] = c.turn
    }
    this.num++
  }
  get(i, c = 0) {
    let a = clamp(i, 0, this.num - 1),
      page = floor(a / chunk),
      start = ((a % chunk) * this.count + c) * stride
    return this.pages[page].subarray(start, start + stride)
  }
  timeAt(d) {
    let a = 0,
      b = this.num - 1
    while (b > a) {
      let mid = (a + b) >> 1
      if (this.get(mid)[0] < d) a = mid + 1
      else b = mid
    }
    return a / FPS
  }
  populate(r, t) {
    let f = t * FPS,
      k = floor(f)
    f -= k
    for (let c of r.cars) {
      let a = this.get(k, c.id),
        b = this.get(k + 1, c.id)
      c.d = mix(a[0], b[0], f)
      c.x = mix(a[1], b[1], f)
      c.v = mix(a[2], b[2], f)
      c.angle = mix(a[3], b[3], f)
      c.steer = mix(a[4], b[4], f)
      c.lean = mix(a[5], b[5], f)
      c.nod = mix(a[6], b[6], f)
      c.spin = mix(a[7], b[7], f)
      c.slip = mix(a[8], b[8], f)
      c.boost = a[9] === 2
      c.brake = a[9] === 1
      c.charge = mix(a[10], b[10], f)
      c.draft = mix(a[11], b[11], f)
      c.gear = a[12]
      c.throttle = mix(a[13], b[13], f)
      c.vx = mix(a[14], b[14], f)
      c.turn = mix(a[15], b[15], f)
      c.p = route(c.d, c.x, r.dir)
      sampleTyres(c, r.wet)
    }
    r.clock = t
  }
}
function previewDriver(r, i) {
  let c = r.you,
    x = c.x,
    t = r.curve(c.d + 0.245 * c.v),
    v = c.v
  let lateral = clamp(t * 75, -1, 1) * 2.5
  let turn = (v * v * t * 0.73 + (lateral - x) * 5.6 - c.vx * 1.6) / 26
  let b = r.cars.find((b) => b !== c && b.d - c.d < min(15, c.v * 0.46) && b.d > c.d && abs(b.x - x) < 2.6)
  if (b) turn += (b.x > 0 ? -1 : 1) * 0.62
  i.turn = clamp(turn, -1, 1)
  i.drift = abs(t) > 0.014 && abs(turn) > 0.29 && v > 25
  i.boost = c.charge > 0.14 && v > 24 && r.ref(c.d + 38) > 46
  i.brake = +(v > r.ref(c.d + 5) * 1.113)
  i.gas = 1 - i.brake
}
export function demo(dir = 1, rain = false) {
  const r = new Race(dir, false, 1, rain),
    film = new Film(r),
    i = inputs()
  while (!r.you.done && r.clock < 240) {
    previewDriver(r, i)
    for (let n = 0; n < 4 && !r.you.done; n++) {
      r.tick(1 / 120, i)
      film.write(r)
    }
    r.events.length = 0
  }
  return film
}
// Each cut is placed at a point on the course so the film works in either direction.
export const highlights = [
  [1913, 5.82, 8],
  [196, 4.27, 15],
  [605, 3.26, 2],
  [724, 3.31, 14],
  [1013, 4.28, 4],
  [1627, 4.57, 5],
  [2715, 5.49, 9],
  [2563, 3.95, 6],
  [3178, 5.03, 0],
  [3860, 5.24, 1],
  [3166, 4.51, 3],
  [4716, 3.67, 14],
  [4828, 3.8, 2],
  [5890, 5.33, 4],
  [6810, 4.55, 7],
]
export class Cinema {
  constructor(film, preview = false) {
    this.film = film
    this.preview = preview
    this.time = 0
    this.playing = true
    this.style = 0
    this.hide = false
    this.scene = new Race(film.dir, film.count === 1, 1, film.rain)
    this.clips = []
    if (preview) {
      let cursor = 0
      let list = film.dir === 1 ? highlights : [highlights[0], ...highlights.slice(1).reverse()]
      for (let [s, dt, cam] of list) {
        let d = film.dir === 1 ? s - START : END - s
        let from = clamp(film.timeAt(d) - dt * 0.5, 0, max(0, film.last - dt))
        this.clips.push({ t: cursor, dt, from, cam })
        cursor += dt
      }
      this.duration = cursor
    } else {
      let cams = [1, 15, 4, 14, 0, 6, 2, 7, 5, 15, 0, 3]
      this.duration = film.last
      for (let t = 0, j = 0; t < film.last; j++) {
        let dt = min([5.5, 6.5, 5.75, 4.5][j % 4], film.last - t)
        this.clips.push({ t, dt, from: t, cam: cams[j % cams.length] })
        t += dt
      }
    }
    this.seek(0)
  }
  seek(t) {
    this.time = clamp(t, 0, this.duration)
    let clip = this.clips.find((a) => this.time < a.t + a.dt) || this.clips.at(-1)
    let u = this.time - clip.t
    this.clip = clip
    this.fraction = u / clip.dt
    this.film.populate(this.scene, clip.from + u)
  }
  tick(dt) {
    if (this.playing) {
      if (this.time + dt >= this.duration) {
        if (this.preview) this.seek(0)
        else {
          this.seek(this.duration)
          this.playing = false
        }
      } else this.seek(this.time + dt)
    }
  }
  view() {
    if (this.style === 0) return this.clip.cam >= 10 ? this.clip.cam - 10 : -1
    return this.style >= 5 ? [4, 5, 2, 0][this.style - 5] : -1
  }
  camera(cam) {
    const { scene: r, clip, fraction: t, film } = this,
      c = r.you,
      p = c.p
    const target = V(p.x, p.y + 0.79, p.z)
    let dir = r.dir,
      camType = this.style === 0 ? clip.cam : [0, 1, 4, 6, 7][this.style]
    let side = dir
    const sample = (d, x = 0, h = 0) => {
      let v = route(d, x, dir)
      return V(v.x, v.y + h, v.z)
    }
    let yaw = p.yaw
    let fov = 47,
      roll = 0
    let center = film.get(round((clip.from + clip.dt * 0.5) * FPS))[0]
    let pivot = sample(center)
    let pos = V()
    const hudSafe = cam.aspect < 1.2
    switch (camType) {
      case 0: {
        // Road-height travelling shot
        let a = yaw - 0.24 * sin(this.time * 0.62)
        pos.set(p.x - 7.35 * sin(a), p.y + 2.12 - 7.35 * p.grade, p.z + 7.35 * cos(a))
        target.y += 0.44
        fov = 49
        break
      }
      case 1: {
        // Low rear quarter. Stay inside the barriers as the racing line changes.
        let side = this.style ? sin(this.time * 0.58) : -0.91
        pos = sample(c.d - 5.77, clamp(c.x + side * 3.78, -4.92, 4.92), 1.39 + 0.207 * cos(this.time))
        target.y += 0.14
        fov = 41
        break
      }
      case 2: {
        pos = sample(c.d + 7.36, clamp(c.x + side * (1.52 + 1.83 * t), -4.8, 4.8), 1.035 + 0.44 * t)
        fov = 34.7 + t * 4.2
        break
      }
      case 3: {
        let tower = route(center, 0, dir),
          angle = tower.yaw + PI * 0.54 + t * 0.48
        let r = 92 + 23 * t
        pos.set(pivot.x + sin(angle) * r, pivot.y + 127 - 53 * t, pivot.z - cos(angle) * r)
        pos.lerp(sample(c.d), 0.27)
        pos.y += 28
        target.lerp(pivot, 0.63)
        target.y -= 7
        fov = 61
        break
      }
      case 4: {
        pos = sample(c.d - 52, 0, 39)
        target.copy(sample(c.d + 12, 0, 1))
        fov = 57
        break
      }
      case 5: {
        let mid = route(center, 0, dir),
          sign = mid.k > 0 ? -1 : 1
        let a = mid.yaw + sign * (PI * 0.5 + mix(0.76, -0.76, t))
        pos.set(mid.x + sin(a) * 54, mid.y + 25 + 21 * t, mid.z - cos(a) * 54)
        target.lerp(pivot, 0.21)
        fov = 42
        break
      }
      case 6: {
        pos = sample(c.d + 12.5, -3.6, 5.17)
        target.y += 0.25
        fov = 37
        break
      }
      case 8:
      case 9: {
        // Descend over the village ridge. Keep the geography anchored to a
        // surveyed point, even when the car is running downhill.
        const village = camType === 8
        const mid = road(village ? 1913 : 2715)
        const a = (village ? mix(155, 178, t) : mix(118, 96, t)) * rad
        const range = village ? mix(258, 142, t) : mix(177, 115, t)
        const rise = village ? mix(219, 108, t) : mix(112, 70, t)
        pos.set(mid.x - range * sin(a), mid.y + rise, mid.z + range * cos(a))
        target.lerp(V(mid.x, mid.y + (village ? 3 : 0), mid.z), village ? 0.931 : 0.863)
        fov = village ? mix(47, 53, t) : mix(55, 48, t)
        break
      }
      case 7: {
        // Long lens from the shoulder
        pos = sample(center, 5.76, 3.17)
        let d = pos.distanceTo(target)
        fov = clamp(498 / (d + 2), 11.4, 64)
        target.y += min(1, d * 0.011)
        break
      }
    }
    if (camType === 3 || camType === 4 || camType === 5 || camType === 8 || camType === 9) {
      let lift = height(pos.x, pos.z) + 11 - pos.y
      if (lift > 0) pos.y += lift
      for (let j = 1; j <= 5; j++) {
        let toward = j / 6
        let a = pos.clone().lerp(target, toward)
        let diff = height(a.x, a.z) + 2 - a.y
        if (diff > 0) pos.y += diff / (1 - toward)
      }
    }
    if (camType < 3 || camType === 6 || camType === 7) {
      for (let other of r.cars)
        if (other !== c && abs(other.d - c.d) < 17) {
          let d = pos.distanceTo(V(other.p.x, other.p.y + 1, other.p.z))
          if (d < 5) pos.y += 2.7 * smooth(5, 1.6, d)
        }
    }
    cam.position.copy(pos)
    cam.lookAt(target)
    cam.rotateZ(roll)
    cam.fov = hudSafe ? min(98, fov * 1.58) : fov
    return V(p.x, p.y, p.z)
  }
}
