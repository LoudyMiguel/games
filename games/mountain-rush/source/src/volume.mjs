import * as T from 'three'
import { lampDecl, litAir } from './lamplight.mjs'
import { bankTexture } from './banks.mjs'
import { valleyFog, mixValley } from './valleyMist.mjs'
import { V, clamp } from './core.mjs'
// Reconstruct eye-space positions from the opaque depth, then integrate
// inscattering against the directional shadow map. A sparse obscurance
// estimate shares the same reduced resolution buffer.
export const depthCode = `
uniform highp sampler2D zBuffer;
uniform vec4 frustum;
uniform vec2 clipRange;
uniform mat4 viewToWorld;
uniform vec2 screenStep;
uniform float uRain;
uniform vec3 uSun;
uniform vec3 uMist;
uniform vec3 uSunlight;
uniform float uFog;
uniform float uDusk;
uniform float uNight;
float linearDepth(float z){
 return clipRange.x*clipRange.y/(clipRange.y*(1.-z)+clipRange.x*z);
}
float metres(vec2 uv){return linearDepth(texture2D(zBuffer,uv).r);}
vec3 rayAt(vec2 uv){return vec3((2.*uv-1.+frustum.zw)*frustum.xy,-1.);}
// Resolve reduced-resolution pixels to a single depth texel. Derive both
// tangents from integer neighbours of that texel, even on pixel boundaries.
ivec2 screenTexel(vec2 uv){return ivec2(floor(uv*vec2(textureSize(zBuffer,0))+.01));}
vec3 eyeTexel(ivec2 i){
 ivec2 q=clamp(i,ivec2(0),textureSize(zBuffer,0)-1);
 float d=linearDepth(texelFetch(zBuffer,q,0).r);
 return rayAt((vec2(i)+.5)*screenStep)*d;
}
vec3 eyeAt(vec2 uv){return eyeTexel(screenTexel(uv));}
float random(vec2 n){return fract(52.982*fract(dot(n,vec2(.06711,.005837))));}
`
export const scatterFrag =
  depthCode +
  lampDecl +
  `
layout(location=1) out highp vec4 localLight;
varying vec2 vUv;
uniform sampler2D uNoise;
uniform vec3 camPos;
uniform float uClock;
uniform float uSunPower;
uniform mat4 shaftMatrix;
uniform sampler2D shadowTex;
uniform int volumeSteps;
uniform int aoSteps;
${litAir}
${valleyFog}
float occlusion(vec3 center,float j){
 float reach=aoSteps>=10?529.:155.;
 if(-center.z>reach||aoSteps==0)return 0.;
 // The close kernel covers hinges and tyres. At altitude, keep a roughly
 // constant pixel footprint for the contact of houses and trees with soil.
 float broad=smoothstep(44.,367.,-center.z);
 float radius=1.+broad*3.94;
 vec2 pixel=screenStep;
 ivec2 q=screenTexel(vUv);
 vec3 right=eyeTexel(q+ivec2(1,0))-center;
 vec3 left=center-eyeTexel(q-ivec2(1,0));
 vec3 up=eyeTexel(q+ivec2(0,1))-center;
 vec3 down=center-eyeTexel(q-ivec2(0,1));
 vec3 N=normalize(cross(abs(right.z)<abs(left.z)?right:left,abs(up.z)<abs(down.z)?up:down));
 vec2 r=min(vec2(.039,.065),vec2(.45*radius)/(-center.z*frustum.xy));
 float bright=0.,n=0.;
 vec2 v=vec2(cos(j*6.283),sin(j*6.283));
 for(int i=0;i<18;i++){
  if(i>=aoSteps)break;
  float scale=(float(i)+.435+.5*j)/float(aoSteps);
  v=mat2(-.7374,.6755,-.6755,-.7374)*v;
  vec2 u=vUv+v*(r*scale*scale+pixel*1.41);
  vec3 delta=eyeAt(u)-center;
  float dist=length(delta);
  float atten=1.-smoothstep(.025,1.14*radius,dist);
  bright+=max(0.,dot(N,delta)/max(.0001,dist)-.149)*atten;
  n+=1.;
 }
 return min(.69,bright/max(n,1.)*2.63)*(1.-broad*.13)*(1.-smoothstep(.58*reach,reach,-center.z));
}
float direct(vec3 coord){
 float edges=max(abs(coord.x-.5),abs(coord.y-.5));
 if(edges>.5||coord.z<0.||coord.z>1.)return .68;
 vec4 p=texture2D(shadowTex,coord.xy);
 float depth=dot(p,vec4(.99609375,.003890991,.0000152,.0000000596));
 float lit=smoothstep(-.0012,.00019,depth-coord.z);
 return mix(lit,.68,smoothstep(.424,.5,edges));
}
void main(){
 vec3 eye=eyeAt(vUv);
 float reach=min(length(eye),105.);
 vec3 ray=normalize(mat3(viewToWorld)*eye);
 float j=random(gl_FragCoord.xy);
 float ao=occlusion(eye,j);
 float scattering=0.,density=0.;
 vec3 p0=(shaftMatrix*vec4(camPos,1.)).xyz;
 vec3 ds=(shaftMatrix*vec4(ray,0.)).xyz;
 float stepLen=reach/float(volumeSteps);
 float h=0.;
 for(int i=0;i<34;i++){
   if(i>=volumeSteps)break;
   float d=(float(i)+j)*stepLen;
   vec3 p=camPos+ray*d;
   vec2 st=(p.xz+vec2(p.y*.72,p.y*1.72)+vec2(uClock*.52,.28*uClock))*.0047;
   vec4 a=textureLod(uNoise,st,.6);
   vec4 b=textureLod(uNoise,st.yx*.27+p.y*.006,1.4);
   float turbulence=.66*a.r+.14*a.a+.2*b.g;
   float cloud=smoothstep(.475,.758,turbulence);
   float uplift=exp(-abs(p.y-camPos.y)*.056);
   float moisture=(.35+(.38+cloud*1.7)*uplift)*(.00093+.00067*uRain)*uFog;
   float sigma=moisture*stepLen;
   vec3 q=p0+ds*d;
   float lit=direct(q);
   if(uShadowStep>0.){
     float gap=max(abs(q.x-.5),abs(q.y-.5));
     if(gap>.403)lit=mix(lit,sunlightAt(p),smoothstep(.403,.5,gap));
   }
   scattering+=lit*sigma*exp(-density);
   density+=sigma;
 }
 localLight=vec4(0.,0.,mountainAir(ray,length(eye),fract(j+.417)));
 if(uDusk>.09){
   float beams=beamsInMist(camPos,ray,reach,j);
   float sodium=streetMist(camPos,ray,reach);
   localLight.xy=vec2(beams,sodium);
 }
 // Reserve B for eye-space obscurance, and A for depth-aware resampling.
 gl_FragColor=vec4(density,scattering,ao,min(1.,log2(1.-eye.z)/12.));
}
`
export const resolveCode =
  depthCode +
  lampDecl +
  `
uniform sampler2D streetVolume;
uniform sampler2D atmosphere;
uniform vec2 fogStep;
uniform float uSunPower;
vec3 resolveAir(vec3 color,vec2 uv){
 float z=metres(uv);
 vec3 volume=vec3(0.);
 vec4 localLights=vec4(0.);
 float fac=0.;
 vec2 offset=fract(uv/fogStep-.5);
 vec2 mid=uv-offset*fogStep;
 for(int i=0;i<4;i++){
  vec2 corner=vec2(float(i%2),float(i/2));
  vec4 d=texture2D(atmosphere,mid+corner*fogStep);
  vec2 uvw=1.-abs(offset-corner);
  float dz=abs(min(z,4095.)+1.-exp2(d.a*12.));
  float weight=(uvw.x*uvw.y+.067)/(1.+dz*28./max(1.,z));
  localLights+=texture2D(streetVolume,mid+corner*fogStep)*weight;
  volume+=d.rgb*weight;fac+=weight;
 }
 volume/=max(fac,.0001);
 color*=1.-volume.b*.89;
 vec3 ray=normalize(mat3(viewToWorld)*rayAt(uv));
 float sn=max(0.,dot(ray,uSun));
 float phase=.108+.42*pow(sn,4.)+1.82*pow(sn,25.);
 float fog=1.-exp(-volume.r);
 vec3 ambient=mix(uMist*.55,vec3(.26,.37,.49),.22)*(1.-.55*uDusk);
 vec3 direct=uSunlight*(.59+.41*sn)*phase*uSunPower*.72;
 ${mixValley}
 color=mix(color,ambient,fog)+volume.g*direct;
 color+=(led*localLights.x+amber*localLights.y)/max(fac,.0001);
 return color;
}
`
export const uni = (value) => ({ value })
export function volumeUniforms(U) {
  return {
    ...U,
    uBanks: uni(bankTexture()),
    valleyAmount: uni(1),
    zBuffer: uni(null),
    viewToWorld: uni(new T.Matrix4()),
    frustum: uni(new T.Vector4()),
    clipRange: uni(new T.Vector2()),
    screenStep: uni(new T.Vector2()),
    camPos: uni(V()),
    shaftMatrix: uni(new T.Matrix4()),
    shadowTex: uni(null),
    aoSteps: uni(11),
    volumeSteps: uni(19),
    atmosphere: uni(null),
    streetVolume: uni(null),
    fogStep: uni(new T.Vector2()),
  }
}
export function linkVolume(u, cam, sun, rt, sky, samples) {
  const pe = cam.projectionMatrix.elements
  u.viewToWorld.value.copy(cam.matrixWorld)
  u.frustum.value.set(1 / pe[0], 1 / pe[5], pe[8], pe[9])
  u.clipRange.value.set(cam.near, cam.far)
  u.camPos.value.copy(cam.position)
  u.shadowTex.value = sun.shadow.map.texture
  u.shaftMatrix.value.copy(sun.shadow.matrix)
  u.zBuffer.value = rt.depthTexture
  u.screenStep.value.set(1 / rt.width, 1 / rt.height)
  u.streetVolume.value = sky.textures[1]
  u.atmosphere.value = sky.texture
  u.fogStep.value.set(1 / sky.width, 1 / sky.height)
  u.aoSteps.value = samples === 0 ? 6 : samples === 4 ? 16 : 11
  u.volumeSteps.value = samples === 0 ? 10 : samples === 4 ? 30 : 20
}
