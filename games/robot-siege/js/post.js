import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

// The picture: world, hands, glow, then a film-like finish.
export class Post {
  constructor(r, scene, camera, handsPass, msaa) {
    this.r = r; const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: msaa });
    const c = this.c = new EffectComposer(r, t); c.setPixelRatio(1);
    c.addPass(new RenderPass(scene, camera)); c.addPass(handsPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.42, 0.55, 1.05); const bs = this.bloom.setSize.bind(this.bloom); this.bloom.setSize = (w, h) => bs(w / 2, h / 2); c.addPass(this.bloom);
    this.fin = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uHurt: { value: 0 }, uLow: { value: 0 }, uAsp: { value: 1 }, uExp: { value: 1.6 }, uFade: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uHurt, uLow, uAsp, uExp, uFade; varying vec2 vUv;
        vec3 fit( vec3 x ){ const mat3 a = mat3( 0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777 ), b = mat3( 1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602 ); x = a * x; vec3 p = x * ( x + 0.0245786 ) - 0.000090537, q = x * ( 0.983729 * x + 0.4329510 ) + 0.238081; return b * ( p / q ); }
        float h( vec2 p ){ vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
        void main(){ vec2 d = vUv - 0.5; float r2 = dot( d * vec2( min( uAsp, 1.6 ), 1.0 ), d * vec2( min( uAsp, 1.6 ), 1.0 ) ); float ca = 0.0012 + uHurt * 0.007; vec2 o = d * r2 * ca * 8.0;
          vec3 c = vec3( texture2D( tDiffuse, vUv + o ).r, texture2D( tDiffuse, vUv ).g, texture2D( tDiffuse, vUv - o ).b );
          c *= uExp * ( 1.0 - r2 * 0.75 ); float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
          c = mix( c, vec3( l ) * vec3( 1.05, 0.93, 0.9 ), uLow * 0.55 ); c = mix( c * vec3( 0.93, 1.0, 1.1 ), c * vec3( 1.05, 1.0, 0.93 ), smoothstep( 0.02, 0.6, l ) );
          c = clamp( fit( c * 1.15 ), 0.0, 1.0 ); c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.22 );
          c = mix( c, vec3( 0.55, 0.02, 0.0 ), smoothstep( 0.16, 1.0, r2 ) * ( min( uHurt, 0.8 ) * 0.42 + uLow * ( 0.2 + 0.1 * sin( uT * 5.0 ) ) ) );
          c = mix( c * 12.92, 1.055 * pow( max( c, 1e-5 ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); c += ( h( gl_FragCoord.xy + fract( uT ) * 60.0 ) - 0.5 ) * 0.028; gl_FragColor = vec4( c * uFade, 1.0 ); }`,
    });
    c.addPass(this.fin);
  }
  size(w, h) { this.c.setSize(w, h); this.fin.uniforms.uAsp.value = w / h; }
  render(dt) { this.c.render(dt); }
}

// The wet floor's mirror image, drawn small and blurred by the floor itself.
export class Mirror {
  constructor(level) { this.level = level; this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); this.cam = new THREE.PerspectiveCamera(); level.refl.tex.value = this.rt.texture; this.m = new THREE.Matrix4(); }
  size(w, h) { this.rt.setSize(Math.max(8, w | 0), Math.max(8, h | 0)); }
  render(r, scene, camera, hide) {
    const c = this.cam, L = this.level; camera.updateMatrixWorld();
    const p = _a.setFromMatrixPosition(camera.matrixWorld), d = _b.set(0, 0, -1).transformDirection(camera.matrixWorld), u = _c.set(0, 1, 0).transformDirection(camera.matrixWorld);
    c.position.set(p.x, -p.y, p.z); c.up.set(u.x, -u.y, u.z).negate(); c.up.set(u.x, -u.y, u.z); c.lookAt(p.x + d.x, -p.y - d.y, p.z + d.z); c.projectionMatrix.copy(camera.projectionMatrix); c.projectionMatrixInverse.copy(camera.projectionMatrixInverse); c.far = camera.far; c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert();
    // three keeps handedness by flipping the image instead: mirror x in the lookup
    L.refl.mat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    const vis = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false; }); const au = r.shadowMap.needsUpdate;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.setRenderTarget(null); r.shadowMap.needsUpdate = au && false; hide.forEach((o, i) => { o.visible = vis[i]; });
  }
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
