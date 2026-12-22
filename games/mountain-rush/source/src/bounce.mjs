import * as T from 'three'
import { addValley, ValleyShadow, ridgeCode } from './daylight.mjs'
import { V, C, obj, group } from './core.mjs'
// Screen-independent 2.5D irradiance cache. An orthographic surface pass
// records world elevation and linear albedo. Trace the sun against the
// height field and exchange diffuse light through 12 horizon sectors.
// This is a height-field approximation. Overhangs use the nearest roof.
const vertexShader = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const calc = `
varying vec2 vUv;
uniform sampler2D heightColor;
uniform sampler2D sourceLight;
uniform sampler2D baseLight;
uniform vec3 sunlight;
uniform vec3 ambient;
uniform vec3 sunDir;
uniform float texel;
uniform int iteration;
float altitude(vec2 p){return texture2D(heightColor,p).a;}
float castSun(float h){
 vec2 delta=normalize(vec2(sunDir.x,-sunDir.z));
 float slope=sunDir.y/length(sunDir.xz);
 float shadow=0.;
 for(int j=1;j<=36;j++){
   float t=float(j);
   float d=2.1+t*1.21+.019*t*t*t;
   vec2 q=vUv+delta*(d/2560.);
   float dy=altitude(q)-(h+.82+d*slope);
   float mask=1.-smoothstep(.468,.499,max(abs(q.x-.5),abs(q.y-.5)));
   shadow=max(shadow,smoothstep(-.65-d*.013,.96+d*.013,dy)*mask);
 }
 return 1.-shadow;
}
void main(){
 vec4 base=texture2D(heightColor,vUv);
 float h=base.a;
 if(iteration==0){
   vec2 ts=vec2(texel,0.);
   vec3 normal=normalize(vec3(altitude(vUv-ts)-altitude(vUv+ts),5120.*texel,altitude(vUv+ts.yx)-altitude(vUv-ts.yx)));
   float sun=castSun(h);
   vec3 L=(ambient*(.77+.23*normal.y)+sunlight*max(0.,dot(normal,sunDir))*sun)*.3183099;
   gl_FragColor=vec4(L*base.rgb,sun);
   return;
 }
 vec3 ei=vec3(0.);
 float blocked=0.;
 vec2 unit=vec2(.9659258,.258819);
 for(int dir=0;dir<12;dir++){
   unit=mat2(.8660254,.5,-.5,.8660254)*unit;
   float prev=0.;
   for(int stepIndex=0;stepIndex<7;stepIndex++){
     float d=2.8*exp2(float(stepIndex)*.902);
     vec2 q=vUv+unit*(d/2560.);
     float dz=max(0.,altitude(q)-h-.49);
     float elevation=dz*inversesqrt(d*d+dz*dz);
     // Integrate the additional visible band in projected solid angle.
     float omega=max(0.,elevation-prev);
     vec3 Li=texture2D(sourceLight,q).rgb;
     ei+=Li*omega;
     blocked+=omega;
     prev=max(elevation,prev);
   }
 }
 ei*=.0833333;blocked*=.0833333;
 if(iteration==1){
   vec3 direct=texture2D(baseLight,vUv).rgb;
   gl_FragColor=vec4(direct*(1.-blocked*.30)+ei*base.rgb,blocked);
 }else{
   gl_FragColor=vec4(ei,blocked);
 }
}`
const uni = (value) => ({ value })
export function bindProbes(u) {
  addValley(u)
  u.uBake = uni(0)
  u.uCacheReady = uni(0)
  u.uGI = uni(0)
  u.uFirstBounce = uni(null)
  u.uIrradiance = uni(null)
  u.uRelief = uni(null)
}
export const probeDecl =
  ridgeCode +
  `
 uniform sampler2D uFirstBounce;
 uniform sampler2D uIrradiance;
 uniform sampler2D uRelief;
 uniform float uGI;
 uniform float uCacheReady;
 uniform float uBake;
`
// Direct sunlight and the hemisphere remain enabled when the second
// bounce is toggled for a fixed-exposure comparison.
export const shadeProbes = `
 if(uCacheReady>.5){
   vec2 q=vec2(vW.x,-vW.z)/2560.+.5;
   float inBounds=1.-smoothstep(.432,.498,max(abs(q.x-.5),abs(q.y-.5)));
   vec4 field=texture2D(uIrradiance,q);
   float occluded=texture2D(uFirstBounce,q).a;
   float heightDelta=abs(texture2D(uRelief,q).a-vW.y);
   float keep=(1.-smoothstep(3.,22.,heightDelta))*inBounds;
   float solar=mix(1.,mix(.144,1.,occluded),keep);
   float wide=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(wide>.001&&uShadowStep>0.){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float direct=ridgeVisibility(vW,N);
     solar=mix(solar,min(solar,.092+.908*direct),wide);
     reflectedLight.indirectDiffuse*=1.-wide*.12*(1.-direct);
   }
   reflectedLight.directDiffuse*=solar;
   reflectedLight.directSpecular*=solar;
   reflectedLight.indirectDiffuse*=1.-field.w*keep*.685;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*field.rgb*keep*uGI;
 }else if(uShadowStep>0.&&uBake<.5){
   // On low precision targets keep direct ridge shadows without the cache.
   float fade=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(fade>.001){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float sun=mix(1.,.092+.908*ridgeVisibility(vW,N),fade);
     reflectedLight.directDiffuse*=sun;
     reflectedLight.directSpecular*=sun;
   }
 }
`
export class BounceField {
  constructor(renderer, u, lite = false) {
    this.r = renderer
    this.u = u
    this.active = renderer.extensions.has('EXT_color_buffer_float')
    // Even the 8-bit fallback needs a valid comparison texture on its
    // sampler2DShadow units. The valley map itself only needs WebGL2 depth.
    this.valley = new ValleyShadow(renderer, u, lite || !this.active)
    if (!this.active) return
    const n = (this.n = lite ? 768 : 1280)
    const target = (k, depth = false) =>
      new T.WebGLRenderTarget(k, k, {
        minFilter: T.LinearFilter,
        magFilter: T.LinearFilter,
        type: T.HalfFloatType,
        depthBuffer: depth,
      })
    this.surface = target(lite ? 1280 : 2048, true)
    this.direct = target(n)
    this.one = target(n)
    this.two = target(n)
    this.top = new T.OrthographicCamera(-1280, 1280, 1280, -1280, 1, 2500)
    this.top.position.set(0, 1310, 0)
    this.top.up.set(0, 0, -1)
    this.top.lookAt(0, 0, 0)
    this.screen = new T.Scene()
    this.eye = new T.Camera()
    this.uniforms = {
      heightColor: uni(this.surface.texture),
      sourceLight: uni(null),
      baseLight: uni(null),
      texel: uni(1 / n),
      sunlight: uni(C()),
      ambient: uni(C()),
      sunDir: u.uSun,
      iteration: uni(0),
    }
    let mat = new T.ShaderMaterial({
      vertexShader,
      fragmentShader: calc,
      uniforms: this.uniforms,
      depthWrite: false,
      depthTest: false,
    })
    obj(this.screen, new T.PlaneGeometry(2, 2), mat, 0, 0, 0, false).frustumCulled = false
  }
  capture(scene) {
    this.valley.bake(scene)
    if (!this.active || this.captured) return
    let r = this.r,
      old = r.shadowMap.autoUpdate,
      prev = r.getRenderTarget(),
      disabled = []
    // Skip the sky, spray, ghost and overlays. Cars are hidden by the caller.
    scene.traverseVisible((o) => {
      if (o.material && !o.material.userData.surfaceCapture) {
        o.visible = false
        disabled.push(o)
      }
    })
    r.shadowMap.autoUpdate = false
    this.u.uBake.value = 1
    this.u.uGI.value = 0
    try {
      r.setRenderTarget(this.surface)
      r.render(scene, this.top)
      this.captured = true
    } finally {
      for (let o of disabled) o.visible = true
      r.setRenderTarget(prev)
      r.shadowMap.autoUpdate = old
      this.u.uBake.value = 0
    }
  }
  bake(atmosphere) {
    if (!this.active) return
    const r = this.r,
      u = this.uniforms,
      prev = r.getRenderTarget()
    u.sunlight.value.copy(atmosphere.sun.color).multiplyScalar(atmosphere.sun.intensity)
    u.ambient.value.copy(atmosphere.hemi.color).multiplyScalar(atmosphere.hemi.intensity)
    for (let [i, dest] of [this.direct, this.one, this.two].entries()) {
      u.iteration.value = i
      u.sourceLight.value = i === 0 ? null : i === 1 ? this.direct.texture : this.one.texture
      u.baseLight.value = i === 0 ? null : this.direct.texture
      r.setRenderTarget(dest)
      r.render(this.screen, this.eye)
    }
    this.u.uFirstBounce.value = this.direct.texture
    this.u.uIrradiance.value = this.two.texture
    this.u.uRelief.value = this.surface.texture
    this.u.uGI.value = 1.48
    this.u.uCacheReady.value = 1
    r.setRenderTarget(prev)
  }
}
