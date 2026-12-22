// Disk-of-confusion gather for frozen shots. Near silhouettes may bleed
// into the background, but far scenery cannot leak onto a sharp car.
export const dofCode = `
uniform vec3 uFocus;
float blurDisk(float z){
 return clamp((z-uFocus.x)/max(.34,z)*uFocus.y,-.045,.037);
}
vec3 portrait(vec2 uv,vec3 c,float angle){
 float z0=metres(uv);
 float focal=abs(blurDisk(z0));
 float reach=max(focal,.0041);
 vec2 span=vec2(screenStep.x/screenStep.y,1.)*reach;
 vec3 total=c;
 float weight=1.;
 vec2 dir=vec2(cos(angle),sin(angle));
 for(int i=0;i<38;i++){
  float x=sqrt((float(i)+.61)/38.);
  vec2 coord=uv+dir*x*span;
  float z=metres(coord);
  float blur=abs(blurDisk(z));
  float cover=1.-smoothstep(blur,blur+.0032,x*reach);
  if(z>z0+1.)cover*=smoothstep(.00017,.0061,focal);
  vec3 s=texture2D(src,coord).rgb;
  float w=cover*(.67+.5*clamp(max(s.r,max(s.g,s.b)),0.,2.));
  total+=s*w;weight+=w;
  dir=mat2(-.737368,.67549,-.67549,-.737368)*dir;
 }
 return total/weight;
}
`
