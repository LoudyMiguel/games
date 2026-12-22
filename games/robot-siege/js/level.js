import * as THREE from 'three';
import { NOISE, U, SUN, Probes, litInstances } from './shading.js';

const S = 0.5; // grid cell of the robots' map (m)

function canvas(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// container sheet metal: a pressed trapezoid profile as a normal map
function corrugation() {
  return canvas(256, 8, (g, w, h) => {
    const im = g.createImageData(w, h), prof = (x) => { const f = ((x / w) * 1) % 1; return f < 0.32 ? 0 : f < 0.5 ? (f - 0.32) / 0.18 : f < 0.82 ? 1 : 1 - (f - 0.82) / 0.18; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = (prof(x + 3) - prof(x - 3 + w)) * 0.95, l = Math.hypot(d, 1), o = (y * w + x) * 4; im.data[o] = 128 - (d / l) * 127; im.data[o + 1] = 128; im.data[o + 2] = 128 + (1 / l) * 127; im.data[o + 3] = 255; }
    g.putImageData(im, 0, 0);
  }, false);
}
function hazard() {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#c98a12'; g.fillRect(0, 0, w, h); g.fillStyle = '#17171a';
    for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 32, 0); g.lineTo(i * 64 + 32 + h, h); g.lineTo(i * 64 + h, h); g.fill(); }
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '60,52,44' : '25,24,24'},${Math.random() * 0.5})`; const s = Math.random() ** 3 * 16; g.fillRect(Math.random() * w, Math.random() * h, s * 2, s * 0.6 + 1); }
  });
}

export class Level {
  async load(assets, onStep) {
    const L = await (await fetch('./assets/light/level.json')).json();
    this.info = L;
    [this.hx, this.hz, this.h] = L.half;
    // ---- solids
    this.solids = L.boxes.filter((b) => b[7]).map((b) => ({ a: b.slice(1, 4), b: b.slice(4, 7), kind: b[0] }));
    this.gates = L.gates.map(([ax, s, c]) => {
      const x = ax === 'x' ? s * this.hx : c, z = ax === 'z' ? s * this.hz : c, w = L.gate.w / 2;
      const door = ax === 'x' ? { a: [x - 0.15, 0, c - w], b: [x + 0.55, L.gate.h, c + w] } : { a: [c - w, 0, z - 0.15], b: [c + w, L.gate.h, z + 0.55] };
      if (s < 0) { const i = ax === 'x' ? 0 : 2; door.a[i] = (ax === 'x' ? x : z) - 0.55; door.b[i] = (ax === 'x' ? x : z) + 0.15; }
      return { ax, s, x, z, in: { x: ax === 'x' ? x - s * 2 : x, z: ax === 'z' ? z - s * 2 : z }, spawn: { x: ax === 'x' ? x + s * 1.9 : x, z: ax === 'z' ? z + s * 1.9 : z }, yaw: ax === 'x' ? -s * Math.PI / 2 : s > 0 ? Math.PI : 0, open: 0, want: 0, door: { ...door, kind: 'gate', gate: true } };
    });
    this.playerSolids = [...this.solids, ...this.gates.map((g) => g.door)];
    this.buildGrid();
    // ---- baked light
    const [lm, pb] = await Promise.all([assets.image('./assets/light/light.png'), (await fetch('./assets/light/probes.bin')).arrayBuffer()]);
    onStep?.();
    this.probes = new Probes(L.probe, new Uint8Array(pb));
    this.lightMap = this.decode(lm, L.size);
    // ---- materials
    const T = assets.tex, lit = { lightMap: this.lightMap, lightMapIntensity: 1.5 };
    const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const M = this.mats = {
      floor: new THREE.MeshStandardMaterial({ map: rep(T.floor_diff), normalMap: rep(T.floor_nor), roughnessMap: rep(T.floor_arm), color: 0xb9bcc2, roughness: 1, metalness: 0, ...lit }),
      wall: new THREE.MeshStandardMaterial({ map: rep(T.wall_diff), normalMap: rep(T.wall_nor), roughnessMap: rep(T.wall_arm), color: 0xd8d4cc, roughness: 1, metalness: 0, ...lit }),
      concrete: new THREE.MeshStandardMaterial({ map: T.wall_diff, normalMap: T.wall_nor, roughnessMap: T.wall_arm, color: 0xc4c2bd, roughness: 1, metalness: 0, ...lit }),
      roof: new THREE.MeshStandardMaterial({ color: 0x3a3f46, normalMap: corrugation(), roughness: 0.62, metalness: 0.4, ...lit }),
      steel: new THREE.MeshStandardMaterial({ color: 0x5d666f, normalMap: rep(T.metal_nor), roughnessMap: rep(T.metal_rough), roughness: 0.95, metalness: 0.65, ...lit }),
      hazard: new THREE.MeshStandardMaterial({ map: hazard(), roughness: 0.55, metalness: 0.3, ...lit }),
      container: new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: corrugation(), roughness: 0.5, metalness: 0.35, ...lit }),
      lamp: new THREE.MeshBasicMaterial({ vertexColors: true }),
    };
    M.floor.normalScale.set(0.7, 0.7); M.container.normalScale.set(1.1, 1.1);
    this.refl = { tex: { value: null }, mat: { value: new THREE.Matrix4() }, on: { value: 0 } };
    this.patch(M);
    // ---- meshes, one per material
    const scene = new THREE.Group(); scene.name = 'arena';
    const parts = {};
    for (const f of L.faces) this.face(parts, L, f);
    for (const [k, p] of Object.entries(parts)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.nor, 3)); g.setAttribute('tangent', new THREE.Float32BufferAttribute(p.tan, 4));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2)); g.setAttribute('uv1', new THREE.Float32BufferAttribute(p.uv1, 2));
      if (p.col.length) g.setAttribute('color', new THREE.Float32BufferAttribute(p.col, 3));
      g.setIndex(p.idx);
      const m = new THREE.Mesh(g, M[k]); m.name = k; m.matrixAutoUpdate = false;
      m.receiveShadow = k !== 'lamp'; m.castShadow = k === 'steel' || k === 'concrete' || k === 'container';
      scene.add(m);
      if (k === 'floor') this.floor = m;
    }
    // ---- scanned props
    this.booms = [];
    const by = {};
    for (const p of L.props) (by[p.m] ||= []).push(p);
    const put = (name, list, mat) => { const g = assets.models[name]; const m = litInstances(g.geometry, mat || g.material.clone(), list, this.probes); m.name = name; scene.add(m); return m; };
    put('barrier', by.barrier.map((p) => ({ ...p, kx: p.sx / 1.54, ky: p.sy / 0.82, kz: 1 })));
    put('crate', by.crate.map((p) => ({ ...p, y: p.y + 0.01, kx: p.sx / 0.52, ky: p.sy / 0.455, kz: p.sz / 1.16 })));
    put('barrel', by.barrel);
    const red = assets.models.barrel.material.clone(); red.color.setRGB(1.9, 0.34, 0.22);
    this.boomMesh = put('barrel', by.boom.map((p, i) => ({ ...p, ry: i * 1.3 })), red);
    this.boomMesh.frustumCulled = false;
    by.boom.forEach((p, i) => this.booms.push({ i, x: p.x, z: p.z, alive: true, hp: 30 }));
    // ---- gate doors
    const dg = new THREE.BoxGeometry(L.gate.w, L.gate.h, 0.14);
    for (const g of this.gates) {
      const m = new THREE.MeshStandardMaterial({ color: 0x4a5057, map: T.rust_diff, normalMap: T.rust_nor, roughness: 0.6, metalness: 0.5, defines: { RS_AMB: 1 } });
      m.color.setRGB(0.75, 0.78, 0.82);
      const amb = { value: Array.from({ length: 6 }, () => new THREE.Vector3()) };
      const o = new Float32Array(18); this.probes.sample(g.in.x, 1.6, g.in.z, o); amb.value.forEach((v, i) => v.fromArray(o, i * 3));
      m.onBeforeCompile = (s) => { s.uniforms.uAC = amb; };
      const d = new THREE.Mesh(dg, m); d.position.set(g.x, L.gate.h / 2, g.z); d.rotation.y = g.ax === 'x' ? Math.PI / 2 : 0; d.receiveShadow = true;
      scene.add(d); g.mesh = d;
    }
    // ---- the sun
    const sun = this.sun = new THREE.DirectionalLight(SUN, 1);
    const mid = new THREE.Vector3(-6.1, 0, -5.5);
    sun.target.position.copy(mid); sun.position.copy(mid).addScaledVector(U.sunDir.value, 26);
    sun.castShadow = true; const c = sun.shadow.camera; c.left = -13; c.right = 13; c.top = 11; c.bottom = -11; c.near = 8; c.far = 40; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
    scene.add(sun, sun.target);
    this.shaft(scene);
    this.group = scene;
    return this;
  }

  // light texture: cube-root coded bytes -> half floats
  decode(img, size) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, size, size).data, out = new Uint16Array(size * size * 4), lut = new Uint16Array(256);
    for (let i = 0; i < 256; i++) lut[i] = THREE.DataUtils.toHalfFloat((i / 255) ** 3 * 16);
    const one = THREE.DataUtils.toHalfFloat(1);
    for (let i = 0; i < d.length; i += 4) { out[i] = lut[d[i]]; out[i + 1] = lut[d[i + 1]]; out[i + 2] = lut[d[i + 2]]; out[i + 3] = one; }
    const t = new THREE.DataTexture(out, size, size, THREE.RGBAFormat, THREE.HalfFloatType);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.channel = 1; t.needsUpdate = true;
    return t;
  }

  face(parts, L, [bi, ax, pos, X, Y, W, Hh, turn]) {
    const b = L.boxes[bi], kind = b[0], a = b.slice(1, 4), e = b.slice(4, 7), u = (ax + 1) % 3, w = (ax + 2) % 3, sg = pos ? 1 : -1;
    const p = parts[kind] ||= { pos: [], nor: [], tan: [], uv: [], uv1: [], col: [], idx: [] };
    const base = p.pos.length / 3, v = pos ? e[ax] : a[ax];
    // the picture's right-hand direction on this face
    const hor = ax === 1 ? 0 : ax === 0 ? 2 : 0, ver = ax === 1 ? 2 : 1;
    const scale = { floor: 1 / 3.4, wall: 1 / 2.8, concrete: 1 / 2.8, steel: 1 / 1.4, roof: 1 / 0.7, container: 1 / 0.3, hazard: 1 / 0.8, lamp: 1 }[kind];
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const q = [0, 0, 0]; q[ax] = v; q[u] = a[u] + s * (e[u] - a[u]); q[w] = a[w] + t * (e[w] - a[w]);
      p.pos.push(...q);
      p.nor.push(ax === 0 ? sg : 0, ax === 1 ? sg : 0, ax === 2 ? sg : 0);
      const T = [0, 0, 0]; T[hor] = 1; p.tan.push(...T, (ax === 1 ? -sg : ax === 0 ? -sg : sg));
      let U0 = q[hor] * scale, V0 = q[ver] * scale;
      if (kind === 'container') { const along = e[0] - a[0] > e[2] - a[2] ? 0 : 2; U0 = (ax === 1 ? q[along] : q[hor]) * scale; V0 = 0.5; }
      if (kind === 'roof') { U0 = q[0] * scale; V0 = q[2]; }
      p.uv.push(U0, V0);
      const lx = turn ? t : s, ly = turn ? s : t;
      p.uv1.push((X + lx * W) / L.size, (Y + ly * Hh) / L.size);
      if (kind === 'container') p.col.push(...b[8]); else if (kind === 'lamp') p.col.push(...b[9].map((c) => c * 0.34));
    }
    // winding: u x w points along +ax
    if (pos) p.idx.push(base, base + 1, base + 2, base, base + 2, base + 3); else p.idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }

  patch(M) {
    const R = this.refl;
    // floor: puddles, oil stains, painted lanes and a mirror of the room
    M.floor.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { tRefl: R.tex, mRefl: R.mat, uRefl: R.on });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec4 vRf; uniform mat4 mRefl;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = position; vRf = mRefl * vec4( position, 1.0 );');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec4 vRf; uniform sampler2D tRefl; uniform float uRefl; float rsWet; ${NOISE}`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          float n1 = rsFbm( vec3( vW.xz * 0.22, 3.0 ) ), n2 = rsFbm( vec3( vW.xz * 1.3, 9.0 ) );
          rsWet = smoothstep( 0.50, 0.60, n1 + ( n2 - 0.5 ) * 0.16 );
          float oil = smoothstep( 0.56, 0.72, rsFbm( vec3( vW.xz * 0.55, 21.0 ) ) );
          diffuseColor.rgb *= mix( 1.0, 0.45, oil ) * mix( 1.0, 0.5, rsWet );
          // worn safety paint: a ring in the middle and lanes to the gates
          float r = length( vW.xz ); float worn = smoothstep( 0.32, 0.62, rsFbm( vec3( vW.xz * 2.3, 2.0 ) ) + n2 * 0.25 );
          float ln = smoothstep( 0.09, 0.07, abs( r - 4.2 ) ) + smoothstep( 0.05, 0.035, abs( r - 3.9 ) );
          ln = max( ln, smoothstep( 0.08, 0.06, abs( abs( vW.z ) - 1.9 ) ) * step( 13.2, abs( vW.x ) ) );
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.52, 0.31, 0.05 ), clamp( ln, 0.0, 1.0 ) * worn * 0.8 );`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor = mix( clamp( roughnessFactor * 0.62, 0.2, 1.0 ), 0.05, rsWet );`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          normal = normalize( mix( normal, nonPerturbedNormal, rsWet * 0.94 ) );`)
        .replace('#include <opaque_fragment>', `
          if ( uRefl > 0.5 ) {
            vec3 wn = transpose( mat3( viewMatrix ) ) * normal;
            vec2 q = vRf.xy / vRf.w + wn.xz * mix( 0.05, 0.012, rsWet );
            float rough = roughnessFactor, sp = rough * 0.035;
            vec3 rf = texture2D( tRefl, q ).rgb * 0.36;
            rf += ( texture2D( tRefl, q + vec2( 0.0, sp ) ).rgb + texture2D( tRefl, q - vec2( 0.0, sp ) ).rgb ) * 0.2;
            rf += ( texture2D( tRefl, q + vec2( 0.0, sp * 2.2 ) ).rgb + texture2D( tRefl, q - vec2( 0.0, sp * 2.2 ) ).rgb ) * 0.12;
            float fr = 0.035 + 0.965 * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 5.0 );
            float k = fr * mix( 0.42 * ( 1.0 - rough ), 1.0, rsWet );
            outgoingLight = outgoingLight - totalSpecularIndirect( reflectedLight ) * ( 0.85 ) + rf * k;
          }
          #include <opaque_fragment>`)
        .replace('void main() {', 'vec3 totalSpecularIndirect( ReflectedLight r ) { return r.indirectSpecular; }\nvoid main() {');
    };
    const grime = (m, key, body) => {
      m.onBeforeCompile = (s) => {
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = position; vWN = normal;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec3 vWN; ${NOISE}`).replace('#include <map_fragment>', `#include <map_fragment>\n${body}`);
      };
      m.customProgramCacheKey = () => key;
    };
    const wallBody = (paint) => `
      float g1 = rsFbm( vW * vec3( 0.9, 0.35, 0.9 ) ), drip = rsFbm( vec3( vW.x * 3.0 + vW.z * 3.0, vW.y * 0.22, 4.0 ) );
      ${paint ? `float band = smoothstep( 1.72, 1.70, vW.y ) * step( 0.3, 1.0 - abs( vWN.y ) ); float chip = smoothstep( 0.60, 0.70, rsFbm( vW * 2.6 ) + 0.08 );
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.075, 0.135, 0.15 ) * ( 0.75 + diffuseColor.r ), band * ( 1.0 - chip ) );
      float ln = smoothstep( 0.05, 0.04, abs( vW.y - 1.78 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.5, 0.29, 0.05 ), ln * ( 1.0 - chip ) * 0.85 );` : ''}
      diffuseColor.rgb *= mix( 1.0, 0.42, smoothstep( 0.48, 0.75, drip ) * smoothstep( 9.5, 3.0, vW.y ) * 0.9 );
      diffuseColor.rgb *= mix( 0.62, 1.05, smoothstep( 0.0, 1.3, vW.y + g1 * 0.7 - 0.25 ) );`;
    grime(M.wall, 'wall', wallBody(true)); grime(M.concrete, 'conc', wallBody(false));
    grime(M.steel, 'steel', 'float g1 = rsFbm( vW * 1.8 ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.13, 0.055, 0.025 ), smoothstep( 0.56, 0.72, g1 ) * 0.85 );');
    grime(M.container, 'cont', `float g1 = rsFbm( vW * vec3( 1.3, 0.6, 1.3 ) ), g2 = rsFbm( vW * 5.0 );
      float rust = smoothstep( 0.57, 0.68, g1 + ( g2 - 0.5 ) * 0.3 );
      diffuseColor.rgb = mix( diffuseColor.rgb * ( 0.8 + g2 * 0.45 ), vec3( 0.12, 0.045, 0.02 ) * ( 0.7 + g2 ), rust );`);
    const rm = M.container.onBeforeCompile;
    M.container.onBeforeCompile = (s) => { rm(s); s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( 0.42 + g2 * 0.2, 0.92, rust );').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - rust;'); };
  }

  // the visible beam of sunlight: slabs of haze, brighter where dust drifts
  shaft(scene) {
    const n = 14, pos = [], uv = [], idx = [], d = U.sunDir.value, k = 9 / d.y;
    for (let i = 0; i < n; i++) {
      const z = -6.2 + (12.4 * i) / (n - 1), o = pos.length / 3;
      for (const [x, t] of [[-11, 0], [11, 0], [11, 1], [-11, 1]]) { pos.push(x - d.x * k * t, 9 - 9 * t, z - d.z * k * t); uv.push((x + 11) / 22, t); }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      uniforms: { t: U.time }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vU; varying vec3 vW; varying float vD; void main(){ vU = uv; vW = position; vec4 m = modelViewMatrix * vec4( position, 1.0 ); vD = -m.z; gl_Position = projectionMatrix * m; }',
      fragmentShader: `varying vec2 vU; varying vec3 vW; varying float vD; uniform float t; ${NOISE}
        void main(){ float e = smoothstep( 0.0, 0.05, vU.x ) * smoothstep( 1.0, 0.95, vU.x ); float x = vU.x * 22.0 - 11.0; float bar = smoothstep( 0.1, 0.35, abs( fract( x / 5.0 + 0.5 ) - 0.5 ) * 5.0 );
          float n = rsFbm( vW * vec3( 0.5, 0.35, 0.5 ) + vec3( t * 0.05, t * 0.03, 0.0 ) ); float a = e * bar * smoothstep( 1.02, 0.55, vU.y ) * smoothstep( 0.3, 2.5, vD ) * ( 0.35 + n );
          gl_FragColor = vec4( vec3( 1.0, 0.72, 0.42 ) * a * 0.0165, 1.0 ); }`,
    });
    this.beam = new THREE.Mesh(g, m); this.beam.frustumCulled = false; this.beam.renderOrder = 5; scene.add(this.beam);
  }

  // ---------------------------------------------------------------- robots' map
  buildGrid() {
    const w = this.gw = Math.round((this.hx * 2 + 8) / S), h = this.gh = Math.round((this.hz * 2 + 8) / S);
    this.gx0 = -this.hx - 4; this.gz0 = -this.hz - 4;
    this.block = new Uint8Array(w * h);
    for (const b of this.solids) {
      if (b.b[1] < 0.3 || b.a[1] > 1.9) continue;
      const r = 0.42;
      const x0 = Math.max(0, Math.floor((b.a[0] - r - this.gx0) / S + 0.5)), x1 = Math.min(w - 1, Math.ceil((b.b[0] + r - this.gx0) / S - 0.5) - 0), z0 = Math.max(0, Math.floor((b.a[2] - r - this.gz0) / S + 0.5)), z1 = Math.min(h - 1, Math.ceil((b.b[2] + r - this.gz0) / S - 0.5));
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const cx = this.gx0 + (x + 0.5) * S, cz = this.gz0 + (z + 0.5) * S; if (cx > b.a[0] - r && cx < b.b[0] + r && cz > b.a[2] - r && cz < b.b[2] + r) this.block[z * w + x] = 1; }
    }
    this.flow = new Uint16Array(w * h); this.queue = new Int32Array(w * h);
    // spots robots cannot walk to (gaps between crates, outside the walls) never count as a goal, or everyone would stop
    this.updateFlow(0, this.hz - 3); let shut = 0; for (let i = 0; i < w * h; i++) if (!this.block[i] && (this.flow[i] === 65535)) { this.block[i] = 1; shut++; } this.shut = shut;
  }
  cell(x, z) { const cx = Math.floor((x - this.gx0) / S), cz = Math.floor((z - this.gz0) / S); return cx < 0 || cz < 0 || cx >= this.gw || cz >= this.gh ? -1 : cz * this.gw + cx; }
  free(x, z) { const c = this.cell(x, z); return c >= 0 && !this.block[c]; }
  // steps to the player from everywhere (breadth-first), so any number of robots can read it
  updateFlow(px, pz) {
    const { gw: w, gh: h, block, flow, queue } = this; let c = this.cell(px, pz); if (c < 0) return;
    flow.fill(65535); let a = 0, b = 0;
    if (block[c]) { let best = 1e9, bi = c; const cx = c % w, cz = (c / w) | 0; for (let dz = -8; dz <= 8; dz++) for (let dx = -8; dx <= 8; dx++) { const x = cx + dx, z = cz + dz; if (x < 0 || z < 0 || x >= w || z >= h) continue; const q = z * w + x, d = dx * dx + dz * dz; if (!block[q] && d < best) { best = d; bi = q; } } c = bi; }
    flow[c] = 0; queue[b++] = c;
    while (a < b) { const q = queue[a++], d = flow[q] + 1, x = q % w; for (const n of [x > 0 ? q - 1 : -1, x < w - 1 ? q + 1 : -1, q - w, q + w]) if (n >= 0 && n < w * h && !block[n] && flow[n] === 65535) { flow[n] = d; queue[b++] = n; } }
  }
  steer(x, z, out) {
    const c = this.cell(x, z); out.x = 0; out.z = 0; if (c < 0) return 65535;
    const { gw: w, flow, block } = this, here = flow[c]; let best = here;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dz) continue; const n = c + dz * w + dx; if (n < 0 || n >= flow.length || block[n]) continue;
      if (dx && dz && (block[c + dx] || block[c + dz * w])) continue;
      const f = flow[n] + (dx && dz ? 0.4 : 0); if (f < best) { best = f; out.x = dx; out.z = dz; }
    }
    const l = Math.hypot(out.x, out.z) || 1; out.x /= l; out.z /= l; return here;
  }

  // ---------------------------------------------------------------- rays and moves
  ray(ox, oy, oz, dx, dy, dz, max, forPlayer = true, n = null) {
    let best = max, bx = 0; const list = forPlayer ? this.playerSolids : this.solids;
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    for (const b of list) {
      if (b.gate && b.off) continue;
      const x1 = (b.a[0] - ox) * ix, x2 = (b.b[0] - ox) * ix, y1 = (b.a[1] - oy) * iy, y2 = (b.b[1] - oy) * iy, z1 = (b.a[2] - oz) * iz, z2 = (b.b[2] - oz) * iz;
      const nx = Math.min(x1, x2), ny = Math.min(y1, y2), nz = Math.min(z1, z2), t = Math.max(nx, ny, nz);
      if (t > 0 && t < best && t <= Math.min(Math.max(x1, x2), Math.max(y1, y2), Math.max(z1, z2))) { best = t; bx = t === nx ? 1 : t === ny ? 2 : 3; }
    }
    if (n && bx) n.set(bx === 1 ? -Math.sign(dx) : 0, bx === 2 ? -Math.sign(dy) : 0, bx === 3 ? -Math.sign(dz) : 0);
    return best;
  }
  sees(a, b, forPlayer = false) { const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz); return this.ray(a.x, a.y, a.z, dx / d, dy / d, dz / d, d, forPlayer) >= d - 0.01; }

  // slide a standing cylinder; returns the ground height below it
  move(p, dx, dz, r, tall, step) {
    for (const [ax, d] of [[0, dx], [2, dz]]) {
      if (!d) continue; if (ax) p.z += d; else p.x += d;
      for (const b of this.playerSolids) {
        if (p.y + tall <= b.a[1] + 0.02 || p.y + step >= b.b[1]) continue;
        if (p.x + r <= b.a[0] || p.x - r >= b.b[0] || p.z + r <= b.a[2] || p.z - r >= b.b[2]) continue;
        if (ax) p.z = d > 0 ? b.a[2] - r - 1e-3 : b.b[2] + r + 1e-3; else p.x = d > 0 ? b.a[0] - r - 1e-3 : b.b[0] + r + 1e-3;
      }
    }
    return this.ground(p, r * 0.8, step);
  }
  ground(p, r, step) { let g = 0; for (const b of this.playerSolids) if (b.b[1] > g && b.b[1] <= p.y + step + 0.01 && p.x + r > b.a[0] && p.x - r < b.b[0] && p.z + r > b.a[2] && p.z - r < b.b[2]) g = b.b[1]; return g; }

  update(dt) {
    for (const g of this.gates) {
      g.open += Math.sign(g.want - g.open) * Math.min(Math.abs(g.want - g.open), dt * 1.3);
      g.mesh.position.y = this.info.gate.h * (0.5 + g.open * 0.97);
      g.mesh.visible = g.open < 0.99;
    }
  }
}
