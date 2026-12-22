export const surfaceDefs = `
 uniform sampler2D uStone;
 uniform sampler2D uStoneN;
 uniform sampler2D uMoss;
 uniform sampler2D uConcrete;
 uniform sampler2D uStucco;
 uniform sampler2D uRock;
 uniform sampler2D uRockN;
 uniform sampler2D uGrass;
 uniform sampler2D uGroundCover;
 uniform sampler2D uGroundCoverN;
 uniform sampler2D uGutter;

 vec3 faceWorld(vec3 p){return normalize(cross(dFdx(p),dFdy(p)));}
 mat3 surfaceFrame(vec3 N,vec3 pos,vec2 coord){
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec2 a=dFdx(coord),b=dFdy(coord);
   vec3 side=cross(dy,N),up=cross(N,dx);
   vec3 T=side*a.x+up*b.x;
   vec3 B=side*a.y+up*b.y;
   float l=inversesqrt(max(1.e-15,max(dot(T,T),dot(B,B))));
   return mat3(T*l,B*l,N);
 }
 vec2 wallUv(vec3 p){
   vec3 n=abs(faceWorld(p));
   if(n.y>max(n.x,n.z))return p.xz;
   return vec2(n.x>n.z?p.z:p.x,p.y);
 }
 vec3 blendAxes(sampler2D sheet,vec3 p,vec3 n){
   vec3 wt=n*n;wt*=wt;wt/=max(.0001,dot(wt,vec3(1.)));
   return texture2D(sheet,p.zy).rgb*wt.x+texture2D(sheet,p.xz).rgb*wt.y+texture2D(sheet,p.xy).rgb*wt.z;
 }
`
export const terrainColor = `
vec3 shape=normalize(vWN);
float zEye=length(cameraPosition-vW);
vec2 catchment=vW.xz+vW.y*vec2(.318,-.163);
vec4 moisture=texture2D(uNoise,catchment*.00112);
vec4 drift=texture2D(uNoise,vec2(vW.x-.8*vW.z,vW.y+.14*vW.x)*.0057);
vec4 rind=texture2D(uNoise,catchment*.0345+drift.ra*.042);
vec4 grass=texture2D(uNoise,vec2(dot(vW.xz,vec2(.7,.9)),vW.y-dot(vW.xz,vec2(.19,.22)))*.118);
vec3 stoneUv=vW*vec3(.128,.155,.125)+.072*(rind.arg-.5);
vec3 flake=blendAxes(uRock,stoneUv,shape);
vec3 deepRock=blendAxes(uRock,vW*vec3(.061,.051,.073)+.155*drift.rag,shape);
float weather=mix(moisture.g,drift.r,.54);
float grit=rind.r-.5;
vec3 outcrop=mix(flake*vec3(1.07,1.24,1.48),deepRock*vec3(1.29,1.18,1.03),smoothstep(.36,.634,weather));
float clefts=smoothstep(.17,.47,rind.a*.61+drift.a*.39);
float grey=dot(outcrop,vec3(.245,.678,.077));
vec3 shale=mix(outcrop,vec3(.85,.98,1.03)*grey,.59);
float ferric=smoothstep(.49,.731,drift.a+.35*grit);
shale*=mix(vec3(.71,.83,.93),vec3(.984,.949,.89),ferric);
shale*=.48+clefts*.39+.44*drift.a+.22*grass.r;
vec3 turf=blendAxes(uGrass,vW*.103+moisture.arg*.18,shape);
float leaf=clamp(5.58*dot(turf,vec3(.19,.58,.155)),.41,1.41);
float lush=smoothstep(.393,.72,drift.r*.48+rind.r*.52+.24*(grass.r-.5));
vec3 lichen=diffuseColor.rgb*mix(vec3(.56,.682,.86),vec3(1.089,1.011,.89),lush);
lichen*=mix(vec3(1.),vec3(1.23,1.16,.81),vStone.y*.73);
// A high frequency scan of broadleaf ground cover, ferns and shaded
// gravel, projected on the banks and in the pockets between rock faces.
vec3 coverCoord=vW*vec3(.159,.171,.164)+.123*(drift.arg-.5)+.46*moisture.raa;
vec3 broadleaf=blendAxes(uGroundCover,coverCoord,shape);
vec3 leafTone=clamp(broadleaf*vec3(4.58,4.52,8.95),vec3(.061),vec3(2.31));
float under=texture2D(uNoise,vec2(vW.x-.72*vW.z,vW.y+.46*vW.z)*.013).r;
float roadside=1.-smoothstep(56.,138.,zEye);
vec3 gravelAlbedo=vec3(0.);
if(roadside>.001){
  vec3 dryBed=blendAxes(uGutter,vW*.264+drift.rga*.13,shape);
  float wear=smoothstep(.42,.69,.29*grass.a+.35*rind.r+.36*drift.g+.163*(leaf-.75));
  gravelAlbedo=dryBed*vec3(1.16,1.23,1.19)*wear;
  lichen=mix(lichen,lichen*leafTone,roadside*.92);
  float bank=smoothstep(.254,.796,vStone.x);
  lichen=mix(lichen,gravelAlbedo,roadside*(.554+.285*bank)*wear);
  lichen*=mix(vec3(1.),vec3(.72,.81,.89),roadside*(1.-.54*vStone.y));
}
lichen*=mix(vec3(1.),leafTone,(1.-roadside)*.86);
float lightShift=.753*(grass.a-.5)+.412*(rind.g-.5)+.15*(grass.b-.5);
lichen*=max(.16,.64+leaf*.36+.87*grit+.9*(moisture.r-.5)+lightShift+.348*(under-.5));
float face=vStone.x+.38*(drift.a-.5)+.56*grit+.28*(grass.r-.5);
float rootCover=smoothstep(.271,.633,moisture.a*.26+under*.42+drift.r*.32);
float cut=smoothstep(.67,.972,face-.264*vStone.y-.393*rootCover-.285*(drift.g-.5));
float wet=clamp(.24+.4*uRain+.37*weather+.24*drift.g,0.,1.);
vec3 rockN=texture2D(uRockN,vec2(vW.x*.087-vW.z*.138,vW.y*.143+vW.z*.026)+.058*drift.ar).rgb*2.-1.;
vec3 moss=mix(lichen*.78,shale*(1.-wet*.21),smoothstep(.44,.96,face));
diffuseColor.rgb=max(vec3(.0018),mix(lichen,moss,cut));
`
export const terrainN = `
 vec3 rockPerturbation=vec3(rockN.r,rockN.g,rockN.r*.61);
 vec3 leafNorm=texture2D(uGroundCoverN,coverCoord.xz).rgb*2.-1.;
 vec3 frond=vec3(leafNorm.r,leafNorm.b-.745,leafNorm.g)*(.973*roadside+.222);
 rockPerturbation=mix(frond,rockPerturbation,cut);
 float strength=(.41+.49*cut)*(1.-.64*smoothstep(18.,184.,zEye));
 normal=normalize(normal+mat3(viewMatrix)*rockPerturbation*strength);
`
// Project the faces on all three axes. Fine joints and mineral veins are
// evaluated in world metres, so they cross between adjacent pieces of rock.
export const rockColor = `
vec3 cragAxis=faceWorld(vW);
vec2 direction=vec2(dot(vW.xz,vec2(.714,-.703)),vW.y+.17*vW.x+.183*vW.z);
vec4 breaking=texture2D(uNoise,direction*vec2(.0134,.0178));
vec4 crystal=texture2D(uNoise,direction*.0931+breaking.ra*.052);
vec4 longWave=texture2D(uNoise,vW.xz*.0043+vW.y*.0017);
vec3 rockCoord=vec3(vW.x,vW.y+vW.x*.176+vW.z*.188,vW.z)*vec3(.136,.182,.121);
rockCoord+=.087*(breaking.ara-.5);
vec3 roughRock=blendAxes(uRock,rockCoord,cragAxis);
vec3 fractured=blendAxes(uRock,vW*vec3(.239,.352,.252),cragAxis);
vec3 body=mix(roughRock,fractured,.06+.58*smoothstep(.27,.654,breaking.r));
vec4 grit=texture2D(uNoise,vec2(vW.x+vW.z*.674,vW.y)*vec2(.092,.018));
float metal=smoothstep(.36,.67,.6*longWave.r+.51*breaking.a);
float waterRock=clamp(.24+.36*uRain+.46*grit.r-.28*cragAxis.y,0.,1.);
float coat=smoothstep(.55,.73,.36*crystal.r+.57*breaking.r+.158*grit.a+.125*cragAxis.y);
vec3 shadowMoss=texture2D(uGroundCover,wallUv(vW)*.121+breaking.ra*.13).rgb;
vec3 stone=body*mix(vec3(.828,1.02,1.18),vec3(1.034,.98,.92),metal);
float split=abs(sin(direction.y*2.71+2.4*breaking.a+.482*crystal.a-.27*longWave.g));
float narrow=max(.053,min(.86,.38*fwidth(split)));
float joint=(1.-smoothstep(.0,narrow+.06,split))*(1.-smoothstep(.17,.79,fwidth(split)));
stone*=1.-joint*.72*smoothstep(.29,.62,breaking.g);
float grain=clamp(.72+1.02*(crystal.g-.5)+.58*breaking.a+.38*(grit.a-.5),.28,1.46);
diffuseColor.rgb*=mix(stone,shadowMoss*vec3(.64,.933,.724),.73*coat)*grain*(1.-waterRock*.31);
`
export const rockN = `
 vec3 fissure=texture2D(uRockN,wallUv(vW)*vec2(.139,.181)+breaking.ra*.048).xyz*2.-1.;
 float fadeN=1.-smoothstep(42.,191.,length(cameraPosition-vW));
 vec3 weathered=surfaceFrame(cragAxis,vW,wallUv(vW))*vec3(fissure.xy,0.);
 normal=normalize(normal+(mat3(viewMatrix)*weathered)*(.26+.93*fadeN));
`
export const rockGloss = `
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 spec=reflect(-eyeRock,nRock);
 float rockShape=1.-max(0.,dot(eyeRock,nRock));
 float rockLit=smoothstep(.008,.47,reflectedLight.directDiffuse.g/max(.001,diffuseColor.g));
 float shine=pow(max(0.,dot(spec,uSun)),43.);
 vec3 sheen=skyTint(spec)*(.022+.18*pow(rockShape,4.))*.29*smoothstep(-.05,.88,spec.y);
 outgoingLight+=waterRock*waterRock*(1.-.84*coat)*(sheen*(1.-.81*uDusk)+uSunlight*shine*rockLit*.174);
`
export const wallColor = `
vec2 masonryUv=vStone;
float wetFoot=1.-smoothstep(.95,2.1,masonryUv.y);
#ifdef RETAINING
 float wallTop=vRoadX.y;
 float wallHeight=masonryUv.y-1.;
 float underRim=wallTop-wallHeight;
 float lane=vRoadX.z;
 masonryUv.x+=lane*127.81;
#endif
vec4 wallNoise=texture2D(uNoise,masonryUv*vec2(.0194,.048));
vec4 grit=texture2D(uNoise,masonryUv*vec2(.183,.021));
vec4 strata=texture2D(uNoise,masonryUv*vec2(.0053,.0135));
vec4 lime=texture2D(uNoise,masonryUv*vec2(.56,.18));
// The stone faces are scanned in two different courses. A wide mask
// chooses patches of masonry. Gradual warp varies the bond across a bend.
vec2 blockCoord=masonryUv/2.68+.043*(wallNoise.ra-.5);
vec2 inset=vec2(-.758,1.056)*blockCoord+strata.rr*.178;
float older=smoothstep(.415,.546,.74*strata.r+.18*wallNoise.r+.08*wallNoise.a);
vec3 rockTexture=mix(texture2D(uStone,blockCoord).rgb,texture2D(uStone,inset).rgb,older);
vec3 stoneData1=texture2D(uStoneN,blockCoord).rgb;
vec3 stoneData2=texture2D(uStoneN,inset).rgb;
stoneData2.r=1.-stoneData2.r;
vec3 stoneData=mix(stoneData1,stoneData2,older);
vec3 moss=texture2D(uMoss,inset*vec2(1.3,1.12)).rgb;
float mossMask=smoothstep(.52,.631,wallNoise.r+.22*(grit.r-.5)+.34*(lime.a-.5)+.07*wetFoot);
float runoff=smoothstep(.46,.74,.39*grit.r+.42*wallNoise.r+.13*grit.a+.06*lime.r);
float deposit=smoothstep(.56,.67,grit.a*.41+strata.r*.36+lime.r*.23);
float seam=0.,stain=0.,underCap=0.;
#ifdef RETAINING
 // Pipe outlets are positioned at the same stagger as the damp streaks.
 float line=mod(vStone.x-lane*.9375,4.)-2.;
 float fromPipe=1.31-wallHeight;
 float below=smoothstep(-.03,.13,fromPipe);
 float drift=.067*(wallNoise.g-.5)+.048*(grit.r-.48);
 float distPipe=abs(line+drift*fromPipe+(.072+below*.22)*(lime.r-.5));
 float runoffWidth=.102+max(0.,fromPipe)*.142;
 float trail=1.-smoothstep(runoffWidth*.35,runoffWidth,distPipe);
 float halo=1.-smoothstep(.069,.276,length(vec2(line,fromPipe)));
 stain=max(halo,trail*below*(.37+grit.a*.83));
 float joint=abs(mod(vStone.x+.014*(lime.a-.5)+6.,12.)-6.);
 seam=(1.-smoothstep(.002,.026+fwidth(joint),joint))*(1.-smoothstep(.024,.16,fwidth(joint)));
 underCap=(1.-smoothstep(.16,.59,underRim+.12*(wallNoise.a-.5)));
 mossMask=max(mossMask,smoothstep(.41,.68,grit.r)*underCap);
#endif
#ifdef FIELD_WALL
  // Soil at the top of a cultivated retaining wall spills over in irregular
  // patches. Water darkens the joints, particularly beside the lower bank.
  vec4 growth=texture2D(uNoise,(vW.xz+vW.y*vec2(.57,-.42))*.024);
  float age=.36*growth.a+.28*grit.g+.36*growth.r;
  float verdant=smoothstep(.39,.682,age+.179*(wallNoise.r-.5)+wetFoot*.068);
  mossMask=max(mossMask,verdant);
#endif
vec3 stoneTone=rockTexture*vec3(.96,1.0,1.06)*(.32+.72*stoneData.z);
stoneTone=mix(stoneTone,vec3(.73,1.24,.66)*moss,mossMask*.92);
stoneTone=mix(stoneTone,vec3(.095,.146,.061),smoothstep(.62,.85,.57*grit.r+.25*lime.g+.18*strata.a)*mossMask*.51);
stoneTone*=.72+strata.a*.5+.47*(wallNoise.g-.5)+.25*(lime.g-.5);
stoneTone+=vec3(.083,.079,.062)*deposit*(1.-.7*mossMask);
float wallWater=clamp(.19*wetFoot+.79*runoff+.81*stain+.24*uRain,0.,1.);
stoneTone*=1.-.48*wallWater;
stoneTone*=(1.-.41*wetFoot)*(1.-.75*seam)*(1.-.65*underCap);
#ifdef FIELD_WALL
 vec3 turf=texture2D(uGroundCover,masonryUv*.23+growth.ar*.27).rgb;
 float green=smoothstep(.417,.736,age+.16*(lime.g-.5));
 stoneTone=mix(stoneTone*vec3(.67,.81,.89),turf*vec3(.44,.75,.54),.89*green);
 stoneTone*=.42+.73*growth.g+.28*(wallNoise.a-.5);
#endif
#ifdef RETAINING
 diffuseColor.rgb=stoneTone;
#else
 diffuseColor.rgb=stoneTone*(.89+.65*diffuseColor.rgb);
#endif
`
export const wallN = `
 vec2 gritNormal=stoneData.xy*2.-1.;
 normal=normalize(mat3(viewMatrix)*surfaceFrame(faceWorld(vW),vW,blockCoord)*normalize(vec3(gritNormal*1.18,1.)));
`
export const wallGloss = `
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 rockRay=reflect(-eyeRock,nRock);
 float wetAngle=1.-abs(dot(eyeRock,nRock));
 float sheen=.026+.37*pow(max(0.,wetAngle),4.7);
 float specRock=max(0.,dot(rockRay,uSun));
 float selfShade=smoothstep(.03,.89,reflectedLight.directDiffuse.g/max(.0001,diffuseColor.g));
 float rockFlash=(.12*pow(specRock,29.)+.54*pow(specRock,127.))*selfShade;
 float shiny=wallWater*wallWater*(1.-.91*mossMask)*(1.-underCap)*(.36+lime.a*.88);
 float skySpace=.07+.48*smoothstep(-.08,.62,rockRay.y);
 outgoingLight+=shiny*(skySpace*skyTint(rockRay)*sheen*(1.-.84*uDusk)+uSunlight*rockFlash*uSunPower*.54);
`
export const lane = `
 vec2 track=vW.xz*.26;
 vec4 grit=texture2D(uNoise,track*.18);
 vec3 slab=texture2D(uConcrete,track).rgb;
 diffuseColor.rgb*=(.43+grit.a)*(.37+slab*vec3(3.34,3.47,3.68));
`
export const garden = `
 vec2 parcel=vW.xz+vec2(.016,.017)*vW.y;
 vec4 grassNoise=texture2D(uNoise,parcel*.088);
 vec4 cropShift=texture2D(uNoise,parcel*.008);
 vec3 blade=texture2D(uGroundCover,parcel*.111+cropShift.rr*.16).rgb;
 float strands=clamp(dot(blade,vec3(1.51,3.06,.43)),.19,1.43);
 vec3 dry=vec3(1.08,1.04,.82),cool=vec3(.64,.87,.96);
 diffuseColor.rgb*=mix(cool,dry,smoothstep(.23,.683,cropShift.r+.19*(grassNoise.g-.5)))*max(.32,.49+.72*strands+.73*(grassNoise.r-.5));
`
export const concreteColor = `
 vec2 st=wallUv(vW);
 vec3 face=texture2D(uConcrete,st*.254).rgb;
 vec3 cement=texture2D(uStucco,st*vec2(.42,.56)).rgb;
 vec4 seep=texture2D(uNoise,st*vec2(.081,.0063));
 vec4 lichen=texture2D(uNoise,st*vec2(.015,.041));
 float variability=.61+.36*seep.a+.39*lichen.r;
 float stain=smoothstep(.43,.71,.74*seep.r+.26*lichen.a);
 float micro=dot(cement,vec3(.31,.60,.09))*3.97;
 vec3 castCement=diffuseColor.rgb*(face*vec3(3.37,3.76,4.31)+.08)*(.49+.52*micro);
 diffuseColor.rgb=castCement*variability*mix(vec3(1.),vec3(.55,.58,.50),stain*.86);
`
export const buildings = `
 vec2 st=wallUv(vW);
 vec4 noiseBrick=texture2D(uNoise,st*vec2(.073,.018));
 vec4 stains=texture2D(uNoise,st*vec2(.015,.021));
 vec3 coat=texture2D(uStucco,st*.26+noiseBrick.r*.033).rgb;
 float wornPatch=smoothstep(.51,.69,stains.r*.56+noiseBrick.a*.44);
 float roughness=dot(coat,vec3(.33,.56,.11))*4.25;
 float textureGain=mix(1.,.48+.55*roughness,.54+.38*wornPatch);
 float mildew=.88+.21*noiseBrick.g-.31*wornPatch;
 vec3 face=faceWorld(vW);
 float toe=(1.-smoothstep(.19,2.05,vStone.y+.43*(noiseBrick.a-.5)))*(1.-abs(face.y));
 vec3 stained=mix(vec3(1.),vec3(.47,.51,.425),toe*(.66+.51*stains.r));
 diffuseColor.rgb*=textureGain*mildew*vec3(.94,.955,.967)*stained;
`
export const steel = `
 vec2 st=wallUv(vW);
 vec4 zinc=texture2D(uNoise,st*vec2(.07,.16));
 vec4 oil=texture2D(uNoise,st*vec2(.151,.018));
 float rust=smoothstep(.62,.78,zinc.r*.46+oil.a*.31+oil.r*.23);
 diffuseColor.rgb*=.39+.21*zinc.g+.24*oil.a+.16*zinc.b;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.26,.15),rust);
`
export const steelGloss = `
 vec3 nv=normalize(normal*mat3(viewMatrix));
 vec3 rr=reflect(normalize(vW-cameraPosition),nv);
 float reflected=max(0.,dot(rr,uSun));
 float fresnel=pow(1.-abs(dot(nv,normalize(vW-cameraPosition))),3.);
 vec3 horizon=mix(vec3(.026,.029,.019),skyTint(rr),smoothstep(-.15,.4,rr.y));
 outgoingLight+=horizon*(.032+.19*fresnel)*(.6+.6*zinc.r);
 outgoingLight+=uSunlight*(pow(reflected,56.)*.65+pow(reflected,430.)*1.77)*(.53+.69*zinc.g)*(1.-uRain*.85);
`
export const glass = `
 vec3 windowN=normalize(normal*mat3(viewMatrix));
 vec3 windowR=reflect(normalize(vW-cameraPosition),windowN);
 vec3 windowSky=skyTint(windowR);
 float glassFres=pow(1.-abs(dot(windowN,normalize(vW-cameraPosition))),4.);
 vec2 glazing=wallUv(vW);
 float blind=.7+.22*step(.5,fract(glazing.y*9.4));
 vec2 aperture=abs(vStone-.5);
 vec2 da=max(fwidth(vStone)*.6,vec2(.003));
 float sash=1.-smoothstep(.017-da.x,.017+da.x,aperture.x);
 float crossbar=1.-smoothstep(.014-da.y,.014+da.y,abs(vStone.y-.72));
 float casing=max(smoothstep(.458-da.x,.458+da.x,aperture.x),smoothstep(.459-da.y,.459+da.y,aperture.y));
 float frame=max(casing,max(sash,crossbar))*(1.-smoothstep(.075,.42,da.x));
 float shade=.85+.15*smoothstep(.014,.29,vStone.y);
 float slat=texture2D(uNoise,vW.xy*.116+vW.z*.07).r;
 float drape=smoothstep(.16,.52,aperture.x+.37*(slat-.41));
 float lit=smoothstep(.06,.13,diffuseColor.r);
 outgoingLight+=windowSky*(.073+.26*glassFres)*(.18+smoothstep(.015,.45,windowR.y)*.85)*(1.-uDusk*.76);
 outgoingLight+=vec3(2.76,1.15,.33)*max(uDusk*.83,uRain*.28)*lit*blind;
 outgoingLight=mix(outgoingLight*shade,vec3(.14,.10,.063)*(.39+slat),drape*.61);
 outgoingLight=mix(outgoingLight,vec3(.162,.146,.123)*(.34+.79*slat)*(1.-uDusk*.71),frame*.78);
`
