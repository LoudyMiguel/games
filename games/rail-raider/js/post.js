import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { U, SUN } from './core.js';

// The picture: world, speed blur, glow, sun shafts, then a warm film finish.
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
export class Post {
  constructor(r, q) {
    this.r = r; this.q = q; const o = { type: THREE.HalfFloatType, samples: q.msaa }; this.a = new THREE.WebGLRenderTarget(4, 4, o); if (q.blur) { this.a.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); this.b = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); }
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.22, 0.55, 1.6);
    this.speed = { value: 34 }; if (q.blur) this.blur = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: null }, iP: { value: new THREE.Matrix4() }, P: { value: new THREE.Matrix4() }, vE: { value: new THREE.Vector3() }, vT: { value: new THREE.Vector3() } }, vertexShader: VS,
      fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform sampler2D d; uniform mat4 iP; uniform mat4 P; uniform vec3 vE; uniform vec3 vT;
        float h( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
        void main(){ vec4 c = texture2D( t, vUv ); if ( c.a > 0.8 ) { gl_FragColor = c; return; } float z = texture2D( d, vUv ).r; vec4 p = iP * vec4( vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0 ); p /= p.w; if ( z > 0.99999 ) { gl_FragColor = c; return; }
          vec4 q = P * vec4( p.xyz - mix( vE, vT, step( 0.25, c.a ) ), 1.0 ); vec2 v = vUv - ( q.xy / q.w * 0.5 + 0.5 ); float l = length( v ); if ( q.w <= 0.0 || l < 0.0008 ) { gl_FragColor = c; return; } v *= min( 1.0, 0.07 / l ); float j = h( gl_FragCoord.xy ); vec4 s = c; float w = 1.0;
          for ( int i = 0; i < 9; i ++ ) { vec4 k = texture2D( t, vUv - v * ( ( float( i ) + j ) / 9.0 - 0.5 ) ); float u = step( k.a, c.a + 0.3 ); s += k * u; w += u; } gl_FragColor = vec4( s.rgb / w, 1.0 ); }` }));
    this.fin = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: q.shafts ? { SHAFTS: 1 } : {}, uniforms: { t: { value: null }, uT: { value: 0 }, uHurt: { value: 0 }, uLow: { value: 0 }, uAsp: { value: 1 }, uExp: { value: 1 }, uFade: { value: 1 }, uSunP: { value: new THREE.Vector3() }, uDustK: { value: 0 }, uRush: { value: 0 } }, vertexShader: VS,
      fragmentShader: `uniform sampler2D t; uniform float uT, uHurt, uLow, uAsp, uExp, uFade, uDustK, uRush; uniform vec3 uSunP; varying vec2 vUv;
        vec3 fit( vec3 x ){ const mat3 a = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 ), b = mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 ); x = a * x; vec3 p = x * ( x + 0.0245786 ) - 0.000090537, q = x * ( 0.983729 * x + 0.4329510 ) + 0.238081; return b * ( p / q ); }
        float h( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
        void main(){ vec2 d = vUv - 0.5; float r2 = dot( d * vec2( min( uAsp, 1.6 ), 1.0 ), d * vec2( min( uAsp, 1.6 ), 1.0 ) ); vec2 o = d * r2 * ( 0.0004 + uHurt * 0.007 + uRush * 0.004 ) * 8.0;
          vec3 c = vec3( texture2D( t, vUv + o ).r, texture2D( t, vUv ).g, texture2D( t, vUv - o ).b );
          #ifdef SHAFTS
          if ( uSunP.z > 0.0 ) { vec2 s = ( uSunP.xy - vUv ) / 14.0; vec2 p = vUv + s * h( gl_FragCoord.xy + uT ); vec3 g = vec3( 0.0 ); float w = 1.0; for ( int i = 0; i < 14; i ++ ) { vec3 k = texture2D( t, clamp( p, 0.002, 0.998 ) ).rgb; g += max( min( k, 9.0 ) - 1.5, 0.0 ) * w; w *= 0.93; p += s; } c += g * vec3( 1.0, 0.72, 0.42 ) * 0.010 * uSunP.z * smoothstep( 1.1, 0.0, length( ( uSunP.xy - vUv ) * vec2( uAsp, 1.0 ) ) ); }
          #endif
          c *= uExp * ( 1.0 - r2 * 0.62 ); float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); c = mix( c, vec3( l ) * vec3( 1.05, 0.93, 0.9 ), uLow * 0.5 ); c = mix( c * vec3( 0.90, 0.99, 1.10 ), c * vec3( 1.04, 1.0, 0.94 ), smoothstep( 0.02, 0.5, l ) ); c = mix( c, vec3( l ) * vec3( 1.1, 0.95, 0.72 ), uDustK * 0.35 );
          c = clamp( fit( c * 1.12 ), 0.0, 1.0 ); c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.30 ); c = mix( c, vec3( 0.55, 0.02, 0.0 ), smoothstep( 0.16, 1.0, r2 ) * ( min( uHurt, 0.8 ) * 0.5 + uLow * ( 0.2 + 0.1 * sin( uT * 5.0 ) ) ) );
          c = mix( c * 12.92, 1.055 * pow( max( c, 1e-5 ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); c += ( h( gl_FragCoord.xy + fract( uT ) * 60.0 ) - 0.5 ) * 0.024; gl_FragColor = vec4( c * uFade, 1.0 ); }` })); this.u = this.fin.material.uniforms;
  }
  size(w, h) { this.a.setSize(w, h); this.b?.setSize(w, h); this.bloom.setSize(w / 2, h / 2); this.u.uAsp.value = w / h; }
  render(scene, cam, dt) {
    const r = this.r; r.setRenderTarget(this.a); r.setClearColor(0x000000, 1); r.clear(); r.render(scene, cam); let src = this.a;
    if (this.blur) { const u = this.blur.material.uniforms, q = _q.copy(cam.quaternion).invert(); u.t.value = this.a.texture; u.d.value = this.a.depthTexture; u.P.value.copy(cam.projectionMatrix); u.iP.value.copy(cam.projectionMatrixInverse); const e = 0.014; u.vE.value.set(0, 0, this.speed.value * e).applyQuaternion(q); u.vT.value.set(0, 0, Math.max(0, this.speed.value - 28) * e).applyQuaternion(q); r.setRenderTarget(this.b); this.blur.render(r); src = this.b; }
    r.autoClear = false; this.bloom.renderToScreen = false; this.bloom.render(r, null, src, dt, false); const s = _v.copy(SUN).multiplyScalar(500).add(cam.position).project(cam), f = SUN.dot(cam.getWorldDirection(_w)); this.u.uSunP.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, f > 0.2 ? U.uSunK.value * Math.min(1, (f - 0.2) * 3) * (1 - this.u.uDustK.value * 0.7) : 0); this.u.t.value = src.texture; r.setRenderTarget(null); this.fin.render(r); r.autoClear = true;
  }
}
const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _w = new THREE.Vector3();
