import * as T from 'three'
import {
  V,
  C,
  PI,
  TAU,
  clamp,
  mix,
  noise,
  rng,
  hermite,
  abs,
  pow,
  sin,
  cos,
  min,
  max,
  obj,
  texture,
  group,
} from './core.mjs'
import { roadDefs, roadBase, roadGloss } from './tarmac.mjs'
import { volumeUniforms, scatterFrag, resolveCode, linkVolume, depthCode } from './volume.mjs'
import { bindProbes, probeDecl, shadeProbes } from './bounce.mjs'
import {
  surfaceDefs,
  terrainColor,
  terrainN,
  rockColor,
  rockN,
  rockGloss,
  garden,
  lane,
  wallColor,
  wallN,
  wallGloss,
  concreteColor,
  buildings,
  steel,
  steelGloss,
  glass,
} from './patina.mjs'
import { skyBody } from './clouds.mjs'
import {
  filmUniforms,
  film,
  clearTypes,
  clearDecl,
  coatBase,
  weave,
  coatGloss,
  dropletMap,
  gripDecl,
  gripBase,
  gripFinish,
} from './lacquer.mjs'
import { maps } from './materials.mjs'
import { dofCode } from './lens.mjs'
import { throughGlass } from './window.mjs'
import { addLights, lampDecl, lampFn } from './lamplight.mjs'
import { airflow } from './breeze.mjs'
import { Shutter, shutterCode } from './shutter.mjs'
import { WetMirror } from './mirror.mjs'
const uni = (value) => ({ value })
const floats = ['uNight', 'uClock', 'uDusk', 'uRain', 'uFog', 'uSunPower']
const colors = ['uZenith', 'uMist', 'uHorizon', 'uSunlight', 'uSun']
const uniforms = {}
for (let name of floats) uniforms[name] = uni(0)
for (let name of colors) uniforms[name] = uni(V())
export const U = uniforms
bindProbes(U)
addLights(U)
U.uGroveEye = uni(new T.Vector4(0, -10000, 0, 106))
U.uScreenHeight = uni(900)
U.uShower = uni(0)
U.uCars = uni(Array.from({ length: 6 }, () => new T.Vector4(-200, 0, 1, 0)))
U.uTail = uni(new Float32Array(6))
export function beams(vehicles) {
  for (let i = 0; i < 6; i++) {
    let v = vehicles[i]
    if (v) {
      U.uCars.value[i].set(v.s, v.x, v.dir, v.angle)
      // Negative values encode the lateral offset of the hot outlets
      // when boosting. Positive values give the stop lamp intensity.
      U.uTail.value[i] = v.brake ? 1 : v.boost ? -(v.model === 1 ? 0.11 : 0.672) : 0.45
    } else U.uCars.value[i].x = -200
  }
}
function getNoise() {
  let size = 512,
    r = rng(722),
    data = new Uint8Array(size * size * 4)
  const lut = new Float32Array(256 * 256)
  for (let i = 0; i < lut.length; i++) lut[i] = r()
  function n(x, y, b) {
    x *= b
    y *= b
    let xx = x | 0,
      yy = y | 0,
      m = b - 1,
      x1 = (xx + 1) & m,
      y1 = ((yy + 1) & m) << 8
    x = hermite(x - xx)
    y = hermite(y - yy)
    yy <<= 8
    return mix(mix(lut[xx + yy], lut[x1 + yy], x), mix(lut[xx + y1], lut[x1 + y1], x), y)
  }
  for (let i = 0; i < size * size; i++) {
    let x = (i % size) / size,
      y = ((i / size) | 0) / size,
      a = n(x, y, 8),
      b = n(x, y, 16),
      c = n(x, y, 32),
      d = n(x, y, 64),
      e = n(x, y, 128),
      f = n(x, y, 256),
      j = i * 4
    data[j] = 255 * (0.36 * a + 0.25 * b + 0.16 * c + 0.11 * d + 0.07 * e + 0.05 * f)
    data[j + 1] = 255 * (0.46 * d + 0.26 * e + 0.18 * f + 0.1 * r())
    data[j + 2] = 255 * r()
    data[j + 3] = 255 * (0.42 * c + 0.25 * d + 0.16 * e + 0.12 * f + 0.05 * r())
  }
  let t = new T.DataTexture(data, size, size)
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.needsUpdate = true
  return t
}
const decl =
  'uniform vec4 uCars[6];uniform float uTail[6];uniform sampler2D uNoise;\n' +
  floats.map((n) => 'uniform float ' + n + ';').join('\n') +
  '\n' +
  colors.map((n) => 'uniform vec3 ' + n + ';').join('\n') +
  '\n'
const atmosphere = `
vec3 skyTint(vec3 dir){
 float h=max(dir.y,0.);
 float facing=max(0.,dot(dir,uSun));
 return mix(uHorizon,uZenith,1.-exp(-4.15*h)) + uSunlight*(.33*pow(facing,6.)+.30*pow(facing,19.))*(1.-uRain*.72);
}
vec3 haze(vec3 c,vec3 w){
 vec3 v=w-cameraPosition;
 float d=length(v);
 vec3 dir=v/d;
 float h=clamp(-dir.y,0.,1.);
 float sunlight=pow(max(dot(dir,uSun),0.),5.);
 float reach=max(0.,d-22.);
 float fog=reach*(.000269+.000276*smoothstep(301.,2410.,d))*uFog;
 float low=1.+h*.98+.57*clamp((135.-w.y)*.003,0.,1.);
 float peak=clamp(.48+.64*(w.y-129.)/344.,0.,1.);
 vec3 valley=mix(vec3(.61,.956,1.042),vec3(.573,.784,.917),peak);
 vec3 fCol=mix(uMist*valley,skyTint(dir),smoothstep(692.,4270.,d)*(.67-.31*peak))+uSunlight*sunlight*.081;
 float weight=exp(-fog*low);
 vec3 mist=mix(c,fCol,1.-weight);
 return mist+uSunlight*pow(max(0.,dot(dir,uSun)),35.)*.059*(1.-uRain)*smoothstep(10.,217.,d);
}
`
const asphalt = roadBase,
  roadspec = roadGloss
const foliage = `
vec3 eye=normalize(cameraPosition-vW);
float scatter=pow(max(dot(-eye,uSun),.0),3.);
vec3 backGlow=mix(vec3(.78,.92,.72),uSunlight*vec3(1.,1.22,.83),scatter);
outgoingLight=outgoingLight*.76+diffuseColor.rgb*backGlow*(.42+scatter*.83)*(1.0-.69*uDusk)*(1.-.876*uNight);
outgoingLight*=vec3(.94,1.09,.98);
`
const canopyClip = `
 // Remove the top projection when looking up from the road.
 if(vMapUv.x>.66667)diffuseColor.a*=smoothstep(.061,.329,normalize(cameraPosition-vW).y);
`
const types = {
  tree: canopyClip,
  copse: canopyClip,
  lane,
  garden,
  crag: rockColor,
  terrain: terrainColor,
  stone: wallColor,
  terrace: wallColor,
  bank: wallColor,
  road: asphalt,
  house: buildings,
  steel,
  concrete: concreteColor,
}
const surfaceKinds = [
  'lane',
  'garden',
  'crag',
  'terrain',
  'house',
  'steel',
  'concrete',
  'stone',
  'terrace',
  'bank',
  'window',
]
export function air(m, type = '') {
  m.userData.surfaceKind = type
  m.customProgramCacheKey = () => type + 'AIR'
  m.userData.surfaceCapture = !!m.isMeshLambertMaterial && !m.transparent
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    if (type === 'paint') Object.assign(sh.uniforms, m.userData.finish)
    const rock = type === 'bank' || type === 'stone' || type === 'terrace'
    let extra = type === 'road' || rock || type === 'window' || type === 'terrain' || type === 'house'
    let coat = clearTypes.includes(type),
      rubber = type === 'tread',
      local = coat || rubber
    const coatInsert = coat
      ? coatBase + (type === 'carbon' ? weave : type === 'paint' ? film : '')
      : rubber
        ? gripBase
        : ''
    const glossInsert = coat ? coatGloss(type) : rubber ? gripFinish : ''
    const wind = airflow(type)
    const grove = type === 'bough' || type === 'bark' || type === 'copse',
      small = type === 'tree' || type === 'bough' || type === 'copse'
    const groveDecl = grove ? 'uniform vec4 uGroveEye;varying float vTreeLod;' : ''
    const groveVertex = grove ? 'uniform float uBake;' + groveDecl : ''
    // At the ends of the fade the entire instance fails the dither test.
    const groveClip = grove
      ? `if(uBake<.5&&vTreeLod${type === 'copse' ? '<=0.' : '>=1.'})gl_Position=vec4(2.,2.,2.,1.);`
      : ''
    const grovePart = grove
      ? `
    if(uBake<.5){
      float threshold=fract(52.982*(fract(dot(gl_FragCoord.xy,vec2(.06711,.005838)))));
      if(vTreeLod ${type === 'copse' ? '<=' : '>'} threshold)discard;
    }
    `
      : ''
    sh.vertexShader =
      groveVertex +
      wind.head +
      (local ? gripDecl : '') +
      'varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;\n' +
      sh.vertexShader.replace(
        '#include <project_vertex>',
        `
    ${wind.body}
    ${grove ? 'vTreeLod=smoothstep(uGroveEye.w-32.,uGroveEye.w,distance(uGroveEye.xyz,instanceMatrix[3].xyz));' : ''}
    #include <project_vertex>
    ${groveClip}
    vW=(vec4(mvPosition.xyz, 1.)*viewMatrix).xyz + cameraPosition;
    vWN=vec3(0.,1.,0.);
    ${local ? 'vLocal=position;vAxis=normal;' : ''}
    ${['terrain', 'road'].includes(type) ? 'vWN=normal;' : ''}
    ${extra ? 'vStone=uv;' : ''}
    ${type === 'road' || type === 'bank' ? 'vRoadX=color.rgb;' : ''}
   `
      )
    let fill =
      type === 'road' || type === 'lamp'
        ? ''
        : m.isMeshLambertMaterial || m.isMeshStandardMaterial
          ? 'outgoingLight+=lampDiffuse(vW,inverseTransformDirection(normal,viewMatrix),diffuseColor.rgb,' +
            (coat ? '.86' : type === 'steel' ? '.52' : '.0') +
            ');'
          : m.isMeshBasicMaterial && m.map
            ? 'outgoingLight*=1.-.73*uNight;outgoingLight+=uNight*mainBeams(vW)*diffuseColor.rgb*3.11;'
            : ''
    sh.fragmentShader =
      groveDecl +
      (type === 'bank' ? '#define RETAINING\n' : type === 'terrace' ? '#define FIELD_WALL\n' : '') +
      (coat ? clearDecl : rubber ? gripDecl : '') +
      (type === 'paint' ? filmUniforms : '') +
      'varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;\n' +
      decl +
      atmosphere +
      probeDecl +
      lampDecl +
      lampFn +
      (type === 'road' ? roadDefs : surfaceKinds.includes(type) ? surfaceDefs : '') +
      sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          '#include <color_fragment>\n' + grovePart + (types[type] || coatInsert)
        )
        .replace(
          '#include <normal_fragment_maps>',
          '#include <normal_fragment_maps>\n' +
            (small ? 'if(!gl_FrontFacing)normal=-normal;\n' : '') +
            (type === 'terrain' ? terrainN : type === 'crag' ? rockN : rock ? wallN : '')
        )
        .replace(
          '#include <alphatest_fragment>',
          '#include <alphatest_fragment>\n if(uBake>.5){gl_FragColor=vec4(clamp(diffuseColor.rgb,.008,.94),vW.y);return;}\n'
        )
        .replace(
          '#include <aomap_fragment>',
          '#include <aomap_fragment>\n' +
            (m.isMeshLambertMaterial || m.isMeshStandardMaterial ? shadeProbes : '')
        )
        .replace(
          '#include <opaque_fragment>',
          (type === 'road'
            ? roadspec
            : type === 'crag'
              ? rockGloss
              : rock
                ? wallGloss
                : small || type === 'herb' || type === 'ivy'
                  ? foliage
                  : type === 'lamp'
                    ? 'outgoingLight+=vec3(5.,3.,1.23)*max(uDusk,uRain*.24);'
                    : type === 'window'
                      ? glass
                      : type === 'steel'
                        ? steelGloss
                        : glossInsert) +
            '\n' +
            fill +
            '\n outgoingLight=haze(outgoingLight,vW);\n#include <opaque_fragment>'
        )
  }
  return m
}
export function lam(type = '', opt = {}) {
  return air(new T.MeshLambertMaterial({ vertexColors: true, ...opt }), type)
}
const skyFrag = decl + atmosphere + skyBody
export const skies = [
  // Sun, sky, horizon, haze, sunlight and light intensities
  {
    name: 'Afterglow',
    map: 'monsoon',
    frame: [0.637329, 0.22473, 0.91, 0.92],
    sun: [0.84, 0.203, 0.65],
    sky: 0x366e9c,
    horizon: 0xffdca3,
    haze: 0x7793a3,
    light: 0xffba69,
    amb: 0xc1d5f6,
    power: 4.86,
    hemi: 1.71,
    fog: 1.08,
    dusk: 0.04,
    rain: 0,
  },
  {
    name: 'Mountain air',
    map: 'morning',
    frame: [0.613, 0.21, 0.89, 0.13],
    sun: [-0.55, 0.44, 0.6],
    sky: 0x2875ac,
    horizon: 0xe3f4ff,
    haze: 0x87afc1,
    light: 0xffe7b8,
    amb: 0xc4ddff,
    power: 3.76,
    hemi: 2.1,
    fog: 0.88,
    dusk: 0,
    rain: 0,
  },
  {
    name: 'After rain',
    map: 'rain',
    frame: [0.467, 0.606, 0.48, 0.32],
    sun: [0.55, 0.44, -0.66],
    sky: 0x667b8d,
    horizon: 0xc9d1cc,
    haze: 0x98b4bb,
    light: 0xffebc9,
    amb: 0xd1deef,
    power: 1.18,
    hemi: 1.96,
    fog: 1.99,
    dusk: 0.18,
    rain: 1,
  },
  {
    name: 'Blue hour',
    map: 'dusk',
    frame: [0.59155, 0.219, 0.204, 0.96],
    sun: [-0.83, 0.18, 0.36],
    sky: 0x183161,
    horizon: 0xff774b,
    haze: 0x526b91,
    light: 0xff8f5e,
    amb: 0x85a6e2,
    power: 1.64,
    hemi: 1.23,
    fog: 1.35,
    dusk: 1,
    rain: 0,
  },
  {
    name: 'Midnight',
    map: 'monsoon',
    frame: [0.637329, 0.22473, 0.055, 0.018],
    sun: [-0.62, 0.32, -0.58],
    sky: 0x09152f,
    horizon: 0x1b3044,
    haze: 0x182c3f,
    light: 0x9abdff,
    amb: 0x6e8dbe,
    power: 0.71,
    hemi: 0.79,
    fog: 1.83,
    dusk: 1,
    rain: 0,
    night: 1,
  },
  {
    name: 'Sunshower',
    map: 'monsoon',
    frame: [0.637329, 0.22473, 0.612, 0.83],
    sun: [0.84, 0.228, 0.65],
    sky: 0x3f5b7c,
    horizon: 0xcfae8f,
    haze: 0x6c818f,
    light: 0xffbe73,
    amb: 0xa7bde1,
    power: 3.76,
    hemi: 1.41,
    fog: 1.48,
    dusk: 0.265,
    rain: 0.375,
    shower: 1,
  },
]
export class Atmosphere {
  constructor(scene, renderer) {
    U.uNoise = uni(getNoise())
    U.uSeat = uni(0)
    U.uSpatter = uni(null)
    U.uFocus = uni(V(0, 0, 1))
    U.uSeatLook = uni(V(1, 0, 0))
    U.uGlassOrigin = uni(V())
    U.uGlassRay = uni(new T.Matrix3())
    U.uDrops = uni(dropletMap())
    U.uCapture = uni(0)
    U.uStreetCube = uni(null)
    U.uSkyMap = uni(null)
    U.uStormMap = uni(maps.rain)
    U.uSkyFrame = uni(new T.Vector4())
    U.uWet = uni(1)
    for (let [k, tex] of Object.entries(maps)) U['u' + k[0].toUpperCase() + k.slice(1)] = uni(tex)
    this.scene = scene
    this.renderer = renderer
    this.sky = obj(
      scene,
      new T.SphereGeometry(5900, 48, 20),
      new T.ShaderMaterial({
        uniforms: U,
        vertexShader:
          'varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: skyFrag,
        side: T.BackSide,
        depthWrite: false,
      }),
      0,
      0,
      0,
      false
    )
    this.sky.renderOrder = 9
    let sun = (this.sun = new T.DirectionalLight())
    scene.add(sun, sun.target)
    this.hemi = new T.HemisphereLight()
    scene.add(this.hemi)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFSoftShadowMap
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    Object.assign(sun.shadow.camera, { near: 1, far: 260, left: -60, right: 60, bottom: -60, top: 60 })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.bias = -0.00014
    sun.shadow.normalBias = 0.035
    sun.shadow.intensity = 0.88
    this.set(0)
  }
  set(i) {
    let p = (this.state = skies[i])
    U.uSkyMap.value = maps[p.map]
    U.uSkyFrame.value.set(...p.frame)
    U.uShower.value = p.shower || 0
    U.uNight.value = p.night || 0
    U.uSunPower.value = p.power
    U.uWet.value = p.rain ? 1.28 : 1
    U.uSun.value.set(...p.sun).normalize()
    U.uRain.value = p.rain
    U.uDusk.value = p.dusk
    U.uFog.value = p.fog
    for (let [k, q] of [
      ['uZenith', p.sky],
      ['uMist', p.haze],
      ['uHorizon', p.horizon],
      ['uSunlight', p.light],
    ]) {
      let c = C(q)
      U[k].value.set(c.r, c.g, c.b)
    }
    U.uSunlight.value.multiplyScalar(p.night ? 0.136 : 1 - p.dusk * 0.73)
    this.sun.color.set(p.light)
    this.sun.intensity = p.power
    this.hemi.color.set(p.amb)
    this.hemi.intensity = p.hemi
    this.hemi.groundColor.set(p.night ? 0x172135 : p.dusk > 0.5 ? 0x463e67 : 0x827669)
    this.sky.material.uniformsNeedUpdate = true
  }
  follow(cam, t, pos) {
    U.uClock.value = t
    U.uShower.value = (this.state.shower || 0) * (0.846 + 0.093 * sin(0.479 * t) + 0.061 * sin(0.984 * t))
    this.sky.position.copy(cam.position)
    const dir = U.uSun.value,
      sh = this.sun
    let tx = V(0, 1, 0).cross(dir).normalize(),
      ty = dir.clone().cross(tx),
      q = 120 / sh.shadow.mapSize.x
    let tp = sh.target.position.copy(pos)
    tp.addScaledVector(tx, Math.round(tp.dot(tx) / q) * q - tp.dot(tx))
    tp.addScaledVector(ty, Math.round(tp.dot(ty) / q) * q - tp.dot(ty))
    U.uShadowOrigin.value.copy(tp)
    sh.position.copy(tp).addScaledVector(dir, 135)
  }
}
const screenVert = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
const pass = (fragmentShader, uniforms, vertexShader = screenVert) =>
  new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false })
const s = `varying vec2 vUv;uniform sampler2D src;uniform vec2 px;`
const down =
  s +
  `
uniform float firstPass;
void main(){
 vec3 col=texture2D(src,vUv).rgb*4.;
 col+=texture2D(src,vUv+px).rgb;
 col+=texture2D(src,vUv-px).rgb;
 col+=texture2D(src,vUv+vec2(px.x,-px.y)).rgb;
 col+=texture2D(src,vUv+vec2(-px.x,px.y)).rgb;
 col*=.125;
 float lum=max(max(col.r,col.g),col.b);
 col*=mix(1.,smoothstep(.65,1.55,lum),firstPass);
 gl_FragColor=vec4(min(col,vec3(5.)),1.);
}`
const blur =
  s +
  `
void main(){
 vec3 col=texture2D(src,vUv).rgb*.227027;
 col+=(texture2D(src,vUv+px*1.384615).rgb+texture2D(src,vUv-px*1.384615).rgb)*.316216;
 col+=(texture2D(src,vUv+px*3.230769).rgb+texture2D(src,vUv-px*3.230769).rgb)*.070270;
 gl_FragColor=vec4(col,1.);
}`
// All pixels share the same seven depth samples around the projected sun.
const finalVert =
  depthCode +
  `
varying vec2 vUv;
flat out float sunVisibility;
uniform vec3 sunPos;
void main(){
 vUv=uv;
 gl_Position=vec4(position.xy,0.,1.);
 sunVisibility=0.;
 if(sunPos.z>.001&&min(sunPos.x,sunPos.y)>.0&&max(sunPos.x,sunPos.y)<1.){
   for(int j=0;j<7;j++){
     float theta=float(j)*2.4;
     sunVisibility+=smoothstep(340.,4550.,metres(sunPos.xy+vec2(cos(theta),sin(theta))*.007))/7.;
   }
 }
}`
const finalFrag =
  s +
  resolveCode +
  throughGlass +
  dofCode +
  shutterCode +
  `
uniform sampler2D glow1;uniform sampler2D glow2;uniform sampler2D glow3;
uniform float clock;uniform float dusk;uniform float aspect;
uniform vec3 sunPos;
flat in float sunVisibility;
vec3 film(vec3 v){
 v=max(vec3(0.),v-.004);
 return clamp((v*(2.51*v+0.03))/(v*(2.43*v+.59)+.14),0.,1.);
}

void main(){
 vec2 uv=vUv;vec2 off=uv-vec2(.5,.52);
 float radius=dot(off,off);
 float r=random(gl_FragCoord.xy+fract(clock)*100.);
 vec3 col=texture2D(src,uv).rgb;
 col=expose(uv,col,r);
 if(uFocus.y>0.)col=portrait(uv,col,r*6.283185);
 if(uSeat>.5)lens(col,uv);
 col=resolveAir(col,uv);
 vec3 glow=texture2D(glow1,uv).rgb*.23+texture2D(glow2,uv).rgb*.28+texture2D(glow3,uv).rgb*.49;
 col+=glow*(.245+dusk*.19);
 if(sunVisibility>0.){
   vec2 path=(sunPos.xy-uv)*vec2(aspect,1.);
   float radial=length(path);
   vec2 s=sunPos.xy-.5;
   float lens=length((off+s*.69)*vec2(aspect,1.));
   float star=0.;
   if(radial*4.7<1.)star=pow(max(0.,cos(atan(path.y,path.x)*6.)),34.)*.48*pow(max(0.,1.-radial*4.7),4.);
   col+=((star+.13*pow(max(1.-radial*1.4,0.),4.))*uSunlight+vec3(.016,.036,.021)*(1.-smoothstep(.032,.065,lens)))*sunPos.z*sunVisibility;
 }
 col*=1.-smoothstep(.05,.59,radius)*.36;
 col=film(col*(.88+.13*dusk)*uFocus.z);
 col=pow(col,vec3(.455));
 float l=dot(col,vec3(.22,.64,.14));
 col=mix(vec3(l),col,.96);
 col+=vec3(-.009,.008,.023)*(1.-l);
 col+=(r-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`
export class Pipeline {
  constructor(renderer) {
    this.r = renderer
    this.mirror = new WetMirror(renderer, U)
    this.scene = new T.Scene()
    this.cam = new T.Camera()
    this.q = obj(this.scene, new T.PlaneGeometry(2, 2), null, 0, 0, 0, false)
    this.q.frustumCulled = false
    let tex = uni(null),
      px = uni(new T.Vector2())
    this.down = pass(down, { src: tex, px, firstPass: uni(0) })
    this.blur = pass(blur, { src: tex, px })
    this.volume = volumeUniforms(U)
    this.scatter = pass(scatterFrag, this.volume)
    this.shutter = new Shutter()
    this.final = pass(
      finalFrag,
      {
        ...this.volume,
        ...this.shutter.uniforms,
        src: uni(null),
        glow1: uni(null),
        glow2: uni(null),
        glow3: uni(null),
        clock: U.uClock,
        dusk: U.uDusk,
        sunPos: uni(V()),
        aspect: uni(1),
      },
      finalVert
    )
    this.hdr = renderer.extensions.has('EXT_color_buffer_float')
    this.targets = []
  }
  size(w, h, samples = 2) {
    if (this.w === w && this.h === h && this.samples === samples) return
    this.w = w
    this.h = h
    U.uScreenHeight.value = h
    this.samples = samples
    for (let t of this.targets) t.dispose()
    this.r.setSize(w, h, false)
    this.mirror.resize(w, h, samples)
    let rt = (div, depth = false, count = 1) =>
      new T.WebGLRenderTarget(max(2, (w / div) | 0), max(2, (h / div) | 0), {
        count,
        samples: depth ? samples : 0,
        depthBuffer: depth,
        type: this.hdr ? T.HalfFloatType : T.UnsignedByteType,
      })
    this.targets = [
      rt(1, true),
      rt(3),
      rt(3),
      rt(6),
      rt(6),
      rt(12),
      rt(12),
      rt(samples === 0 ? 3 : 2, false, 2),
    ]
    this.targets[0].depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType)
    this.targets[0].depthTexture.name = 'Scene depth'
    let u = this.final.uniforms
    u.src.value = this.targets[0].texture
    u.glow1.value = this.targets[1].texture
    u.glow2.value = this.targets[3].texture
    u.glow3.value = this.targets[5].texture
    u.aspect.value = w / h
  }
  draw(scene, cam, cars, clock, view, boost, sun) {
    let r = this.r,
      t = this.targets
    r.setRenderTarget(t[0])
    r.render(scene, cam)
    const render = (mat, target) => {
      this.q.material = mat
      r.setRenderTarget(target)
      r.render(this.scene, this.cam)
    }
    linkVolume(this.volume, cam, sun, t[0], t[7], this.samples)
    render(this.scatter, t[7])
    let input = t[0],
      u = this.down.uniforms
    for (let i = 1; i <= 5; i += 2) {
      u.src.value = input.texture
      u.px.value.set(1 / input.width, 1 / input.height)
      u.firstPass.value = +(i === 1)
      render(this.down, t[i])
      u.src.value = t[i].texture
      u.px.value.set(1 / t[i].width, 0)
      render(this.blur, t[i + 1])
      u.src.value = t[i + 1].texture
      u.px.value.set(0, 1 / t[i].height)
      render(this.blur, t[i])
      input = t[i]
    }
    let f = this.final.uniforms
    this.shutter.update(cam, cars, clock, view, this.samples, this.h, boost)
    let p = f.sunPos.value.copy(U.uSun.value).multiplyScalar(100).add(cam.position).project(cam)
    let z = p.z
    p.set(
      p.x * 0.5 + 0.5,
      p.y * 0.5 + 0.5,
      z > 1
        ? 0
        : (1 - U.uRain.value) * (1 - U.uDusk.value * 0.7) * clamp(1.75 - max(abs(p.x), abs(p.y)) * 1.1)
    )
    render(this.final, null)
  }
}
