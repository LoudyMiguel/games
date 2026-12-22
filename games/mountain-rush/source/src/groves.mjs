import * as T from 'three'
import { V, C, TAU, rng, noise, smooth, min, max, mix, floor, Batch, Instances } from './core.mjs'
import { maps } from './materials.mjs'
import { nearest } from './track.mjs'
import { lam } from './light.mjs'
import { creeper } from './runoff.mjs'
import { treeBatch } from './botany.mjs'

// Plant on the tread of a particular cultivated bench. Leave gaps at the
// footpaths and alternate mature shrubs with shorter, lighter plantings.
export function groves(scene) {
  const r = rng(127196),
    scatter = rng(123797)
  const stonework = new Batch(),
    stone = lam('concrete', { side: T.DoubleSide })
  const vines = new Instances(creeper(6673, 5, 1.11), lam('ivy', { side: T.DoubleSide, map: maps.thicket }))
  const black = C(0x584938),
    pebble = C(0x928374),
    sage = C(0x98b86d)
  // The near edge of a cultivated strip has a broken coping of individual
  // stones. Sparse small trees and patches of ivy overlap the exposed face.
  function fieldEdges(points) {
    for (let i = 1; i < points.length; i++) {
      let p = points[i - 1],
        q = points[i],
        rand = scatter
      if (min(p.rise, q.rise) < 0.32) continue
      const road = nearest(q.rim.x, q.rim.z)
      if (road.d > 108 || q.rim.y < road.y - 6) continue
      const dir = q.rim.clone().sub(p.rim),
        run = dir.length()
      if (run < 0.14) continue
      dir.divideScalar(run)
      const out = q.rim.clone().sub(q.lip)
      out.y = 0
      out.normalize()
      const amount = smooth(
        -0.46,
        0.52,
        noise(q.rim.x * 0.062, q.rim.z * 0.048) + 0.33 * noise(q.rim.x * 0.26, q.rim.z * 0.24)
      )
      const angle = Math.atan2(-dir.z, dir.x)
      if (road.d < 57) {
        const count = 3 + floor(2.23 * rand())
        for (let j = 0; j < count; j++) {
          if (rand() < 0.14 + 0.29 * amount) continue
          const along = (j + 0.51) / count
          const a = p.rim
            .clone()
            .lerp(q.rim, along)
            .addScaledVector(out, -0.122 + rand() * 0.136)
          const h = 0.126 + rand() * 0.148
          const tint = black.clone().lerp(pebble, 0.29 + rand() * 0.537)
          stonework.box(
            a.x,
            a.y + 0.026 + rand() * 0.062,
            a.z,
            (run / count) * (0.82 + rand() * 0.25),
            h,
            0.267 + 0.23 * rand(),
            tint,
            angle + 0.337 * (rand() - 0.5)
          )
        }
      }
      if (rand() < 0.247 + 0.71 * amount) {
        const u = 0.035 + 0.37 * rand(),
          t = rand()
        const a = p.rim.clone().lerp(q.rim, t).addScaledVector(out, -u)
        const size = (0.776 + rand() * 1.147) * (0.84 + 0.69 * amount),
          h = size * (0.32 + 0.319 * rand())
        const tint = shade
          .clone()
          .lerp(leaf, rand() * 0.51)
          .multiplyScalar(1.42)
        herbs.place(a.x, a.y - 0.296 * h, a.z, size, h, 0.791 * size, rand() * TAU, tint)
        if (rand() < amount * 0.51) {
          const b = a.clone().addScaledVector(out, -0.75)
          coffee.place(b.x, b.y - size * 0.44, b.z, size * 1.52, size * 1.23, size * 1.47, rand() * TAU, sage)
        }
      }
      if (road.d < 59 && rand() < 0.223 + amount * 0.72) {
        let count = 1 + floor(rand() * 1.95)
        for (let j = 0; j < count; j++) {
          let a = p.rim.clone().lerp(q.rim, (j + rand()) / count)
          let w = 0.66 + rand() * 1.21,
            depth = 0.57 + rand() * 0.84
          let drop = (0.416 + rand() * 0.83) * min(1.41, p.rise)
          let u = V(-out.z, 0, out.x).multiplyScalar(w)
          let v = V(0, 1, 0).addScaledVector(out, -0.106).multiplyScalar(drop)
          let k = vines.m.length
          vines.place(0, 0, 0, 1, 1, 1, 0, C(0xd8ffbd).multiplyScalar(0.89 + rand() * 0.72))
          vines.m[k].makeBasis(u, v, out.clone().multiplyScalar(depth)).setPosition(a.x, a.y + 0.035, a.z)
        }
      }
    }
  }
  const coffee = treeBatch(2, true),
    herbs = treeBatch(3, true)
  const leaf = C(0xb3cf6f),
    shade = C(0x78aa66),
    sapling = C(0xe4e988)
  function row(points) {
    // A bench can be hundreds of metres from the next one. Bound the
    // batches of dense vines without changing the ordering or distribution.
    if (vines.m.length >= 45) vines.finish(scene, false, true)
    fieldEdges(points)
    const first = points[0],
      last = points.at(-1)
    const fertile = noise(first.rim.x * 0.012 + 6, first.rim.z * 0.016)
    let ripe = smooth(-0.74, 0.62, fertile)
    if (r() > 0.742 + 0.34 * ripe) return
    const young = r() > 0.446 + 0.42 * ripe,
      delta = (young ? 1.42 : 2.36) + r() * 0.53
    const hue = shade.clone().lerp(leaf, r() * 0.62 + 0.38 * ripe)
    let index = 1
    for (let pos = 0.78 + r() * delta; pos < last.run - 1.08; pos += delta * (0.83 + r() * 0.33)) {
      while (index < points.length - 1 && points[index].run < pos) index++
      const p = points[index - 1],
        q = points[index],
        t = (pos - p.run) / (q.run - p.run)
      if (r() < 0.13 || p.rise < 0.65 || q.rise < 0.69) continue
      const u = 0.353 + 0.165 * r()
      const a = p.rim.clone().lerp(p.inside, u).lerp(q.rim.clone().lerp(q.inside, u), t)
      const w = delta * (0.87 + 0.42 * r()),
        h = w * ((young ? 0.42 : 0.691) + 0.24 * r())
      const c = hue
        .clone()
        .lerp(sapling, r() * 0.39)
        .multiplyScalar((young ? 1.1 : 1.3) * (0.83 + 0.54 * r()))
      if (young) herbs.place(a.x, a.y - h * 0.205, a.z, w, h, w * 0.936, r() * TAU, c)
      else coffee.place(a.x, a.y - h * 0.32, a.z, w, h, w * 0.91, r() * TAU, c)
    }
  }
  function flush() {
    const blocks = stonework.finish(scene, stone, false)
    if (blocks) blocks.receiveShadow = true
    vines.finish(scene, false, true)
    for (let t of [coffee, herbs]) {
      let o = t.finish(scene, false, true)
      if (o) o.name = 'Upland gardens'
    }
  }
  return { row, flush }
}
