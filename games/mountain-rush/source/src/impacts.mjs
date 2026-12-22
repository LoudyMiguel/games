import * as T from 'three'
import { V, TAU, clamp, cos, sin, floor } from './core.mjs'
import { road, length } from './track.mjs'
// A thin, uneven crown rises briefly at the leading edge of a ring.
// Match the exact world-space cells and elapsed phase of impact() in
// shower.mjs. Each sheet remains anchored to the local grade and camber.
const vs = `
 uniform float uClock;
 uniform vec3 uSunlight;
 uniform vec3 uSun;
 uniform float uShower;
 uniform vec4 uCars[6];
 uniform sampler2D uWater;
 attribute vec4 source;
 attribute vec4 locus;
 attribute vec4 normalX;
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
   vec3 delta=source.xyz-cameraPosition;
   float dist=length(delta);
   float phase=fract(uClock*(1.49+locus.w*1.73)+source.w+locus.z);
   if(phase>=.167||dist>14.5){gl_Position=vec4(0.,0.,-4.,1.);return;}
   float cover=1.;
   for(int i=0;i<6;i++){
     vec2 dx=locus.yx-uCars[i].xy;
     if(abs(dx.y)<1.16&&abs(dx.x)<2.38)cover=0.;
   }
   float water=textureLod(uWater,vec2((locus.x+8.)*.0625,locus.y/2048.),0.).r;
   float amount=smoothstep(.18,.66,water+.093);
   float t=phase/.167;
   vec3 right=vec3(normalX.xy,normalX.z);
   vec3 fwd=vec3(normalX.z,normalX.w,-normalX.x);
   vec3 normal=normalize(cross(right,fwd));
   float r=(.009+phase*.312)/1.84;
   float seed=source.w*27.+locus.w*61.;
   float angle=uv.x*6.283185;
   float rim=sin(8.*angle+seed)*.23+.44+.23*cos(5.*angle-seed)+.15*sin(3.*angle+seed*1.43);
   float lift=sin(3.14159*sqrt(t))*(.006+.019*locus.w+.014*source.w)*(.39+.75*amount);
   float h=.0027+uv.y*lift*(.16+1.38*rim);
   vec3 move=right*(position.x-.09*uv.y)+fwd*position.z;
   vec3 p=source.xyz+move*r*(.84+.32*uv.y+.23*rim)+normal*h;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   float facing=pow(max(0.,dot(normalize(delta),uSun)),4.);
   vec3 tint=vec3(.51,.64,.77)+uSunlight*(.18+2.11*facing);
   float alpha=cover*uShower*(.035+.219*amount)*sin(sqrt(t)*3.14159)*(.27+1.1*rim)*(1.-smoothstep(5.8,14.5,dist));
   vColor=vec4(tint,alpha);coord=vec2(angle+seed,uv.y);
 }
`
const fs = `
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
  float crest=smoothstep(.61,.94,coord.y);
  float split=smoothstep(-.25,1.1,sin(coord.x*9.)+cos(coord.x*4.+coord.y));
  gl_FragColor=vec4(vColor.rgb,vColor.a*(.26+1.28*crest)*(.37+1.16*split));
 }
`
export class Crowns {
  constructor(scene, U) {
    this.U = U
    const geo = (this.geo = new T.InstancedBufferGeometry())
    let p = [],
      index = [],
      uv = []
    for (let j = 0; j <= 25; j++) {
      const i = 2 * j,
        t = j / 25
      for (let k = 0; k <= 1; k++) {
        p.push(cos(TAU * t), k, sin(TAU * t))
        uv.push(t, k)
      }
      if (i) index.push(i - 2, i - 1, i, i - 1, i + 1, i)
    }
    geo.setIndex(index)
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    this.fields = ['source', 'locus', 'normalX'].map((name) => {
      let a = new T.InstancedBufferAttribute(new Float32Array(5500 * 4), 4).setUsage(T.DynamicDrawUsage)
      geo.setAttribute(name, a)
      return a
    })
    let mat = new T.ShaderMaterial({
      vertexShader: vs,
      fragmentShader: fs,
      uniforms: U,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    })
    mat.forceSinglePass = true
    let mesh = (this.mesh = new T.Mesh(geo, mat))
    mesh.frustumCulled = false
    mesh.renderOrder = 4
    mesh.visible = false
    mesh.layers.set(1)
    scene.add(mesh)
    this.last = -1e4
  }
  refresh(s, lite) {
    this.mesh.visible = !lite && this.U.uShower.value > 0.001
    if (!this.mesh.visible || Math.abs(this.last - s) < 6.2) return
    this.last = s
    const maps = this.U.uNoise.value.image.data,
      [pos, grid, axes] = this.fields
    let count = 0
    for (let salt of [3.068, 61.75]) {
      let u = salt * 19,
        v = salt * 4.3,
        j = floor(u),
        l = floor(v)
      let fu = u - j,
        fv = v - l
      for (let x = -12; x < 12; x++)
        for (let y = -1; y < 97; y++) {
          let a = x + floor(salt),
            b = y + floor((s - 26) * 1.84 + salt)
          // Bilinear repeat, using the same half-texel convention as the GPU.
          const value = (q) => {
            let tx = (a + j) & 511,
              ty = (b + l) & 511,
              x1 = (tx + 1) & 511,
              y1 = (ty + 1) & 511
            let aa = maps[(ty * 512 + tx) * 4 + q] * (1 - fu) + maps[(ty * 512 + x1) * 4 + q] * fu
            let bb = maps[(y1 * 512 + tx) * 4 + q] * (1 - fu) + maps[(y1 * 512 + x1) * 4 + q] * fu
            return (aa * (1 - fv) + bb * fv) / 255
          }
          let k = value(2),
            w = value(1),
            z = value(3)
          let offset = (a + 0.5 + (k - 0.5) * 0.633 - salt) / 1.84
          let station = (b + 0.5 + (z - 0.5) * 0.633 - salt) / 1.84
          if (station < 0 || station > length || Math.abs(offset) > 6.08) continue
          let point = road(station, offset)
          pos.setXYZW(count, point.x, point.y, point.z, k)
          grid.setXYZW(count, offset, station, salt, w)
          axes.setXYZW(count, point.rx, point.bank, point.rz, point.grade)
          count++
        }
    }
    this.geo.instanceCount = count
    this.fields.forEach((t) => {
      t.needsUpdate = true
    })
  }
}
