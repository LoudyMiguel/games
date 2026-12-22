import * as T from 'three'
import { TAU, rng, noise, sin, cos, clamp, max, min, floor, round } from './core.mjs'

// Extinction in an earth-fixed volume, in metres. X and Z have 28 m cells,
// elevation has 10 m cells to preserve layers of low cloud. The last slice
// around each boundary remains empty, so clamping never repeats the fog.
export const bankShape = { n: 208, h: 96, width: 5824, base: -256, height: 960 }
const { n, h, width, height, base } = bankShape
export function cloudDensity() {
  const density = new Uint8Array(n * n * h)
  const r = rng(703),
    rough = rng(4168)
  const cell = width / n,
    rise = height / h
  // Slender streamers collect at the outlets of the two deep valleys.
  // Each lobe uses the same scattering law as the wider layer.
  const streamers = [
    [-195, 46, 877, 347, 42, 0.61],
    [8, 78, 969, 213, 34, 0.62],
    [235, 66, 881, 293, 39, 0.58],
    [77, 142, 923, 246, 40, 0.715],
    [-202, 127, 1052, 338, 43, 0.748],
    [329, 119, 1078, 355, 58, 0.444],
    [-469, 48, 1070, 304, 36, 0.72],
    [-658, 27, 856, 258, 40, 0.47],
    [-946, 64, 422, 324, 44, 0.66],
    [902, 67, 105, 297, 36, 0.68],
    [1131, 91, 3, 454, 56, 0.62],
    [1090, 167, -117, 422, 34, 0.6],
    [-1114, 301, -108, 481, 49, 0.57],
    [-984, 258, -186, 321, 32, 0.63],
  ]
  for (let j = 0; j < 114 + streamers.length; j++) {
    const bearing = r() * TAU,
      dist = 896 + r() * 1633
    let cx = sin(bearing) * dist,
      cz = cos(bearing) * dist
    let radius = (475 + r() * 938) * 0.51,
      thick = (59 + r() * 129) * 0.493
    let cy = 155 - cz * 0.16 + r() * 138,
      amount
    if (j >= 114) [cx, cy, cz, radius, thick, amount] = streamers[j - 114]
    const theta = rough() * TAU,
      ax = cos(theta),
      az = sin(theta),
      length = radius * (0.46 + 0.55 * rough())
    const peak = (amount ?? 0.427 + 0.21 * rough()) / Math.sqrt(radius * length)
    const x0 = max(1, floor(n * 0.5 + (cx - radius) / cell)),
      x1 = min(n - 2, round(n * 0.5 + (cx + radius) / cell))
    const z0 = max(1, floor(n * 0.5 + (cz - radius) / cell)),
      z1 = min(n - 2, round(n * 0.5 + (cz + radius) / cell))
    for (let k = z0; k <= z1; k++)
      for (let i = x0; i <= x1; i++) {
        let x = (i + 0.5 - n * 0.5) * cell,
          z = (k + 0.5 - n * 0.5) * cell
        let dx = x - cx,
          dz = z - cz
        let radius2 = ((dx * ax + dz * az) / radius) ** 2 + ((dx * az - dz * ax) / length) ** 2
        if (radius2 >= 1) continue
        let lift = cy + noise(x * 0.005 + 23, z * 0.005 - 76) * thick * 0.366
        let w = thick * (1 + 0.21 * noise(x * 0.007 + 43, z * 0.0071 - 51))
        let body = clamp(0.82 + 0.63 * noise(x * 0.009 + 0.743, z * 0.008 + 153), 0.32, 1.44)
        let low = max(1, floor((lift - w - base) / rise)),
          high = min(h - 2, round((lift + w - base) / rise))
        for (let y = low; y <= high; y++) {
          const alt = base + (y + 0.5) * rise
          const q = 1 - radius2 - ((alt - lift) / w) ** 2
          if (q <= 0) continue
          const a = i + (k + y * n) * n
          density[a] = min(255, density[a] + round(32768 * peak * body * q * q))
        }
      }
  }
  return density
}
export function bankTexture() {
  const t = new T.Data3DTexture(cloudDensity(), n, n, h)
  t.format = T.RedFormat
  t.minFilter = T.LinearFilter
  t.magFilter = T.LinearFilter
  t.generateMipmaps = false
  t.unpackAlignment = 1
  t.needsUpdate = true
  return t
}
