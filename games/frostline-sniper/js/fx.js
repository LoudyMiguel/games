import * as THREE from 'three';

// Sparks, smoke, fire, plasma, snow and light flashes. Two draw calls in total.
const BEND = 'uniform float uPix; vec4 bent( vec4 m ){ return m; } ';
const _c = new THREE.Vector3(), _w = new THREE.Vector3();
class Batch {
  constructor(max, geo, mat, attrs) { this.max = max; this.n = 0; const g = this.g = new THREE.InstancedBufferGeometry(); g.index = geo.index; g.setAttribute('position', geo.attributes.position); this.a = {};
    for (const [k, s] of Object.entries(attrs)) { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); this.a[k] = a; }
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; }
  flush() { this.g.instanceCount = this.n; for (const a of Object.values(this.a)) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; } this.n = 0; }
}
export class Fx {
  constructor(scene, low) {
    this.wind = new THREE.Vector3(); this.list = []; this.cap = low ? 260 : 620;
    const plane = new THREE.PlaneGeometry(1, 1), blend = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uPix: this.uPix = { value: 0.001 } } };
    // kind: 0 soft glow, 1 smoke, 2 fire, 3 ring, 4 plasma ball
    this.sprites = new Batch(640, plane, new THREE.ShaderMaterial({ ...blend,
      vertexShader: BEND + 'attribute vec4 iP; attribute vec4 iC; attribute vec2 iK; varying vec2 vU; varying vec4 vC; varying vec2 vK; varying float vY; void main(){ vU = position.xy * 2.0; vC = iC; vK = iK; float a = iK.y; vec4 m = bent( viewMatrix * vec4( iP.xyz, 1.0 ) ); vec2 q = mat2( cos(a), sin(a), -sin(a), cos(a) ) * position.xy * iP.w; m.xy += q; m.z += min( iP.w * 0.3, -m.z * 0.4 ); vY = iP.y + q.y; gl_Position = projectionMatrix * m; }',
      fragmentShader: `varying vec2 vU; varying vec4 vC; varying vec2 vK; varying float vY;
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.0-2.0*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float r = length( vU ); if ( r > 1.0 ) discard; float k = vK.x; vec3 c = vC.rgb; float a = vC.a;
          if ( k < 0.5 ) { float g = pow( 1.0 - r, 2.4 ) + exp( -r * r * 34.0 ); gl_FragColor = vec4( c * g * a, 0.0 ); }
          else if ( k < 1.5 ) { float f = n( vU * 2.3 + vK.y * 7.0 ) * 0.6 + n( vU * 5.1 - vK.y * 3.0 ) * 0.4; float g = smoothstep( 1.0, 0.25, r + ( f - 0.5 ) * 0.9 ) * a; gl_FragColor = vec4( c * g * ( 0.6 + f * 0.8 ), g ); }
          else if ( k < 2.5 ) { float f = n( vU * 2.6 + vK.y * 9.0 ) * 0.6 + n( vU * 6.3 + vK.y * 5.0 ) * 0.4; float g = smoothstep( 0.95, 0.1, r + ( f - 0.45 ) * 1.1 ); float hot = smoothstep( 0.25, 0.95, g * a * 1.3 ); vec3 q = mix( vec3( 1.6, 0.22, 0.02 ), vec3( 6.0, 3.4, 1.1 ), hot ); g *= smoothstep( 0.0, 0.3, a ); gl_FragColor = vec4( q * g, g * 0.75 ); }
          else if ( k < 3.5 ) { float g = smoothstep( 0.80, 0.96, r ) * smoothstep( 1.0, 0.97, r ) * 0.55; gl_FragColor = vec4( c * g * a, 0.0 ); }
          else { float g = exp( -r * r * 16.0 ) * 2.4 + pow( 1.0 - r, 3.0 ); vec3 q = mix( c, vec3( dot( c, vec3( 0.5 ) ) ), exp( -r * r * 40.0 ) * 0.6 ); gl_FragColor = vec4( q * g * a, 0.0 ); } }`,
    }), { iP: 4, iC: 4, iK: 2 });
    this.streaks = new Batch(520, plane, new THREE.ShaderMaterial({ ...blend, side: THREE.DoubleSide,
      vertexShader: BEND + 'attribute vec3 iA; attribute vec3 iB; attribute vec4 iC; varying vec2 vU; varying vec4 vC; void main(){ vU = position.xy + 0.5; vC = iC; vec4 a = bent( viewMatrix * vec4( iA, 1.0 ) ), b = bent( viewMatrix * vec4( iB, 1.0 ) ); vec3 d = b.xyz - a.xyz; vec3 s = normalize( cross( d, ( a.xyz + b.xyz ) * 0.5 ) + 1e-6 ); vec3 p = mix( a.xyz, b.xyz, vU.y ); float w = max( iC.a, -p.z * uPix * 1.1 ); p += s * position.x * w * 2.0; gl_Position = projectionMatrix * vec4( p, 1.0 ); vC.rgb *= min( 1.0, iC.a / w * 1.6 ); }',
      fragmentShader: 'varying vec2 vU; varying vec4 vC; void main(){ float x = 1.0 - abs( vU.x * 2.0 - 1.0 ); gl_FragColor = vec4( vC.rgb * x * smoothstep( 0.0, 0.65, vU.y ), 0.0 ); }',
    }), { iA: 3, iB: 3, iC: 4 });
    this.sprites.mesh.renderOrder = 8; this.streaks.mesh.renderOrder = 9; scene.add(this.sprites.mesh, this.streaks.mesh);
    // lights: gun flash and explosions, always present so shaders never recompile
    this.gun = new THREE.PointLight(0xffb060, 0, 14, 1.7); this.boom = new THREE.PointLight(0xff8a3a, 0, 90, 1.4); scene.add(this.gun, this.boom);
  }
  add(o) { if (this.list.length < this.cap) this.list.push(o); return o; }
  sprite(k, x, y, z, s, r, g, b, a, rot = 0) { const B = this.sprites, i = B.n; if (i >= B.max) return; B.n++; B.a.iP.array.set([x, y, z, s], i * 4); B.a.iC.array.set([r, g, b, a], i * 4); B.a.iK.array.set([k, rot], i * 2); }
  streak(a, b, r, g, bl, w) { const B = this.streaks, i = B.n; if (i >= B.max) return; B.n++; B.a.iA.array.set([a.x, a.y, a.z], i * 3); B.a.iB.array.set([b.x, b.y, b.z], i * 3); B.a.iC.array.set([r, g, bl, w], i * 4); }
  sparks(p, n, count, speed, col = [4, 2.2, 0.8]) { for (let i = 0; i < count; i++) { const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.35, Math.random() - 0.5).normalize().multiplyScalar(speed * (0.3 + Math.random())); if (n) v.addScaledVector(n, speed * 0.7); this.add({ k: 'sp', p: p.clone(), v, t: 0, l: 0.25 + Math.random() * 0.5, c: col }); } }
  tracer(a, b, col = [5, 3.4, 1.4]) { this.add({ k: 'tr', a: a.clone(), b: b.clone(), t: 0, l: 0.07, c: col }); }
  smoke(p, n, size, col = 0.12, up = 0.8) { for (let i = 0; i < n; i++) this.add({ k: 'sm', p: p.clone().add(_c.set(Math.random() - 0.5, Math.random() * 0.4, Math.random() - 0.5).multiplyScalar(size * 0.6)), v: new THREE.Vector3((Math.random() - 0.5) * 0.9, up * (0.6 + Math.random()), (Math.random() - 0.5) * 0.9), t: 0, l: 1 + Math.random() * 1.4, s: size * (0.6 + Math.random() * 0.6), c: col, r: Math.random() * 6 }); }
  impact(p, n, big) { this.sparks(p, n, big ? 5 : 7, 3.4); this.add({ k: 'sm', p: p.clone(), v: n.clone().multiplyScalar(0.7), t: 0, l: 0.55, s: 0.2, c: 0.3, r: Math.random() * 6 }); }
  explode(p, size, plasma) {
    const c = plasma ? [0.7, 3.2, 4.6] : [3.8, 1.75, 0.5]; this.add({ k: 'gl', p: p.clone(), t: 0, l: 0.22, s: size * 3.4, c }); this.add({ k: 'ri', p: p.clone(), t: 0, l: 0.3, s: size * 2.2, c: c.map((q) => q * 0.2) });
    for (let i = 0; i < 9; i++) this.add({ k: plasma ? 'gl' : 'fi', p: p.clone().add(_c.set(Math.random() - 0.5, Math.random() * 0.7 - 0.1, Math.random() - 0.5).multiplyScalar(size * 0.9)), v: new THREE.Vector3((Math.random() - 0.5) * 2.6, Math.random() * 2.2, (Math.random() - 0.5) * 2.6), t: -Math.random() * 0.06, l: 0.34 + Math.random() * 0.34, s: size * (0.6 + Math.random() * 0.6), c: c.map((q) => q * 0.4), r: Math.random() * 6 });
    this.sparks(p, null, 26, 8.5, plasma ? [0.8, 3.4, 4.6] : [5, 2.4, 0.7]); this.smoke(p, 7, size * 1.1, 0.055, 1.2); this.boom.position.copy(p).setY(Math.max(1.5, p.y + 0.6)); this.boom.color.setRGB(...(plasma ? [0.3, 0.85, 1] : [1, 0.52, 0.2])); this.boomE = 30 * size;
  }
  // snow thrown up where something lands
  puff(p, size, n = 6, out = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = size * out * (0.5 + Math.random()); this.add({ k: 'sm', p: p.clone().add(_c.set(Math.cos(a) * size * 0.2, size * 0.15, Math.sin(a) * size * 0.2)), v: new THREE.Vector3(Math.cos(a) * v, size * (0.5 + Math.random() * 1.4), Math.sin(a) * v), t: -Math.random() * 0.05, l: 0.8 + Math.random() * 1.1, s: size * (0.6 + Math.random() * 0.7), c: 0.78, a: 0.62, r: Math.random() * 6 }); } }
  // a burning fuel tank: fireball, black column, flying sparks
  inferno(p, S) { this.add({ k: 'gl', p: p.clone(), t: 0, l: 0.35, s: S * 4, c: [5, 2.4, 0.8] }); this.add({ k: 'ri', p: p.clone(), t: 0, l: 0.5, s: S * 5, c: [0.35, 0.3, 0.26] }); for (let i = 0; i < 22; i++) { const a = Math.random() * 6.283, q = Math.random() * S * 0.6; this.add({ k: 'fi', p: p.clone().add(_c.set(Math.cos(a) * q, Math.random() * S * 0.5, Math.sin(a) * q)), v: new THREE.Vector3(Math.cos(a) * S * 0.7 * Math.random(), S * (0.3 + Math.random() * 1.1), Math.sin(a) * S * 0.7 * Math.random()), t: -Math.random() * 0.25, l: 0.6 + Math.random() * 1.0, s: S * (0.6 + Math.random() * 0.8), r: Math.random() * 6 }); } this.sparks(p, new THREE.Vector3(0, 1, 0), 34, S * 3.2, [5, 2.2, 0.6]); for (let i = 0; i < 12; i++) this.add({ k: 'sm', p: p.clone().add(_c.set((Math.random() - 0.5) * S, S * 0.5 + Math.random() * S, (Math.random() - 0.5) * S)), v: new THREE.Vector3((Math.random() - 0.5) * 2, S * (0.4 + Math.random() * 0.7), (Math.random() - 0.5) * 2), t: -Math.random() * 0.6, l: 3 + Math.random() * 3.5, s: S * (0.8 + Math.random() * 0.8), c: 0.03, a: 0.7, r: Math.random() * 6 }); this.puff(p, S * 0.8, 12, 1.6); this.boom.position.copy(p); this.boom.position.y += S * 0.5; this.boom.color.setRGB(1, 0.5, 0.18); this.boomE = 160 * S; }
  flash(p, plasma) { this.gun.position.copy(p); this.gun.color.setRGB(...(plasma ? [0.3, 0.85, 1] : [1, 0.66, 0.32])); this.gunE = plasma ? 16 : 8.5; }
  update(dt, cam) {
    this.gunE = Math.max(0, (this.gunE || 0) - dt * 150); this.gun.intensity = this.gunE; this.boomE = Math.max(0, (this.boomE || 0) * Math.exp(-dt * 7) - dt * 4); this.boom.intensity = this.boomE;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const o = this.list[i]; o.t += dt; if (o.t >= o.l) { this.list[i] = this.list[this.list.length - 1]; this.list.pop(); continue; } if (o.t < 0) continue; const f = o.t / o.l, p = o.p;
      if (o.k === 'sp') { o.v.y -= 13 * dt; p.addScaledVector(o.v, dt); const e = (1 - f) ** 1.3; this.streak(_c.copy(p).addScaledVector(o.v, -0.03), p, o.c[0] * e, o.c[1] * e, o.c[2] * e, 0.0075); }
      else if (o.k === 'tr') { const e = 1 - f; this.streak(o.a, o.b, o.c[0] * e, o.c[1] * e, o.c[2] * e, 0.012); }
      else if (o.k === 'sm') { o.v.addScaledVector(_w.copy(this.wind).sub(o.v).setY(0), Math.min(1, dt * 0.7)); o.v.y *= 1 - dt * 0.35; p.addScaledVector(o.v, dt); this.sprite(1, p.x, p.y, p.z, o.s * (1 + f * 1.9), o.c * 0.95, o.c * 0.98, o.c * 1.04, (o.a ?? 0.5) * (1 - f) * Math.min(1, f * 9), o.r + f * 0.6); }
      else if (o.k === 'fi') { p.addScaledVector(o.v, dt); this.sprite(2, p.x, p.y, p.z, o.s * (0.7 + f * 1.1), 1, 1, 1, 1 - f, o.r + f); }
      else if (o.k === 'gl') { if (o.v) p.addScaledVector(o.v, dt); this.sprite(0, p.x, p.y, p.z, o.s * (0.7 + f * 0.6), o.c[0], o.c[1], o.c[2], (1 - f) ** 1.6); }
      else if (o.k === 'ri') this.sprite(3, p.x, p.y, p.z, o.s * (0.3 + f * 1.1), o.c[0], o.c[1], o.c[2], (1 - f) ** 1.5);
    }
  }
  flush() { this.sprites.flush(); this.streaks.flush(); }
  clear() { this.list.length = 0; this.gunE = this.boomE = 0; }
}
