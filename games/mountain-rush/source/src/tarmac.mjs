import { ripple } from './shower.mjs'
export const roadDefs =
  ripple +
  `
uniform sampler2D uRoadColor;
uniform sampler2D uRoadNormal;
uniform sampler2D uFineNormal;
uniform sampler2D uGutter;
uniform sampler2D uWater;
uniform sampler2D uMirror;
uniform highp mat4 uMirrorView;
uniform vec4 uMirrorPlane;
uniform float uMirrorActive;
uniform float uWet;
uniform sampler2D uPrints;
uniform float uCentreS;
float satRoad(float f){return clamp(f,0.,1.);}
float expGlow(float x){return exp(-x*x);}
`
export const roadBase = `
float x=vStone.x,s=vStone.y;
float away=length(cameraPosition-vW);
vec2 roadUv=vec2(x,s);
vec4 macro=texture2D(uNoise,roadUv*vec2(.031,.0096));
vec4 longWear=texture2D(uNoise,roadUv*vec2(.213,.006));
vec4 micro=texture2D(uNoise,roadUv*.171);
float streak=(longWear.r-.5)*.92+(longWear.a-.5)*.29;
float puddleHeight=texture2D(uWater,vec2((x+8.)*.0625,s/2048.)).r+.29*(uWet-1.);
vec2 print=texture2D(uPrints,vec2((x+8.)*.0625,s/256.)).rg*(1.-smoothstep(74.,121.,abs(s-uCentreS)));
puddleHeight+=print.g*.18-print.r*.183;
float edge=smoothstep(5.05,6.27,abs(x)+.23*(micro.r-.5));
float wheelRuts=1.-smoothstep(.11,.54,abs(abs(abs(x)-2.42)-.89));
vec2 paving=roadUv/3.32+vec2(.164,.271)+.097*(macro.r-.5);
vec2 fineUV=mat2(.826,.563,-.563,.826)*roadUv*.626;
vec3 macroColor=texture2D(uRoadColor,paving).rgb;
vec3 pNormal=texture2D(uRoadNormal,paving).rgb;
vec3 qNormal=texture2D(uFineNormal,fineUV).rgb;
float aggregate=clamp(dot(macroColor,vec3(.27,.61,.12))*8.33,.085,2.04);
float breakup=(qNormal.b-.4)*.52+(pNormal.b-.77)*.45+(micro.g-.5)*.23;
float film=puddleHeight-.072*(aggregate-.85)-breakup*.31;
float aaFilm=clamp(fwidth(film)*.4,.018,.076);
float puddle=smoothstep(.528-aaFilm,.554+aaFilm,film);
float standing=smoothstep(.47,.72,puddleHeight);
float soaked=smoothstep(.10,.52,film+.1*wheelRuts);
float wet=clamp(.12+.33*soaked+.37*puddle+.18*standing,0.,1.);
float grain=(macro.a-.5)*.34+(micro.a-.5)*.16+(micro.g-.5)*.12+breakup*.92;
float wear=.98-print.r*.347+grain+streak*.59-wheelRuts*(.138+.28*(longWear.g-.5));
vec3 tarmac=mix(vec3(.055,.059,.064),vec3(.021,.024,.026),soaked)*mix(.48,1.04,aggregate)*wear;
if(edge>.001)tarmac=mix(tarmac,texture2D(uGutter,roadUv*.48).rgb*.72,edge*.9);
float line=abs(abs(x)-5.46);
float aa=min(.17,fwidth(x)*.52+.002);
float chips=(micro.g-.5)*.016+(qNormal.b-.4)*.011;
float border=1.-smoothstep(.089-aa,.089+aa,line+chips);
float stripe=1.-smoothstep(.062-aa,.062+aa,abs(x)+chips);
float dash=1.-smoothstep(1.76,1.83+min(.86,fwidth(s)),abs(mod(s,10.)-5.)+chips);
float white=max(stripe*dash,border);
vec3 paint=mix(vec3(.71,.70,.65),vec3(.95,.522,.041),step(5.,abs(x)));
float scars=.81-.33*smoothstep(.56,.73,micro.g)-.47*(1.-smoothstep(.19,.52,aggregate));
diffuseColor.rgb=mix(tarmac,paint*(.88+grain*.86)*(.93-.27*soaked),white*max(0.,scars));
diffuseColor.rgb*=1.-.49*smoothstep(5.43,6.27,abs(x));
`
export const roadGloss = `
vec3 viewVec=normalize(cameraPosition-vW);
vec3 surfN=normalize(vWN);
vec3 rightN=normalize(vRoadX);
vec3 tangent=cross(surfN,rightN);
vec2 roughXY=(pNormal.xy-.5)*1.32+mat2(.826,-.563,.563,.826)*(qNormal.xy-.5)*1.02;
vec2 waterXY=vec2(micro.g-.5,micro.a-.5)*.039+vec2(macro.r-.5,longWear.r-.5)*.021;
vec2 rippled=mix(roughXY*.57,roughXY*.053+.24*waterXY,puddle)+waterXY;
rippled+=print.g*.37*(micro.ga-.5);
vec3 rainRipple=vec3(0.);
if(uShower>.001&&away<26.){
 float scale=uShower*(1.-smoothstep(7.,26.,away));
 rainRipple=impact(roadUv,3.068,scale)+impact(roadUv,61.75,scale);
 rippled+=rainRipple.xy*(.021+.078*puddle)+vec2(micro.b-.5,macro.g-.5)*scale*.034;
}
float atten=1.-smoothstep(15.,108.,away);
float grazing=satRoad(dot(surfN,viewVec));
float fres=.026+.974*pow(1.-grazing,4.8);
vec3 rn=normalize(surfN+atten*(rightN*rippled.x+tangent*rippled.y));
vec3 incident=reflect(-viewVec,rn);
float mirrorBlend=0.;
vec3 specularSky=skyTint(incident)*.49;
if(uMirrorActive>0.&&away<126.){
 float dev=dot(uMirrorPlane,vec4(vW,1.));
 vec4 mpos=uMirrorView*vec4(vW-uMirrorPlane.xyz*dev,1.);
 vec2 mc=mpos.xy/(2.*max(mpos.w,.001))+.5;
 vec2 bend=(viewMatrix*vec4(rn-surfN,0.)).xy;
 vec2 delta=vec2(bend.x,-bend.y)*vec2(.137,.39);
 vec2 specCoord=mc+delta*(.64+grazing*.7);
 vec2 safe=min(mc,1.-mc);
 float fade=smoothstep(0.,.04,min(safe.x,safe.y));
 float lod=clamp((1.-wet)*3.46+.15+(1.-puddle)*.34+abs(dev)*.33,0.,4.3);
 vec3 mirror=textureLod(uMirror,clamp(specCoord,.001,.999),lod).rgb;
 mirrorBlend=fade*(1.-smoothstep(61.,122.,away))*(1.-smoothstep(.32,3.8,abs(dev)))*uMirrorActive;
 specularSky=mix(specularSky,min(mirror,vec3(19.)),mirrorBlend);
}
float flatFres=mix(fres,.19+.81*fres,puddle*.94);
float strength=(.09+wet*.84)*flatFres;
strength+=mix(.014,.066,soaked)*(1.-puddle)*satRoad(1.+breakup);
float smoothRoad=mix(.66,.97,puddle);
float cavity=satRoad(aggregate*.69+.41+breakup*.75);
strength*=mix(cavity,1.,puddle)*smoothRoad*(1.-edge*.33);
vec3 ground=mix(outgoingLight,specularSky,satRoad(strength*(1.-print.x*.27)));
float sunHit=max(dot(incident,uSun),0.);
float sunBroad=.032*pow(sunHit,28.)+.31*pow(sunHit,162.)+1.79*pow(sunHit,1230.);
float lightLevel=satRoad((outgoingLight.g/max(diffuseColor.g,.0001)-.431)*1.91);
float glint=lightLevel*(.44+.65*wet)*mix(.56,.99,aggregate)*sunBroad;
ground+=glint*uSunlight*(1.-.84*uRain)*uSunPower*.40;
float dark=max(uDusk,uRain*.62);
if(uDusk>.09&&away<105.){
 vec3 pool=vec3(0.);
 for(int i=0;i<8;i++){
   vec3 delta=uLamps[i]-vW;
   float d=dot(delta,delta);
   if(d>2025.||delta.y<0.)continue;
   vec3 L=normalize(delta);
   float diffuse=max(dot(L,surfN),0.);
   float slant=pow(max(0.,dot(incident,L)),34.+172.*wet);
   float streakLight=pow(max(0.,dot(normalize(incident.xz),normalize(L.xz))),238.)*pow(max(0.,dot(incident,L)),13.);
   float cover=(1.-smoothstep(721.,2025.,d))*L.y/(18.+d);
   pool+=amber*(diffuseColor.rgb*diffuse*cover*188.+(.173+wet*.94)*(slant*.93+streakLight*.27)*(.66+.34*aggregate));
 }
 ground+=pool*uDusk*(1.-smoothstep(65.,105.,away));
}
if(away<118.){
 vec3 beamLight=vec3(0.);
 float ao=1.;
 for(int i=0;i<6;i++){
  vec4 car=uCars[i];
  float along=(s-car.x)*car.z;
  if(abs(along)>59.)continue;
  float dx=(x-car.y)*car.z;
  float h=car.w*car.z;
  float lateral=dx*cos(h)-along*sin(h);
  float ahead=along*cos(h)+dx*sin(h);
  float tw=abs(lateral);
  if(abs(ahead)<3.6){
   float contact=(1.-smoothstep(.83,1.31,tw))*(1.-smoothstep(1.84,2.75,abs(ahead)));
   float tyre=expGlow((tw-.91)*6.7)*expGlow((abs(ahead)-1.408)*4.7);
   ao*=1.-.54*contact-.39*tyre;
  }
  if(ahead>2.05&&ahead<56.){
    float mask=smoothstep(2.1,5.,ahead)*(1.-smoothstep(12.,55.,ahead));
    float spread=.91+.148*ahead;
    float cone=expGlow((tw-.78)/spread);
    float tinted=.132+.329*dark-.339*uNight;
    if(uDusk>.09){
      float intensity=i==0?mainBeams(vW):chasing(i-1,vW)*.533;
      float darkPuddle=(1.-.79*puddle*wet)*(1.-.19*standing);
      beamLight+=led*intensity*beamsPower()*smoothstep(1.95,3.38,ahead)*(1.-smoothstep(47.,55.,ahead))*(diffuseColor.rgb*2.05+.022)*darkPuddle;
    }
    beamLight+=tinted*led*mask*cone*(diffuseColor.rgb*1.61+.011);
  }else if(ahead< -1.98&&ahead> -14.){
    float diff=abs(tw-.72);
    float stop=uTail[i];
    if(stop<0.){
      float stream=expGlow((tw+stop)*4.07)*expGlow((ahead+2.82)*1.73);
      beamLight+=vec3(.113,.208,.673)*stream*(.15+wet*.28+.133*uDusk);
      stop=.39;
    }
    float tail=smoothstep(2.,2.45,-ahead)*exp((ahead+2.)*(.87-wet*.3))*expGlow(diff*2.56);
    beamLight+=vec3(1.,.012,.002)*tail*(.042+.11*uDusk+wet*.184)*stop;
  }
 }
 ground*=max(ao,.019);
 ground+=beamLight*clamp(1.+grain*.63+breakup*.89,.18,1.63)*(1.-smoothstep(72.,118.,away));
}
ground+=rainRipple.z*(.18+wet*.51)*(.41*uSunlight+vec3(.26,.37,.53));
outgoingLight=ground;
`
