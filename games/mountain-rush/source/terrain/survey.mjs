import { readFileSync } from 'node:fs'
import { clamp, mix, floor, abs, smooth, sin, cos, exp, min, max, noise, fbm } from '../src/core.mjs'
// The radar sample is not a survey of the road. Rotate and compress its
// horizontal extent so that a section of this escarpment can carry our stage.
const data = readFileSync(new URL('./highlands.hgt', import.meta.url))
const terrain = new Int16Array(929 * 929)
for (let i = 0; i < terrain.length; i++) terrain[i] = data.readInt16BE(i * 2)
const angle = (-60.83 * Math.PI) / 180,
  c = cos(angle),
  s = sin(angle)
const cardinal = (a, b, c, d, t) =>
  b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
function interpolate(k, f) {
  return cardinal(terrain[k - 1], terrain[k], terrain[k + 1], terrain[k + 2], f)
}
export function survey(x, z) {
  let q = 1.68
  const a = clamp(464 + ((x * c - z * s) * q) / 29.535, 1, 926.99)
  const b = clamp(464 + ((z * c + x * s) * q) / 30.736, 1, 926.99)
  const i = floor(a),
    j = floor(b),
    k = 929 * j + i,
    u = a - i
  return cardinal(
    interpolate(k - 929, u),
    interpolate(k, u),
    interpolate(k + 929, u),
    interpolate(k + 1858, u),
    b - j
  )
}
function oval(x, z, w, d) {
  return exp(-((x / w) ** 2 + (z / d) ** 2))
}
export function mass(x, z) {
  const extent = max(abs(x), abs(z))
  const radial = smooth(580, 1540, extent)
  // Open the bowl below the start. The narrow spur opposite catches the
  // evening light. Leave space to the southeast for the sun over the valley.
  let h = 216 + (survey(x, z) - 895) * mix(0.756, 0.938, radial)
  h -= oval(x + 708, z - 563, 165, 97) * 119
  h += oval(x + 501, z - 449, 65, 59) * 14
  h -=
    oval(x - 134, z - 550, 69, 172) * 43 +
    oval(x - 134, z + 11, 88, 162) * 51 +
    oval(x + 168, z + 347, 95, 132) * 60
  h -= oval(x - 593, z - 615, 174, 312) * 64
  h += oval(x + 319, z + 886, 243, 182) * 122
  // Local secondary crests at access valleys and the far rim. The lower
  // valleys stay open, with the high skyline visible beyond in clear weather.
  h += radial * (smooth(1250, 3640, extent) * 145 + 35)
  h -= oval(x + 31, z - 853, 397, 272) * 95
  // Compress the more distant folds of the massif into the southern
  // skyline. There are three separate divides with an opening to the sun.
  const south = smooth(837, 1690, z + 0.12 * x)
  const west = smooth(760, 1720, -x + 0.29 * z)
  if (south > 0 || west > 0) {
    const ridge = survey(2340 - 0.69 * x - 0.62 * z, -1754 + 0.83 * x - 0.37 * z)
    const gap = oval(x - 1540, z - 1940, 815, 950)
    const along = 0.791 * x + 0.612 * z,
      across = 0.791 * z - 0.612 * x
    const notch = 0.995 * oval(x - 768, z - 1547, 697, 778)
    const gapDepth = 1 - smooth(650, 1100, abs(across - 719))
    const hollow = smooth(740, 1215, along) * (1 - smooth(2120, 3134, along)) * gapDepth
    const crest =
      (ridge - 860) * (0.71 - 0.36 * hollow) +
      248 -
      274 * gap -
      136 * notch -
      30 * hollow +
      smooth(1870, 4400, extent) * 242
    h = mix(h, max(h, crest), max(south, west))
  }
  // A secondary rim outside the farmed area leaves a view back to the
  // middle slopes. Vary its width and aspect with the surveyed relief.
  h += 136 * oval(x + 1451, z - 60, 221, 470) + 232 * oval(x - 1410, z - 536, 340, 270)
  h -= 132 * oval(x - 821, z - 393, 161, 400)
  return h
}

export function crags(x, z) {
  // Finer folds run between the measured elevation samples. Low frequency
  // distortion rotates their strike, keeping the weathering off a fixed grid.
  const tx = x + 17 * noise(x * 0.0058 + 47, z * 0.008 - 31) + 5 * noise(x * 0.027 + 29, z * 0.015)
  const tz = z + 22 * noise(z * 0.0041, x * 0.0066) + 4 * noise(x * 0.016 - 4, z * 0.027)
  const ridge = (x, z) => 0.45 - abs(noise(x, z))
  const a = tx * 0.691 + tz * 0.722,
    b = tz * 0.691 - tx * 0.722
  return (
    9.9 * ridge(a * 0.024 + 86, b * 0.011 + 77) +
    4.2 * ridge(tx * 0.019 + 55, tz * 0.046 + 8) +
    2.7 * ridge(a * 0.087, b * 0.043) +
    1.63 * ridge(tx * 0.173 + 91, tz * 0.077 + 38) +
    0.67 * ridge(a * 0.266, b * 0.285)
  )
}
