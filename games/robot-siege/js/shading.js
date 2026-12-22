import * as THREE from 'three';

// Shared lighting. Bounced light was simulated in advance (see ../source):
// walls and floors read it from a light texture, moving things read it from a
// grid of light probes. Only the sun through the roof is computed live.

export const U = { hole: { value: new THREE.Vector4(-11, -6.5, 11, 6.5) }, sunDir: { value: new THREE.Vector3(0.5, 0.74, 0.45).normalize() }, time: { value: 0 }, cam: { value: new THREE.Matrix4() } };
export const SUN = new THREE.Color(14.5, 10.2, 6);

const C = THREE.ShaderChunk;
const need = (chunk, find, put) => { if (!C[chunk].includes(find)) throw new Error('shader changed: ' + chunk); C[chunk] = C[chunk].replace(find, put); };
// environment maps only add reflections; soft light comes from the bake
need('lights_fragment_maps', 'irradiance += getIBLIrradiance( geometryNormal );', '');
need('lights_fragment_maps', '#if defined( RE_IndirectDiffuse )', `float rsOcc = 1.0;
#if defined( RE_IndirectDiffuse )
  #ifdef RS_AMB
    irradiance += vRsAmb;
    rsOcc = clamp( dot( vRsAmb, vec3( 0.28 ) ) + 0.12, 0.0, 1.15 );
  #endif`);
need('lights_fragment_maps', 'irradiance += lightMapIrradiance;', 'irradiance += lightMapIrradiance;\n rsOcc = clamp( dot( lightMapIrradiance, vec3( 0.28 ) ) + 0.1, 0.0, 1.15 );');
need('lights_fragment_maps', 'vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );', 'vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * rsOcc;');
// the sun only reaches what can see the skylight
need('lights_fragment_begin', 'getDirectionalLightInfo( directionalLight, directLight );', `getDirectionalLightInfo( directionalLight, directLight );
  #ifndef RS_VIEWMODEL
  {
    vec3 rsP = transpose( mat3( viewMatrix ) ) * ( - vViewPosition - viewMatrix[ 3 ].xyz );
    vec2 rsH = rsP.xz + vec2( 0.5, 0.45 ) / 0.74 * ( 9.0 - rsP.y );
    float rsS = 0.05 + ( 9.0 - rsP.y ) * 0.012;
    vec2 rsM = smoothstep( vec2( -11.0, -6.5 ) - rsS, vec2( -11.0, -6.5 ) + rsS, rsH ) * ( 1.0 - smoothstep( vec2( 11.0, 6.5 ) - rsS, vec2( 11.0, 6.5 ) + rsS, rsH ) );
    directLight.color *= rsM.x * rsM.y;
  }
  #endif`);
C.uv_pars_vertex += `
#ifdef RS_AMB
  varying vec3 vRsAmb;
  #ifdef USE_INSTANCING
    attribute vec3 aC0; attribute vec3 aC1; attribute vec3 aC2; attribute vec3 aC3; attribute vec3 aC4; attribute vec3 aC5;
    #define RC0 aC0
    #define RC1 aC1
    #define RC2 aC2
    #define RC3 aC3
    #define RC4 aC4
    #define RC5 aC5
  #else
    uniform vec3 uAC[ 6 ];
    #define RC0 uAC[0]
    #define RC1 uAC[1]
    #define RC2 uAC[2]
    #define RC3 uAC[3]
    #define RC4 uAC[4]
    #define RC5 uAC[5]
  #endif
#endif`;
C.uv_pars_fragment += `
#ifdef RS_AMB
  varying vec3 vRsAmb;
#endif`;
C.worldpos_vertex += `
#ifdef RS_AMB
  {
    vec3 rn = objectNormal;
    #ifdef USE_INSTANCING
      rn = mat3( instanceMatrix ) * rn;
    #endif
    rn = normalize( mat3( modelMatrix ) * rn );
    vec3 r2 = rn * rn;
    vRsAmb = r2.x * ( rn.x > 0.0 ? RC0 : RC1 ) + r2.y * ( rn.y > 0.0 ? RC2 : RC3 ) + r2.z * ( rn.z > 0.0 ? RC4 : RC5 );
  }
#endif`;

export const NOISE = `
float rsHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float rsNoise( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( rsHash( i ), rsHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( rsHash( i + vec3( 0, 1, 0 ) ), rsHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( rsHash( i + vec3( 0, 0, 1 ) ), rsHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( rsHash( i + vec3( 0, 1, 1 ) ), rsHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
float rsFbm( vec3 p ) { return rsNoise( p ) * 0.55 + rsNoise( p * 2.1 ) * 0.28 + rsNoise( p * 4.3 ) * 0.17; }`;

// ---------------------------------------------------------------- light probes
export class Probes {
  constructor(info, bytes) {
    Object.assign(this, info);
    const n = info.nx * info.ny * info.nz * 18;
    this.v = new Float32Array(n);
    for (let i = 0; i < n; i++) this.v[i] = (bytes[i] / 255) ** 3 * 16 * 1.5; // the hall is lifted a little so nobody hides in the dark
  }
  // ambient light arriving at a point from +x -x +y -y +z -z, into 18 floats
  sample(x, y, z, out) {
    const cl = (q, m) => Math.min(m - 1.001, Math.max(0, q));
    const fx = cl((x - this.x0) / this.dx, this.nx), fz = cl((z - this.z0) / this.dz, this.nz);
    let iy = 0; while (iy < this.ny - 2 && y > this.ys[iy + 1]) iy++;
    const ty = Math.min(1, Math.max(0, (y - this.ys[iy]) / (this.ys[iy + 1] - this.ys[iy])));
    const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz;
    out.fill(0);
    for (let k = 0; k < 8; k++) {
      const a = k & 1, b = (k >> 1) & 1, c = k >> 2;
      const w = (a ? tx : 1 - tx) * (b ? tz : 1 - tz) * (c ? ty : 1 - ty);
      if (w < 1e-4) continue;
      const o = ((iy + c) * this.nx * this.nz + (iz + b) * this.nx + ix + a) * 18;
      for (let i = 0; i < 18; i++) out[i] += this.v[o + i] * w;
    }
    return out;
  }
}
const _t = new Float32Array(18);
export function ambUniform() { return { value: Array.from({ length: 6 }, () => new THREE.Vector3(0.4, 0.4, 0.4)) }; }
export function setAmb(u, probes, x, y, z, k = 1) { probes.sample(x, y, z, _t); for (let i = 0; i < 6; i++) { const v = u.value[i], a = _t[i * 3], b = _t[i * 3 + 1], c = _t[i * 3 + 2]; v.x += (a - v.x) * k; v.y += (b - v.y) * k; v.z += (c - v.z) * k; } }

// fixed objects drawn many times: give every copy its own ambient light
export function litInstances(geo, mat, list, probes) {
  const g = geo.clone(), n = list.length;
  mat.defines = { ...(mat.defines || {}), RS_AMB: 1 };
  const m = new THREE.InstancedMesh(g, mat, n), d = new THREE.Object3D();
  const at = Array.from({ length: 6 }, () => new Float32Array(n * 3));
  list.forEach((p, i) => {
    d.position.set(p.x, p.y, p.z); d.rotation.set(0, p.ry || 0, 0); d.scale.set(p.kx || 1, p.ky || 1, p.kz || 1); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
    probes.sample(p.x, p.y + 0.5, p.z, _t);
    for (let q = 0; q < 6; q++) at[q].set(_t.subarray(q * 3, q * 3 + 3), i * 3);
  });
  at.forEach((a, q) => g.setAttribute('aC' + q, new THREE.InstancedBufferAttribute(a, 3)));
  m.castShadow = m.receiveShadow = true;
  return m;
}
