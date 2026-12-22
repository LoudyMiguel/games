import { clamp, noise, mix, abs, smooth, floor, sin, cos } from './core.mjs'
import { progress } from './track.mjs'
// One metre = 8 samples across the road and 4 along it. The shader uses the
// same normalized bytes and half-texel centres as these bilinear lookups.
export const WIDTH = 128,
  HEIGHT = 8192
let map = null
export function waterMap() {
  if (map) return map
  map = new Uint8Array(WIDTH * HEIGHT)
  for (let y = 0, k = 0; y < HEIGHT; y++) {
    const s = (y + 0.5) * 0.25,
      catchment = noise(3.1, s * 0.125),
      slope = noise(41.2, s * 0.25)
    for (let u = 0; u < WIDTH; u++) {
      let x = (u + 0.5) / 8 - 8
      let rut = 1 - smooth(0.08, 0.55, abs(abs(abs(x) - 2.42) - 0.89))
      let curb = smooth(4.35, 5.95, abs(x))
      let basin =
        noise(x * 0.64 + 2.7, s * 0.25 + 9.6) * 0.194 +
        noise(x * 1.25, s * 0.5) * 0.097 +
        noise(x * 2.4, s + 38) * 0.069 +
        noise(x * 4.5, s * 2) * 0.038
      let flow = noise(x * 2.8 + 0.11 * slope, s * 0.125) * 0.076 + noise(x * 7.65, s * 0.375) * 0.031
      let film = 0.42 + catchment * 0.124 + 0.079 * slope + basin + flow + 0.058 * rut + 0.154 * curb
      map[k++] = Math.round(255 * clamp(film))
    }
  }
  return map
}
export function waterAt(s, x, saturation = 1) {
  let field = waterMap(),
    u = clamp(x * 8 + 63.5, 0, 126.999),
    v = s * 4 - 0.5,
    a = floor(u),
    b = floor(v)
  const i = (b & 8191) * 128 + a,
    j = ((b + 1) & 8191) * 128 + a
  let film = mix(mix(field[i], field[i + 1], u - a), mix(field[j], field[j + 1], u - a), v - b) / 255
  return smooth(0.455, 0.76, film + (saturation - 1) * 0.29)
}
export const contacts = () =>
  [-1, 1].flatMap((side) =>
    [0, 1].map((i) => ({
      side,
      i,
      lateral: side * (i ? 0.928 : 0.877),
      forward: i ? -1.38 : 1.428,
      x: 0,
      s: 0,
      water: 0,
    }))
  )
export function sampleTyres(c, wet) {
  const wheels = c.patches || (c.patches = contacts()),
    s = progress(c.d, c.dir)
  const fx = sin(c.angle),
    fz = cos(c.angle),
    k = c.p.k
  let sum = 0,
    balance = 0
  for (let w of wheels) {
    let x = c.x + w.lateral * fz + w.forward * fx,
      z = (w.forward * fz - w.lateral * fx) / (1 - clamp(k * x, -0.23, 0.23))
    w.s = s + z * c.dir
    w.x = (x - 0.5 * k * z * z) * c.dir
    w.water = waterAt(w.s, w.x, wet)
    sum += w.water
    balance += w.water * w.side
  }
  c.water = sum * 0.25
  c.waterSide = balance * 0.5
}
