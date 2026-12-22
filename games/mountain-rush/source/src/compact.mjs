import * as T from 'three'
import { V } from './core.mjs'

// Phone-only layout for static surfaces. Positions retain full precision,
// including shared road seams. Tangents and UVs with long repeats are
// never rounded to half floats, as drift there shows up on the tarmac.
export function packSurface(g) {
  const norm = g.getAttribute('normal')
  if (norm?.array instanceof Float32Array && !norm.normalized) {
    const a = norm.array,
      b = new Int8Array(a.length)
    for (let i = 0; i < a.length; i++) b[i] = Math.round(Math.min(1, Math.max(-1, a[i])) * 127)
    g.setAttribute('normal', new T.BufferAttribute(b, norm.itemSize, true))
  }
  for (let key of ['color', 'uv']) {
    const at = g.getAttribute(key)
    if (!(at?.array instanceof Float32Array) || at.normalized || at.isInterleavedBufferAttribute) continue
    let a = at.array,
      lo = 0,
      hi = 0
    for (let i = 0; i < a.length; i++) {
      if (a[i] < lo) lo = a[i]
      if (a[i] > hi) hi = a[i]
    }
    if (lo >= 0 && hi <= 1) {
      const b = key === 'color' ? new Uint8Array(a.length) : new Uint16Array(a.length)
      const limit = key === 'color' ? 255 : 65535
      for (let i = 0; i < b.length; i++) b[i] = Math.round(a[i] * limit)
      g.setAttribute(key, new T.BufferAttribute(b, at.itemSize, true))
    } else if (key === 'color' && hi <= 128 && lo >= -128) {
      const b = new T.Float16BufferAttribute(a.length, at.itemSize)
      for (let i = 0; i < a.length; i++) b.array[i] = T.DataUtils.toHalfFloat(a[i])
      g.setAttribute(key, b)
    }
  }
}

// Drawing every individual leaf a second time under the road is expensive
// on tile GPUs. The reflection pass keeps terrain, roofs, the road
// furniture and nearby tree silhouettes. Each cluster's bounds include
// every instance, so filtering is conservative at the edge of the road.
const limits = {
  ivy: [31, 0, false],
  bark: [42, 0, false],
  bough: [42, 0, false],
  herb: [47, 0, false],
  rockBody: [72, 0, false],
  crag: [287, 0, false],
  terrain: [Infinity, Infinity, true],
  tree: [762, 128, true],
  copse: [433, 181, false],
  garden: [402, 0, false],
  concrete: [252, 86, true],
  steel: [197, 107, true],
  stone: [317, 74, true],
  bank: [237, 89, true],
  terrace: [389, 0, false],
  house: [1256, 423, true],
  window: [1256, 136, false],
  lane: [542, 131, false],
  pennant: [257, 157, false],
  road: [Infinity, Infinity, false],
  sky: [Infinity, Infinity, false],
  default: [225, 104, true],
}
function classification(o) {
  if (o.name === 'Highland canopy') return limits.tree
  if (o.name === 'Upland gardens') return [283, 0, false]
  const kind = o.material.userData.surfaceKind
  if (kind === 'tree' && o.isInstancedMesh && o.geometry.attributes.position.count > 50)
    return [79, 54, false]
  if (o.material.isShaderMaterial || o.isSprite || !o.frustumCulled) return limits.sky
  return limits[kind] || limits.default
}
const crop = new Set(['bark', 'bough', 'ivy', 'herb', 'crag', 'rockBody'])
// Filter dense batches by individual root position. The original instance
// arrays are retained intact for the offline-light pass and higher settings.
function nearestInstances(o, r) {
  const base = o.instanceMatrix,
    colors = o.instanceColor,
    count = o.count
  let smallMatrix, smallColor
  function upload(buffer, n) {
    // Several culls may run before this group next appears. All the edits
    // start at zero, so one range covers every pending update.
    if (!buffer || !n) return
    const end = Math.max(n * buffer.itemSize, buffer.updateRanges[0]?.count || 0)
    buffer.clearUpdateRanges()
    buffer.addUpdateRange(0, end)
    buffer.needsUpdate = true
  }
  const raw = base.array,
    shades = colors?.array
  const reset = () => {
    o.instanceMatrix = base
    o.instanceColor = colors
    o.count = count
  }
  const select = (p) => {
    if (!smallMatrix) {
      smallMatrix = base.clone().setUsage(T.DynamicDrawUsage)
      smallColor = colors?.clone().setUsage(T.DynamicDrawUsage)
    }
    if (o.instanceMatrix !== smallMatrix) {
      o.instanceMatrix = smallMatrix
      o.instanceColor = smallColor || null
    }
    const dst = smallMatrix.array,
      col = smallColor?.array
    let next = 0,
      dirty = false
    for (let j = 0; j < count; j++) {
      const a = j * 16,
        b = next * 16
      let dx = p.x - raw[a + 12],
        dy = p.y - raw[a + 13],
        dz = p.z - raw[a + 14]
      if (dx * dx + dy * dy + dz * dz > r * r) continue
      if (
        dst[b + 12] !== raw[a + 12] ||
        dst[b + 13] !== raw[a + 13] ||
        dst[b + 14] !== raw[a + 14] ||
        next >= o.count
      ) {
        for (let k = 0; k < 16; k++) dst[b + k] = raw[a + k]
        if (col) for (let k = 0; k < 3; k++) col[next * 3 + k] = shades[j * 3 + k]
        dirty = true
      }
      next++
    }
    if (dirty) {
      upload(smallMatrix, next)
      upload(smallColor, next)
    }
    o.count = next
  }
  return { select, reset }
}

export class CompactScene {
  constructor(scene, phone = false, world = null) {
    const packed = new Set()
    this.scene = scene
    this.objects = []
    this.primaryOnly = []
    this.prev = V(0, -1e5, 0)
    scene.updateMatrixWorld(true)
    scene.traverse((o) => {
      if (!o.isMesh || !o.geometry?.attributes.position || !o.frustumCulled || o.material.isShaderMaterial)
        return
      if (phone && o.geometry.attributes.position.count >= 100 && !packed.has(o.geometry)) {
        packSurface(o.geometry)
        packed.add(o.geometry)
      }
      const [distance, reflected, shade] = classification(o)
      const holder = o.isInstancedMesh ? o : o.geometry
      if (!holder.boundingBox) holder.computeBoundingBox()
      if (!holder.boundingSphere) holder.computeBoundingSphere()
      const bounds = holder.boundingBox.clone().applyMatrix4(o.matrixWorld)
      const kind = o.material.userData.surfaceKind
      const roots = o.isInstancedMesh && crop.has(kind) && o.count > 1 ? nearestInstances(o, distance) : null
      this.objects.push({
        o,
        bounds,
        distance,
        reflected,
        shade,
        roots,
        mask: o.layers.mask,
        cast: o.castShadow,
        on: true,
        wet: true,
      })
    })
    this.views = world?.bindMobile(this.objects)
    this.active = false
  }
  reset() {
    if (!this.active) return
    this.views?.reset()
    for (let { o, cast, roots, mask } of this.objects) {
      roots?.reset()
      o.castShadow = cast
      o.layers.mask = mask
    }
    this.active = false
    this.primaryOnly.length = 0
    this.prev.y = -1e5
  }
  update(p, enable) {
    if (!enable) {
      this.reset()
      return
    }
    if (this.prev.distanceToSquared(p) < 4) return
    this.active = true
    this.prev.copy(p)
    this.primaryOnly.length = 0
    for (let q of this.objects) {
      const { o, bounds, distance, reflected, shade, roots, cast, mask } = q
      const d = bounds.distanceToPoint(p)
      if (roots && d <= distance) roots.select(p)
      q.on = d <= distance && (!o.isInstancedMesh || o.count > 0)
      q.wet = q.on && reflected > 0 && d < reflected
      if (q.on && !q.wet) this.primaryOnly.push(q)
      o.castShadow = cast && shade && d < 140
      o.layers.mask = q.on ? mask : 0
    }
    this.views?.update()
  }
  secondary(wet) {
    if (!this.active) return
    this.views?.secondary(wet)
    for (let q of this.primaryOnly) q.o.layers.mask = wet ? 0 : q.mask
  }
}
