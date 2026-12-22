import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Shared look of the valley: one low sun, cold air that thickens towards the
// valley floor, mountain shadows, and snow on whatever faces the sky.
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v); };
export const LAND = { x: -4096, z: -6500, size: 8192, n: 1024 }; // the square of world the height map covers
export const SUN = V(0, 1, 0);
export const U = {
  uTime: { value: 0 }, uSun: { value: SUN }, uSunC: { value: new THREE.Color(1, 0.8, 0.6) }, uSunK: { value: 1 }, uHaze: { value: new THREE.Color(0.5, 0.6, 0.75) }, uGlow: { value: new THREE.Color(1, 0.7, 0.4) },
  uFog: { value: new THREE.Vector4(0.00011, 0.0009, 60, 0) }, // clear air, valley mist, how high the mist reaches, how much snow is falling
  tLand: { value: null }, uCold: { value: 1 }, uSnowC: { value: new THREE.Color(0.83, 0.87, 0.93) },
};
const C = THREE.ShaderChunk;
C.common += `
uniform float uTime; uniform vec3 uSun; uniform vec3 uSunC; uniform float uSunK; uniform vec3 uHaze; uniform vec3 uGlow; uniform vec4 uFog; uniform sampler2D tLand; uniform vec3 uSnowC;
float rrSun = 1.0; float rrAO = 1.0;
float hash2( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float noise2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( hash2( i ), hash2( i + vec2( 1, 0 ) ), f.x ), mix( hash2( i + vec2( 0, 1 ) ), hash2( i + vec2( 1, 1 ) ), f.x ), f.y ); }
vec2 landUV( vec2 p ){ return ( p - vec2( ${LAND.x}.0, ${LAND.z}.0 ) ) / ${LAND.size}.0; }
vec3 hazeAt( vec3 d ){ float s = max( dot( d, uSun ), 0.0 ); return uHaze * ( 1.0 + 0.35 * clamp( -d.y * 2.0, -0.6, 0.5 ) ) + uGlow * ( pow( s, 3.0 ) * 0.16 + pow( s, 18.0 ) * 0.34 ) * uSunK; }
float airTo( vec3 eye, vec3 p ){ float d = distance( eye, p ), dy = p.y - eye.y, h = uFog.z; float m = abs( dy ) < 0.5 ? exp( - max( eye.y, 0.0 ) / h ) : h * ( exp( - max( eye.y, 0.0 ) / h ) - exp( - max( p.y, 0.0 ) / h ) ) / dy; return 1.0 - exp( - d * ( uFog.x + uFog.y * clamp( m, 0.0, 1.0 ) ) ); }
`;
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vRel;\n#endif'; C.fog_vertex = '#ifdef USE_FOG\nvRel = mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '#ifdef USE_FOG\nvarying vec3 vRel; uniform vec3 fogColor; uniform float fogDensity;\n#endif';
C.fog_fragment = `#ifdef USE_FOG
{ vec3 w = ( vec4( vRel, 0.0 ) * viewMatrix ).xyz; gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeAt( normalize( w ) ), airTo( cameraPosition, cameraPosition + w ) ); }
#endif`;
C.lights_fragment_begin = C.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', `getDirectionalLightInfo( directionalLight, directLight ); { vec3 wq = cameraPosition + ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz;
#ifndef NO_LAND
float ls = texture2D( tLand, landUV( wq.xz + uSun.xz * 3.0 ) ).a; rrSun *= smoothstep( 0.12, 0.85, ls );
#endif
directLight.color *= rrSun; }`);
C.aomap_fragment += '\nreflectedLight.indirectDiffuse *= rrAO; reflectedLight.indirectSpecular *= rrAO;';

// every material goes through here once, so it knows the air and the sun
export function wire(m, edit, key = '') { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); edit?.(s); }; m.customProgramCacheKey = () => 'fs' + key; return m; }
export const std = (o, edit, key) => wire(new THREE.MeshStandardMaterial(o), edit, key);
export const swap = (s, a, b) => { if (!s.includes(a)) throw new Error('shader part missing: ' + a); return s.replace(a, b); };

// ---------------------------------------------------------------- hard-surface parts
// finish: colour, roughness, metalness, wear, glow, takes the instance's paint?
export const FIN = {
  paint: [[1, 1, 1], 0.55, 0.15, 0.55, 0, 1], paint2: [[0.6, 0.6, 0.6], 0.6, 0.15, 0.7, 0, 1], steel: [[0.42, 0.43, 0.44], 0.38, 0.9, 0.35, 0, 0], bright: [[0.5, 0.51, 0.53], 0.36, 0.9, 0.12, 0, 0], dark: [[0.055, 0.06, 0.07], 0.55, 0.5, 0.25, 0, 0], rust: [[0.3, 0.16, 0.09], 0.85, 0.25, 1, 0, 0],
  camo: [[0.52, 0.56, 0.6], 0.6, 0.1, 0.35, 0, 0], grey: [[0.2, 0.225, 0.255], 0.6, 0.2, 0.45, 0, 0], navy: [[0.05, 0.085, 0.13], 0.5, 0.25, 0.35, 0, 0], concrete: [[0.4, 0.4, 0.395], 0.92, 0, 0.12, 0, 2], wood: [[0.27, 0.19, 0.125], 0.9, 0, 0, 0, 0], tyre: [[0.022, 0.023, 0.025], 0.92, 0, 0, 0, 0], glass: [[0.015, 0.022, 0.03], 0.06, 0.2, 0.05, 0, 0],
  yellow: [[0.72, 0.42, 0.03], 0.5, 0.1, 0.35, 0, 0], orange: [[0.75, 0.2, 0.025], 0.5, 0.1, 0.3, 0, 0], red: [[0.6, 0.05, 0.03], 0.5, 0.1, 0.3, 0, 0], white: [[0.74, 0.76, 0.78], 0.55, 0.05, 0.3, 0, 0], black: [[0.02, 0.022, 0.026], 0.42, 0.55, 0.05, 0, 0], cloth: [[0.6, 0.62, 0.63], 1, 0, 0, 0, 0], snow: [[0.83, 0.87, 0.93], 0.85, 0, 0, 0, 0],
  lampR: [[0, 0, 0], 1, 0, 0, 1, 0], lampA: [[0, 0, 0], 1, 0, 0, 2, 0], lampC: [[0, 0, 0], 1, 0, 0, 3, 0], lampW: [[0, 0, 0], 1, 0, 0, 4, 0],
};
export class Kit {
  constructor() { this.parts = []; }
  add(geo, fin, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1))); return this.tag(g, fin);
  }
  tag(g, fin) { const n = g.attributes.position.count, F = FIN[fin], col = new Float32Array(n * 3), mt = new Float32Array(n * 4); for (let i = 0; i < n; i++) { col.set(F[0], i * 3); mt.set([F[1], F[2] + F[4] * 10, F[3] + F[5] * 10, 1], i * 4); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(mt, 4)); this.parts.push(g); return this; }
  box(fin, w, h, d, x, y, z, o = {}) { return this.add(o.r ? new RoundedBoxGeometry(w, h, d, 2, o.r) : new THREE.BoxGeometry(w, h, d), fin, x, y, z, o.rx || 0, o.ry || 0, o.rz || 0); }
  cyl(fin, r, h, x, y, z, o = {}) { return this.add(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.n || 14, 1, !!o.open), fin, x, y, z, o.rx || 0, o.ry || 0, o.rz || 0); }
  ball(fin, r, x, y, z, o = {}) { const g = new THREE.SphereGeometry(r, o.n || 18, o.m || 12, 0, Math.PI * 2, o.a || 0, o.b ?? Math.PI); if (o.s) g.scale(...o.s); return this.add(g, fin, x, y, z, o.rx || 0, o.ry || 0, o.rz || 0); }
  // a bar between two points: frames, cables, handrails
  bar(fin, a, b, r, n = 5) { const A = V(...a), B = V(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.CylinderGeometry(r, r, L, n, 1).toNonIndexed(); g.deleteAttribute('uv'); g.applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); return this.tag(g, fin); }
  join(kit, x, y, z, ry = 0) { const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z); for (const p of kit.parts) this.parts.push(p.clone().applyMatrix4(m)); return this; }
  done() { return mergeGeometries(this.parts); }
}
// painted, weathered metal and concrete that catches snow on every flat top
export function metalMaterial(tex, o = {}) {
  const T = { tRust: { value: tex.rust }, tRustN: { value: tex.rustN }, tConc: { value: tex.conc }, uLampK: o.lamp || { value: 1 } };
  return std({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: o.env ?? 1, defines: o.near ? { NO_LAND: 1 } : {} }, (s) => {
    Object.assign(s.uniforms, T);
    s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vP; varying vec3 vN0; varying vec3 vWN; varying float vId;'), '#include <begin_vertex>', `#include <begin_vertex>
      vMat = aMat; vP = position; vN0 = normal; vId = 0.0; vWN = mat3( modelMatrix ) * normal;
      #ifdef USE_INSTANCING
      vId = fract( instanceMatrix[ 3 ].z * 0.0137 + instanceMatrix[ 3 ].x * 0.0071 ) * 37.0; vWN = mat3( modelMatrix ) * mat3( instanceMatrix ) * normal;
      #endif`);
    s.vertexShader = swap(s.vertexShader, '#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nvColor.rgb = color.rgb * mix( vec3( 1.0 ), instanceColor.rgb, step( 10.0, aMat.z ) * step( aMat.z, 19.0 ) );\n#endif');
    let f = swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec4 vMat; varying vec3 vP; varying vec3 vN0; varying vec3 vWN; varying float vId; uniform sampler2D tRust; uniform sampler2D tRustN; uniform sampler2D tConc; uniform float uLampK; vec3 rrNor;');
    f = swap(f, '#include <color_fragment>', `
      float glow = floor( vMat.y / 10.0 + 0.001 ), conc = step( 19.0, vMat.z ), paint = step( 10.0, vMat.z ), rustK = vMat.z - floor( vMat.z / 10.0 ) * 10.0, metal0 = vMat.y - glow * 10.0;
      vec3 an = abs( vN0 ); vec2 uv = an.y > 0.6 ? vP.xz : an.x > 0.6 ? vP.zy : vP.xy; vec3 t1 = texture2D( tRust, uv * 0.41 + vId ).rgb; float big = texture2D( tRust, uv * 0.071 + vId * 0.37 ).g, drip = an.y > 0.6 ? 0.5 : texture2D( tRust, vec2( uv.x * 0.9, uv.y * 0.06 ) + vId ).g;
      diffuseColor.rgb = vColor.rgb; if ( conc > 0.5 ) diffuseColor.rgb *= texture2D( tConc, uv * 0.16 ).rgb * 1.9;
      float wear = smoothstep( 0.60, 0.40, big * 0.55 + t1.g * 0.35 + drip * 0.28 - rustK * 0.20 ) * rustK;
      vec3 rustC = t1 * vec3( 1.0, 0.62, 0.4 ) * 0.85; diffuseColor.rgb *= 0.78 + 0.5 * t1.g; diffuseColor.rgb = mix( diffuseColor.rgb, rustC, wear ); rrAO = vMat.w;
      vec3 wn = normalize( vWN ); float snow = ${o.near ? '0.0' : 'smoothstep( 0.34, 0.62, wn.y * 1.1 + ( big - 0.45 ) * 0.7 + ( t1.g - 0.4 ) * 0.25 - 0.12 ) + ( 1.0 - smoothstep( 0.0, 0.3, abs( wn.y ) ) ) * smoothstep( 0.62, 0.80, big + max( dot( wn, vec3( 0.75, 0.0, 0.66 ) ), 0.0 ) * 0.22 ) * 0.55'}; snow = clamp( snow, 0.0, 1.0 ) * step( glow, 0.5 );
      diffuseColor.rgb = mix( diffuseColor.rgb, uSnowC * ( 0.92 + 0.12 * t1.g ), snow );
      vec2 bn = ( texture2D( tRustN, uv * 0.41 + vId ).xy - 0.5 ) * ( 0.35 + wear * 0.9 + snow * 0.5 ); rrNor = vN0 + ( an.y > 0.6 ? vec3( bn.x, 0.0, bn.y ) : an.x > 0.6 ? vec3( 0.0, bn.y, bn.x ) : vec3( bn.x, bn.y, 0.0 ) );`);
    f = swap(f, '#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( mix( mix( vMat.x, 0.88, wear ) + ( t1.r - 0.35 ) * 0.25, 0.8, snow ), 0.05, 1.0 );');
    f = swap(f, '#include <metalnessmap_fragment>', 'float metalnessFactor = mix( metal0, 0.05, max( wear, snow ) );');
    f = swap(f, '#include <normal_fragment_maps>', 'normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( ' + (o.near ? 'normalize( rrNor )' : 'normalize( wn + rrNor - vN0 )') + ', 0.0 ) ).xyz ), 1.0 ) );');
    f = swap(f, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += uLampK * ( glow > 3.5 ? vec3( 3.4, 2.1, 1.0 ) : glow > 2.5 ? vec3( 0.2, 2.2, 3.4 ) : glow > 1.5 ? vec3( 3.6, 1.7, 0.4 ) : glow > 0.5 ? vec3( 3.8, 0.12, 0.04 ) : vec3( 0.0 ) );');
    s.fragmentShader = f;
  }, 'metal' + (o.near ? 'n' : ''));
}
