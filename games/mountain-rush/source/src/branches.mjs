import * as T from 'three'
import {
  Batch,
  C,
  V,
  Instances,
  group,
  abs,
  sin,
  cos,
  max,
  min,
  floor,
  clamp,
  meshGeometry,
} from './core.mjs'
import { maps, branchGeometry } from './materials.mjs'
import { treeBatch } from './botany.mjs'
import { lam, U } from './light.mjs'
import { nearest } from './track.mjs'

// Each scanned tree keeps a solid, reduced trunk. The smaller branches
// and leaves use 81 spatial clusters. Three optical views per cluster
// were baked in Cycles in local coordinates with translucent leaves.
function models() {
  const buf = branchGeometry
  const view = new DataView(buf.buffer)
  let k = 0
  const read = () => {
    const f = view.getFloat32(k, true)
    k += 4
    return f
  }
  const raw = []
  for (let j = 0; j < 3; j++) {
    const count = view.getUint16(k, true),
      length = view.getUint16(k + 2, true),
      cells = view.getUint16(k + 4, true)
    k += 8
    const scale = read(),
      hScale = read()
    const dx = [0.013, 0.05, 0.048][j],
      dz = [-0.031, 0.181, 0.241][j]
    function local(x, y, z) {
      const h = y * hScale,
        shift = max(0, h - 0.13) * 1.38
      return V(x * scale - shift * dx, h, z * scale - shift * dz)
    }
    let P = [],
      I = [],
      N = [],
      tex = [],
      col = []
    for (let i = 0; i < count; i++) {
      const p = local(
        view.getInt16(k, true) / 6200,
        view.getInt16(k + 2, true) / 6200,
        view.getInt16(k + 4, true) / 6200
      )
      P.push(...p.toArray())
      N.push(view.getInt8(k + 6) / 127, view.getInt8(k + 7) / 127, view.getInt8(k + 8) / 127)
      tex.push(view.getInt16(k + 10, true) / 4096, view.getInt16(k + 12, true) / 4096)
      let value = 0.47 + 0.57 * clamp(p.y * 5.2)
      col.push(value, value, value)
      k += 14
    }
    for (let i = 0; i < length; i++, k += 2) I.push(view.getUint16(k, true))
    const trunk = meshGeometry(P, I, col, tex, N),
      b = new Batch()
    for (let i = 0; i < cells * cells; i++) {
      const x = read(),
        y = read(),
        z = read(),
        yaw = read(),
        w = read()
      const co = cos(yaw),
        si = sin(yaw)
      const mid = local(x, y, z),
        ambient = C(0xffffff)
      const base = V(mid.x, 0.52 * (mid.y - 0.26), mid.z)
      let strength = 0.49 + 0.41 * clamp((mid.y - 0.34) * 1.33) + 0.59 * min(1, base.length() * 1.83)
      for (let direction = 0; direction < 3; direction++) {
        const start = b.p.length / 3
        for (let [u, v] of [
          [0, 0],
          [-0.5, -0.5],
          [0.5, -0.5],
          [0.5, 0.5],
          [-0.5, 0.5],
        ]) {
          let bend = !u ? 0.041 * sin(i * 3.38 + direction) : 0
          const a = direction === 1 ? bend : u,
            up = direction < 2 ? v : bend,
            d = direction === 0 ? bend : direction === 1 ? -u : -v
          const m = (co * a + si * d) * w,
            n = (co * d - si * a) * w
          const point = local(x + m, y + w * up, z + n)
          let normal = base
            .clone()
            .multiplyScalar(0.85)
            .add(V(m * 0.46, 0.126 + up * w * 0.271, n * 0.46))
            .normalize()
          const tint = ambient.clone().multiplyScalar(strength * (1 + up * 0.321))
          let uu = (0.5 + u * 0.987 + (i % cells)) / cells,
            vv = 1 - (0.5 - v * 0.987 + floor(i / cells)) / cells
          b.v(point.x, point.y, point.z, tint, (uu + direction) / 3, vv, normal)
        }
        for (let z = 0; z < 4; z++) b.i.push(start, start + 1 + z, start + 1 + ((z + 1) % 4))
      }
    }
    const branches = b.geometry()
    const mat = lam('bough', { map: maps['leaves' + j], side: T.DoubleSide, alphaTest: 0.275 })
    mat.shadowSide = T.DoubleSide
    const bark = lam('bark', { map: maps['bark' + j], side: T.DoubleSide })
    const proxy = treeBatch(j, true, 'copse')
    raw.push({ branches, trunk, bark, mat, proxy })
  }
  if (k !== buf.length) throw Error('Damaged tree geometry')
  return raw
}

export function roadsideTrees(scene, watch) {
  const trees = models(),
    zones = new Map(),
    stands = new Map()
  const makeInstances = () =>
    trees.map((t) => ({
      bark: new Instances(t.trunk, t.bark),
      leaf: new Instances(t.branches, t.mat),
    }))
  let count = 0
  function plant(type, x, y, z, w, h, d, angle, colour, rx, rz) {
    if (type > 2 || h < 2.66 || w < 2.37) return false
    const entry = nearest(x, z)
    if (entry.d > 38 || entry.d < 7.014 + 0.64 * max(w, d) || (entry.d > 23 && h < 4)) return false
    // Use small cells for the detailed clusters and group their distant
    // representations into larger batches. Cache the exact range of
    // instance origins used by the shader for the crossfade.
    const index = floor(entry.s / 41),
      region = floor(index / 5)
    if (!zones.has(index)) zones.set(index, { bounds: new T.Box3(), group: makeInstances() })
    const cell = zones.get(index)
    cell.bounds.expandByPoint(V(x, y, z))
    if (!stands.has(region))
      stands.set(
        region,
        trees.map((t) => new Instances(t.proxy.geo, t.proxy.mat))
      )
    const { bark, leaf } = cell.group[type],
      low = stands.get(region)[type]
    const tint = colour.clone().multiplyScalar(0.985)
    bark.place(x, y, z, w, h, d, angle, C(0xd0c6b7), rx, rz)
    leaf.place(x, y, z, w, h, d, angle, tint, rx, rz)
    low.place(x, y, z, w, h, d, angle, colour, rx, rz)
    count++
    return true
  }
  function finish() {
    for (let cell of zones.values()) {
      cell.near = group(scene)
      cell.near.name = 'Branch meshes'
      for (let { bark, leaf } of cell.group) {
        bark.finish(cell.near)
        leaf.finish(cell.near)
      }
      cell.near.visible = false
      cell.group = null
    }
    for (let stand of stands.values())
      for (let low of stand) {
        const mesh = low.finish(scene, false, true)
        if (mesh) {
          mesh.name = 'Roadside trees'
          watch(mesh)
        }
      }
    stands.clear()
    return count
  }
  function reset() {
    for (let q of zones.values()) q.near.visible = false
  }
  function update(p, lite, compact = false) {
    U.uGroveEye.value.set(p.x, p.y, p.z, compact ? 42 : lite ? 69 : 106)
    const range = U.uGroveEye.value.w + 1.5
    for (let { bounds, near } of zones.values()) near.visible = bounds.distanceToPoint(p) < range
  }
  return { plant, finish, reset, update }
}
