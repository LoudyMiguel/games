import * as T from 'three'
import { V, sin, cos, abs, smooth, clamp, mix } from './core.mjs'
import { road } from './track.mjs'
import { atomise } from './atomise.mjs'
import { U } from './light.mjs'

// The first metre of spray initially leaves as thin sheets at the edges
// of the tread. Beyond that, the ballistic drops and fine mist take over.
const vert = `
uniform float uClock;
uniform sampler2D uNoise;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uRain;
uniform float uDusk;
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 float h=uv.x,l=uv.y;
 float wet=footprint.w;
 float id=roadUp.w;
 float speed=behind.w;
 float spread=rightEdge.w;
 vUv=uv;
 float tt=uClock*(.67+speed*.95);
 vec2 st=vec2(h*.184-tt,l*.243+id+sin(h*3.-tt)*.022);
 vFlow=st;
 vec3 jitter=texture2D(uNoise,st).rgb-.5;
 float width=spread*(.136+h*(.139+l*.59)*(.42+wet)+jitter.y*.17*h);
 float tail=.096+h*(.765+.73*speed)*(.71+.5*wet)*(1.11-.38*l);
 float lip=(.173+.38*l+.295*wet+.136*jitter.y+.19*jitter.x+.048*jitter.z);
 float lift=.016+lip*h*(1.-.71*h)*(.34+.43*speed)*spread;
 vec3 w=footprint.xyz+behind.xyz*tail+rightEdge.xyz*width+roadUp.xyz*lift;
 vec3 V=normalize(w-cameraPosition);
 float glint=pow(max(dot(uSun,V),0.),8.);
 vec3 tint=vec3(.48,.62,.75)*(1.-.64*uDusk)+uSunlight*(.15+glint*1.3)*(1.-.61*uRain);
 float fade=(.108+.371*wet)*speed*spread*spread;
 vTint=vec4(tint,fade);
 cover=1.-smoothstep(42.,66.,length(w-cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`
const frag = `
uniform sampler2D uNoise;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 vec4 f=texture2D(uNoise,vFlow);
 vec4 k=texture2D(uNoise,vFlow*vec2(.6,3.5));
 float h=vUv.x,l=vUv.y;
 float strand=(.1+smoothstep(.26,.72,f.r*.44+k.g*.56))*(.32+.81*f.b);
 float splash=smoothstep(.57,.82,f.g*.53+k.b*.47);
 float breakup=mix(strand,splash,smoothstep(.05,.78,h));
 breakup*=smoothstep(.31,.59,f.a*.65+k.r*.35);
 float fan=smoothstep(0.,.094,h)*(1.-smoothstep(.075,.81,h));
 float mask=fan*smoothstep(0.,.27,l)*(1.-smoothstep(.56,1.,l));
 gl_FragColor=vec4(vTint.rgb*(.73+.69*splash),min(.93,vTint.a*mask*breakup*cover*1.27));
}
`
export class Jet {
  constructor(scene) {
    const geom = (this.geo = new T.InstancedBufferGeometry()),
      patch = new T.PlaneGeometry(1, 1, 28, 13)
    geom.setIndex(patch.index)
    geom.setAttribute('position', patch.attributes.position)
    geom.setAttribute('uv', patch.attributes.uv)
    this.attr = ['footprint', 'rightEdge', 'behind', 'roadUp'].map((name) => {
      let a = new T.InstancedBufferAttribute(new Float32Array(4 * 48), 4).setUsage(T.DynamicDrawUsage)
      geom.setAttribute(name, a)
      return a
    })
    let mat = new T.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: U,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    })
    mat.forceSinglePass = true
    let mesh = new T.Mesh(geom, mat)
    mesh.renderOrder = 5
    mesh.frustumCulled = false
    scene.add(mesh)
    this.mist = atomise(scene, U, geom)
    this.reset()
  }
  reset() {
    this.mist.instanceCount = this.geo.instanceCount = 0
  }
  advance(race, lite) {
    let j = 0,
      dt = race.clock || 0
    const [pos, out, back, up] = this.attr
    for (let c of race.cars) {
      if (c.v < 2 || !c.patches || abs(c.d - race.you.d) > (lite ? 32 : 65)) continue
      let speed = smooth(1.6, 28, c.v)
      for (let w of c.patches) {
        const e = road(w.s, w.x)
        let twist = c.angle + (w.i ? 0 : c.steer * 0.115),
          sn = sin(twist),
          cs = cos(twist)
        let right = V(e.rx, e.bank, e.rz),
          fwd = V(e.rz, e.grade, -e.rx)
        let n = V().crossVectors(right, fwd).normalize(),
          b = fwd
            .clone()
            .multiplyScalar(-cs * c.dir)
            .addScaledVector(right, -sn * c.dir)
        let o = right.multiplyScalar(cs * c.dir).addScaledVector(fwd, -sn * c.dir)
        for (let side of lite ? [w.side] : [w.side, -w.side]) {
          let spread = side === w.side ? 1 : 0.67
          pos.setXYZW(j, e.x, e.y, e.z, clamp(w.water + 0.15 * c.slip))
          out.setXYZW(j, o.x * side, o.y * side, o.z * side, spread)
          back.setXYZW(j, b.x, b.y, b.z, speed)
          up.setXYZW(j, n.x, n.y, n.z, w.side * 0.127 + w.i * 0.473 + side * 0.123 + c.id * 0.046)
          j++
        }
      }
    }
    this.geo.instanceCount = j
    this.mist.instanceCount = lite ? 0 : j
    for (let a of this.attr) a.needsUpdate = true
  }
}
