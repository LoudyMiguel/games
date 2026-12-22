import { readFileSync } from 'node:fs'
import { unpackTerrain } from '../src/range.mjs'
import { settlements } from '../src/sites.mjs'
import { road, nearest, length } from '../src/track.mjs'
const { h, wet } = await unpackTerrain(readFileSync(new URL('../../assets/terrain/relief.bin', import.meta.url)))
console.time('villages')
const v = settlements(h, wet)
console.timeEnd('villages')
const st = v.all
console.log(
  v.homes.length,
  'homes',
  v.rounds.length,
  'towers',
  v.homes.filter((p) => p.mosque).length,
  'landmarks',
  st.filter((p) => p.near < 90).length,
  'near road',
  st.filter((p) => p.near < 47).length,
  'at edge'
)
console.log(
  'deepest',
  Math.max(...st.map((p) => p.embed)),
  'highest',
  Math.max(...st.map((p) => p.high - p.y)),
  'radius',
  Math.max(...st.map((p) => p.r))
)
let p = road(82, -2.08)
for (let q of st) {
  let dx = q.x - p.x,
    dz = q.z - p.z,
    d = Math.hypot(dx, dz)
  let a = (p.yaw - Math.atan2(dx, -dz)) * 57.296,
    b = Math.atan2(q.y - p.y, d) * 57.296
  if (a <= 53 && a > 0 && d < 330 && b < 25 && b > -10)
    console.log(
      q.round ? 'round' : q.mosque ? 'tower' : 'home',
      ...[q.x, q.z, q.y, d, q.near, q.stories, a, b].map(Math.round)
    )
}
