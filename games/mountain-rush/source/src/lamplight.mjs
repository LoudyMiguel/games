import { V } from './core.mjs'
// Headlamps are rigidly attached to the chassis. The surface, air and
// particulate passes share the same optics and pool of local luminaires.
export function addLights(U) {
  for (let n of ['uHead', 'uAim', 'uAcross']) U[n] = { value: V() }
  U.uChasers = { value: Array.from({ length: 15 }, () => V(0, -15000, 0)) }
  U.uLamps = { value: Array.from({ length: 8 }, () => V(0, -15000, 0)) }
}
export function alignLights(U, anchor, pack) {
  let rivals = U.uChasers.value
  for (let j = 0; j < 5; j++) {
    let driver = pack?.[j + 1]?.g
    if (!driver?.visible) {
      rivals[j * 3].set(0, -15000, 0)
      continue
    }
    let q = driver.quaternion
    rivals[j * 3].set(0, 0.604, -2.37).applyQuaternion(q).add(driver.position)
    rivals[j * 3 + 1].set(0, -0.019, -1).normalize().applyQuaternion(q)
    rivals[j * 3 + 2].set(1, 0, 0).applyQuaternion(q)
  }
  let q = anchor.quaternion
  U.uHead.value.set(0, 0.613, -2.375).applyQuaternion(q).add(anchor.position)
  U.uAim.value.set(0, -0.019, -1).normalize().applyQuaternion(q)
  U.uAcross.value.set(1, 0, 0).applyQuaternion(q)
}
const unused = V(0, -15000, 0)
export function nearestLamps(U, lit, pos) {
  if (U.uDusk.value < 0.09) return
  let nearest = []
  for (let sprite of lit) {
    if (!sprite.visible) continue
    let d = sprite.position.distanceToSquared(pos)
    if (d < 109 * 109) nearest.push({ p: sprite.position, d })
  }
  nearest.sort((a, b) => a.d - b.d)
  U.uLamps.value.forEach((u, i) => u.copy(nearest[i]?.p || unused))
}
export const lampDecl = `
uniform vec3 uHead;
uniform vec3 uAim;
uniform vec3 uAcross;
uniform vec3 uLamps[8];
uniform vec3 uChasers[15];
const vec3 led=vec3(.74,.883,1.);
const vec3 amber=vec3(1.,.548,.22);
float lampsAt(vec3 p,vec3 source,vec3 axis,vec3 across){
  vec3 v=p-source;
  float z=dot(v,axis);
  if(z<0.||z>70.)return 0.;
  float t=abs(dot(v,across));
  float h=dot(v,cross(across,axis));
  vec2 q=vec2(t-.732,h+.008*z)/vec2(.102+.213*z,.064+.077*z);
  float cone=exp(-dot(q,q));
  vec2 wide=vec2(t-.735,h)/vec2(.31+.36*z,.12+.17*z);
  float spill=exp(-dot(wide,wide));
  float cutoff=1.-.884*smoothstep(.115+.022*z,.153+.08*z,h);
  float falloff=(1.-smoothstep(41.,70.,z))/(1.+.00197*z*z);
  return (cone+.26*spill)*falloff*cutoff;
}
float mainBeams(vec3 p){return lampsAt(p,uHead,uAim,uAcross);}
float chasing(int i,vec3 p){return lampsAt(p,uChasers[i*3],uChasers[i*3+1],uChasers[i*3+2]);}
float beamsPower(){
 return .73*uDusk+1.12*uNight+.13*uRain;
}
`
export const lampFn = `
vec3 lampDiffuse(vec3 p,vec3 N,vec3 albedo,float metal){
 vec3 rgb=vec3(0.);
 if(uDusk>.09){
   vec3 eye=normalize(cameraPosition-p);
   float halo=mainBeams(p);
   float lit=max(0.,dot(N,-uAim));
   rgb=(.082+lit)*led*halo*beamsPower()*(albedo*2.7+.035);
   if(distance(p,cameraPosition)<77.){
     float rivals=0.;
     for(int i=0;i<5;i++){
       if(uChasers[i*3].y==-15000.)continue;
       float beam=chasing(i,p);
       float impact=max(0.,dot(N,-uChasers[i*3+1]));
       rivals+=beam*(.08+impact);
     }
     rgb+=led*beamsPower()*min(.81,rivals*.7)*(albedo*1.2+.022);
   }
   if(distance(p,cameraPosition)<93.){
    for(int i=0;i<8;i++){
     if(uLamps[i].y==-15000.)break;
     vec3 delta=uLamps[i]-p;
     float d=dot(delta,delta);
     if(d>441.||delta.y<0.)continue;
     vec3 dir=delta*inversesqrt(.001+d);
     float att=(1.-smoothstep(187.,441.,d))*dir.y*dir.y/(24.+d);
     float spec=pow(max(0.,dot(N,normalize(dir+eye))),48.+89.*metal);
     rgb+=amber*(albedo*max(.0,dot(dir,N))+(.068+metal*.38)*spec)*att*158.*uDusk;
    }
   }
 }
 return rgb;
}
`
export const litAir = `
float beamsInMist(vec3 eye,vec3 ray,float reach,float jitter){
 float stepSize=min(64.,reach)/18.;
 float flux=0.;
 for(int i=0;i<18;i++){
   vec3 p=eye+ray*((float(i)+jitter)*stepSize);
   float instability=textureLod(uNoise,p.xz*.0071+vec2(.007,.002)*uClock,1.).x;
   flux+=mainBeams(p)*(.39+instability);
 }
 float forward=max(dot(-ray,uAim),0.);
 return flux*stepSize*(.0021+.0043*pow(forward,3.))*beamsPower();
}
float streetMist(vec3 eye,vec3 ray,float reach){
 float light=0.;
 for(int i=0;i<8;i++){
   if(uLamps[i].y==-15000.)break;
   vec3 toLamp=uLamps[i]-eye;
   float z=clamp(dot(ray,toLamp),0.,reach);
   vec3 p=toLamp-ray*z;
   float d=dot(p,p);
   if(d<124.){
    float bulb=exp(-3.2*d)*.089+.009*exp(-d*.093);
    float under=exp(-.072*d)*smoothstep(-.4,3.,p.y)*.026;
    light+=bulb+under;
   }
 }
 return light*uDusk;
}
`
