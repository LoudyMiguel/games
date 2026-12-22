import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { SUN, U } from './core.js';

// The picture: world, rifle on top, glow, then glass (the scope) and film.
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
export class Post {
  constructor(r, q) {
    this.r = r; this.q = q; this.a = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa }); this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.26, 0.6, 1.25);
    this.fin = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: q.shafts ? { SHAFTS: 1 } : {}, uniforms: { t: { value: null }, uT: { value: 0 }, uHurt: { value: 0 }, uAsp: { value: 1 }, uPx: { value: 1 / 720 }, uExp: { value: 1 }, uFade: { value: 1 }, uSunP: { value: new THREE.Vector3() }, uScope: { value: 0 }, uR: { value: 0.46 }, uEye: { value: new THREE.Vector2() }, uMil: { value: 0.02 }, uDot: { value: new THREE.Vector3(0.5, 0.5, 0) }, uShim: { value: 0 }, uFocus: { value: 0 }, uCold: { value: 0 }, uLit: { value: 0 }, uCam: { value: 0 } }, vertexShader: VS,
      fragmentShader: `uniform sampler2D t; uniform float uT, uHurt, uAsp, uPx, uExp, uFade, uScope, uR, uMil, uShim, uFocus, uCold, uLit, uCam; uniform vec3 uSunP, uDot; uniform vec2 uEye; varying vec2 vUv;
        vec3 fit( vec3 x ){ const mat3 a = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 ), b = mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 ); x = a * x; vec3 p = x * ( x + 0.0245786 ) - 0.000090537, q = x * ( 0.983729 * x + 0.4329510 ) + 0.238081; return b * ( p / q ); }
        float h( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
        float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + vec2( 1, 1 ) ), f.x ), f.y ); }
        float line( float d, float w ){ return smoothstep( w + uPx, w, abs( d ) ); }
        void main(){ vec2 d = vUv - 0.5, e = d * vec2( uAsp, 1.0 ); float r2 = dot( d * vec2( min( uAsp, 1.6 ), 1.0 ), d * vec2( min( uAsp, 1.6 ), 1.0 ) ), sr = length( e ) / uR, in1 = smoothstep( 1.0 + uPx * 2.0, 1.0 - uPx * 2.0, sr ); vec2 uv = vUv, ca = d * r2 * ( 0.0010 + uHurt * 0.05 + uCam * 0.002 );
          if ( uScope > 0.0 ) { float s2 = sr * sr; uv = 0.5 + d * ( 1.0 + 0.05 * s2 * s2 * uScope ); ca = d * s2 * s2 * 0.010 * uScope; vec2 q = e * 26.0; uv += ( vec2( n2( q + vec2( 0.0, -uT * 2.6 ) ), n2( q * 1.1 + vec2( 9.0, -uT * 2.2 ) ) ) - 0.5 ) * uShim * vec2( 0.7, 1.0 ); }
          vec3 c = vec3( texture2D( t, uv + ca ).r, texture2D( t, uv ).g, texture2D( t, uv - ca ).b );
          #ifdef SHAFTS
          if ( uSunP.z > 0.0 ) { vec2 s = ( uSunP.xy - vUv ) / 12.0; vec2 p = vUv + s * h( gl_FragCoord.xy + uT ); vec3 g = vec3( 0.0 ); float w = 1.0; for ( int i = 0; i < 12; i ++ ) { vec3 k = texture2D( t, clamp( p, 0.002, 0.998 ) ).rgb; g += max( min( k, 8.0 ) - 1.6, 0.0 ) * w; w *= 0.92; p += s; } c += g * 0.012 * uSunP.z; }
          #endif
          c *= uExp * ( 1.0 - r2 * 0.5 * ( 1.0 - uScope ) ); float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
          c = mix( c, vec3( l ) * vec3( 0.86, 0.98, 1.16 ), uFocus * 0.45 ); c = mix( c * vec3( 0.88, 0.98, 1.14 ), c * vec3( 1.03, 1.0, 0.96 ), smoothstep( 0.02, 0.55, l ) );
          c = clamp( fit( c * 1.12 ), 0.0, 1.0 ); c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.32 );
          if ( uScope > 0.0 ) { float eye = smoothstep( 1.02, 0.80, length( e / uR + uEye ) ); vec3 g = c * mix( 0.05, 1.0, eye ) * vec3( 0.98, 1.01, 0.99 ); 
            float th = uPx * 0.75, a = 0.0; vec2 m = e / uMil; float far = max( abs( m.x ), abs( m.y ) ); a = max( line( e.x, th ), line( e.y, th ) ) * step( uPx * 5.0, length( e ) ); float edge = uR * 0.50;
            vec2 k = abs( fract( m + 0.5 ) - 0.5 ) * uMil; vec2 id = floor( m + 0.5 ); float five = step( abs( mod( id.x + 0.5, 5.0 ) - 0.5 ), 0.1 ), fiveY = step( abs( mod( id.y + 0.5, 5.0 ) - 0.5 ), 0.1 ); float show = smoothstep( 0.009, 0.016, uMil ); float s5 = step( 0.5, 1.0 );
            float hx = line( k.x, th ) * step( abs( e.y ), mix( 0.0045, 0.011, five ) ) * max( show, five ) * step( 0.5, abs( id.x ) ), hy = line( k.y, th ) * step( abs( e.x ), mix( 0.0045, 0.011, fiveY ) ) * max( show, fiveY ) * step( 0.5, abs( id.y ) ); a = max( a, max( hx, hy ) * s5 * step( length( e ), edge ) );
            a = max( a, max( line( e.y, 0.0036 ) * step( edge, abs( e.x ) ), line( e.x, 0.0036 ) * step( edge, -e.y ) ) ); vec3 ink = mix( vec3( 0.0 ), vec3( 0.75, 0.06, 0.03 ), uLit ); g = mix( g, ink, a * 0.92 ); g = mix( g, vec3( 1.0, 0.16, 0.08 ), smoothstep( uPx * 2.4, uPx * 1.2, length( e ) ) );
            if ( uDot.z > 0.0 ) { vec2 q = ( vUv - uDot.xy ) * vec2( uAsp, 1.0 ); float dl = length( q ); float on = step( 1.5, uDot.z ), rw = uPx * ( 1.0 + on * 1.1 ); float dm = max( smoothstep( uPx * 3.2, uPx * 1.8, dl ), smoothstep( rw * 1.6, rw * 0.6, abs( dl - 0.0135 - on * 0.004 ) ) * mix( 0.9, 1.0, on ) ); g = mix( g, mix( vec3( 1.0, 0.66, 0.10 ), vec3( 0.10, 1.0, 0.22 ), on ), dm * min( uDot.z, 1.0 ) ); }
            float rim = smoothstep( 1.0, 1.012, sr ) * smoothstep( 1.05, 1.02, sr ); vec3 o = vec3( 0.0045, 0.005, 0.006 ) + rim * vec3( 0.05, 0.055, 0.06 ) * ( 0.4 + 0.6 * smoothstep( -0.6, 0.8, e.y / uR ) ); c = mix( c, mix( o, g, in1 ), uScope ); }
          c = mix( c, vec3( 0.85, 0.93, 1.0 ), uCold * ( 1.0 - uScope ) * smoothstep( 0.10, 0.75, r2 + ( n2( vUv * 9.0 ) - 0.5 ) * 0.25 ) * 0.5 ); c = mix( c, vec3( 0.5, 0.02, 0.0 ), smoothstep( 0.10, 0.8, r2 ) * min( uHurt, 0.85 ) );
          c = mix( c * 12.92, 1.055 * pow( max( c, 1e-5 ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); c += ( h( gl_FragCoord.xy + fract( uT ) * 60.0 ) - 0.5 ) * 0.02; gl_FragColor = vec4( c * uFade, 1.0 ); }` })); this.u = this.fin.material.uniforms;
  }
  size(w, h) { this.a.setSize(w, h); this.bloom.setSize(w / 2, h / 2); this.u.uAsp.value = w / h; this.u.uPx.value = Math.max(1 / h, 1 / 900); this.u.uR.value = 0.47 * Math.min(1, (w / h) * 0.98); }
  render(scene, cam, dt, over, ocam) {
    const r = this.r; r.setRenderTarget(this.a); r.setClearColor(0x000000, 1); r.clear(); r.render(scene, cam); r.autoClear = false; if (over) { r.clearDepth(); const sm = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.render(over, ocam); r.shadowMap.autoUpdate = sm; }
    this.bloom.renderToScreen = false; this.bloom.render(r, null, this.a, dt, false); const s = _v.copy(SUN).multiplyScalar(5000).add(cam.position).project(cam), f = SUN.dot(cam.getWorldDirection(_w)), half = Math.cos((cam.fov * Math.PI) / 360); this.u.uSunP.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, f > 0.3 && half < 0.98 ? U.uSunK.value * Math.min(1, (f - 0.3) * 3) : 0); this.u.t.value = this.a.texture; r.setRenderTarget(null); this.fin.render(r); r.autoClear = true;
  }
}
const _v = new THREE.Vector3(), _w = new THREE.Vector3();
