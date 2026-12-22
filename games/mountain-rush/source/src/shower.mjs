import * as T from 'three'
import { V, rng } from './core.mjs'
import { Crowns } from './impacts.mjs'
import { lampDecl } from './lamplight.mjs'

// Camera-relative streaks inside a world-anchored volume. The exposure
// samples relative velocity, so stopped and moving rain read differently.
const vert =
  `
uniform float uClock;
uniform float uDusk;
uniform float uNight;
uniform float uRain;
uniform float uShower;
uniform float uScreenHeight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform vec3 travel;
uniform float cabin;
attribute vec4 offset4;
attribute vec4 shape;
varying vec4 shade;
varying vec2 local;
varying float taper;
` +
  lampDecl +
  `
void main(){
  vec3 volume=vec3(33.,12.,33.);

  float t=uClock+shape.w*425.;
  float w=offset4.w;
  float falling=5.4+4.34*w;
  vec3 dropVelocity=vec3(1.2+.63*shape.x,-falling,-1.8);
  vec3 wind=vec3(sin(t*.71+shape.y)*.43,0.,1.1*cos(uClock*.7)+sin(uClock*.466)*.61);
  vec3 pos=mod(offset4.xyz*volume+dropVelocity*t+wind-cameraPosition+volume*.5,volume)-volume*.5;
  vec3 world=pos+cameraPosition;
  vec4 eye=viewMatrix*vec4(world,1.);
  float range=-eye.z;
  if(range<.29||shape.y>uShower*1.22){gl_Position=vec4(0.,0.,-3.,1.);return;}
  float d=length(pos);
  float nearFade=smoothstep(.31+1.18*cabin,1.17+1.44*cabin,d);
  float fade=(1.-smoothstep(11.,16.4,d))*(1.-smoothstep(3.72,5.96,abs(pos.y)))*nearFade;
  vec3 cameraMotion=mat3(viewMatrix)*(dropVelocity-travel);
  vec2 projected=cameraMotion.xy-eye.xy*cameraMotion.z/eye.z;
  float rate=length(projected);
  vec2 tangent=projected/max(rate,.001);
  vec2 widthDir=vec2(tangent.y,-tangent.x);
  float radius=(.00118+.00153*w)*(.85+.41*shape.y);
  float footprint=range*1.85/(uScreenHeight*projectionMatrix[1][1]);
  float halfWidth=max(footprint,radius);
  float span=rate*(.00313+.00453*shape.z)*mix(1.,.32,smoothstep(1.,53.,length(travel)));
  span=min(max(halfWidth,span),.043*range);
  taper=min(1.,halfWidth/span);
  eye.xy+=tangent*position.y*span+widthDir*position.x*halfWidth;
  gl_Position=projectionMatrix*eye;
  float sun=pow(max(0.,dot(pos/d,uSun)),5.);
  float flash=.47+.53*sin(w*56.+t*2.13+pos.y*1.72);
  vec3 tint=vec3(.46,.59,.81)+uSunlight*(.23+sun*(1.2+flash*2.47));
  tint+=led*mainBeams(world)*.89;
  float glint=.51+.68*flash+.45*shape.x;
  float coverage=clamp(radius/halfWidth,.22,1.);
  float alpha=fade*coverage*glint*(.163+.376*shape.z*shape.z)*(.65+.35*uShower);
  tint=mix(tint,vec3(.14,.156,.18),.89*step(.71,shape.w));
  shade=vec4(tint,alpha);
  local=position.xy;
}
`
const frag = `
varying vec4 shade;
varying vec2 local;
varying float taper;
void main(){
 float d=local.x*local.x;
 float y=abs(local.y);
 float edge=1.-smoothstep(.36-taper*.32,1.,y);
 float profile=pow(max(0.,1.-d),1.47)*edge;
 gl_FragColor=vec4(shade.rgb,shade.a*profile);
}
`
export class Shower {
  constructor(scene, U) {
    let geom = (this.geom = new T.InstancedBufferGeometry()),
      plane = new T.PlaneGeometry(2, 2)
    geom.setIndex(plane.index)
    geom.setAttribute('position', plane.attributes.position)
    let count = (this.count = 55920),
      random = rng(53164)
    for (let name of ['offset4', 'shape']) {
      let data = new Float32Array(count * 4)
      for (let j = 0; j < data.length; j++) data[j] = random()
      geom.setAttribute(name, new T.InstancedBufferAttribute(data, 4))
    }
    this.crowns = new Crowns(scene, U)
    this.travel = V()
    this.cabin = { value: 0 }
    this.U = U
    let mat = new T.ShaderMaterial({
      uniforms: { ...U, travel: { value: this.travel }, cabin: this.cabin },
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
    })
    let mesh = (this.mesh = new T.Mesh(geom, mat))
    mesh.frustumCulled = false
    mesh.renderOrder = 8
    mesh.layers.set(1)
    mesh.visible = false
    scene.add(mesh)
  }
  move(c, attached, lite) {
    this.mesh.visible = this.U.uShower.value > 0.001
    this.crowns.refresh(this.U.uCars.value[0].x, lite)
    if (!this.mesh.visible) return
    this.geom.instanceCount = lite ? 10100 : this.count
    this.cabin.value = this.U.uSeat.value
    let d = this.travel.set(0, 0, 0)
    if (c && attached) {
      let p = c.p
      let vx = c.vx || 0
      d.set(p.rz * c.v + p.rx * vx, p.grade * c.v + p.bank * vx, -p.rx * c.v + p.rz * vx)
    }
  }
}

// Two offset layers of low capillary ripples on standing water. The
// illuminated impact and the wave packet share a centre and a clock.
export const ripple = `
uniform float uShower;
vec3 impact(vec2 location,float salt,float limit){
 vec2 grid=location*1.84+salt;
 vec2 cell=floor(grid);
 vec3 rand=textureLod(uNoise,(cell+vec2(salt*19.,salt*4.3)+.5)/512.,0.).bga;
 float phase=fract(uClock*(1.49+rand.y*1.73)+rand.x+salt);
 vec2 d=fract(grid)-.5-(vec2(rand.x,rand.z)-.5)*.633;
 float r=length(d);
 float x=r-(.009+phase*.312);
 float envelope=1.-smoothstep(.04,.99,phase);
 envelope*=1.-smoothstep(.123,.196,r);
 float ring=cos(113.*x)*exp(-x*x*494.)*envelope;
 float splash=(1.-smoothstep(0.,.167,phase))*(1.-smoothstep(.001,.026,r))*(.38+rand.y);
 return vec3(ring*d/max(.0001,r),splash)*limit;
}
`
