import { abs, min, max, clamp, floor, mix } from './core.mjs'
// Metres. Preserve a two-metre lattice in the playable highlands. Sample
// the outlying relief at wider intervals in all four directions.
export const CELL = 2,
  NX = 448,
  NZ = 384,
  RING = 144,
  W = 2 * (NX + RING) + 1,
  H = 2 * (NZ + RING) + 1
export const IX = NX + RING,
  IZ = NZ + RING
const spread = 0.245
function axis(i, n) {
  const a = abs(i),
    r = max(0, a - n)
  return Math.sign(i) * (a * CELL + spread * r * r)
}
export const xs = Float64Array.from({ length: W }, (_, i) => axis(i - IX, NX))
export const zs = Float64Array.from({ length: H }, (_, i) => axis(i - IZ, NZ))
function indexOf(x, n, offset, coords) {
  const a = abs(x)
  if (a <= CELL * n) return offset + x / CELL
  const t = (Math.sqrt(CELL * CELL + 4 * spread * (a - n * CELL)) - CELL) / (2 * spread)
  const k = n + min(RING - 1, floor(t)),
    d = offset + k
  return offset + Math.sign(x) * (k + clamp((a - coords[d]) / (coords[d + 1] - coords[d])))
}
export const ix = (x) => indexOf(x, NX, IX, xs)
export const iz = (z) => indexOf(z, NZ, IZ, zs)
export function sampleGrid(grid, x, z) {
  const a = ix(x),
    b = iz(z)
  const i = min(W - 2, floor(a)),
    j = min(H - 2, floor(b)),
    k = i + j * W,
    u = a - i,
    v = b - j
  // Interpolate on the very same diagonal used for rendering, even at a
  // transition to the outer, more widely spaced sampling bands.
  return (
    grid[k] * (1 - max(u, v)) +
    grid[k + W + 1] * min(u, v) +
    (u >= v ? grid[k + 1] * (u - v) : grid[k + W] * (v - u))
  )
}
export async function unpackTerrain(input) {
  const stream = new Blob([input]).stream().pipeThrough(new DecompressionStream('gzip'))
  const raw = new Uint8Array(await new Response(stream).arrayBuffer())
  if (raw.length !== W * H * 3) throw new Error('Unexpected terrain resolution')
  const h = new Float32Array(W * H)
  for (let j = 0, k = 0; j < H; j++) {
    let v = 0,
      change = 0
    for (let i = 0; i < W; i++, k++) {
      change = ((change + (((raw[k] | (raw[k + W * H] << 8)) << 16) >> 16)) << 16) >> 16
      v = ((v + change) << 16) >> 16
      h[k] = v / 16
    }
  }
  return { h, wet: raw.subarray(W * H * 2) }
}
