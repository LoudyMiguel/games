import * as T from 'three'
import {
  V,
  C,
  clamp,
  mix,
  smooth,
  sin,
  cos,
  PI,
  TAU,
  abs,
  min,
  max,
  rng,
  noise,
  obj,
  group,
  texture,
  box,
} from './core.mjs'
import { rounded, cylinder, path, grid, panel, collapse } from './auto.mjs'
import { Shape, models } from './bodywork.mjs'
import { Coach, steps, install } from './coach.mjs'
import { bonnet } from './fascia.mjs'
import { finishes } from './finishes.mjs'
import { Wipers } from './wipers.mjs'
import { Driver } from './driver.mjs'
import { Cluster } from './cluster.mjs'
import { U, air } from './light.mjs'
const DRIVER = -0.344
function plastic(color, r = 0.52, m = 0.12, power = 0.27) {
  return new T.MeshStandardMaterial({
    color,
    roughness: r,
    metalness: m,
    envMapIntensity: power,
    side: T.DoubleSide,
  })
}
function suede(color, tile = 3.4) {
  const m = plastic(color, 0.81, 0.09)
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U)
    sh.vertexShader =
      'varying vec3 localTex;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalTex=position;')
    sh.fragmentShader =
      'uniform sampler2D uNoise;varying vec3 localTex;\n' +
      sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
   vec2 uvL=vec2(localTex.x+localTex.z*.56,localTex.y+localTex.z);
   vec4 grain=texture2D(uNoise,uvL*${tile.toFixed(2)});
   vec4 scuff=texture2D(uNoise,uvL*.39);
   diffuseColor.rgb*=(.54+grain.g*.45+grain.b*.31+scuff.r*.37);
  `
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
   normal=normalize(normal+vec3(grain.ba-.5,scuff.g-.5)*.16);
  `
        )
  }
  m.customProgramCacheKey = () => String(tile) + 'suede'
  return m
}
const ring = (g, mat, x, y, z, r, w) => obj(g, new T.TorusGeometry(r, w, 10, 72), mat, x, y, z)
const lens = (g, m, x, y, z, r, h = 0.012) => cylinder(g, m, V(x, y, z), V(x, y, z + h), r, r, 48)
function vent(g, m, x, y, z, size) {
  let { black, silver, metal, red } = m
  lens(g, black, x, y, z, size)
  ring(g, silver, x, y, z + 0.015, size * 0.93, 0.0037)
  ring(g, metal, x, y, z + 0.013, size * 0.74, 0.007)
  ring(g, red, x, y, z + 0.016, size * 0.84, 0.0011)
  for (let j = -3; j < 4; j++) {
    let k = j * size * 0.185,
      w = 2 * Math.sqrt(size * size * 0.52 - k * k)
    rounded(g, metal, x, y + k, z + 0.018, w, 0.005, 0.012, 0.0018).rotation.x = -0.34
  }
  rounded(g, black, x, y, z + 0.02, 0.027, 0.013, 0.016, 0.003)
  rounded(g, silver, x, y, z + 0.029, 0.025, 0.004, 0.003, 0.001)
}
function wheel(g, m) {
  let { leather, black, metal, silver, red, trim } = m
  let hub = group(g, DRIVER, 0.749, -0.298)
  hub.rotation.x = -0.29
  const r = 0.179
  ring(hub, leather, 0, 0, 0, r, 0.02)
  ring(hub, black, 0, 0, 0.012, r - 0.014, 0.0024)
  ring(hub, trim, 0, 0, 0.015, r - 0.012, 0.0009)
  // Hand-stitched rim with a marker at twelve o'clock.
  for (let i = 0; i < 84; i++) {
    const a = (i * TAU) / 84
    let p = (t, k) => V(sin(t) * (r - k), cos(t) * (r - k), 0.016)
    cylinder(hub, trim, p(a, 0.012), p(a + 0.036, 0.0092), 0.00081, 0.00079, 3)
  }
  for (let side of [-1, 1]) {
    let a = side
    rounded(hub, black, a * 0.151, 0.009, 0, 0.041, 0.114, 0.034, 0.017).rotation.z = -side * 0.08
    path(
      hub,
      leather,
      [
        [a * 0.142, 0.029, 0.005],
        [a * 0.146, 0.069, 0.009],
        [a * 0.156, 0.087, 0.005],
      ],
      0.013
    )
    path(
      hub,
      silver,
      [
        [a * 0.044, 0.014, 0],
        [a * 0.124, 0.005, 0.003],
        [a * 0.147, 0.011, 0],
      ],
      0.004
    )
    rounded(hub, metal, a * 0.103, -0.025, 0.006, 0.111, 0.059, 0.017, 0.015).rotation.z = -a * 0.168
    for (let i = -1; i <= 1; i++)
      rounded(hub, black, a * 0.103, i * 0.012 - 0.026, 0.016, 0.036, 0.009, 0.006, 0.002)
    rounded(hub, red, a * 0.125, -0.039, 0.017, 0.009, 0.02, 0.004, 0.002)
    path(
      hub,
      metal,
      [
        [a * 0.039, -0.026, 0.001],
        [a * 0.028, -0.105, 0.009],
        [a * 0.018, -0.169, 0.006],
      ],
      0.019
    )
    path(
      hub,
      silver,
      [
        [a * 0.018, -0.062, 0.018],
        [a * 0.009, -0.09, 0.018],
        [a * 0.009, -0.163, 0.015],
      ],
      0.002
    )
    rounded(hub, metal, a * 0.138, 0.011, -0.067, 0.035, 0.159, 0.018, 0.005).rotation.z = -a * 0.12
    rounded(hub, silver, a * 0.138, 0.077, -0.059, 0.023, 0.003, 0.003, 0.001)
  }
  let band = obj(hub, new T.TorusGeometry(r, 0.02055, 14, 14, 0.119), trim)
  band.rotation.z = PI * 0.5 - 0.0595
  rounded(hub, leather, 0, -0.009, 0.002, 0.16, 0.118, 0.047, 0.022)
  lens(hub, black, 0, -0.009, 0.018, 0.049, 0.008)
  ring(hub, silver, 0, -0.009, 0.027, 0.047, 0.0018)
  let badge = (m.badge = new T.MeshBasicMaterial({ transparent: true, depthWrite: false }))
  obj(hub, new T.PlaneGeometry(0.074, 0.02), badge, 0, -0.01, 0.027)
  collapse(hub)
  return hub
}
function fascia(g, m, cluster) {
  let { leather, black, metal, silver, red, trim } = m
  rounded(g, leather, 0, 0.565, -0.733, 1.8, 0.496, 0.69, 0.103)
  rounded(g, black, 0, 0.673, -0.486, 1.75, 0.094, 0.249, 0.047)
  // Bonnet over the instrument pod, seam beading, and the vent strip.
  let top = [],
    lip = [],
    thread = []
  for (let i = 0; i <= 80; i++) {
    let x = (i / 40 - 1) * 0.879,
      d = Math.abs(x - DRIVER),
      hood = 1 - smooth(0.185, 0.303, d)
    let z = -0.478 + 0.049 * hood - 0.08 * x * x + 0.049 * x,
      y = 0.81 + 0.12 * hood - 0.04 * x * x
    top.push([
      [x, 0.68, z - 0.01],
      [x, y - 0.029, z + 0.021],
      [x, y - 0.003, z],
      [x, y + 0.006, z - 0.063],
      [x, y - 0.007, z - 0.136],
      [x, 0.822, -0.921],
      [x, 0.82, -1.12],
    ])
    lip.push([x, y - 0.028, z + 0.023])
    thread.push([x, y - 0.012, z + 0.014])
  }
  grid(g, leather, top)
  path(g, metal, lip, 0.0048, 1)
  path(g, trim, thread, 0.0014, 1)
  rounded(g, black, DRIVER, 0.828, -0.425, 0.411, 0.179, 0.082, 0.034)
  rounded(g, metal, DRIVER, 0.825, -0.381, 0.358, 0.142, 0.016, 0.009)
  rounded(g, black, DRIVER, 0.826, -0.371, 0.353, 0.135, 0.015, 0.008)
  obj(
    g,
    new T.PlaneGeometry(0.338, 0.122),
    new T.MeshBasicMaterial({ map: cluster.tex }),
    DRIVER,
    0.826,
    -0.362
  )
  for (let i = -8; i < 9; i++)
    rounded(g, metal, DRIVER + 0.018 * i, 0.905, -0.383, 0.013, 0.004, 0.012, 0.001)
  path(
    g,
    metal,
    [
      [-0.881, 0.693, -0.342],
      [-0.66, 0.695, -0.332],
      [-0.304, 0.693, -0.326],
      [0.31, 0.689, -0.346],
      [0.837, 0.709, -0.412],
    ],
    0.029
  )
  path(
    g,
    silver,
    [
      [-0.881, 0.696, -0.311],
      [-0.66, 0.698, -0.301],
      [-0.304, 0.697, -0.295],
      [0.31, 0.693, -0.315],
      [0.837, 0.712, -0.381],
    ],
    0.0031
  )
  path(
    g,
    red,
    [
      [-0.87, 0.709, -0.316],
      [-0.66, 0.711, -0.306],
      [-0.304, 0.71, -0.299],
      [0.31, 0.706, -0.319],
      [0.837, 0.725, -0.386],
    ],
    0.0019
  )
  for (let x of [-0.7, -0.021, 0.13, 0.672]) vent(g, m, x, 0.755, -0.38, 0.063)
  rounded(g, black, 0.055, 0.621, -0.33, 0.275, 0.108, 0.113, 0.016)
  let emblem = texture(1024, 228, (ctx, w, h) => {
    ctx.fillStyle = '#09191c'
    ctx.fillRect(0, 0, w, h)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#fbffff'
    ctx.font = 'italic 800 116px Barlow'
    ctx.fillText('S A Q R', 61, 117)
    ctx.fillStyle = '#d5ff31'
    ctx.fillText('G T', 425, 117)
    ctx.fillStyle = '#93ffe1'
    ctx.font = '600 36px Outfit'
    ctx.fillText('F A Y F A    /    S A U D I   A R A B I A', 68, 184)
    ctx.textAlign = 'center'
    ctx.font = '700 89px Cairo'
    ctx.fillText('فيفاء', 835, 132)
  })
  obj(g, new T.PlaneGeometry(0.246, 0.056), new T.MeshBasicMaterial({ map: emblem }), 0.055, 0.636, -0.271)
  for (let x of [-0.1, 0.21]) {
    lens(g, black, x, 0.603, -0.302, 0.03, 0.05)
    ring(g, silver, x, 0.603, -0.252, 0.028, 0.0028)
  }
}
function canopy(g, m, paint, mirror) {
  let { leather, black, metal, silver, red, trim } = m
  // Exterior hood, seals, side windows and A-pillars.
  for (let side of [-1, 1]) {
    let s = side
    let pillar = [
      [s * 0.825, 0.784, -1.08],
      [s * 0.797, 0.942, -0.887],
      [s * 0.759, 1.14, -0.598],
      [s * 0.694, 1.351, -0.263],
      [s * 0.673, 1.394, 0.124],
    ]
    path(g, black, pillar, 0.041)
    path(
      g,
      leather,
      pillar.map(([x, y, z]) => [x * 0.975, y + 0.004, z + 0.022]),
      0.033
    )
    path(
      g,
      metal,
      pillar.map(([x, y, z]) => [x * 0.952, y + 0.016, z + 0.004]),
      0.021
    )
    path(
      g,
      black,
      [
        [s * 0.81, 0.8, -1.08],
        [s * 0.845, 0.835, -0.109],
        [s * 0.86, 0.87, 0.37],
      ],
      0.053
    )
    rounded(g, leather, s * 0.834, 0.543, -0.262, 0.18, 0.562, 1.42, 0.056)
    rounded(g, black, s * 0.83, 0.862, -0.776, 0.129, 0.087, 0.235, 0.039).rotation.x = 0.52
    cylinder(g, metal, V(s * 0.813, 0.865, -0.792), V(s * 1.085, 0.942, -0.722), 0.031, 0.022)
    rounded(g, paint, s * 1.087, 0.94, -0.739, 0.295, 0.139, 0.195, 0.049).rotation.y = -s * 0.24
    rounded(g, black, s * 1.087, 0.94, -0.669, 0.279, 0.12, 0.085, 0.038).rotation.y = -s * 0.24
    let wing = new T.PlaneGeometry(0.244, 0.091)
    let uv = wing.getAttribute('uv')
    for (let i = 0; i < 4; i++) {
      let x = uv.getX(i),
        y = uv.getY(i)
      uv.setXY(i, (s < 0 ? 0.993 : 0.428) - x * 0.391, 0.23 + y * 0.58)
    }
    const glass = new T.ShaderMaterial({
      uniforms: { rear: { value: mirror }, drops: U.uDrops },
      vertexShader:
        'varying vec2 u;varying vec2 v;void main(){u=uv;v=vec2((uv.x-(uv.x<.5?.2325:.7975))*.624,(uv.y-.52)*.157);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: `varying vec2 u;varying vec2 v;
    uniform sampler2D rear;uniform sampler2D drops;
    void main(){
      vec4 film=texture2D(drops,v*1.73);
      vec2 q=max(abs(v)-vec2(.109,.033),0.);
      if(length(q)>.012)discard;
      vec3 color=texture2D(rear,u+.05*(film.rg-.5)).rgb;
      gl_FragColor=vec4(color*vec3(.59,.68,.74)*(1.-.65*film.a)+vec3(.024,.027,.035),1.);
    }`,
    })
    obj(g, wing, glass, s * 1.087, 0.94, -0.612).rotation.y = -s * 0.24
  }
  path(
    g,
    black,
    [
      [-0.81, 0.854, -1.033],
      [0, 0.842, -1.123],
      [0.81, 0.854, -1.033],
    ],
    0.027
  )
  path(
    g,
    black,
    [
      [-0.694, 1.382, -0.321],
      [0, 1.435, -0.391],
      [0.694, 1.382, -0.321],
    ],
    0.059
  )
  rounded(g, leather, 0, 1.482, 0.038, 1.426, 0.216, 0.814, 0.074)

  let mirrorBody = group(g, 0.034, 1.295, -0.468)
  mirrorBody.rotation.y = -0.27
  rounded(g, black, 0.03, 1.399, -0.505, 0.037, 0.185, 0.05, 0.011).rotation.x = -0.205
  rounded(mirrorBody, black, 0, 0, 0, 0.309, 0.094, 0.047, 0.01)
  rounded(mirrorBody, metal, 0, 0, 0.021, 0.296, 0.082, 0.014, 0.007)
  rounded(mirrorBody, black, 0, -0.044, 0.011, 0.065, 0.024, 0.035, 0.006)
  let plane = new T.PlaneGeometry(0.285, 0.071)
  let uv = plane.getAttribute('uv')
  for (let i = 0; i < 4; i++) uv.setXY(i, 0.869 - 0.738 * uv.getX(i), 0.13 + 0.738 * uv.getY(i))
  obj(mirrorBody, plane, new T.MeshBasicMaterial({ map: mirror, color: 0xc1cbd7 }), 0, 0, 0.03)
  collapse(mirrorBody)
}
export class Cockpit {
  constructor(scene, car, renderer) {
    this.scene = scene
    this.r = renderer
    this.cluster = new Cluster()
    this.rt = new T.WebGLRenderTarget(640, 160, {
      type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
    })
    this.rt.texture.name = 'Interior rear view'
    this.mirrorCam = new T.PerspectiveCamera(27, 4, 0.25, 6360)
    let g = (this.g = group(scene))
    let m = {
      leather: suede(0x26292e, 2.4),
      metal: plastic(0x383b42, 0.35, 0.71),
      black: plastic(0x0b0d12),
      silver: plastic(0x9d9ea4, 0.19, 0.72, 0.65),
      red: plastic(0x9e2314, 0.43, 0.2),
      trim: plastic(0xe06133, 0.28, 0.26, 0.17),
      glass: air(plastic(0x718594, 0.16, 0.72, 0.6), 'windscreen'),
    }
    this.materials = m
    this.bonnets = new Map()
    this.wipers = new Wipers(g, DRIVER, m)
    this.steer = wheel(g, m)
    fascia(g, m, this.cluster)
    canopy(g, m, car.paint, this.rt.texture)
    this.driver = new Driver(g, this.steer, {
      fabric: suede(0x383c43, 8.86),
      knit: suede(0x222830, 12.7),
      hide: plastic(0x15191d, 0.48, 0.14, 0.23),
      grip: suede(0x565d60, 9.6),
      signal: suede(0xed5022, 12.53),
      piping: suede(0xe0e3df, 7.85),
    })
    collapse(g)
    // The cockpit is only for the player's eye, never any reflective pass.
    g.traverse((o) => {
      if (o.isMesh) {
        o.layers.set(1)
        o.castShadow = false
        o.receiveShadow = true
      }
    })
    this.select(car)
    g.visible = false
    this.lastDraw = -1e3
  }
  select(car) {
    // Use the exterior surface and vents in the driver's view. This pass
    // is isolated on the cabin layer and does not appear in the mirrors.
    if (this.model !== car.model) {
      this.model = car.model
      const t = car.model,
        material = finishes(t)
      if (this.hood) this.g.remove(this.hood)
      if (!this.bonnets.has(t)) {
        const c = new Coach(),
          h = new Shape(t),
          root = group()
        c.patch(
          'paint',
          h.rows
            .filter((z) => z < -0.948)
            .map((z) => {
              let d = h.d(z)
              return steps(48, (u) => h.deck(sin((u - 0.5) * PI), z, d))
            }),
          true
        )
        bonnet(c, h)
        for (let o of install(root, c.build(), { ...material, paint: car.paint })) o.layers.set(1)
        this.bonnets.set(t, root)
      }
      this.hood = this.bonnets.get(t)
      this.g.add(this.hood)
      this.materials.badge.map = material.brand.map
      this.materials.badge.needsUpdate = true
      this.cluster.model = models[t].toUpperCase()
      this.cluster.last = -1e4
    }
    this.materials.trim.color.copy(car.paint.color).multiplyScalar(0.62)
  }
  pose(cam, r, car, t, noise, portrait, zoom, lead) {
    let c = r.you
    let g = this.g
    g.visible = true
    g.position.copy(car.g.position)
    g.quaternion.copy(car.g.quaternion)
    g.rotateX(c.nod * 0.58)
    g.rotateZ(c.lean * 0.69)
    let look = clamp(0.32 * c.angle - lead * 0.59, -0.198, 0.198)
    let eye = V(DRIVER - c.lean * 0.41, 1.174 + noise * 0.62, 0.176 + 0.39 * c.nod)
    cam.position.copy(eye.applyQuaternion(g.quaternion)).add(g.position)
    cam.quaternion.copy(g.quaternion)
    cam.rotateY(look)
    cam.rotateX(-0.092 - c.nod * 0.56)
    cam.rotateZ(-c.lean * 0.42)
    U.uSeat.value = 1
    let pitch = 0.092 + c.nod * 0.56
    U.uSeatLook.value.set(cos(pitch), sin(pitch), -look)
    U.uGlassOrigin.value.set(-c.lean * 0.41, noise * 0.62, 0.39 * c.nod)
    U.uGlassRay.value.setFromMatrix4(
      new T.Matrix4().makeRotationFromQuaternion(g.quaternion.clone().invert().multiply(cam.quaternion))
    )
    cam.fov = (portrait ? 90 : 68.5) + smooth(26, 61, c.v) * 2.7 + zoom * 3.8
    this.steer.rotation.order = 'XYZ'
    this.steer.rotation.z = clamp(-0.755 * c.steer + c.slip * c.angle * 0.82, -0.768, 0.768)
    this.driver.pose()
    this.cluster.tick(c, r, t, t !== this.lastDraw && Math.abs(t - this.lastDraw) > 0.24)
  }
  renderBehind(car, sky, t, lite) {
    if (!this.g.visible) return
    if (lite && Math.abs(t - this.lastDraw) < 0.052) return
    let r = this.r,
      cam = this.mirrorCam,
      shadow = r.shadowMap.autoUpdate,
      prev = r.getRenderTarget(),
      active = U.uMirrorActive.value
    let old = sky.position.clone()
    this.lastDraw = t
    cam.position.set(0, 1.235, 1.26).applyQuaternion(car.g.quaternion).add(car.g.position)
    cam.quaternion.copy(car.g.quaternion)
    cam.rotateY(PI)
    cam.rotateX(-0.049)
    r.shadowMap.autoUpdate = false
    U.uMirrorActive.value = 0
    sky.position.copy(cam.position)
    try {
      r.setRenderTarget(this.rt)
      r.render(this.scene, cam)
    } finally {
      r.setRenderTarget(prev)
      sky.position.copy(old)
      r.shadowMap.autoUpdate = shadow
      U.uMirrorActive.value = active
    }
  }
}
