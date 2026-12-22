import * as T from 'three'
import { V } from './core.mjs'

// Static directional depth for the mountain range. Nearby cars and road
// furniture use the smaller high-density moving shadow map in the main pass.
export class ValleyShadow {
  constructor(renderer, u, lite) {
    const n = Math.min(lite ? 2048 : 4096, renderer.capabilities.maxTextureSize)
    this.r = renderer
    this.u = u
    this.source = new T.OrthographicCamera(-1184, 1184, 933, -933, 1, 4490)
    const depth = new T.DepthTexture(n, n, T.UnsignedIntType)
    depth.compareFunction = T.LessEqualCompare
    depth.minFilter = T.LinearFilter
    depth.magFilter = T.LinearFilter
    depth.name = 'Ridge sunlight'
    this.map = new T.WebGLRenderTarget(n, n, {
      format: T.RedFormat,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
      depthTexture: depth,
    })
    this.materials = new Map()
    u.uValleyShadow.value = depth
    u.uShadowStep.value = 1 / n
  }
  depth(m) {
    let map = m.alphaTest > 0 ? m.map : null
    const id = (map?.uuid ?? '-') + '/' + m.alphaTest
    if (this.materials.has(id)) return this.materials.get(id)
    const depth = new T.MeshDepthMaterial({
      map,
      alphaTest: m.alphaTest,
      colorWrite: false,
      side: T.DoubleSide,
    })
    this.materials.set(id, depth)
    return depth
  }
  bake(scene) {
    const r = this.r,
      u = this.u,
      cam = this.source
    const sun = u.uSun.value
    if (this.lastSun?.dot(sun) > 0.999999 && this.map.depthTexture.version) return
    let target = V(0, 207, 0)
    cam.position.copy(target).addScaledVector(sun, 2200)
    cam.lookAt(target)
    cam.updateMatrixWorld()
    const prev = r.getRenderTarget(),
      auto = r.shadowMap.autoUpdate
    const hidden = [],
      changed = []
    try {
      scene.traverseVisible((o) => {
        const m = o.material
        if (!m) return
        if (!o.isMesh || m.transparent || !m.userData?.surfaceCapture || Array.isArray(m)) {
          hidden.push(o)
          o.visible = false
          return
        }
        changed.push([o, m])
        o.material = this.depth(m)
      })
      r.shadowMap.autoUpdate = false
      r.setRenderTarget(this.map)
      r.render(scene, cam)
      u.uSunClip.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
      this.lastSun = sun.clone()
    } finally {
      r.setRenderTarget(prev)
      r.shadowMap.autoUpdate = auto
      for (let o of hidden) o.visible = true
      for (let [o, m] of changed) o.material = m
    }
  }
}
export function addValley(u) {
  u.uValleyShadow = { value: null }
  u.uSunClip = { value: new T.Matrix4() }
  u.uShadowStep = { value: 0 }
  u.uShadowOrigin = { value: V() }
}
export const ridgeCode = `
 uniform highp sampler2DShadow uValleyShadow;
 uniform float uShadowStep;
 uniform mat4 uSunClip;
 uniform vec3 uShadowOrigin;
 float ridgeVisibility(vec3 point,vec3 n){
   float grazing=1.-clamp(dot(n,uSun),0.,1.);
   vec3 p=point+n*(.34+grazing*.66)*uShadowStep*4096.;
   vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
   float edge=max(abs(q.x-.5),abs(q.y-.5));
   if(edge>=.497)return 1.;
   q.z-=.00013;
   vec3 a=vec3(.82,.38,0.)*uShadowStep;
   vec3 b=vec3(-.38,.82,0.)*uShadowStep;
   float sum=texture(uValleyShadow,q)*2.;
   sum+=texture(uValleyShadow,q+a)+texture(uValleyShadow,q-a);
   sum+=texture(uValleyShadow,q+b)+texture(uValleyShadow,q-b);
   return mix(sum/6.,1.,smoothstep(.451,.498,edge));
 }
`
