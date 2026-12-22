export const skyBody = `
uniform sampler2D uSkyMap;
uniform sampler2D uStormMap;
uniform float uShower;
uniform vec4 uSkyFrame;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray);
 float sn=max(0.,dot(d,uSun));
 float az=atan(d.z,d.x)-atan(uSun.z,uSun.x);
 float pitch=asin(clamp(d.y,-1.,1.));
 float elev=max(.005,asin(uSun.y));
 float altitude=mix(pitch*uSkyFrame.y/elev,uSkyFrame.y+(pitch-elev)*(1.570796-uSkyFrame.y)/(1.570796-elev),step(elev,pitch));
 vec2 uv=vec2(uSkyFrame.x+az*.15915494,clamp(altitude*.6366198,.0001,.9999));
 float lod=clamp(log2(max(1.,length(fwidth(d))*280.)),0.,3.);
 vec3 radiance=(exp2(textureLod(uSkyMap,uv,lod).rgb*8.5)-1.)*.125*uSkyFrame.z;
 vec3 cool=vec3(.71,.87,1.08);
 vec3 lit=mix(cool,vec3(1.74,1.11,.55),pow(sn,3.7)*uSkyFrame.w);
 vec3 cloud=max(vec3(.003),radiance*lit);
 vec3 c=mix(skyTint(d)*.6,cloud,.94);
 if(uNight>.5){
   c*=vec3(.43,.61,1.21);
   c+=vec3(.004,.008,.016)+.049*uSunlight*pow(sn,15.);
 }else if(uDusk>.4){
   c*=vec3(.61,.75,1.4);
   c+=uHorizon*pow(sn,5.)*1.06;
 }
 if(uShower>.01){
   vec2 humid=vec2(uv.x-.14+uClock*.00039,clamp(uv.y*1.31+.059,0.,1.));
   vec3 grey=(exp2(textureLod(uStormMap,humid,lod).rgb*8.5)-1.)*.125;
   float edge=grey.g*.25+.16*textureLod(uNoise,humid*1.98,1.).r;
   float cover=smoothstep(.164,.42,pitch+.052*(edge-.55))*(1.-.78*pow(sn,85.));
   vec3 bank=pow(max(grey,vec3(.013)),vec3(1.53))*vec3(.021,.027,.046);
   bank+=vec3(.018,.023,.035)+(.16*pow(sn,12.)+.48*pow(sn,45.))*uSunlight;
   c=mix(c,bank,.927*cover);
 }
 float sun=.36*pow(sn,33.)+1.05*pow(sn,265.)+3.97*pow(sn,1690.);
 float disc=smoothstep(.999952,.99997,sn)*21.;
 c+=uSunlight*(sun*(1.-.7*uNight)+disc*(1.+uNight*.8))*(1.-uRain*.984);
 vec3 low=mix(uMist,uHorizon,.49)+uSunlight*pow(sn,6.)*.73;
 c=mix(low,c,smoothstep(-.026,.137,d.y));
 gl_FragColor=vec4(min(c,vec3(34.)),1.);
}
`
