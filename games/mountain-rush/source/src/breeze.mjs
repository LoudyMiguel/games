import { C, sin } from './core.mjs'

// Mesh deformation in the vertex stage. The cable and each flagpole stay
// still. A long gust is shared across a span, with quicker ripples at its hem.
const common = `
float gustAt(vec2 anchor){
  float phase=dot(anchor,vec2(.272,.099));
  return sin(uClock*1.92-phase)*.62+sin(uClock*.779-phase*.61)*.38;
}
`
const leaf = `
#ifdef USE_INSTANCING
 vec3 root=instanceMatrix[3].xyz;
 float top=clamp(position.y,0.,1.);
 float breeze=gustAt(root.xz+position.xz*.4);
 float tips=sin(dot(root.xz,vec2(.81,.535))+uClock*3.81+position.x*2.82+position.z)*.29;
 float sway=top*top*(breeze+tips)*(.014+uShower*.012);
 transformed.x+=sway;
 transformed.z+=.61*sway;
#endif
`
const pennant = `
 float gust=gustAt(position.xz);
 float phase=dot(position.xz,vec2(1.13,1.56));
 float end=uv.y;
 float flap=sin(uClock*5.93-phase+end*4.1)*.047+sin(uClock*10.63-phase*2.03+uv.x*2.7)*.022;
 float roll=end*((.12+.081*uShower)*gust+end*flap);
 transformed.x+=roll*.72;
 transformed.z+=roll;
 transformed.y+=abs(roll)*.16+.032*end*gust;
`
const banner = `
#ifdef USE_INSTANCING
 vec2 pole=instanceMatrix[3].xz;
 float end=mod(float(gl_InstanceID),2.)<.5?1.-uv.x:uv.x;
 float gust=gustAt(pole);
 float wave=sin(3.4*uClock+pole.x*1.12-end*4.42+uv.y*3.5);
 float flutter=sin(8.3*uClock-uv.y*7.7-end*9.13+pole.y*.445);
 transformed.z+=end*(gust*(.11+.09*uShower)+.052*wave+.022*flutter*end);
 transformed.y+=end*(.006*wave-.014);
#endif
`
const creeper = `
#ifdef USE_INSTANCING
 vec2 pos=instanceMatrix[3].xz;
 float breeze=dot(pos,vec2(.38,.113))+transformed.x*.7;
 float droop=max(0.,-transformed.y);
 transformed.x+=droop*(.038*gustAt(pos)+.013*cos(4.76*uClock+1.8*breeze));
 transformed.z+=droop*.039*sin(.74*breeze+uClock*2.);
#endif
`
const kinds = { tree: leaf, copse: leaf, bough: leaf, bark: leaf, ivy: creeper, pennant, banner }
export function airflow(type) {
  if (!Object.hasOwn(kinds, type)) return { head: '', body: '' }
  return { head: 'uniform float uShower;uniform float uClock;\n' + common, body: kinds[type] }
}

// Each face has a slight corrugation, a dark reinforced edge and cord seam.
export function triangle(b, a, c, q, tint, salt) {
  const rows = 7,
    cols = 6
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      let u = i / cols,
        t = j / rows
      let p = a
        .clone()
        .lerp(c, 0.026 + 0.948 * u)
        .lerp(q, t)
      p.z += (1 - t) * t * sin(u * 8.41 + t * 2.7 + salt) * 0.146
      p.x += sin(t * 3.81 + u * 1.38 + salt) * 0.054 * t * (1 - t)
      let dye = tint
        .clone()
        .multiplyScalar((i === 0 || i === cols ? 0.64 : 1) * (1 - 0.23 * t + 0.071 * sin(10 * u + salt)))
      if (j === 0) dye.lerp(C(0xefddbc), 0.32)
      let k = b.v(p.x, p.y, p.z, dye, u, t)
      if (i && j) {
        let f = k - cols - 1
        b.i.push(f - 1, f, k - 1)
        if (j < rows) b.i.push(k - 1, f, k)
      }
    }
  }
}
