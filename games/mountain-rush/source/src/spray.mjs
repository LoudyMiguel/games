import * as T from 'three'
import { V, rng, exp, pow, cos, sin, PI, min, max, floor, abs, mix, smooth, clamp } from './core.mjs'
import { road, progress } from './track.mjs'
import { lampDecl } from './lamplight.mjs'
import { Jet } from './wake.mjs'
import { U } from './light.mjs'
import { scalarTexture } from './materials.mjs'

// A short, road-relative wetness history follows traffic around the course.
// R is the squeegeed tyre print. G is the narrow wake to either side.
class TyrePrints {
  constructor() {
    this.width = 160
    this.height = 1536
    this.data = new Uint8Array(2 * this.width * this.height)
    this.texture = scalarTexture(this.data, this.width, this.height, false)
    this.texture.format = T.RGFormat
    U.uPrints = { value: this.texture }
    U.uCentreS = { value: 0 }
    this.reset()
  }
  reset() {
    this.data.fill(0)
    this.texture.needsUpdate = true
    this.visits = new Map()
    this.prev = null
    this.fade = 0
    U.uCentreS.value = -500
  }
  advance(dt, lead) {
    let s = progress(lead.d, lead.dir)
    if (this.prev !== null && abs(s - this.prev) > 9) this.reset()
    U.uCentreS.value = this.prev = s
    this.fade += dt
    if (this.fade > 0.04) {
      let f = 0.985 ** (this.fade * 60),
        b = 0.922 ** (this.fade * 60)
      for (let i = 0; i < this.data.length; i += 2) {
        this.data[i] *= f
        this.data[i + 1] *= b
      }
      this.fade = 0
    }
    this.texture.needsUpdate = true
  }
  stamp(w, c) {
    let id = c.id * 4 + (w.side + 1) + w.i
    let prev = this.visits.get(id)
    let x = (w.x + 8) * 10 - 0.5,
      s = w.s * 6 - 0.5
    this.visits.set(id, { x, s })
    if (!prev || c.v < 1 || abs(s - prev.s) > 40) return
    let n = Math.ceil(max(abs(x - prev.x), abs(s - prev.s)) * 1.36)
    const dark = 132 + 90 * c.slip + 22 * w.water
    for (let j = 1; j <= n; j++) {
      let cx = mix(prev.x, x, j / n),
        y = Math.round(mix(prev.s, s, j / n)),
        k = (y % 1536) * 320
      for (let a = floor(cx) - 3; a <= floor(cx) + 4; a++) {
        let dx = abs(a - cx),
          i = k + 2 * a
        this.data[i] = max(this.data[i], dark * (1 - smooth(0.85, 1.78, dx)))
        this.data[i + 1] = max(
          this.data[i + 1],
          (53 + w.water * 201) * (1 - smooth(0.07, 1.12, abs(dx - 2.1)))
        )
      }
    }
  }
}
const vertex = `
 attribute vec4 origin;
 attribute vec4 motion;
 attribute vec4 seed;
 uniform vec3 uSun;
 uniform float uDusk;
 uniform float uRain;
 uniform float uNight;
 ${lampDecl}
 varying vec2 vUv;
 varying vec4 vShade;
 varying vec3 vRand;
 void main(){
   vec4 eye=viewMatrix*vec4(origin.xyz,1.);
   vec3 dir=normalize(origin.xyz-cameraPosition);
   vec3 speed=(viewMatrix*vec4(motion.xyz,0.)).xyz;
   vec2 dV=speed.xy-speed.z*(eye.xy/eye.z);
   vec2 head=(length(dV)>.001)?normalize(dV):vec2(0.,1.);
   float edge=pow(max(0.,dot(dir,uSun)),7.);
   float fleck=step(.0,origin.w);
   float radius=abs(origin.w);
   vec2 corner=position.xy;
   vec2 sheet=head*corner.y*(radius+min(.068,length(dV)*(.00031+.000715*seed.y))*fleck);
   sheet+=vec2(head.y,-head.x)*corner.x*radius;
   eye.xy+=sheet;
   float backlight=(.1+.9*edge)*(1.-uRain*.74);
   float nearFade=smoothstep(.24,1.19,-eye.z);
   vec3 color=mix(vec3(.48,.6,.71),vec3(1.26,1.13,.94),backlight);
   color*=1.-uDusk*.66;
   if(uDusk>.09)color+=led*mainBeams(origin.xyz)*beamsPower()*.51;
   color*=.92+fleck*(.37+1.82*seed.x+edge);
   color+=vec3(1.,.082,.019)*seed.w;
   vShade=vec4(color,motion.w*nearFade);
   vUv=corner;vRand=vec3(seed.xy,fleck);
   gl_Position=projectionMatrix*eye;
 }
`
const fragment = `
 uniform sampler2D uNoise;
 varying vec2 vUv;varying vec4 vShade;varying vec3 vRand;
 void main(){
  float r=dot(vUv,vUv);
  if(r>=1.)discard;
  float alpha=vShade.a;
  if(vRand.z>.5){
    alpha*=(1.-smoothstep(.06,1.,r));
  }else{
    vec4 f=texture2D(uNoise,vUv*.187+vRand.xy);
    alpha*=max(0.,1.-r)*max(0.,1.-r)*(0.17+.92*f.r+.86*f.a-.193*f.b);
  }
  gl_FragColor=vec4(vShade.rgb,min(1.,alpha));
 }
`
export class Spray {
  constructor(scene) {
    this.jets = new Jet(scene)
    this.capacity = 7800
    this.random = rng(34744)
    this.prints = new TyrePrints()
    let base = new T.PlaneGeometry(2, 2)
    let geo = (this.geo = new T.InstancedBufferGeometry())
    geo.setIndex(base.index)
    geo.setAttribute('position', base.attributes.position)
    const attr = (key) => {
      let a = new T.InstancedBufferAttribute(new Float32Array(this.capacity * 4), 4)
      a.setUsage(T.DynamicDrawUsage)
      geo.setAttribute(key, a)
      return a
    }
    this.origin = attr('origin')
    this.motion = attr('motion')
    this.seed = attr('seed')
    let m = new T.ShaderMaterial({
      uniforms: U,
      vertexShader: vertex,
      fragmentShader: fragment,
      depthWrite: false,
      transparent: true,
    })
    let o = new T.Mesh(geo, m)
    o.frustumCulled = false
    o.renderOrder = 6
    scene.add(o)
    this.pool = Array.from({ length: this.capacity }, () => ({ p: V(), v: V(), normal: V() }))
    this.reset()
  }
  reset() {
    this.jets.reset()
    this.prints.reset()
    this.count = this.geo.instanceCount = 0
    this.previous = null
  }
  emit(c, w, dt, quality) {
    if (!w) return
    this.prints.stamp(w, c)
    if (c.v < 1.65) return
    const r = this.random,
      water = w.water,
      speed = c.v,
      slip = c.slip || 0
    let vRatio = smooth(1.6, 28, speed)
    let intensity = (w.i ? 1 : 0.47) * vRatio * quality
    const drops = (226 + speed * 6.4 + water * 1184 + 356 * slip) * intensity
    const vapour = (83 + water * 154 + slip * 68) * intensity
    let end = road(w.s, w.x)
    let right = V(end.rx, end.bank, end.rz),
      fwd = V(end.rz, end.grade, -end.rx)
    let normal = V().crossVectors(right, fwd).normalize()
    let fz = cos(c.angle),
      fx = sin(c.angle)
    const along = fwd.clone().multiplyScalar(fz).addScaledVector(right, fx).multiplyScalar(c.dir)
    const side = right.clone().multiplyScalar(fz).addScaledVector(fwd, -fx).multiplyScalar(c.dir)
    const velocity = fwd.multiplyScalar(c.dir * speed).addScaledVector(right, c.dir * (c.vx || 0))
    for (let mist = 0; mist < 2; mist++) {
      let n = floor(dt * (mist ? vapour : drops) + r())
      for (let i = 0; i < n && this.count < this.capacity; i++) {
        let part = this.pool[this.count++]
        let phase = r(),
          u = r(),
          v = r(),
          angle = 2 * r() - 1
        const sideJet = w.side * (0.5 + u * 2.2) * (1 + water * 1.72 + slip * 0.69)
        const lift = mist ? 0.36 + r() * (0.98 + water * 1.36) : 0.55 + v * (2.1 + 2.61 * water + slip * 1.4)
        let behind = phase * dt
        part.p
          .set(end.x, end.y, end.z)
          .addScaledVector(velocity, -behind)
          .addScaledVector(along, -0.08 - r() * 0.22)
          .addScaledVector(side, 0.316 * (r() - 0.5))
          .addScaledVector(normal, 0.03 + u * 0.057)
        part.v
          .copy(velocity)
          .addScaledVector(along, -speed * (0.2 + 0.83 * r()))
          .addScaledVector(side, sideJet * (r() > 0.17 ? 1 : -0.48) + angle * 0.72)
          .addScaledVector(normal, lift * (0.48 + vRatio * 0.52))
        part.normal.copy(normal)
        part.ground = normal.dot(part.p) - 0.038 - u * 0.059
        part.drag = mist ? 3.9 + r() * 2.9 : 0.46 + r() * 1.6
        part.t = -behind
        part.life = mist ? 0.29 + r() * 0.31 : 0.104 + r() * 0.233
        part.mist = mist
        part.scale = mist ? 0.064 + r() * 0.139 : 0.0014 + r() ** 2 * 0.0056 + water * 0.0023
        part.alpha = mist
          ? (0.057 + water * 0.104 + slip * 0.051) * (0.58 + vRatio * 0.42)
          : 0.18 + r() * 0.56
        part.a = r()
        part.b = r()
        part.tail = w.i * (c.brake ? 0.35 : 0.083)
      }
    }
  }
  advance(race, dt, lite) {
    const c = race.you
    if (dt <= 0) return
    if (this.previous !== null && abs(this.previous - c.d) > 9) this.reset()
    this.previous = c.d
    this.prints.advance(dt, c)
    this.jets.advance(race, lite)
    for (let a of race.cars) {
      if (abs(a.d - c.d) > (lite ? 47 : 93) || !a.patches) continue
      let q = (lite ? 0.68 : 1) * (a === c ? 1 : 0.78 - 0.49 * smooth(8, 65, abs(a.d - c.d)))
      for (let w of a.patches) this.emit(a, w, dt, q)
    }
    let active = 0
    for (let j = 0; j < this.count; j++) {
      let a = this.pool[j],
        step = a.t < 0 ? -a.t : dt
      a.t = max(0, a.t) + step
      if (a.t >= a.life) continue
      a.v.y -= (a.mist ? 0.42 : 10.7) * step
      a.v.multiplyScalar(exp(-a.drag * step))
      a.p.addScaledVector(a.v, step)
      if (!a.mist && a.p.dot(a.normal) < a.ground) continue
      const u = a.t / a.life
      let fade = (1 - smooth(0.09, 1, u)) * (a.mist ? smooth(0, 0.17, u) : 1)
      let size = a.mist ? -a.scale * (0.81 + 3.4 * u) : a.scale
      this.origin.setXYZW(active, a.p.x, a.p.y, a.p.z, size)
      this.motion.setXYZW(active, a.v.x, a.v.y, a.v.z, a.alpha * fade)
      this.seed.setXYZW(active, a.a, a.b, u, a.tail * (1 - u) ** 3)
      this.pool[j] = this.pool[active]
      this.pool[active] = a
      active++
    }
    this.count = this.geo.instanceCount = active
    for (let a of [this.origin, this.motion, this.seed]) {
      a.clearUpdateRanges()
      if (active) {
        a.addUpdateRange(0, active * 4)
        a.needsUpdate = true
      }
    }
  }
}
