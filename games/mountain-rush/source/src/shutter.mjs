import { Matrix4, Vector4, Vector3, Quaternion } from 'three'

// Reproject a point from the *current* camera to the previous camera. Each
// moving body also has a local transform, so the scenery can streak without
// dragging the bonnet across the image. Wheel rotation is integrated by rims.
export const shutterCode = `
uniform mat4 lastClip;
uniform mat4 inCar[6];
uniform mat4 carToClip[6];
uniform vec4 carCentre[6];
uniform float exposureRatio;
uniform float spanLimit;
uniform int tapLimit;

vec2 streak(vec2 uv,float d){
 vec4 eye=vec4(rayAt(uv)*d,1.);
 vec4 prev=lastClip*eye;
 for(int j=0;j<6;j++){
   vec3 c=carCentre[j].xyz;
   vec3 rel=c-eye.xyz;
   if(dot(rel,rel)>8.68)continue;
   vec4 local=inCar[j]*eye;
   // A tight chassis volume above the contact plane excludes the asphalt.
   // The two mirrors and the rear wing need extra room on either side.
   float halfWidth=local.y>.714&&local.y<1.18?1.189:1.098;
   if(abs(local.z)>2.506||abs(local.x)>halfWidth||local.y<.018||local.y>1.57)continue;
   prev=carToClip[j]*local;
   break;
 }
 if(prev.w<=0.)return vec2(0.);
 vec2 travel=(uv-(prev.xy/prev.w*.5+.5))*exposureRatio;
 vec2 p=travel/screenStep;
 float px=sqrt(dot(p,p));
 return travel*(min(1.,spanLimit/max(.01,px))*smoothstep(.47,1.4,px));
}
vec3 expose(vec2 uv,vec3 base,float grain){
 if(exposureRatio<=0.)return base;
 float depth=metres(uv);
 if(uSeat>.5&&depth<1.7)return base;
 vec2 delta=streak(uv,depth);
 float extent=length(delta/screenStep);
 if(extent<.51)return base;
 // Fewer samples over short paths. Give the centre a little more weight
 // to preserve fine markings. Reject foreground objects crossing the path.
 float taps=min(float(tapLimit),ceil(1.+extent*.86));
 float w=1.46;
 vec3 sum=w*base;
 float scale=1./max(.07,depth*.235);
 for(int i=0;i<12;i++){
   if(float(i)>=taps)break;
   float t=(float(i)+.19+.62*grain)/taps-.57;
   vec2 xy=uv+delta*t;
   float dz=abs(metres(xy)-depth)*scale;
   float k=(1.-smoothstep(.36,1.,dz))*(1.-abs(t)*.54);
   sum+=texture2D(src,xy).rgb*k;
   w+=k;
 }
 return sum/w;
}
`
const matrices = () => Array.from({ length: 6 }, () => new Matrix4())
const uniform = (value) => ({ value })
export class Shutter {
  constructor() {
    this.uniforms = {
      lastClip: uniform(new Matrix4()),
      inCar: uniform(matrices()),
      carToClip: uniform(matrices()),
      carCentre: uniform(Array.from({ length: 6 }, () => new Vector4())),
      exposureRatio: uniform(0),
      spanLimit: uniform(0),
      tapLimit: uniform(0),
    }
    this.clip = new Matrix4()
    this.oldCars = matrices()
    this.prevVisible = new Array(6).fill(false)
    this.pos = new Vector3()
    this.rot = new Quaternion()
    this.prev = -1
    this.lens = null
  }
  update(cam, pack, time, lens, samples, height, boost = 0) {
    let u = this.uniforms
    let dt = time - this.prev
    let armed =
      this.prev >= 0 &&
      time >= 0 &&
      dt > 0.0001 &&
      dt < 0.14 &&
      this.lens === lens &&
      this.pos.distanceToSquared(cam.position) < 121 &&
      Math.abs(cam.quaternion.dot(this.rot)) > 0.99
    u.exposureRatio.value = 0
    if (armed) {
      let duration = 0.00271 + boost * 0.00314
      u.exposureRatio.value = Math.min(1.2, duration / dt)
      u.spanLimit.value = height * (0.0138 + boost * 0.0106)
      u.tapLimit.value = samples === 0 ? 5 : samples === 4 ? 12 : 9
      u.lastClip.value.multiplyMatrices(this.clip, cam.matrixWorld)
    }
    this.prev = time
    this.lens = lens
    if (time < 0) return
    for (let i = 0; i < 6; i++) {
      let car = pack[i]?.g,
        visible = !!car?.visible
      const centre = u.carCentre.value[i].set(0, 1e5, 0, 0)
      if (visible) {
        if (armed && this.prevVisible[i]) {
          let local = u.inCar.value[i]
          local.multiplyMatrices(cam.matrixWorldInverse, car.matrixWorld)
          centre.set(0, 0.716, 0, 1).applyMatrix4(local)
          local.invert()
          u.carToClip.value[i].multiplyMatrices(this.clip, this.oldCars[i])
        }
        this.oldCars[i].copy(car.matrixWorld)
      }
      this.prevVisible[i] = visible
    }
    this.clip.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    this.pos.copy(cam.position)
    this.rot.copy(cam.quaternion)
  }
}
