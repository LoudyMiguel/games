import * as T from 'three'
import { pipePoint } from './stern.mjs'
import { sides } from './bodywork.mjs'

// Positions in chassis coordinates share the same outlet centres and
// swept lip as the tail mesh. Each type uses just one instanced draw.
export function outlets(model) {
  const jets = []
  for (let side of sides) {
    const [x, y, z] = pipePoint(model, side)
    for (let i = 0; i < (model === 0 ? 2 : 1); i++) {
      const d = model === 0 ? (i - 0.5) * 0.177 : 0
      jets.push([
        x + d * side,
        y,
        z + 0.032 - 0.271 * d,
        model === 2 ? 0.127 : model === 1 ? 0.078 : 0.063,
        model === 1 ? 0.078 : 0.065,
      ])
    }
  }
  return jets
}

const shape = new T.BoxGeometry()
const vert = `
varying vec3 at,eye;
varying float phase;
void main(){
 mat4 local=modelViewMatrix*instanceMatrix;
 eye=inverse(local)[3].xyz;
 phase=instanceMatrix[3].x*49.7;
 at=position;
 gl_Position=projectionMatrix*local*vec4(position,1.);
}
`
// Intersect the view ray with a short volume behind each pipe. The core
// narrows as it cools and the shock cells move independently. The same
// material is visible from the side and in the road reflection.
const frag = `
uniform float seconds;
varying vec3 at,eye;
varying float phase;
void main(){
 vec3 rd=normalize(at-eye)+vec3(.000001);
 vec3 farSide=(sign(rd)*.5-at)/rd;
 float run=max(0.,min(farSide.x,min(farSide.y,farSide.z)));
 float beat=seconds*34.+phase;
 float pulse=.52+.236*sin(beat)+.147*sin(beat*1.873)+.094*sin(beat*2.954);
 float amber=smoothstep(.693,.89,pulse);
 float scale=.43+.573*pulse;
 vec3 rgb=vec3(0.);
 for(int i=0;i<9;i++){
   vec3 p=at+rd*(run*((float(i)+.5)/9.));
   float z=(p.z+.5)/scale;
   vec2 q=p.xy*3.95;
   q+=z*vec2(sin(z*9.-beat),sin(z*11.+beat*1.341)-.32)*.153;
   float rip=sin(z*27.-beat*1.427+q.x*4.8-q.y*2.7);
   float diam=max(.01,(.81-.667*z+.091*rip));
   float edge=dot(q,q)/(diam*diam);
   float glow=exp2(-2.37*edge)*max(0.,1.-z);
   float core=exp2(-6.1*edge-4.45*z);
   rgb+=mix(vec3(.177,.311,1.49),vec3(1.65,.352,.046),amber)*glow*(1.31+.41*rip);
   rgb+=vec3(.537,1.31,1.74)*core*2.;
 }
 gl_FragColor=vec4(rgb*(run*.34)*(.61+pulse),1.);
}
`
export function exhaust(model) {
  const points = outlets(model)
  const mat = new T.ShaderMaterial({
    uniforms: { seconds: { value: 0 } },
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    toneMapped: false,
  })
  const jets = new T.InstancedMesh(shape, mat, points.length)
  const depth = model === 1 ? 0.676 : 0.546
  points.forEach(([x, y, z, w, h], i) => {
    jets.setMatrixAt(i, new T.Matrix4().makeScale(w * 4, h * 4, depth).setPosition(x, y, z + depth * 0.5))
  })
  jets.name = 'Exhaust gas'
  jets.visible = false
  return jets
}
