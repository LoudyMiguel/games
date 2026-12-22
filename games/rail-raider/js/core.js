import * as THREE from 'three';

// Shared look of the desert: one low sun, golden haze, and a gentle bend that
// lets the straight train sweep through curves without changing the physics.
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const AZ = 0.47, EL = 0.235;
export const SUN = V(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), -Math.cos(AZ) * Math.cos(EL)).normalize();
export const U = {
  uBend: { value: new THREE.Vector2() }, uTime: { value: 0 }, uSun: { value: SUN }, uHaze: { value: new THREE.Color(0.56, 0.37, 0.27) }, uGlow: { value: new THREE.Color(2.0, 0.98, 0.38) }, uFogD: { value: 0.0016 },
  uRoll: { value: 0 }, uSunK: { value: 1 }, uShade: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, uFlash: { value: new THREE.Vector4(0, 0, 0, 0) },
};
const C = THREE.ShaderChunk;
C.common += `
uniform vec2 uBend; uniform float uTime; uniform vec3 uSun; uniform vec3 uHaze; uniform vec3 uGlow; uniform float uFogD; uniform float uRoll; uniform float uSunK; uniform vec4 uShade[3];
float rrSun = 1.0; float rrAO = 1.0;
float hash2( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float noise2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( hash2( i ), hash2( i + vec2( 1, 0 ) ), f.x ), mix( hash2( i + vec2( 0, 1 ) ), hash2( i + vec2( 1, 1 ) ), f.x ), f.y ); }
vec3 hazeAt( vec3 d ){ float s = max( dot( d, uSun ), 0.0 ); return uHaze * ( 1.0 + 0.25 * d.y ) + uGlow * ( pow( s, 4.0 ) * 0.10 + pow( s, 24.0 ) * 0.26 ) * uSunK; }
// shadows of the arches and gantries the train passes under, worked out along the sun's path
float overhead( vec3 p ){ float k = 1.0; for ( int i = 0; i < 3; i ++ ) { vec4 s = uShade[ i ]; if ( s.w > 0.0 ) { float t = ( s.z - p.y ) / uSun.y; if ( t > 0.0 ) { float z = p.z + uSun.z * t, x = p.x + uSun.x * t; k *= 1.0 - s.w * smoothstep( s.y + 0.35, s.y - 0.35, abs( z - s.x ) ) * smoothstep( 34.0, 26.0, abs( x ) ); } } } return k; }
`;
C.project_vertex = C.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', `mvPosition = modelViewMatrix * mvPosition;
if ( projectionMatrix[ 2 ][ 3 ] < -0.5 ) { float bz = clamp( -mvPosition.z - 9.0, 0.0, 620.0 ); mvPosition.xy += uBend * bz * bz; }`);
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vRel;\n#endif';
C.fog_vertex = '#ifdef USE_FOG\nvRel = mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '#ifdef USE_FOG\nvarying vec3 vRel; uniform vec3 fogColor; uniform float fogDensity;\n#endif';
C.fog_fragment = `#ifdef USE_FOG
{ float d = length( vRel ); vec3 wd = normalize( ( vec4( vRel, 0.0 ) * viewMatrix ).xyz ); float f = 1.0 - exp( - pow( d * uFogD, 1.35 ) ); gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeAt( wd ), f ); }
#endif
#ifdef RR_ENV
gl_FragColor.a = 0.0;
#endif
#ifdef RR_TRAIN
gl_FragColor.a = 0.5;
#endif`;
C.lights_fragment_begin = C.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= rrSun * overhead( cameraPosition + ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz );');
C.aomap_fragment += '\nreflectedLight.indirectDiffuse *= rrAO; reflectedLight.indirectSpecular *= rrAO * mix( 0.35, 1.0, rrSun );';

// every material goes through here once, so it knows the bend, the haze and the sun
export function wire(m, edit, key = '') { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); edit?.(s); }; m.customProgramCacheKey = () => 'rr' + key; return m; }
export const std = (o, edit, key) => wire(new THREE.MeshStandardMaterial(o), edit, key);
const swap = (s, a, b) => { if (!s.includes(a)) throw new Error('shader part missing: ' + a); return s.replace(a, b); };
export { swap };

// ---------------------------------------------------------------- hard-surface parts
// finish: colour, roughness, metalness, rust (how much the desert has eaten it), glow, takes the car's paint?
export const FIN = {
  paint: [[1, 1, 1], 0.55, 0.15, 0.55, 0, 1], paint2: [[0.62, 0.62, 0.62], 0.6, 0.15, 0.7, 0, 1], steel: [[0.42, 0.43, 0.44], 0.38, 0.9, 0.35, 0, 0], bright: [[0.40, 0.40, 0.41], 0.44, 0.9, 0.12, 0, 0], dark: [[0.06, 0.06, 0.065], 0.6, 0.5, 0.3, 0, 0], rust: [[0.3, 0.16, 0.09], 0.85, 0.25, 1, 0, 0],
  wood: [[0.36, 0.25, 0.16], 0.9, 0, 0, 0, 0], sand: [[0.55, 0.36, 0.21], 1, 0, 0, 0, 0], ore: [[0.2, 0.12, 0.09], 0.95, 0.1, 0, 0, 0], glass: [[0.02, 0.025, 0.03], 0.08, 0.2, 0.05, 0, 0], yellow: [[0.8, 0.5, 0.04], 0.5, 0.1, 0.4, 0, 0], red: [[0.62, 0.07, 0.03], 0.5, 0.1, 0.4, 0, 0], white: [[0.75, 0.72, 0.66], 0.55, 0.05, 0.4, 0, 0],
  lampR: [[0, 0, 0], 1, 0, 0, 1, 0], lampA: [[0, 0, 0], 1, 0, 0, 2, 0], lampC: [[0, 0, 0], 1, 0, 0, 3, 0], cloth: [[0.5, 0.42, 0.3], 1, 0, 0, 0, 0],
};
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export class Kit {
  constructor() { this.parts = []; }
  add(geo, fin, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, ao = null) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1)));
    const n = g.attributes.position.count, F = FIN[fin], col = new Float32Array(n * 3), mt = new Float32Array(n * 4), P = g.attributes.position; for (let i = 0; i < n; i++) { col.set(F[0], i * 3); mt.set([F[1], F[2] + F[4] * 10, F[3] + F[5] * 10, ao ? ao(P.getX(i), P.getY(i), P.getZ(i)) : 1], i * 4); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(mt, 4)); this.parts.push(g); return this;
  }
  box(fin, w, h, d, x, y, z, o = {}) { return this.add(o.r ? new RoundedBoxGeometry(w, h, d, 2, o.r) : new THREE.BoxGeometry(w, h, d), fin, x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, o.ao); }
  cyl(fin, r, h, x, y, z, o = {}) { return this.add(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.n || 14, 1, !!o.open), fin, x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, o.ao); }
  done() { return mergeGeometries(this.parts); }
}
// painted, rusted, sand-blown metal for the train and everything bolted to it
export function trainMaterial(tex, env) {
  const T = { tRust: { value: tex.rust }, tRustN: { value: tex.rustN } };
  return std({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1, defines: env ? { RR_ENV: 1 } : { RR_TRAIN: 1 } }, (s) => {
    Object.assign(s.uniforms, T);
    s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vP; varying vec3 vN0; varying float vId;'), '#include <begin_vertex>', `#include <begin_vertex>
      vMat = aMat; vP = position; vN0 = normal; vId = 0.0;
      #ifdef USE_INSTANCING
      vId = fract( instanceMatrix[ 3 ].z * 0.0137 ) * 37.0;
      #endif`);
    s.vertexShader = swap(s.vertexShader, '#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nvColor.rgb = color.rgb * mix( vec3( 1.0 ), instanceColor.rgb, step( 10.0, aMat.z ) );\n#endif');
    let f = swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec4 vMat; varying vec3 vP; varying vec3 vN0; varying float vId; uniform sampler2D tRust; uniform sampler2D tRustN; vec3 rrNor;');
    f = swap(f, '#include <color_fragment>', `
      float glow = floor( vMat.y / 10.0 + 0.001 ), paint = step( 10.0, vMat.z ), rustK = vMat.z - paint * 10.0, metal0 = vMat.y - glow * 10.0;
      vec3 an = abs( vN0 ); vec2 uv = an.y > 0.6 ? vP.xz : an.x > 0.6 ? vP.zy : vP.xy; vec3 t1 = texture2D( tRust, uv * 0.41 + vId ).rgb; float big = texture2D( tRust, uv * 0.071 + vId * 0.37 ).g, drip = an.y > 0.6 ? 0.5 : texture2D( tRust, vec2( uv.x * 0.9, uv.y * 0.06 ) + vId ).g;
      diffuseColor.rgb = vColor.rgb;
      float wear = smoothstep( 0.60, 0.40, big * 0.55 + t1.g * 0.35 + drip * 0.28 - rustK * 0.20 ) * rustK;
      vec3 rustC = t1 * vec3( 1.0, 0.62, 0.4 ) * 0.85; diffuseColor.rgb *= 0.78 + 0.5 * t1.g; diffuseColor.rgb = mix( diffuseColor.rgb, rustC, wear );
      float up = smoothstep( 0.55, 0.95, vN0.y ), dust = up * smoothstep( 0.36, 0.66, big + ( t1.g - 0.4 ) * 0.5 ) * 0.62 + ( 1.0 - up ) * 0.12 * big; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.60, 0.40, 0.24 ) * ( 0.75 + 0.5 * t1.g ), dust * step( glow, 0.5 ) );
      rrAO = vMat.w; vec2 bn = ( texture2D( tRustN, uv * 0.41 + vId ).xy - 0.5 ) * ( 0.35 + wear * 0.9 ); rrNor = vN0 + ( an.y > 0.6 ? vec3( bn.x, 0.0, bn.y ) : an.x > 0.6 ? vec3( 0.0, bn.y, bn.x ) : vec3( bn.x, bn.y, 0.0 ) );`);
    f = swap(f, '#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( mix( vMat.x, 0.88, max( wear, dust ) ) + ( t1.r - 0.35 ) * 0.25, 0.06, 1.0 );');
    f = swap(f, '#include <metalnessmap_fragment>', 'float metalnessFactor = mix( metal0, 0.15, max( wear, dust ) );');
    f = swap(f, '#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( normalize( rrNor ), 0.0 ) ).xyz ) * faceDirection;');
    f = swap(f, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += glow > 2.5 ? vec3( 0.2, 2.2, 3.4 ) : glow > 1.5 ? vec3( 3.6, 1.7, 0.4 ) : glow > 0.5 ? vec3( 3.8, 0.12, 0.04 ) : vec3( 0.0 );');
    s.fragmentShader = f;
  }, env ? 'trainenv' : 'train');
}
