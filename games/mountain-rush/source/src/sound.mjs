import { clamp, damp, mix, smooth, rng, sin, abs, min, max, cos, PI, exp } from './core.mjs'
import { gear, vmax } from './race.mjs'
import { progress, walls } from './track.mjs'
import { waveFiles } from './waves.mjs'
import { assetBytes } from './bytes.mjs'

const bank = {}
let decoding
// Decode from the file itself. The same buffers can be used in the interactive
// context and offline preview mix. No network connection is required.
export function loadSound() {
  return (decoding ??= (async () => {
    try {
      const decoder = new OfflineAudioContext(2, 32, 44100)
      await Promise.all(
        Object.entries(waveFiles).map(async ([label, [url, hz]]) => {
          const raw = await assetBytes(url)
          bank[label] = { clip: await decoder.decodeAudioData(raw.buffer), hz }
        })
      )
    } catch (e) {
      console.warn('Audio decoding unavailable', e.message)
    }
  })())
}
const limits = [0, ...vmax]
const motorHz = (v, g) => clamp((v * 264) / limits[g], 42, 271)
export class AudioRack {
  constructor(entry) {
    this.entry = entry
    this.muted = false
    this.volume = 0.8
    this.ready = false
    this.random = rng(7791)
    this.reset()
    this.lastParam = -1
    this.far = 1
  }
  reset() {
    this.freq = 46
    this.gear = 1
    this.cut = 0
    this.engage = 0
    this.load = 0.1
    this.lastSplash = -1
    this.ignition = -20
    this.wet = 0.2
    this.lastBrake = false
    this.lastBoost = false
    this.lastSlide = 0
    this.lastCar = null
    this.lastLoad = 0
    this.lastRelease = -1
  }
  start() {
    if (this.muted || !bank.idle) return
    if (this.entry) {
      if (!this.ready) this.entry.onContext = (c) => this.connect(c)
      this.entry.wake()
      return
    }
    // The offline replay renderer supplies its own context.
    if (!this.ready) this.connect(new AudioContext({ latencyHint: 'interactive' }))
  }
  connect(c) {
    if (this.ready) return
    try {
      this.ctx = c
      this.master = c.createGain()
      this.master.gain.value = this.muted ? 0 : this.volume * 0.635
      let limiter = c.createDynamicsCompressor()
      limiter.threshold.value = -9
      limiter.knee.value = 7
      limiter.ratio.value = 8
      limiter.attack.value = 0.004
      limiter.release.value = 0.157
      this.monitor = c.createGain()
      this.output = limiter
      this.master.connect(limiter)
      limiter.connect(this.monitor)
      this.monitor.connect(c.destination)
      this.bus = this.gain(0)
      this.amb = this.gain(0)
      this.drive = this.filter('lowpass', 14500, 0.56, this.bus)
      this.low = this.filter('lowshelf', 212, 0.69, this.drive)
      this.low.gain.value = 2.1
      this.edge = this.filter('peaking', 1320, 0.79, this.low)
      this.edge.gain.value = -1.35
      this.motor = this.gain(0.953, this.edge)
      this.air = this.loop('air', this.amb)
      this.field = this.loop('rainField', this.amb)
      this.roof = this.loop('rainRoof', this.amb)
      this.birds = this.loop('canopy', this.amb)
      this.rumble = this.loop('roll', this.drive)
      this.spray = [this.loop('spray', this.drive, -0.74, 0.13), this.loop('spray', this.drive, 0.74, 0.44)]
      this.skid = this.loop('skid', this.drive)
      this.supercharger = this.loop('intake', this.drive, 0.16, 0.22)
      // All acceleration layers were resampled with measured firing order and
      // an integer number of crank cycles. Drive them from one frequency source.
      this.rpm = c.createConstantSource()
      this.rpm.offset.value = 46
      this.layers = Array.from({ length: 10 }, (_, i) => this.loop('load' + i, this.motor, 0, 0, true))
      this.decel = Array.from({ length: 3 }, (_, i) => this.loop('coast' + i, this.motor, 0, 0, true))
      this.idle = this.loop('idle', this.motor)
      this.block = this.loop('intake', this.motor, -0.14, 0.147)
      this.off = this.loop('freewheel', this.motor, 0.07, 0.36)
      this.rpm.start()
      this.others = Array.from({ length: 5 }, (_, i) => {
        let f = this.filter('lowpass', 3900, 0.68, this.drive),
          pan = c.createStereoPanner()
        pan.connect(f)
        return {
          f,
          pan,
          main: this.loop('load' + [5, 4, 7, 3, 6][i], pan, 0, 0.11 * i),
          bass: this.loop('idle', pan, 0, 0.19 * i),
        }
      })
      // Short early reflections off the two shoulders, with a quieter return
      // from the far side of the valley. They follow the engine, including shifts.
      this.returns = [
        [-0.67, 0.046, 0.14, 2650],
        [0.79, 0.073, 0.13, 2110],
        [-0.25, 0.16, 0.067, 1830],
      ].map(([pan, t, g, cut]) => {
        let p = c.createStereoPanner()
        p.pan.value = pan
        p.connect(this.drive)
        let e = this.gain(g, p),
          f = this.filter('lowpass', cut, 0.64, e)
        let d = c.createDelay(0.4)
        d.delayTime.value = t
        d.connect(f)
        this.motor.connect(d)
        return e.gain
      })
      this.ready = true
      if (this.entry) this.entry.onContext = null
    } catch (e) {
      console.warn('Audio disabled', e.message)
    }
  }
  gain(value, dest = this.master) {
    let g = this.ctx.createGain()
    g.gain.value = value
    g.connect(dest)
    return g
  }
  filter(type, cut, q, dest) {
    let f = this.ctx.createBiquadFilter()
    f.type = type
    f.frequency.value = cut
    f.Q.value = q
    f.connect(dest)
    return f
  }
  loop(name, dest, pan = 0, offset = 0, sync = false) {
    let c = this.ctx,
      g = this.gain(0, dest),
      src = c.createBufferSource()
    let { clip, hz } = bank[name]
    src.buffer = clip
    src.loop = true
    if (pan) {
      let p = c.createStereoPanner()
      p.pan.value = pan
      p.connect(g)
      src.connect(p)
    } else src.connect(g)
    if (sync) {
      src.playbackRate.value = 0
      let ratio = this.gain(1 / hz, src.playbackRate)
      this.rpm.connect(ratio)
    }
    src.start(c.currentTime, offset)
    return { g: g.gain, f: src.playbackRate, hz }
  }
  set(param, value, t = 0.038) {
    param.setTargetAtTime(value, this.ctx.currentTime, t)
  }
  mix(a, vol, rate = 1, k = 0.038) {
    this.set(a.g, vol, k)
    this.set(a.f, rate, k)
  }
  play(name, vol, rate = 1, pan = 0, dest = this.drive, delay = 0) {
    if (!this.ready || this.muted || !bank[name]) return
    let c = this.ctx,
      g = this.gain(vol, dest),
      src = c.createBufferSource(),
      p
    src.buffer = bank[name].clip
    src.playbackRate.value = rate
    if (pan) {
      p = c.createStereoPanner()
      p.pan.value = clamp(pan, -1, 1)
      p.connect(g)
      src.connect(p)
    } else src.connect(g)
    src.start(c.currentTime + delay)
    src.onended = () => {
      src.disconnect()
      g.disconnect()
      p?.disconnect()
    }
  }
  tick() {
    this.play('select', 0.19, 1.25 + this.random() * 0.1, 0, this.master)
  }
  event(name, arg) {
    if (!this.ready || this.muted) return
    const r = this.random()
    if (name === 'wall' || name === 'hit') {
      this.play('metal', 0.97, 0.74 + 0.22 * r, (arg || 0) * 0.59)
      this.play('impact', name === 'wall' ? 0.95 : 0.54, 1 + r * 0.38, (arg || 0) * 0.4)
    } else if (name === 'wipe') {
      this.play('wipe', 0.345, 1, 0.1)
    } else if (name === 'begin') {
      this.reset()
      this.ignition = this.ctx.currentTime
      this.play('key', 0.65, 1.08, 0, this.drive)
    } else if (name === 'go') {
      this.play('clutch', 0.49, 0.96)
    } else if (name === 'count') {
      this.play('select', 0.265, 1.13)
    }
  }
  bands(arr, f, amp) {
    let i = 0
    while (i + 1 < arr.length && f > arr[i + 1].hz) i++
    let t = i + 1 < arr.length ? smooth(arr[i].hz, arr[i + 1].hz, f) : 0
    for (let j = 0; j < arr.length; j++) {
      let w = j === i ? cos(t * PI * 0.5) : j === i + 1 ? sin(t * PI * 0.5) : 0
      this.set(arr[j].g, w * amp, 0.018)
    }
  }
  rivals(race, c) {
    for (let i = 0; i < 5; i++) {
      let o = this.others[i],
        b = race.cars[i + 1]
      if (!b || abs(b.d - c.d) > 74) {
        this.set(o.main.g, 0)
        this.set(o.bass.g, 0)
        continue
      }
      let dx = (b.x || 0) - (c.x || 0),
        dz = b.d - c.d,
        dist = Math.hypot(dx, dz, 2.8)
      let doppler = clamp(344 / (344 + ((b.v - c.v) * dz) / dist), 0.76, 1.31)
      let freq = motorHz(b.v, b.gear || gear(b.v)) * doppler * (0.941 + i * 0.031)
      let vol = ((1 - smooth(30, 74, dist)) * 0.424) / (1 + dist * 0.18)
      this.set(o.pan.pan, (dx / dist) * 0.94)
      this.set(o.f.frequency, 1280 + (4800 / (1 + 0.087 * dist)) * (dz > 0 ? 1 : 0.61))
      this.mix(
        o.main,
        vol * smooth(0, 7, b.v) * (b.brake ? 0.46 : 0.78 + 0.22 * (b.throttle ?? 1)),
        clamp(freq / o.main.hz, 0.54, 1.81)
      )
      this.mix(o.bass, vol * 0.65 * (1 - smooth(0.5, 10, b.v)), 0.81 + i * 0.067 + min(0.37, b.v * 0.04))
    }
  }
  update(race, input, live, paused, dt, view = 0, dist = 7, mountSide = 1, shower = 0) {
    if (!this.ready) return
    const t = this.ctx.currentTime
    if (t - this.lastParam < 0.005) return
    dt = clamp(t - this.lastParam, 0.001, 0.1)
    this.lastParam = t
    this.set(this.master.gain, this.muted ? 0 : this.volume * 0.635, 0.014)
    const go = race && live && !paused,
      near = 1 / (1 + max(0, dist - 7) * 0.064)
    this.set(this.bus.gain, go ? near : 0, 0.042)
    this.set(this.amb.gain, paused ? 0 : 1, 0.25)
    let speed = go ? race.you.v : 0
    let wind = smooth(1, 69, speed)
    this.mix(this.air, 0.059 + 0.086 * wind, 1 + wind * 0.41)
    this.mix(this.birds, 0.039 * (1 - smooth(0, 19, speed)) * (1 - shower), 1)
    const cabin = go && view === 5
    this.mix(this.field, shower * (cabin ? 0.079 : 0.306 + 0.071 * wind), 1, 0.23)
    this.mix(this.roof, cabin ? shower * (0.29 + wind * 0.21) : 0, 1 + 0.114 * wind, 0.12)
    if (!go || this.muted) return
    const c = race.you,
      v = c.v,
      slip = c.slip || 0,
      th = clamp(input.gas || 0),
      brake = +!!c.brake
    const grid = race.clock === 0
    const jump = this.lastCar !== c || abs(this.prevD - c.d) > 8
    if (jump) {
      this.gear = c.gear || gear(v)
      this.freq = motorHz(v, this.gear)
      this.cut = 0
      this.lastCar = c
      this.prevDist = dist
    }
    this.prevD = c.d
    let lfo = sin(t * 12.71) * 0.53 + sin(t * 29.04) * 0.32 + sin(t * 53.45) * 0.15
    let change = clamp((dist - this.prevDist) / dt, -66, 66)
    this.prevDist = dist
    this.far = damp(this.far, 344 / (344 + change), 16, dt)
    const inside = view === 5 || view === 2,
      wheel = view === 4
    let g = this.gear
    this.cut = max(0, this.cut - dt)
    if (c.gear) g = c.gear
    else {
      if (v >= limits[g] - 0.03 && g < 6 && !this.cut) g++
      if (v < limits[g - 1] * 0.917 && g > 1 && !this.cut) g--
    }
    if (g !== this.gear) {
      let up = g > this.gear
      this.cut = up ? 0.129 : 0.094
      this.play('clutch', up ? 0.242 : 0.196, 0.88 + this.random() * 0.23)
      this.play('shift', up ? 0.194 : 0.138, 1.49 + this.random() * 0.21, 0.12, this.drive, 0.043)
      this.gear = g
    }
    const spun = smooth(0.43, 1.38, t - this.ignition)
    const idleHz = 45.7 + lfo * 0.62 + sin(t * 4) * 0.57
    let target = grid
      ? idleHz + spun * th * (121 + lfo * 6)
      : max(idleHz, motorHz(v, g) + slip * 13 + th * clamp(1 - v / 8) * 42)
    if (th && v < 3 && this.freq > 124) target = max(target, 125)
    // A sudden lift exposes intake noise, while an upshift briefly cuts
    // exhaust energy. The two events have different acoustic envelopes.
    if (!jump && this.lastLoad > 0.58 && th < 0.32 && v > 19 && t - this.lastRelease > 0.42) {
      this.play('intake', 0.117 + smooth(19, 49, v) * 0.079, 1.24 + this.random() * 0.12, -0.09, this.motor)
      this.lastRelease = t
    }
    this.lastLoad = th
    const torque = (grid ? th : th * (1 - 0.55 * brake)) * (1 - 0.97 * smooth(0.018, 0.072, this.cut))
    this.load = damp(this.load, torque, torque > this.load ? 14 : 29, dt)
    this.freq = damp(this.freq, min(273, target), this.cut > 0 ? 29 : th ? 15 : 9.2, dt)
    const f = (this.freq + lfo * (0.35 + 0.74 * this.load)) * this.far
    let above = smooth(44, 83, this.freq),
      body = (0.37 + 0.63 * this.load) * above
    this.set(this.rpm.offset, f, 0.015)
    this.set(
      this.drive.frequency,
      mix(view === 5 ? 3260 : inside ? 5210 : wheel ? 13000 : 15300, 2150, 1 - near),
      0.09
    )
    this.set(this.low.gain, view === 5 ? 3.41 : inside ? 2.77 : 1.96, 0.12)
    this.mix(this.idle, spun * (1 - smooth(43, 86, this.freq)) * 0.65, clamp(f / 46, 0.8, 1.64))
    this.bands(
      this.layers,
      f,
      body * (0.672 + 0.064 * above + 0.11 * +!!c.boost) * (inside ? 0.75 : wheel ? 0.728 : 1)
    )
    this.bands(this.decel, f, (1 - this.load) * above * 0.57 * (1 - 0.82 * smooth(111, 202, f)))
    this.mix(
      this.off,
      (1 - this.load) * above * (0.25 + 0.36 * smooth(90, 184, f)),
      clamp(f / 164, 0.55, 1.49)
    )
    this.mix(this.block, body * (inside ? 0.45 : 0.301), clamp(f / 174, 0.64, 1.71))
    this.mix(this.supercharger, c.boost ? 0.25 : 0, clamp(f / 156, 1, 1.78))
    const water = c.water || 0,
      balance = c.waterSide || 0
    this.wet = damp(this.wet, water, 37, dt)
    const moving = smooth(0.7, 24, v),
      wash = (race.rain ? 0.169 : 0.096) + wind * 0.105 + slip * 0.084
    this.mix(this.rumble, Math.sqrt(clamp(v / 46)) * (inside ? 0.44 : wheel ? 0.65 : 0.43), 0.59 + 0.014 * v)
    for (let j = 0; j < 2; j++) {
      let w = clamp(water + (j - 0.5) * balance)
      let nearTyre = mountSide < 0 ? j === 0 : j === 1
      this.mix(
        this.spray[j],
        moving * (wash + 0.25 * w) * (inside ? 0.62 : wheel ? (nearTyre ? 1.95 : 1.19) : 1),
        0.72 + 0.007 * v + 0.065 * j,
        0.029
      )
    }
    if (v > 5 && water > 0.33 && water - this.wet > 0.074 && t - this.lastSplash > 0.24) {
      this.play(
        'pool',
        (0.101 + 0.18 * water) * moving * (wheel ? 1.72 : 1),
        1.09 + this.random() * 0.33 + v * 0.011,
        balance * 0.82
      )
      this.lastSplash = t
    }
    let scrub = smooth(0.75, 1.44, abs(c.turn || 0) / 22) * 0.22 + brake * 0.084
    this.mix(
      this.skid,
      (scrub + slip * 0.45) * moving * (1 - 0.64 * water),
      0.77 + 0.082 * slip + 0.108 * wind + 0.027 * lfo
    )
    if (slip > 0.34 && this.lastSlide <= 0.34 && v > 13)
      this.play('chirp', 0.26, 0.78 + 0.14 * this.random(), -(c.steer || 0) * 0.63)
    this.lastSlide = slip
    let wall = (c.x || 0) * 0.011,
      dir = c.dir || 1
    let station = Math.round(progress(c.d, dir))
    let left = walls[dir > 0 ? 0 : 1][station] || 0,
      right = walls[dir > 0 ? 1 : 0][station] || 0
    this.set(this.returns[0], 0.098 + left * 0.179 - wall, 0.138)
    this.set(this.returns[1], 0.092 + right * 0.182 + wall, 0.138)
    this.set(this.returns[2], 0.043 + 0.051 * (left + right), 0.4)
    this.rivals(race, c)
  }
}
