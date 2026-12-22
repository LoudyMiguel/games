// Optional import for rebuilding the compact relief sample from the public tile.
// The included regional subset is sufficient to regenerate the game mesh.
import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
const tile = gunzipSync(readFileSync(process.argv[2]))
if (tile.length !== 3601 * 3601 * 2) throw Error('Expected a one arc-second HGT file')
const side = 929,
  subset = Buffer.alloc(2 * side * side)
for (let z = 0; z < side; z++) {
  const src = (z + 2256) * 3601 * 2
  tile.copy(subset, 2 * z * side, src, src + 2 * side)
}
writeFileSync(new URL('./highlands.hgt', import.meta.url), subset)
