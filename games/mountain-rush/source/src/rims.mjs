import * as T from 'three'
import { texture, TAU } from './core.mjs'
import { U } from './light.mjs'

// Wheel lettering and load indices are embossed into the sidewall. They
// rotate about the axle together with the grooved contact surface.
export function sidewall() {
  let t = texture(
    2048,
    128,
    (g, w, h) => {
      g.fillStyle = '#000'
      g.fillRect(0, 0, w, h)
      for (let j = 0; j <= 1; j++) {
        let x = j * 1024
        g.fillStyle = '#cfcfcf'
        g.font = 'italic 800 46px Barlow'
        g.fillText('S I R A J', x + 24, 80)
        g.font = 'bold 20px Arial'
        g.fillStyle = '#777'
        g.fillText('305 / 35  R 21    108 Y', x + 212, 72)
        g.font = 'italic 800 42px Barlow'
        g.fillStyle = '#bdbdbd'
        g.fillText('F A Y F A    G T', x + 469, 79)
        g.font = 'bold 19px Arial'
        g.fillStyle = '#777'
        g.fillText('TUBELESS   •   RADIAL', x + 734, 70)
        for (let i = 0; i < 6; i++) {
          g.beginPath()
          g.moveTo(x + 960 + 8 * i, 84)
          g.lineTo(x + 973 + 8 * i, 42)
          g.lineWidth = i < 3 ? 5 : 3
          g.strokeStyle = '#c8c8c8'
          g.stroke()
        }
      }
    },
    false
  )
  return t
}

// Analytic shutter integration. The spoke arcs are intersected with a
// short exposure, preventing the wheel from appearing to spin backwards.
export function movingRim() {
  let u = { omega: { value: 0 }, design: { value: 0 }, ...U }
  let mat = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    side: T.FrontSide,
    vertexShader: `
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 void main(){
   v=position.yz;
   eye=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
   facing=(modelMatrix*vec4(normal,0.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
 `,
    fragmentShader: `
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 uniform float omega; uniform vec3 uSun; uniform vec3 uSunlight; uniform float uDusk;
 uniform highp samplerCube uStreetCube;
 uniform float uCapture;
 uniform float design;
 float p;
 float integral(float a,float halfWidth){
   // Integral of a periodic rectangular pulse over angle.
   a+=halfWidth;
   float n=floor(a/p);
   return n*2.*halfWidth+min(a-n*p,2.*halfWidth);
 }
 float swept(float a,float h,float travel){
   return (integral(a+travel,h)-integral(a-travel,h))/(2.*travel);
 }
 void main(){
  float r=length(v);
  p=design<.5?1.25663706:design<1.5?1.04719755:.62831853;
  float q=clamp((r-.057)/.215,0.,1.);
  float theta=atan(v.x,v.y)-q*(design<.5?.094:design<1.5?.399:.022);
  float travel=max(.013,abs(omega)*.00315);
  float w=(design<.5?mix(.021,.011,q):design<1.5?mix(.026,.015,q):mix(.012,.0068,q))/r;
  float w2=abs(design-1.)<.5?mix(.016,.006,q)/r:w;
  float arc=design<.5?.241*smoothstep(.08,.95,q):design<1.5?.191*smoothstep(.36,1.,q):.078*q;
  float core=min(1.,swept(theta-arc,w,travel)+swept(theta+arc,w2,travel));
  float trim=min(core,swept(theta-arc-w*.438,w*.366,travel)+swept(theta+arc+w2*.438,w2*.366,travel));
  vec3 N=normalize(facing);
  vec3 I=normalize(eye);
  vec3 glint=vec3(.22);
  if(uCapture<.5)glint=min(vec3(1.48),textureLod(uStreetCube,reflect(I,N),3.4).rgb);
  float rim=pow(1.-abs(dot(N,I)),4.);
  vec3 shade=vec3(.026,.028,.032)+glint*(.059+.24*rim);
  vec3 silver=vec3(.19,.205,.23)+glint*.65+uSunlight*pow(max(0.,dot(N,uSun)),4.)*.75;
  vec3 col=mix(shade,silver,trim/max(core,.001))*(1.-uDusk*.4);
  if(abs(design-1.)<.5)col*=vec3(1.28,.75,.38);
  gl_FragColor=vec4(col,clamp(core,0.,1.));
 }`,
  })
  return mat
}
