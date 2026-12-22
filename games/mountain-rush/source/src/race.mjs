import {
  abs,
  max,
  min,
  mix,
  clamp,
  smooth,
  damp,
  round,
  exp,
  sin,
  cos,
  PI,
  floor,
  sqrt,
  wrap,
} from './core.mjs'
import { DIST, START, END, route, progress, checkpoints, samples, bends, length } from './track.mjs'
import { sampleTyres } from './water.mjs'
export const GRID = 32
export const drivers = ['YOU', 'Reem', 'Faris', 'Noura', 'Zaid', 'Saad']
export const levelNames = ['Tour', 'Sport', 'Expert']
export const inputs = () => ({ gas: 0, brake: 0, turn: 0, boost: false, drift: false })
export const raceDistance = DIST + GRID
export const speedKmh = (v) => Math.max(0, Math.round(v * 3.6))
export const timeStr = (t, short = false) => {
  if (!Number.isFinite(t) || t < 0) return short ? '–:––.––' : '–:––.–––'
  let n = floor(t * (short ? 100 : 1000)),
    a = short ? 100 : 1000
  return (
    floor(n / (60 * a)) +
    ':' +
    ((floor(n / a) % 60) + '').padStart(2, '0') +
    '.' +
    ((n % a) + '').padStart(short ? 2 : 3, '0')
  )
}
const grip = [24.8, 23.6, 22.7]
export const vmax = [13.4, 22.4, 32, 41.8, 52, 69]
export function gear(v) {
  return vmax.findIndex((x) => v < x) + 1 || 6
}
// Avoid up/down hunting at the shift point. The tachometer, the clutch
// transient, the engine voices and the recorded replay share this state.
export function transmission(c, dt) {
  const prev = c.gear
  c.shift = max(0, c.shift - dt)
  if (c.shift > 0 && c.v > 2) return
  if (c.gear < 6 && c.v >= vmax[c.gear - 1]) c.gear++
  else if (c.gear > 1 && c.v < vmax[c.gear - 2] * 0.917) c.gear = max(1, min(c.gear - 1, gear(c.v)))
  if (c.gear !== prev) c.shift = c.gear > prev ? 0.124 : 0.09
}
export function rev(v, g = gear(v)) {
  let floorV = g === 1 ? 0 : vmax[g - 2] - 0.25,
    base = g === 1 ? 0.13 : 0.63
  return clamp(mix(base, 1, (v - floorV) / (vmax[g - 1] - floorV)), 0.12, 1)
}
export class Racer {
  constructor(i, dir) {
    this.id = i
    this.dir = dir
    this.name = drivers[i]
    this.d = -GRID + floor(i / 2) * 11.75 + (i % 2) * 3.85
    this.x = i % 2 === 0 ? -2.08 : 2.08
    this.v = this.vx = this.slip = this.steer = this.angle = this.turn = this.lean = this.nod = this.spin = 0
    this.gear = 1
    this.throttle = 0
    this.charge = 0.56
    this.boost = this.brake = this.drift = false
    this.wall = 0
    this.stun = 0
    this.kick = 0
    this.draft = 0
    this.done = 0
    this.pass = 0
    this.side = 0
    this.float = 0
    this.shift = 0
    this.p = route(this.d, this.x, dir)
  }
}
export class Trace {
  constructor(data = null) {
    this.data = data || []
  }
  push(t, c) {
    if (t * 12 + 1 > this.data.length / 3) {
      this.data.push(round(c.d * 25), round(c.x * 120), round(c.angle * 1024))
    }
  }
  at(t) {
    let i = max(0, floor(t * 12)),
      f = t * 12 - i,
      k = i * 3,
      a = this.data
    if (k + 5 >= a.length) return null
    return {
      d: mix(a[k], a[k + 3], f) / 25,
      x: mix(a[k + 1], a[k + 4], f) / 120,
      angle: mix(a[k + 2], a[k + 5], f) / 1024,
    }
  }
}
function profile(dir, rain) {
  let count = raceDistance + 1,
    p = new Float32Array(count),
    curv = new Float32Array(count)
  for (let j = count - 1; j >= 0; j--) {
    let s = progress(j - GRID, dir),
      k = 0,
      turn = 0
    for (let z = -8; z <= 8; z += 2) {
      let c = samples[s + z].k * dir
      k += abs(c)
      turn += c
    }
    curv[j] = turn / 9
    let v = min(55, sqrt((rain ? 15.55 : 17.36) / max(0.00001, k / 9)))
    p[j] = j === count - 1 ? v : min(v, sqrt(p[j + 1] ** 2 + 25))
  }
  return { p, curv }
}
export class Race {
  constructor(dir = 1, trial = false, difficulty = 1, rain = false) {
    this.dir = dir
    this.trial = trial
    this.level = difficulty
    this.rain = rain
    this.clock = 0
    this.wet = rain ? 1.28 : 1
    let { p, curv } = profile(dir, rain)
    this.profile = p
    this.k = curv
    this.cars = Array.from({ length: trial ? 1 : 6 }, (_, i) => new Racer(i, dir))
    this.you = this.cars[0]
    if (trial) {
      this.you.x = 0
      this.you.p = route(this.you.d, 0, dir)
    }
    for (let c of this.cars) sampleTyres(c, this.wet)
    this.order = [...this.cars].reverse()
    this.trace = new Trace()
    this.maxSpeed = 0
    this.drifted = 0
    this.hits = 0
    this.rank = this.cars.length
    this.splits = []
    this.check = checkpoints.map((s) => (dir > 0 ? s - START : END - s)).sort((a, b) => a - b)
    this.turns = bends
      .map(({ s, k }) => ({ d: dir > 0 ? s - START : END - s, k: k * dir }))
      .sort((a, b) => a.d - b.d)
      .filter(
        (t, i, arr) =>
          abs(t.k) > 0.009 ||
          !arr.slice(i + 1, i + 3).some((b) => b.d - t.d < 93 && abs(b.k) > abs(t.k) * 1.47)
      )
    this.turnIndex = 0
    this.combo = 0
    this.events = []
    this.clean = 0
    this.boosted = 0
    this.bestDrift = 0
  }
  ref(d) {
    return this.profile[clamp(round(d + GRID), 0, raceDistance)]
  }
  curve(d) {
    return this.k[clamp(round(d + GRID), 0, raceDistance)]
  }
  event(name, arg) {
    this.events.push({ name, arg })
  }
  reset() {
    let c = this.you
    c.x = 0
    c.vx = 0
    c.v = min(11, c.v * 0.55)
    c.gear = gear(c.v)
    c.shift = 0
    c.steer = 0
    c.angle = 0
    c.wall = 0.25
    c.kick = 0
    c.stun = 0.65
    c.slip = 0
    c.p = route(c.d, 0, this.dir)
    this.event('reset', 0)
  }
  drive(c, input, dt) {
    let { gas, turn, brake, boost, drift } = input
    const v = c.v,
      k = c.p.k
    c.steer = damp(c.steer, turn, abs(turn) < abs(c.steer) || turn * c.steer < 0 ? 13.8 : 7.7, dt)
    let holding = drift && v > 11 && (abs(c.steer) > 0.21 || abs(k) > 0.007)
    c.drift = holding
    c.slip = damp(c.slip, holding ? 1 : 0, holding ? 4.4 : 3.3, dt)
    let slide = c.slip
    c.boost = boost && c.charge > (c.boost ? 0 : 0.085) && v > 2 && c.stun <= 0 && brake < 0.25
    let tail = this.cars.some((b) => b !== c && b.d - c.d > 4.4 && b.d - c.d < 35 && abs(b.x - c.x) < 1.84)
    c.draft = damp(c.draft, tail && v > 17 ? 1 : 0, 4, dt)
    let target = this.ref(c.d + 2)
    if (this.level === 0 && !c.boost && v > target * 1.1 && gas > 0.05)
      brake = max(brake, clamp((v - target * 1.1) * 0.72))
    c.brake = brake > 0.08 || holding
    c.throttle = gas
    let acc = (10.85 - 0.105 * v) * gas * (1 - 0.38 * smooth(52, 60, v)) - (0.47 + 0.00142 * v * v)
    if (v < 0.25 && gas < 0.02) acc = -0.1
    else acc -= c.p.grade * 7.4
    if (c.boost) {
      acc += 12.1
      c.charge = max(0, c.charge - dt * 0.225)
      this.boosted += dt
    } else c.charge = min(1, c.charge + dt * (v > 12 ? 0.012 + 0.112 * c.draft + 0.123 * slide : 0))
    acc += 1.65 * c.draft
    acc -= brake * (gas > 0 ? 24.6 : 17.7) + slide * 8.45 + abs(c.steer) * 0.74
    if (c.stun > 0) acc = min(acc, -1.2)
    if (!c.boost && v > 55.7) acc -= (v - 55.7) * 0.92
    acc -= c.water * v * v * 0.00033
    c.v = clamp(v + acc * dt, 0, 69.25)

    let demand = (v * v * k) / (1 - k * c.x)
    let limit =
      (grip[this.level] + slide * 7.7) * (this.rain ? 0.928 : 1) * (1 - 0.068 * c.water * smooth(14, 48, v))
    let feed = [0.48, 0.27, 0.105][this.level]
    let control = c.steer * (17.4 + min(v * 0.31, 13.8))
    let lateral = clamp(demand * feed + control, -limit, limit)
    let effective = clamp(lateral - demand, -47, 47) - 0.34 * c.x + c.waterSide * v * v * 0.00032
    let friction = 2.84 - 0.65 * slide
    c.vx += (effective - c.vx * friction) * dt
    c.vx = clamp(c.vx, -min(v * 0.47, 12.5), min(v * 0.47, 12.5))
    c.turn = lateral
    // Small yaw comes from tyre slip. Handbrake increases the body angle without rotating the camera.
    let y = clamp(
      Math.atan2(c.vx, max(v, 10)) * 0.74 +
        c.steer * 0.053 +
        (c.steer * 0.24 + clamp(k * 5, -0.12, 0.12)) * slide,
      -0.53,
      0.53
    )
    c.angle = damp(c.angle, y, 7.4, dt)
    c.nod = damp(c.nod, clamp(acc * 0.002, -0.047, 0.033), 6.2, dt)
    if (slide > 0.46 && abs(c.steer) > 0.25 && v > 13 && c.wall === 0) {
      this.drifted += v * dt
      this.combo += v * dt
    } else if (this.combo > 0 && slide < 0.32) {
      if (this.combo >= 14) {
        this.event('drift', round(this.combo))
        this.bestDrift = max(this.bestDrift, this.combo)
      }
      this.combo = 0
    }
    this.maxSpeed = max(this.maxSpeed, c.v)
  }
  ai(c, dt) {
    let { id, v, d, x } = c,
      leader = this.you,
      offset = d - leader.d
    let strength = [0.902, 1.027, 1.136][this.level] - (5 - id) * 0.026
    let pace = strength + clamp(-offset * 0.00044, -0.061, 0.068) + 0.013 * sin(d * 0.006 + id)
    let target = this.ref(d + 3) * pace
    let k = this.curve(d + min(33, 7 + v * 0.68)),
      sweep = clamp(k * 111, -1, 1)
    let preferred = (id % 2 ? 1 : -1) * (1.27 + 0.68 * sin(0.0113 * d + id * 0.244))
    let aim = mix(preferred, 2.12 * sweep, 0.47) + 0.46 * sin(d * 0.016 + id * 1.7)
    if (d < 32) aim = mix(c.id % 2 ? 2.08 : -2.08, aim, smooth(1, 32, d))
    let obstacle = null,
      dist = 1e5
    for (let b of this.cars) {
      if (c === b || b.stun > 0.28) continue
      let dx = x - b.x,
        ds = b.d - d
      if (ds > 0 && ds < dist && abs(dx) < 2.5) {
        dist = ds
        obstacle = b
      }
      if (abs(ds) < 6.7 && abs(dx) < 2.95) {
        let sign = dx === 0 ? (id % 2 ? 1 : -1) : Math.sign(dx)
        aim = b.x + sign * 2.97
        if (abs(dx) < 2.18) c.vx += sign * dt * 8
      }
    }
    c.pass = max(0, c.pass - dt)
    if (obstacle && dist < 22 && target > obstacle.v + 0.52 && c.pass <= 0 && d > 4) {
      c.side = obstacle.x > 0.25 ? -1 : obstacle.x < -0.25 ? 1 : id % 2 ? 1 : -1
      c.pass = 1.6
    }
    if (c.pass > 0) aim = c.side * 3.63
    if (obstacle && dist < 9.5 && abs(x - obstacle.x) < 2.11)
      target = min(target, max(0, obstacle.v + (dist - 6.07) * 2.65))
    aim = clamp(aim, -4.08, 4.08)
    let acc = clamp((target - v) * 3.52, -15.94, (10.05 - 0.112 * v) * pace * (1 + 0.018 * id))
    c.brake = acc < -3
    c.throttle = clamp((acc + 3) / 6)
    c.boost = offset < -80 && acc > 3 && id >= 3 && v > 32
    c.v = max(0, v + (acc - c.water * v * v * 0.00033) * dt)
    c.vx = damp(c.vx, clamp((aim - x) * 2.35, -4.2, 4.2), 4.9, dt) * min(1, c.v * 0.15)
    c.turn = v * v * c.p.k
    c.steer = clamp(c.turn / 27 + c.vx * 0.13, -1, 1)
    c.angle = damp(c.angle, Math.atan2(c.vx, max(v, 9)) * 0.86 + c.steer * 0.036, 7.3, dt)
    c.nod = damp(c.nod, clamp(acc * 0.0017, -0.043, 0.021), 6, dt)
  }
  tick(dt, input) {
    this.clock += dt
    for (let c of this.cars) {
      c.wall = max(0, c.wall - dt)
      c.stun = max(0, c.stun - dt)
      c.kick = damp(c.kick, 0, 6, dt)
      if (!c.done) {
        if (c.id === 0) this.drive(c, input, dt)
        else this.ai(c, dt)
      } else {
        // Clear the timing line, then file into staggered places before
        // the service area. Keep the recorded finishing order unchanged.
        const left = max(0, c.park - c.d)
        c.v = left < 0.055 ? 0 : max(0, c.v - min(52, (c.v * c.v) / (2 * left)) * dt)
        const blend = smooth(0.27, 0.92, (c.d - DIST) / (c.park - DIST))
        c.vx = clamp((mix(c.exitX, 3.24, blend) - c.x) * 4.25, -5, 5)
        c.angle *= 0.91
        c.brake = true
        c.boost = false
        c.throttle = 0
        c.drift = false
        c.slip *= 0.96
      }
      c.x += (c.vx + c.kick) * dt
      let limit = 5.16 - abs(sin(c.angle)) * 1.26
      if (abs(c.x) > limit) {
        let sign = Math.sign(c.x)
        c.x = sign * limit
        if (c.id === 0 && c.v > 2) {
          if (c.wall <= 0 && c.vx * sign > 0.68) {
            c.v *= max(0.36, 0.674 - abs(c.vx) * 0.032)
            c.kick = -sign * 6.75
            c.stun = 0.244
            this.event('wall', sign)
            this.hits++
            this.clean = 0
            this.combo = 0
          } else c.v = max(0, c.v - dt * (11.9 + abs(c.vx) * 1.27))
        }
        c.wall = 0.43
        c.vx = min(c.vx * sign, 0) * sign
      }
      let advance =
        (c.v * dt * (1 - clamp(abs(c.vx) * 0.006, 0, 0.23))) / (1 - clamp(c.p.k * c.x, -0.15, 0.15))
      c.d += advance
      c.spin += (dt * c.v) / 0.372
      if (!c.done && c.d >= DIST) {
        c.park = DIST + 76 - 7.36 * this.cars.filter((q) => q.done).length
        c.exitX = c.x
        c.done = this.clock - dt * clamp((c.d - DIST) / max(advance, 0.00001))
        this.event('finish', c.id)
      }
      c.lean = damp(c.lean, clamp(c.turn * 0.0022, -0.063, 0.063), 6.7, dt)
    }
    for (let i = 0; i < this.cars.length; i++)
      for (let j = i + 1; j < this.cars.length; j++) {
        let a = this.cars[i],
          b = this.cars[j],
          ds = b.d - a.d,
          dx = b.x - a.x
        if (abs(ds) >= 4.62 || abs(dx) >= 2.037 || a.done || b.done || a.stun > 0.3 || b.stun > 0.3) continue
        let player = i === 0
        if (4.62 - abs(ds) < (2.037 - abs(dx)) * 2.16) {
          let rear = ds > 0 ? a : b,
            front = ds > 0 ? b : a
          let closing = max(0, rear.v - front.v)
          let depth = 4.62 - abs(ds)
          rear.d -= depth * 0.6
          front.d += depth * 0.4
          rear.v = max(0, rear.v - closing * 0.714)
          front.v += closing * 0.35
          rear.vx += Math.sign(rear.x - front.x) * min(2, closing * 0.33)
          if (player && closing > 2.7 && a.wall <= 0) {
            this.event('hit', Math.sign(dx))
            a.wall = 0.34
          }
        } else {
          let sign = Math.sign(dx) || 1
          let overlap = (2.037 - abs(dx)) * 0.5 * sign
          a.x = clamp(a.x - overlap, -5.11, 5.11)
          b.x = clamp(b.x + overlap, -5.11, 5.11)
          let impulse = clamp((a.vx - b.vx) * sign * 0.71, 0, 4.2)
          a.vx -= impulse * sign
          b.vx += impulse * sign
          if (player && impulse > 1.3 && a.wall <= 0) {
            this.event('hit', sign)
            a.wall = 0.33
          }
        }
      }
    for (let c of this.cars) {
      c.p = route(c.d, c.x, this.dir)
      sampleTyres(c, this.wet)
      let previous = c.gear
      transmission(c, dt)
      if (c.id === 0 && c.gear > previous) this.event('shift', c.gear)
    }
    this.order.sort((a, b) => (a.done && b.done ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.d - a.d))
    let c = this.you
    this.rank = this.order.indexOf(c) + 1
    this.trace.push(this.clock, c)
    if (this.splits.length < 4 && c.d >= this.check[this.splits.length]) {
      this.splits.push(this.clock)
      c.charge = min(1, c.charge + 0.23)
      this.event('split', this.splits.length)
    }
    while (this.turnIndex < this.turns.length && c.d > this.turns[this.turnIndex].d + 13) this.turnIndex++
    this.clean += dt
  }
}
