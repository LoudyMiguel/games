import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {
  V,
  C,
  PI,
  TAU,
  clamp,
  mix,
  smooth,
  noise,
  rng,
  abs,
  pow,
  sin,
  cos,
  exp,
  min,
  max,
  floor,
  round,
  sqrt,
  obj,
  group,
  meshGeometry,
  Batch,
  Instances,
  texture,
  box,
} from './core.mjs'
import { movingRim } from './rims.mjs'
import { air, U } from './light.mjs'
import { route, at, road } from './track.mjs'
export const paints = [
  ['Solar flare', '#ff520e'],
  ['Pearl', '#e8f2fa'],
  ['Jade', '#00b592'],
  ['Velocity', '#beeb14'],
  ['Cobalt', '#3361fc'],
  ['Crimson', '#d31438'],
  ['Violet', '#ad4eff'],
  ['Carbon', '#212635'],
]
import { Coach, install } from './coach.mjs'
import { distanceCar } from './distanceCar.mjs'
import { Shape, shell, axleZ, sides, dims } from './bodywork.mjs'
import { glasshouse } from './glasshouse.mjs'
import { nose } from './fascia.mjs'
import { stern, lampPoint, pipePoint } from './stern.mjs'
import { liveryMap } from './livery.mjs'
import { exhaust } from './exhaust.mjs'
import { runningGear } from './runningGear.mjs'
import { finishes, solid, numberPlate } from './finishes.mjs'

function rounded(g, m, x, y, z, w, h, d, r = 0.02) {
  return obj(g, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z)
}
function cylinder(g, m, a, b, r, r2 = r, n = 12) {
  let v = b.clone().sub(a),
    p = a.clone().lerp(b, 0.5)
  let o = obj(g, new T.CylinderGeometry(r2, r, v.length(), n), m, p.x, p.y, p.z)
  o.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize())
  return o
}
function path(g, m, pts, r = 0.01, n = 5) {
  let vs = pts.map((v) => V(...v)),
    s = new T.CatmullRomCurve3(vs)
  return obj(g, new T.TubeGeometry(s, (pts.length - 1) * n, r, 6, false), m)
}
function grid(g, m, rows, flip = false) {
  let p = [],
    idx = [],
    uv = [],
    l = rows[0].length
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < l; i++) {
      let a = p.length / 3
      p.push(...rows[j][i])
      uv.push(i / (l - 1), j / (rows.length - 1))
      if (i && j) {
        if (flip) idx.push(a - l - 1, a - 1, a, a - l - 1, a, a - l)
        else idx.push(a - l - 1, a - l, a, a - l - 1, a, a - 1)
      }
    }
  return obj(g, meshGeometry(p, idx, null, uv), m)
}
function panel(g, m, pts) {
  let p = pts.flat(),
    i = []
  for (let j = 2; j < pts.length; j++) i.push(0, j - 1, j)
  return obj(g, meshGeometry(p, i), m)
}
function collapse(g) {
  g.updateMatrixWorld(true)
  let entries = new Map(),
    inv = g.matrixWorld.clone().invert()
  for (let o of [...g.children]) {
    if (!o.isMesh) continue
    let geo = o.geometry.clone()
    geo.applyMatrix4(inv.clone().multiply(o.matrixWorld))
    if (!geo.attributes.uv)
      geo.setAttribute('uv', new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2))
    if (!entries.has(o.material)) entries.set(o.material, [])
    entries.get(o.material).push(geo.index ? geo.toNonIndexed() : geo)
    g.remove(o)
  }
  for (let [m, gs] of entries) obj(g, mergeGeometries(gs), m)
}
export { rounded, cylinder, path, grid, panel, collapse, dims }

const prototypes = new Map()
const casters = new Set(['paint', 'carbon', 'glass', 'black', 'rubber', 'satin'])
export function coachwork(t) {
  if (!prototypes.has(t)) {
    const c = new Coach(),
      h = new Shape(t)
    shell(c, h)
    glasshouse(c, h)
    nose(c, h)
    stern(c, h)
    prototypes.set(t, { skin: c.build(), distance: distanceCar(h), ...runningGear(t) })
  }
  return prototypes.get(t)
}
export class Car {
  constructor(scene, index = 0, hero = false, phantom = false, id = 0, design = [0, 1, 2, 1, 0, 2][id]) {
    this.g = group(scene)
    this.g.rotation.order = 'YXZ'
    this.id = id
    this.hero = hero
    this.phantom = phantom
    this.paint = air(
      new T.MeshPhysicalMaterial({
        color: paints[index][1],
        metalness: 0.344,
        roughness: 0.208,
        clearcoat: 1,
        clearcoatRoughness: 0.083,
        envMapIntensity: 0.412,
        side: T.DoubleSide,
      }),
      'paint'
    )
    const bars = { value: id === 2 || id === 5 ? 1 : 0 }
    this.paint.userData.finish = { uVinyl: { value: null }, uTeam: { value: 0 }, uStriped: bars }
    this.stripes = {
      get visible() {
        return !!bars.value
      },
      set visible(on) {
        bars.value = on ? 1 : 0
      },
    }
    this.kit = [1, 2, 0, 1, 2, 1][id]
    this.light = solid(0xff1704)
    this.stop = solid(0xff1704)
    this.rim = movingRim()
    this.parts = new Map()
    if (!phantom) this.plate = numberPlate(id)
    else
      this.ghostMat = air(
        new T.MeshBasicMaterial({
          color: 0x54ffe2,
          transparent: true,
          opacity: 0.26,
          depthWrite: false,
          side: T.DoubleSide,
          forceSinglePass: true,
        })
      )
    this.choose(design)
  }
  build(t, rim) {
    const { skin, distance } = coachwork(t),
      { wheel, spokes, caliper, blur } = coachwork(rim)
    let finish = finishes(t),
      m = {
        ...finish,
        paint: this.paint,
        tail: this.light,
        stop: this.stop,
        plate: this.plate,
        swept: this.rim,
      }
    if (this.phantom) for (let key of Object.keys(m)) m[key] = this.ghostMat
    const root = group(),
      body = group(root),
      wheels = [],
      halos = [],
      burn = []
    install(
      body,
      skin,
      m,
      this.phantom ? null : casters,
      this.phantom ? (k) => k === 'paint' || k === 'glass' || k === 'carbon' : null
    )
    for (let side of sides)
      for (let i = 0; i < 2; i++) {
        let hub = group(root, side * (i ? 0.928 : 0.877), 0.365, axleZ[i])
        hub.rotation.y = side > 0 ? 0 : PI
        let wh = group(hub),
          sp = group(wh)
        if (!this.phantom) {
          let carrier = group(hub)
          carrier.rotation.x = (side === 1 ? 0 : PI) + (i === 0 ? 0 : PI)
          install(carrier, caliper, m)
          install(sp, spokes, m)
        }
        install(
          wh,
          wheel,
          m,
          this.phantom ? null : casters,
          this.phantom ? (k) => k === 'rubber' || k === 'alloy' : null
        )
        let swept = install(wh, blur, m)[0]
        swept.visible = false
        wheels.push({ side, i, hub, wh, swept, spokes: sp })
      }
    if (!this.phantom)
      for (let x of sides)
        for (let i = 0; i < 2; i++) {
          const sprite = new T.Sprite(
            new T.SpriteMaterial({
              map: finish.glow,
              color: i ? 0xff8c3d : 0xff1503,
              transparent: true,
              blending: T.AdditiveBlending,
              opacity: 0.4,
              depthWrite: false,
            })
          )
          sprite.position.set(...(i ? pipePoint(t, x) : lampPoint(t, x)))
          sprite.position.z += i ? 0.139 : 0.084
          sprite.scale.set(i ? 0.61 : 0.934, i ? 0.524 : 0.316, 1)
          body.add(sprite)
          if (i) {
            burn.push(sprite)
            sprite.visible = false
          } else halos.push(sprite)
        }
    const jets = this.phantom ? null : exhaust(t)
    if (jets) body.add(jets)
    const proxy = group()
    if (!this.phantom) install(proxy, distance, m, casters)
    proxy.visible = false
    return { root, body, wheels, halos, burn, proxy, jets }
  }
  choose(t, rim = t) {
    const key = t * 3 + rim
    if (this.model === t && this.wheelDesign === rim) return
    if (!this.parts.has(key)) this.parts.set(key, this.build(t, rim))
    if (this.root) this.g.remove(this.root, this.proxy)
    this.model = t
    this.wheelDesign = rim
    Object.assign(this, this.parts.get(key))
    this.g.add(this.root, this.proxy)
    this.root.visible = true
    this.proxy.visible = false
    this.rim.uniforms.design.value = rim
    this.livery(this.kit)
    this.signals(false, false, 0, 0)
  }
  detail(eye, projection, lightweight, mirror = false) {
    if (this.phantom || !this.g.visible) return
    const d2 = this.g.position.distanceToSquared(eye)
    // Compare the height of the body on the output surface rather than
    // a fixed world distance, so a long-lens replay retains its detail.
    // Keep full wheel, decal and lamp detail through passes. A little
    // hysteresis prevents a change in scale every frame at the boundary.
    const field = mirror ? (this.hero ? 86 : 218) : this.hero ? 49 : lightweight ? 76 : 61
    const near = mirror ? (this.hero ? 8 : 5.8) : this.hero ? 12 : lightweight ? 12.6 : 14.5
    const threshold = Math.max(near, projection / field)
    const reach = threshold * (mirror ? 1 : this.far ? 1 : 1.13)
    const smaller = d2 > reach * reach
    if (!mirror) this.far = smaller
    this.root.visible = !smaller
    this.proxy.visible = smaller
    if (smaller) {
      this.proxy.quaternion.copy(this.body.quaternion)
      this.proxy.position.copy(this.body.position)
    }
  }
  livery(kit) {
    if (this.phantom) return
    this.kit = kit
    const paint = this.paint.userData.finish
    paint.uVinyl.value = kit ? liveryMap(this.id, this.model, kit) : null
    paint.uTeam.value = kit ? 1 : 0
  }
  signals(brake, boost, seconds, speed) {
    if (!this.phantom) {
      this.light.color.setRGB(brake ? 6.9 : 2.57, brake ? 0.086 : 0.021, 0.008)
      this.stop.color.setRGB(brake ? 6.37 : 0.186, brake ? 0.063 : 0.004, 0.003)
      for (let h of this.halos) h.material.opacity = brake ? 0.741 : 0.268
      this.jets.visible = !!boost
      this.jets.material.uniforms.seconds.value = seconds + this.id * 3.712
      for (let h of this.burn) {
        h.visible = !!boost
        h.material.color.setRGB(0.181, 0.36, 1.06)
        h.material.opacity = 0.441 + 0.213 * sin(seconds * 52.5) + 0.116 * sin(seconds * 19.1)
      }
    }
    this.rim.uniforms.omega.value = speed / 0.371
    for (let { swept, spokes } of this.wheels) {
      swept.visible = !this.phantom && speed > 8.7
      spokes.visible = !swept.visible
    }
  }
  pose(
    p,
    yaw = 0,
    lean = 0,
    pitch = 0,
    steer = 0,
    spin = 0,
    brake = false,
    boost = false,
    seconds = 0,
    patches = null,
    speed = 0
  ) {
    this.g.position.set(p.x, p.y, p.z)
    // A slip angle rotates about the surface normal, including on cambered
    // hairpins. Fit the chassis to four measured contact heights.
    let up = V(-p.rx * p.bank - p.rz * p.grade, 1, -p.rz * p.bank + p.rx * p.grade).normalize()
    let points = patches?.map((w) => {
      const a = road(w.s, w.x)
      return V(a.x, a.y, a.z)
    })
    if (points) {
      let right = points[2].clone().sub(points[0]).add(points[3]).sub(points[1])
      let forward = points[0].clone().sub(points[1]).add(points[2]).sub(points[3])
      up.crossVectors(right, forward).normalize()
    }
    const back = V(-sin(p.yaw + yaw), 0, cos(p.yaw + yaw))
    back.y = -(up.z * back.z + up.x * back.x) / up.y
    back.normalize()
    const right = V().crossVectors(up, back).normalize()
    this.g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right, up, back))
    this.body.position.y = (sin(seconds * 27.2) * 0.003 + sin(seconds * 15.9) * 0.006) * smooth(3, 44, speed)
    this.body.rotation.z = lean
    this.body.rotation.x = pitch
    this.signals(brake, boost, seconds, speed)
    for (let [j, { i, hub, side, wh }] of this.wheels.entries()) {
      let dz = points ? up.dot(points[j].sub(this.g.position)) : 0
      hub.position.y = 0.365 + clamp(dz, -0.047, 0.047)
      if (!i) hub.rotation.y = (side === 1 ? 0 : PI) - steer * 0.32
      wh.rotation.x = -spin * side
    }
  }
}
export class Reflection {
  constructor(renderer, scene) {
    this.r = renderer
    this.scene = scene
    this.rt = new T.WebGLCubeRenderTarget(256, {
      type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.cam = new T.CubeCamera(0.2, 6100, this.rt)
    this.local = new T.WebGLCubeRenderTarget(256, {
      type: this.rt.texture.type,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.local.texture.name = 'Clear coat local radiance'
    this.probe = new T.CubeCamera(0.22, 6220, this.local)
    this.prev = V(0, -1e6, 0)
    this.face = 0
    this.frame = 0
  }
  update(p) {
    let scene = this.scene,
      r = this.r,
      old = r.shadowMap.autoUpdate
    r.shadowMap.autoUpdate = false
    scene.environment = null
    this.cam.position.copy(p)
    this.cam.update(r, scene)
    scene.environment = this.rt.texture
    r.shadowMap.autoUpdate = old
    this.prev.y = -1e6
  }
  capture(car, sky, quality) {
    // About one face per 0.5 to 1 m of travel. A cut refreshes all six.
    let p = car.g.position.clone()
    p.y += 1.19
    const dist = this.prev.distanceTo(p),
      jump = dist > 9
    if (dist < 0.06 || (!jump && quality === 1 && ++this.frame % 3 !== 0)) return
    let scene = this.scene,
      r = this.r,
      old = r.shadowMap.autoUpdate,
      was = car.g.visible
    let origin = sky.position.clone(),
      target = r.getRenderTarget(),
      wet = U.uMirrorActive.value
    r.shadowMap.autoUpdate = false
    car.g.visible = false
    sky.position.copy(p)
    U.uMirrorActive.value = 0
    U.uCapture.value = 1
    U.uStreetCube.value = null
    this.probe.position.copy(p)
    const cube = this.local.texture,
      mipmaps = cube.generateMipmaps
    try {
      if (jump) this.probe.update(r, scene)
      else {
        this.probe.updateMatrixWorld()
        const count = quality === 3 ? 2 : 1
        for (let i = 0; i < count; i++) {
          let k = this.face
          this.face = (this.face + 1) % 6
          // The whole cube is filtered after the last updated face.
          cube.generateMipmaps = mipmaps && i === count - 1
          r.setRenderTarget(this.local, k)
          r.render(scene, this.probe.children[k])
        }
      }
      this.prev.copy(p)
    } finally {
      cube.generateMipmaps = mipmaps
      r.setRenderTarget(target)
      sky.position.copy(origin)
      car.g.visible = was
      r.shadowMap.autoUpdate = old
      U.uMirrorActive.value = wet
      U.uCapture.value = 0
      U.uStreetCube.value = this.local.texture
    }
  }
}
