import * as T from 'three'
import { lampDecl } from './lamplight.mjs'
import { rng } from './core.mjs'
export function suspendedMist(scene, U) {
  const rand = rng(75613)
  let geo = new T.BufferGeometry()
  let p = new Float32Array(3900 * 3),
    props = new Float32Array(3900 * 4)
  for (let j = 0; j < 3900; j++) {
    p.set([rand() * 34, rand() * 15, rand() * 34], j * 3)
    props.set([rand(), rand(), rand(), rand()], j * 4)
  }
  geo.setAttribute('position', new T.BufferAttribute(p, 3))
  geo.setAttribute('traits', new T.BufferAttribute(props, 4))
  let mat = new T.ShaderMaterial({
    uniforms: U,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
   uniform float uNight;
   uniform float uClock;
   uniform vec3 uSun;
   uniform vec3 uSunlight;
   uniform float uDusk;
   uniform float uRain;
   uniform float uScreenHeight;
   ${lampDecl}
   attribute vec4 traits;
   varying vec4 vColor;
   void main(){
     vec3 space=vec3(34.,15.,34.);
     float t=uClock*(.64+traits.y*.67);
     vec3 wind=vec3(t*.86+.36*sin(t+traits.z*23.),-t*(.037+.15*traits.z)+.29*sin(t*.73+traits.x*27.),.21*t+.3*cos(t*1.42+traits.w*22.));
     vec3 delta=mod(position+wind-cameraPosition+space*.5,space)-space*.5;
     vec3 w=delta+cameraPosition;
     float d=length(delta);
     float falloff=(1.-smoothstep(7.,16.,d))*(1.-smoothstep(4.2,7.3,abs(delta.y)))*smoothstep(.45,1.65,d);
     float glint=pow(max(0.,dot(normalize(delta),uSun)),5.);
     float sparkle=.5+.5*sin(t*2.3+traits.y*64.);
     float alpha=(.085+.19*traits.z+.19*glint)*falloff*pow(traits.w,1.5)*(.52+.77*sparkle);
     vec3 radiance=vec3(.54,.68,.82)+uSunlight*(.32+glint*3.1)*(1.-.75*uRain);
     radiance*=1.-.748*uNight;
     radiance+=led*mainBeams(w)*beamsPower()*12.;
     vColor=vec4(radiance,alpha*(1.-.66*uDusk));
     vec4 eye=viewMatrix*vec4(w,1.);
     gl_Position=projectionMatrix*eye;
     float diameter=(.004+.017*traits.x)*uScreenHeight*projectionMatrix[1][1];
     gl_PointSize=clamp(.94+diameter/max(1.,d),1.05,17.);
   }`,
    fragmentShader: `
   varying vec4 vColor;
   void main(){
     vec2 off=gl_PointCoord-.5;
     float r=dot(off,off);
     gl_FragColor=vec4(vColor.rgb,vColor.a*(exp(-r*23.)+.07*exp(-r*6.)));
   }`,
  })
  let air = new T.Points(geo, mat)
  air.frustumCulled = false
  air.renderOrder = 9
  // Only the main camera sees the very near droplet layer.
  air.layers.set(1)
  scene.add(air)
}
