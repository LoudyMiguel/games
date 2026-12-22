// Windshield pass. Intersect each camera ray with the swept glass.
// A pair of wiper arcs clears the central field of view. The sky and the
// road seen through the remaining water are refracted from the HDR image.
export const throughGlass = `
uniform sampler2D uDrops;
uniform sampler2D uNoise;
uniform sampler2D uSpatter;
uniform float uSeat;
uniform mat3 uGlassRay;
uniform vec3 uGlassOrigin;
void lens(inout vec3 image,vec2 uv){
 vec3 q=rayAt(uv);
 vec3 ray=uGlassRay*q;
 float fz=max(.1,-ray.z+1.31*ray.y);
 float d=(.89+uGlassOrigin.z-1.31*uGlassOrigin.y)/fz;
 vec2 pt=(uGlassOrigin.xy+ray.xy*d)*vec2(1.,1.64806);
 // Separate side glass on the driver's left.
 bool side=pt.x<-.444;
 if(side){
  d=(.47+uGlassOrigin.x)/max(.05,-ray.x);
  pt=uGlassOrigin.zy+ray.zy*d;
 }
 float path=metres(uv);
 if(path<max(d-.031,side?.772:1.052)||side&&pt.y<-.265)return;
 float gap=length(pt-vec2(.312,-.53));
 float rhs=length(pt-vec2(1.018,-.53));
 float edge=abs(gap-.788);
 float wet=smoothstep(.771,.808,gap)*smoothstep(.687,.721,rhs);
 wet=max(wet,1.-smoothstep(-.48,-.388,pt.y));
 if(side)wet=.58;
 vec4 film=texture2D(uDrops,pt*vec2(.944,.819)+.05);
 float mask=film.b*(.031+wet*.952);
 if(!side){
    vec4 splash=texture2D(uSpatter,(pt+vec2(.5,.4))/vec2(1.6,.8));
    if(splash.b>mask){mask=splash.b*.76;film=splash;}
 }
 float glisten=texture2D(uNoise,pt*.087).g;
 float residue=texture2D(uNoise,vec2(gap*.93,.78)).a;
 vec2 bend=(film.rg-.502)*vec2(.048,.092);
 vec3 blurred=texture2D(src,uv+bend).rgb;
 vec3 rd=normalize(mat3(viewToWorld)*q);
 float facing=pow(max(0.,dot(rd,uSun)),7.)*(1.-.84*uRain);
 vec3 spec=vec3(.27,.29,.303)+uSunlight*facing*1.17;
 image=mix(image,blurred*.72,mask);
 image+=mask*spec*(.35+max(0.,film.g-film.r)*2.27);
 image*=1.-film.a*mask*.81;
 float sweep=1.-smoothstep(.0006,.0025,edge);
 float streak=smoothstep(.42,.62,glisten)*.018+residue*.019+.016*wet;
 image=image*vec3(.961,.996,.985)+spec*(streak+sweep*(side?0.:.14));
}
`
