// Offline deformation, drainage, bank weathering and height compression.
// Run node terrain/sculpt.mjs to rebuild the playable relief from highlands.hgt.
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { mass, crags } from './survey.mjs'
import { CELL, W, H, IX, IZ, NX, NZ, xs, zs, ix, iz, sampleGrid, unpackTerrain } from '../src/range.mjs'
import { road, length, nearest, bridges, onBridge } from '../src/track.mjs'
import { noise, smooth, abs, pow, exp, min, max, mix, hypot, clamp, floor, round, sin } from '../src/core.mjs'
const field = () => new Float32Array(W * H)
const height = field(),
  distance = field(),
  moisture = field(),
  target = field(),
  cliff = field(),
  span = field()
const NN = [-1, 1, -W, W, -W - 1, -W + 1, W - 1, W + 1],
  inv = [1, 1, 1, 1, 0.707, 0.707, 0.707, 0.707]
const now = performance.now()
const tick = (s) => console.log(s, ((performance.now() - now) / 1000).toFixed(2) + 's')
for (let z = 0, k = 0; z < H; z++)
  for (let x = 0; x < W; x++, k++) {
    let X = xs[x],
      Z = zs[z]
    height[k] = mass(X, Z)
    let n = abs(X) > 970 || abs(Z) > 796 ? { d: 1000, y: 0, s: 0 } : nearest(X, Z)
    distance[k] = n.d
    target[k] = n.y - 0.345 - 0.047 * min(14, n.d)
    for (let [l, r] of bridges) {
      const d = min(n.s - l, r - n.s)
      if (d > -8) span[k] = smooth(-8, min(50, (r - l) * 0.43), d)
    }
  }
tick('Sampled relief')
// Interpolate a displacement, never the elevation itself. This preserves
// the original gullies and drainage divides on each side of the course.
function fit(radius, gain) {
  const sum = field(),
    weights = field()
  for (let s = 0; s <= length; s += 8) {
    let p = road(s),
      difference = p.y - sampleGrid(height, p.x, p.z)
    const a = floor(ix(p.x - radius)),
      b = Math.ceil(ix(p.x + radius)),
      c = floor(iz(p.z - radius)),
      d = Math.ceil(iz(p.z + radius))
    let bridge = 0
    for (let [l, r] of bridges) bridge = max(bridge, smooth(-11, (r - l) * 0.47, min(s - l, r - s)))
    difference -= bridge * 46
    for (let z = c; z <= d; z++) {
      let e = 1 - ((zs[z] - p.z) / radius) ** 2
      if (e <= 0) continue
      for (let x = a, k = a + z * W; x <= b; x++, k++) {
        let u = e - ((xs[x] - p.x) / radius) ** 2
        if (u <= 0) continue
        let w = u * u * u
        sum[k] += w * difference
        weights[k] += w
      }
    }
  }
  for (let i = 0; i < height.length; i++) height[i] += (gain * sum[i]) / (weights[i] + radius * 0.011)
}
fit(302, 0.803)
fit(154, 0.754)
fit(68, 0.756)
for (let j = 0, k = 0; j < H; j++)
  for (let i = 0; i < W; i++, k++) {
    let x = xs[i],
      z = zs[j],
      d = distance[k]
    let strain = 0.45 + 0.55 * smooth(-0.624, 0.55, noise(x * 0.00731 + 6, z * 0.00717))
    height[k] += crags(x, z) * strain * (0.67 + 0.48 * smooth(0, 350, d))
    cliff[k] = strain
  }
// The elevations at the survey trace have been lifted onto a narrow
// shoulder. Keep gaps beside the viaducts, the overlooks and rock cuts.
const hollow = (x, z, w, d) => Math.exp(-((x / w) ** 2 + (z / d) ** 2))
for (let j = 0, k = 0; j < H; j++)
  for (let i = 0; i < W; i++, k++) {
    const x = xs[i],
      z = zs[j],
      d = distance[k]
    if (abs(x) > 1320 || abs(z) > 1275) continue
    let p = x + noise(x * 0.012 + 2, z * 0.013) * 11 + noise(x * 0.023, z * 0.018) * 6
    let q = z + noise(z * 0.009 - 5, x * 0.008) * 17
    const channels =
      43 * hollow(p + 680, q - 523, 105, 131) +
      31 * hollow(p + 805, q - 357, 196, 159) +
      121 * hollow(p - 316, q - 81, 129, 79) +
      65 * hollow(p - 185, q - 118, 209, 88) +
      72 * hollow(p + 217, q - 212, 141, 95) +
      101 * hollow(p + 636, q - 235, 153, 165) +
      76 * hollow(p + 704, q + 407, 153, 249) +
      116 * hollow(p - 682, q + 103, 151, 170) +
      92 * hollow(p - 628, q - 451, 151, 161) +
      58 * hollow(p - 411, q - 522, 155, 95) +
      33 * hollow(p + 76, q + 403, 144, 126) +
      47 * hollow(p + 168, q + 246, 98, 125) +
      74 * hollow(p - 190, q + 385, 139, 86) +
      88 * hollow(p + 86, q - 581, 135, 117)
    const bluffs =
      20 * hollow(p + 481, q - 382, 92, 75) +
      66 * hollow(p - 422, q + 40, 66, 62) +
      61 * hollow(p + 189, q + 134, 104, 60) +
      31 * hollow(p - 3, q - 375, 147, 76) +
      72 * hollow(p + 439, q - 76, 130, 65) +
      67 * hollow(p - 278, q + 573, 158, 111) +
      49 * hollow(p + 395, q + 215, 108, 65) +
      56 * hollow(p - 514, q - 332, 63, 45)
    height[k] += (bluffs - channels) * smooth(4, 65, d)
    if (d < 94) {
      const n = nearest(x, z),
        a = road(n.s)
      const side = Math.sign(n.u)
      const expose = a.rz * side + max(0, smooth(421, 601, abs(x))) * Math.sign(x) * a.rx * side
      const scope = smooth(0.22, 0.96, expose) * smooth(2, 41, channels) + smooth(33, 84, channels)
      const bias = min(1, scope)
      const open = max(0, d - 7.7) * (1 - smooth(18, 84, d))
      height[k] = mix(height[k], min(height[k], n.y - open * 0.69), bias)
    }
  }
// A broad shoulder holds the first hamlet, a smaller one lies under
// Summit Ridge. Keep the headwall and give each shoulder a shallow fold.
function shoulder(x, z, h, dx, dz, w, b, amount) {
  const x0 = floor(ix(x - w * 1.9)),
    x1 = Math.ceil(ix(x + w * 1.9))
  const z0 = floor(iz(z - b * 1.9)),
    z1 = Math.ceil(iz(z + b * 1.9))
  for (let j = z0; j < z1; j++)
    for (let i = x0; i < x1; i++) {
      const k = j * W + i,
        u = xs[i] - x,
        v = zs[j] - z
      const f = hollow(u + v * 0.19, v, w, b)
      const blend = smooth(0.105, 0.78, f) * amount * smooth(13, 40, distance[k])
      const saddle =
        1.47 * noise(0.026 * xs[i] + 15, 0.023 * zs[j] - 3) + 2.53 * noise(0.013 * xs[i] + 1, 0.011 * zs[j])
      height[k] = mix(height[k], h + dx * u + dz * v + saddle, blend)
    }
}
shoulder(-559, 440, 35, 0.271, -0.339, 99, 71, 0.976)
shoulder(-417, 329, 141, 0.139, -0.474, 83, 61, 0.81)
shoulder(37, -437, 388, -0.124, -0.476, 113, 74, 0.946)
shoulder(473, 438, 88, 0.174, -0.287, 76, 62, 0.82)
// Break up the steepest road-derived banks over a wide band before
// erosion. Broad, surveyed silhouettes remain intact. Return a fraction
// of the high-frequency variation after smoothing the larger folds.
const unraked = height.slice(),
  smoothBand = height.slice(),
  temporary = field()
function blur(input, output, n, step, row) {
  for (let j = 0; j < row; j++) {
    let start = step === 1 ? j * W : j,
      count = step === 1 ? W : H
    let sum = 0,
      k = start
    for (let u = -n; u <= n; u++) sum += input[start + max(0, u) * step]
    for (let i = 0; i < count; i++, k += step) {
      output[k] = sum / (n * 2 + 1)
      sum += input[start + min(count - 1, i + n + 1) * step] - input[start + max(0, i - n) * step]
    }
  }
}
for (let r of [10, 9, 7]) {
  blur(smoothBand, temporary, r, 1, H)
  blur(temporary, smoothBand, r, W, W)
}
for (let j = 1; j < H - 1; j++)
  for (let i = 1; i < W - 1; i++) {
    const k = i + j * W,
      x = xs[i],
      z = zs[j]
    const band = 1 - smooth(0.78, 1.01, max(abs(x) / 985, abs(z) / 846))
    if (!band) continue
    const grade = hypot(height[k - 1] - height[k + 1], height[k - W] - height[k + W]) * 0.25
    const importance = 0.421 + 0.31 * smooth(0.34, 1.41, grade)
    height[k] = mix(unraked[k], smoothBand[k], band * importance)
  }
tick('Aligned three scales')
// Distribute rain proportionally to downhill gradients. Follow steepest
// paths in gorges and allow flow to spread on benches and fans.
const order = new Uint32Array(W * H)
const bins = new Uint32Array(65536)
const catchment = field(),
  sediment = field()
function rain(strength) {
  bins.fill(0)
  for (let k = 0; k < height.length; k++) bins[32768 + round(height[k] * 16)]++
  for (let i = 1; i < bins.length; i++) bins[i] += bins[i - 1]
  for (let k = 0; k < height.length; k++) order[--bins[32768 + round(height[k] * 16)]] = k
  catchment.fill(1)
  const w = new Float32Array(8)
  for (let n = order.length - 1; n >= 0; n--) {
    const k = order[n],
      x = k % W,
      y = (k / W) | 0
    if (x < 4 || x >= W - 4 || y < 4 || y >= H - 4) continue
    const h = height[k]
    let grade = 0,
      f = 0
    for (let i = 0; i < 8; i++) {
      let d = max(0, (h - height[k + NN[i]]) * inv[i])
      grade = max(grade, d)
      let s = d * d * d
      w[i] = s
      f += s
    }
    if (f > 0.000001) {
      let b = (catchment[k] * 0.936) / f
      for (let i = 0; i < 8; i++) if (w[i] > 0) catchment[k + NN[i]] += w[i] * b
    }
    const soil = clamp(Math.log2(1 + catchment[k]) / 7.55)
    moisture[k] = max(moisture[k], soil)
    const band = smooth(0, 39, min(x, y, W - 1 - x, H - 1 - y))
    let rate = strength * min(1.3, grade * 0.73) * soil * soil * band
    sediment[k] = -rate * (1.32 - 0.47 * cliff[k])
  }
  for (let k = W + 1; k < W * (H - 1) - 1; k++)
    height[k] +=
      sediment[k] * 0.56 + 0.11 * (sediment[k + W] + sediment[k - W] + sediment[k + 1] + sediment[k - 1])
}
// Talus redistribution conserves material while removing periodic spikes
// at the edges of a cut. More competent rock holds a steeper grade.
function talus(grade, weight) {
  sediment.fill(0)
  for (let j = 1, k = W; j < H - 1; j++, k += W) {
    const dv = zs[j + 1] - zs[j]
    for (let i = 1; i < W - 1; i++) {
      let m = k + i,
        h = height[m]
      const dx = xs[i + 1] - xs[i],
        s = grade * (0.71 + 0.52 * cliff[m])
      const l = abs(h - height[m + 1]) - s * dx,
        u = abs(h - height[m + W]) - s * dv
      if (l > 0) {
        let q = Math.sign(h - height[m + 1]) * l * weight
        sediment[m] -= q
        sediment[m + 1] += q
      }
      if (u > 0) {
        let q = Math.sign(h - height[m + W]) * u * weight
        sediment[m] -= q
        sediment[m + W] += q
      }
    }
  }
  for (let k = 0; k < height.length; k++) height[k] += sediment[k]
}
for (let n = 0; n < 7; n++) {
  rain(2.61 - n * 0.207)
  talus(0.76, 0.214)
  talus(0.631, 0.19)
}
tick('Eroded gullies and slopes')
function roadCut(strength) {
  for (let k = 0; k < height.length; k++) {
    const d = distance[k]
    if (d > 89) continue
    let dh = height[k] - target[k],
      width = max(0, d - 8.25)
    let harder = smooth(11, 45, d)
    let delta = clamp(dh / 13, -0.58, 0.696) * width
    let fade = smooth(8.3, 32, d)
    const rise = width * (dh > 0 ? 1.02 : 0.934)
    const shape = clamp(mix(delta, dh, fade), -rise, rise)
    let h = target[k] + shape
    const viaduct = max(target[k] - 54, min(height[k], target[k] - 32 + smooth(9, 71, d) * 43))
    h = mix(h, viaduct, span[k])
    height[k] = mix(height[k], h, (1 - smooth(39, 79, d)) * strength)
  }
}
for (let i = 0; i < 16; i++) {
  if (i % 4 === 0) roadCut(0.63)
  talus(i < 10 ? 0.89 : 1.18, 0.217)
}
roadCut(1)
// Material falls away from the abutment but stops at the protected verge.
for (let i = 0; i < 112; i++) {
  talus(i < 72 ? 0.838 : 1.06, 0.226)
  if (i % 5 === 0) {
    for (let k = 0; k < height.length; k++) if (distance[k] < 8.24 && span[k] < 0.01) height[k] = target[k]
  }
}
for (let k = 0; k < height.length; k++) if (distance[k] < 8.24) height[k] = min(height[k], target[k])
const count = W * H,
  raw = new Uint8Array(count * 3)
let worst = 0,
  low = 1000,
  high = -2000
for (let j = 0, k = 0; j < H; j++) {
  let prev = 0,
    v = 0
  for (let i = 0; i < W; i++, k++) {
    const y = round(height[k] * 16),
      change = y - prev,
      dd = change - v
    if (!Number.isFinite(y) || Math.abs(y) > 32766)
      throw Error('Bad elevation ' + height[k] + ' at ' + i + ' ' + j)
    raw[k] = dd & 255
    raw[k + count] = (dd >> 8) & 255
    raw[k + 2 * count] = round(moisture[k] * 31)
    v = change
    prev = y
    if (abs(xs[i]) < 810 && abs(zs[j]) < 670) {
      worst = max(worst, abs(height[k] - height[k - 1]), abs(height[k] - height[k - W]))
      low = min(low, height[k])
      high = max(high, height[k])
    }
  }
}
const encoded = gzipSync(raw, { level: 9 })
const check = await unpackTerrain(encoded)
for (let i = 0; i < count; i++)
  if (abs(check.h[i] - height[i]) > 0.032) throw Error('Terrain round trip failed at ' + i)
writeFileSync(new URL('../../assets/terrain/relief.bin', import.meta.url), encoded)
console.log('Highlands', W, H, low, high, 'max step', worst, 'file size', encoded.length)
tick('Packed terrain')
