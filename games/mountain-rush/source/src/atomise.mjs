import * as T from 'three'
import { rng } from './core.mjs'
import { lampDecl } from './lamplight.mjs'
// Below the bodywork, follow the moving contact patch for the first few
// hundredths of a second. Fast turnover and many tiny drops are cheaper here
// than stepping the full fluid trail on the CPU.
const vs =
  `
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
attribute vec4 initial;
attribute vec3 scatter;
uniform float uClock;
uniform float uRain;
uniform float uDusk;
uniform float uNight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uScreenHeight;
varying vec2 vUv;
varying vec4 vTint;
` +
  lampDecl +
  `
void main(){
 float wet=footprint.w;
 float v=behind.w;
 float side=rightEdge.w;
 float id=roadUp.w;
 vec3 root=footprint.xyz;
 vec3 away=root-cameraPosition;
 if(dot(away,away)>1156.||scatter.z>.21+.79*wet){
   gl_Position=vec4(0.,0.,-4.,1.);return;
 }
 float rate=(8.1+7.3*v)/(.76+.53*scatter.y);
 float cycle=uClock*rate+scatter.x+id;
 float phase=fract(cycle);
 float pulse=fract(17.13*initial.w+.739*floor(cycle));
 float t=phase*(.29+.42*initial.x+.58*scatter.y);
 float span=(.065+.54*wet)*(.58+.49*v);
 float x=side*(.118+.11*initial.w+(.18+1.193*span)*(.24+.95*initial.y+.48*pulse)*t);
 float z=.033+.154*initial.x+t*(.385+.89*v)*(.39+.87*initial.z);
 float h=.008+.029*initial.w+t*span*side*(.159+initial.x*.64+pulse*.32)-t*t*(.031+.19*span);
 vec3 point=root+rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*h;
 vec4 eye=viewMatrix*vec4(point,1.);
 vec3 axis=normalize(rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*(h-.118*t*t));
 vec3 tilt=mat3(viewMatrix)*axis;
 vec2 unit=normalize(tilt.xy-tilt.z*eye.xy/eye.z+vec2(1.e-4));
 vec2 px=vec2(unit.y,-unit.x);
 float diameter=.00051+.00271*initial.z*initial.w+.00074*wet;
 float radius=max(min(.0047,(-eye.z)*.81/uScreenHeight),diameter);
 float lengthScale=1.+(1.3+2.65*initial.x)*abs(dot(tilt,vec3(unit,0.)));
 eye.xy+=radius*(px*position.x+unit*position.y*lengthScale);
 gl_Position=projectionMatrix*eye;
 float sun=pow(max(0.,dot(normalize(away),uSun)),9.);
 vec3 glow=vec3(.31,.41,.52)*(1.-uDusk*.83)+uSunlight*(.12+sun*1.87)*(1.-uRain*.71);
 if(uDusk>.09)glow+=mainBeams(point)*beamsPower()*led*.31;
 float sparkle=.29+1.74*pulse*pulse;
 float alpha=(1.-smoothstep(.43,1.,phase))*smoothstep(0.,.081,phase)*smoothstep(.002,.019,h);
 alpha*=v*(.26+.58*wet)*(.39+.74*initial.w)*smoothstep(.235,.77,-eye.z);
 alpha*=1.-smoothstep(17.,34.,-eye.z);
 vTint=vec4(glow*sparkle,alpha);
 vUv=position.xy;
}
`
const fs = `
 varying vec2 vUv;
 varying vec4 vTint;
 void main(){
   float r2=dot(vUv,vUv);
   float alpha=1.-smoothstep(.05,.99,r2);
   gl_FragColor=vec4(vTint.rgb,vTint.a*alpha);
 }
`
export function atomise(scene, uniforms, patch) {
  const geo = new T.InstancedBufferGeometry(),
    n = 242,
    r = rng(70991)
  const corners = new Float32Array(n * 4 * 3),
    initial = new Float32Array(n * 4 * 4),
    scatter = new Float32Array(n * 4 * 3),
    indices = []
  for (let j = 0; j < n; j++) {
    let p = 4 * j,
      a = [r(), r(), r(), r()],
      b = [r(), r(), r()]
    for (let k = 0; k < 4; k++) {
      initial.set(a, (p + k) * 4)
      scatter.set(b, (p + k) * 3)
      corners.set([k % 2 ? 1 : -1, k > 1 ? 1 : -1, 0], (p + k) * 3)
    }
    indices.push(p, p + 1, p + 2, p + 1, p + 3, p + 2)
  }
  geo.setIndex(indices)
  geo.setAttribute('position', new T.BufferAttribute(corners, 3))
  geo.setAttribute('initial', new T.BufferAttribute(initial, 4))
  geo.setAttribute('scatter', new T.BufferAttribute(scatter, 3))
  for (let k of ['footprint', 'roadUp', 'rightEdge', 'behind']) geo.setAttribute(k, patch.getAttribute(k))
  const mat = new T.ShaderMaterial({
    vertexShader: vs,
    fragmentShader: fs,
    uniforms,
    transparent: true,
    depthWrite: false,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = 6
  scene.add(mesh)
  return geo
}
