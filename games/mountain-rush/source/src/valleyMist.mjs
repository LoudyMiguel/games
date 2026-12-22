import { bankShape } from './banks.mjs'
const { width, base, height } = bankShape

// Longer, increasingly spaced samples bridge the local mist and the far sky.
// The valley layer uses a directional shadow map and the relief cache. The
// same air parcel can be lit from above and seen against a shaded slope.
export const valleyFog = `
uniform highp sampler2DShadow uValleyShadow;
uniform sampler2D uRelief;
uniform mat4 uSunClip;
uniform float uShadowStep;
uniform float valleyAmount;
float sunlightAt(vec3 p){
 vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 q.z-=.00012;
 return mix(texture(uValleyShadow,q),.69,smoothstep(.433,.498,edge));
}
vec2 valleyAir(vec3 ray,float distanceToSurface,float j){
 float maxRange=min(distanceToSurface,1100.);
 if(maxRange<68.||uShadowStep==0.||valleyAmount<=0.)return vec2(0.);
 float tau=0.,sun=0.;
 int count=volumeSteps>22?20:volumeSteps>11?14:7;
 if(maxRange<278.)count=max(6,count/2);
 float ds=1./float(count);
 float wind=.83*uClock;
 for(int i=0;i<20;i++){
   if(i>=count)break;
   float f=(float(i)+j)*ds;
   float t=mix(68.,maxRange,.205*f+.795*f*f);
   float stepM=(maxRange-68.)*ds*(.205+1.59*f);
   vec3 p=camPos+ray*t;
   vec2 inMap=vec2(p.x,-p.z)/2560.+.5;
   float rise=p.y-textureLod(uRelief,inMap,0.).a;
   float valley=exp(-.018*abs(rise-22.));
   float loft=.51*exp(-.008*abs(p.y-214.));
   vec3 w=p-vec3(wind,.06*wind,wind*.37);
   vec2 a=(w.xz+vec2(1.42*w.y,-.92*w.y))*.00071;
   vec2 b=vec2(w.z*.843-w.x*.41,w.y*2.2+w.x*.42)*.00183;
   float noise=textureLod(uNoise,a,1.3).r*.79+textureLod(uNoise,b,1.5).g*.21;
   float cloud=smoothstep(.422,.657,noise);
   float density=.000113+.00057*cloud*(valley*1.47+loft);
   float extinct=exp(-t*.00156);
   float layer=stepM*extinct*density*uFog;
   sun+=sunlightAt(p)*layer*exp(-tau);
   tau+=layer;
 }
 return vec2(1.-exp(-tau),sun)*valleyAmount;
}

uniform highp sampler3D uBanks;
// Ray march the elongated banks only up to the first visible surface.
// This allows several forested ridges to disappear and re-emerge in
// the same valley without cutting any of their silhouettes.
vec2 mountainAir(vec3 ray,float reach,float j){
 vec2 air=valleyAir(ray,reach,j);
 if(reach<122.||valleyAmount<=0.)return air;
 float upper=min(reach,3270.);
 float lower=max(95.,610.-length(camPos.xz));
 if(upper<=lower)return air;
 vec3 wind=vec3(91.*sin(uClock*.011),2.8*sin(uClock*.027),54.*sin(uClock*.013));
 float extent=upper-lower;
 int count=volumeSteps>22?30:volumeSteps>11?21:11;
 float stepM=extent/float(count);
 float tau=0.,lit=0.;
 for(int i=0;i<30;i++){
   if(i>=count)break;
   float t=lower+(float(i)+.29+.42*j)*stepM;
   vec3 p=camPos+ray*t;
   vec3 w=p-wind;
   // Empty border texels clamp to zero. Keep the full possible vertical
   // displacement of the rolling cloud noise (36.5 + 9.5 metres).
   if(t<=125.||abs(w.x)>${width / 2}.||abs(w.z)>${width / 2}.||
       w.y<${base - 46}.||w.y>${base + height + 46}.)continue;
   vec4 roll=textureLod(uNoise,w.xz*.000647+vec2(.0003,-.0002)*uClock,1.5);
   w.y+=(roll.r-.5)*73.+(roll.g-.5)*19.;
   vec3 coord=w.xzy-vec3(0.,0.,${base}.);
   vec3 loc=coord/vec3(${width}.,${width}.,${height}.)+vec3(.5,.5,0.);
   float cloud=textureLod(uBanks,loc,0.).r;
   if(cloud>.0008){
     // Soften the near edge. Preserve the view of the racing line.
     vec2 noiseUV=w.xz*.0012+vec2(w.y*.0016,w.y*-.0017);
     vec4 turbulence=textureLod(uNoise,noiseUV,1.4);
     float curl=smoothstep(.318,.701,turbulence.r*.81+turbulence.g*.19)*1.61+.204;
     float s=cloud*(255./32768.)*curl*smoothstep(125.,543.,t)*stepM;
     float sk=uShadowStep>0.?sunlightAt(p):.68;
     lit+=s*(.704+.366*sk);
     tau+=s;
   }
 }
 float cloud=(1.-exp(-tau*.914))*valleyAmount;
 float opacity=(1.-air.x)*cloud;
 return air+vec2(opacity,opacity*lit/max(tau,.0001));
}
`
export const mixValley = `
 vec4 lighting=localLights/max(fac,.0001);
 vec3 highHaze=mix(uMist,vec3(.32,.39,.51),.065)*(1.-.34*uDusk);
 float forwardScatter=.149+.123*pow(sn,4.)+.652*pow(sn,19.);
 vec3 shaftLight=uSunlight*forwardScatter*(.79+.61*sn)*uSunPower+vec3(.028,.068,.105)*(1.-.9*uDusk);
 color=mix(color,highHaze,lighting.z)+lighting.w*shaftLight;
`
