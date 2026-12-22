import * as T from 'three'
import { rng, PI, TAU, sin, cos, clamp, mix, round, smooth } from './core.mjs'

// RG is the slope field of the water, B the footprint, A the meniscus.
// Bake the microscopic surfaces once so that the drops stay on the car,
// and use mip filtering so distant drops converge to a soft clear coat.
export function dropletMap() {
  const n = 1024,
    d = new Uint8Array(n * n * 4),
    random = rng(68054)
  for (let i = 0; i < d.length; i += 4) {
    d[i] = d[i + 1] = 128
  }
  for (let j = 0; j < 8400; j++) {
    const cx = random() * n,
      cy = random() * n,
      r = 0.87 + Math.pow(random(), 4.7) * 5.28
    const ax = r * (0.77 + 0.32 * random()),
      ay = r * (0.89 + 0.56 * random())
    let phase = random() * TAU
    for (let i = Math.floor(cx - ax - 2); i <= cx + ax + 2; i++)
      for (let k = Math.floor(cy - ay - 2); k <= cy + ay + 2; k++) {
        const dst = (((k + n) % n) * n + ((i + n) % n)) * 4
        let x = (i - cx) / ax,
          y = (k - cy) / ay
        let a = Math.atan2(x, y),
          q = Math.sqrt(x * x + y * y) * (1 + 0.073 * sin(3 * a + phase) + 0.042 * cos(6 * a - phase))
        if (q > 1.12) continue
        const mask = 1 - smooth(0.814, 1.105, q)
        if (d[dst + 2] > mask * 255) continue
        d[dst] = round(128 + 116 * clamp(x, -1, 1) * mask)
        d[dst + 1] = round(128 + 116 * clamp(y, -1, 1) * mask)
        d[dst + 2] = round(mask * 255)
        d[dst + 3] = round(255 * smooth(0.47, 0.93, q) * mask)
      }
  }
  const t = new T.DataTexture(d, n, n, T.RGBAFormat)
  t.minFilter = T.LinearMipmapLinearFilter
  t.magFilter = T.LinearFilter
  t.generateMipmaps = true
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 4
  t.needsUpdate = true
  return t
}
export const clearTypes = ['paint', 'windscreen', 'carbon', 'satin']
export const clearDecl = `
uniform sampler2D uDrops;
uniform highp samplerCube uStreetCube;
uniform float uCapture;
varying vec3 vLocal;
varying vec3 vAxis;
vec2 paintUV(vec3 p,vec3 n){
 vec3 a=abs(n);
 return a.y>=max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy;
}
`
export const coatBase = `
 vec2 anchor=paintUV(vLocal,vAxis);
 vec4 meniscus=texture2D(uDrops,anchor*1.406+.31);
 float droplet=smoothstep(.041,.75,meniscus.b);
 vec2 microSlope=meniscus.rg*2.-1.00392;
 float flake=texture2D(uNoise,anchor*1.22).b;
 diffuseColor.rgb*=1.+(flake-.5)*.16;
`
export const weave = `
 vec2 braid=vec2(anchor.x+anchor.y,anchor.x-anchor.y)*1050.;
 float weaveMask=1.-smoothstep(1.6,7.3,length(fwidth(braid)));
 float thread=(sin(braid.x)+cos(braid.y)+.47*sin(5.*braid.y));
 diffuseColor.rgb*=1.+.28*weaveMask*thread;
`
export function coatGloss(type) {
  const style = {
    paint: [0.094, 1.11, 0.4],
    windscreen: [0.209, 0.64, 0.74],
    carbon: [0.035, 2.27, 0.29],
    satin: [0.083, 1.65, 0.48],
  }[type]
  return `
 if(uCapture<.5){
   vec3 V=normalize(vW-cameraPosition);
   vec3 N=normalize(normal*mat3(viewMatrix));
   vec3 T=normalize(abs(N.y)>.97?cross(N,vec3(0,0,1)):cross(N,vec3(0,1,0)));
   vec3 B=cross(N,T);
   float ndv=max(dot(N,-V),0.);
   float edge=pow(1.-ndv,4.);
   float coat=${style[0]}+edge*${style[2]};
   float glaze=texture2D(uNoise,anchor*.072).g-.5;
   vec3 slick=normalize(N+(T*glaze+B*(flake-.5))*.023);
   vec3 r=reflect(V,slick);
   vec3 envSpec=textureLod(uStreetCube,r,${style[1]}+glaze*.8).rgb;
   vec3 bead=normalize(slick+.85*(microSlope.x*T+microSlope.y*B));
   vec3 ray=reflect(V,bead);
   vec3 flash=textureLod(uStreetCube,ray,.62).rgb;
   envSpec=mix(envSpec,min(flash,vec3(5.2)),droplet*.9);
   float sunSpot=pow(max(0.,dot(ray,uSun)),115.)*droplet;
   float occl=smoothstep(.09,.46,vLocal.y);
   outgoingLight=mix(outgoingLight,min(envSpec,vec3(7.6)),min(.97,coat+.23*droplet)*(.33+.67*occl));
   outgoingLight+=uSunlight*sunSpot*uSunPower*.42;
   outgoingLight*=1.-meniscus.a*.24;
 }
`
}
export const gripDecl = `
uniform sampler2D uSidewall;
varying vec3 vLocal;
varying vec3 vAxis;
`
export const gripBase = `
 float diam=length(vLocal.yz);
 float run=atan(vLocal.y,vLocal.z)*.159154943;
 float width=vLocal.x;
 float longitudinal=abs(fract((width+.009)*20.)-.5);
 float grooved=(1.-smoothstep(.05,.114,longitudinal))*step(abs(width),.095);
 float slit=abs(fract(run*62.-abs(width)*11.)-.5);
 float carve=1.-smoothstep(.034,.143,slit);
 carve*=smoothstep(.019,.072,abs(width));
 float rim=1.-smoothstep(.055,.12,abs(fract(run*99.)-.5));
 float grip=mix(.21*rim,max(grooved,carve),smoothstep(.351,.365,diam));
 float raised=texture2D(uSidewall,vec2(run+.5,(diam-.285)*15.68)).r*step(.119,width);
 float mottled=texture2D(uNoise,vec2(width,run*2.)*.934).g;
 diffuseColor.rgb*=(.64+.65*mottled)*(1.-grip*.78);
`
export const gripFinish = `
 outgoingLight*=1.-grip*.62;
 outgoingLight=outgoingLight*(1.+.67*raised)+vec3(.063,.066,.07)*raised;
 outgoingLight+=vec3(.011,.012,.015)*(1.-grip)*mottled*smoothstep(.24,.37,diam);
`
export const filmUniforms = `
uniform sampler2D uVinyl;
uniform float uStriped;
uniform float uTeam;
`
export const film = `
 float positionX=abs(vLocal.x);
 float sideMask=smoothstep(.667,.723,positionX)*(1.-smoothstep(.86,.982,vLocal.y))*smoothstep(.114,.154,vLocal.y);
 vec2 panel=vec2(.5+vLocal.z/5.12,vLocal.y/2.56);
 if(vLocal.x>0.)panel.x=1.-panel.x;
 else panel.y+=.5;
 vec4 wrapPaint=texture2D(uVinyl,panel);
 float label=uTeam*sideMask*wrapPaint.a;
 float brightness=dot(diffuseColor.rgb,vec3(.32,.54,.14));
 float white=1.-smoothstep(.042,.088,brightness);
 vec3 primary=mix(vec3(.004,.006,.012),vec3(.935,.884,.748),white);
 vec3 trimPaint=mix(vec3(.91,.903,.76),vec3(.64,.292,.033),white);
 float w=max(.001,fwidth(positionX));
 float bar=smoothstep(.021-w,.021+w,positionX)-smoothstep(.178-w,.178+w,positionX);
 float trim=smoothstep(.19-w,.19+w,positionX)-smoothstep(.203-w,.203+w,positionX);
 float across=smoothstep(.446,.493,vLocal.y)*uStriped;
 diffuseColor.rgb=mix(diffuseColor.rgb,primary,across*bar);
 diffuseColor.rgb=mix(diffuseColor.rgb,trimPaint,across*trim);
 diffuseColor.rgb=mix(diffuseColor.rgb,wrapPaint.rgb,label);
`
