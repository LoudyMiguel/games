import { BufferGeometry, Mesh, ShaderMaterial, Vector4 } from 'three'
import type { World } from '../render/world.ts'
import common from '../render/common.glsl?raw'
import { black, iron, orange, rope, rubber, steel, trim, Yard, type Finish, type Pt } from '../boat/yard.ts'

const lamp = (hex: number, k = 9): Finish => [hex, 0.3, 0.04, k]
const cream: Finish = [0xd8d6cc, 0.5, 0.05]
const signal: Finish = [0xb92e17, 0.42, 0.1]
const jacket: Finish = [0xf0b42c, 0.6, 0]
const skin: Finish = [0xc68f6c, 0.7, 0]
const plate: Finish = [0x3a444f, 0.36, 0.82]
const shell: Finish = [0x222a33, 0.32, 0.86]

// Everything that floats, swims or stands in the sea shares the storm's light: cold sky, lightning, the boat's searchlight and the haze.
// uGlow: strength and colour of the lamps (rgb) and a white flash when hit (a).
export function propMaterial(world: World) {
  return new ShaderMaterial({
    uniforms: { ...world, uGlow: { value: new Vector4(1, 1, 1, 0) } },
    vertexShader: `
      attribute vec3 albedo, surface;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal;
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = modelMatrix*instanceMatrix;
        #endif
        vTint=albedo; vFinish=surface; vLocal=position;
        vNormal=mat3(m)*normal;
        vWorld=(m*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,
    fragmentShader:
      common +
      `
      uniform sampler2D uSteel; uniform vec4 uGlow;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal;
      vec3 coat(vec3 n, vec3 v, vec3 l, vec3 base, vec3 f0, float rough) {
        vec3 h = normalize(l+v);
        float nl = sat(dot(n,l)), nv = max(.02,dot(v,n)), nh = sat(dot(n,h));
        float a2 = sq(rough*rough);
        float D = a2 / (3.14159 * sq((nh*a2-nh)*nh+1.0) + .000002);
        float gv = nl*sqrt(nv*nv*(1.-a2)+a2), gl = nv*sqrt(nl*nl*(1.-a2)+a2);
        vec3 F = mix(f0,vec3(1.),fifth(1.-sat(dot(h,l))));
        vec3 spec = F*(.5*D)/(gv+gl+.0001);
        return (base * .66 + spec / (1. + spec*.46)) * nl;
      }
      void main() {
        vec3 n = normalize(vNormal);
        vec3 view = normalize(cameraPosition-vWorld);
        if (dot(n,view)<0. && !gl_FrontFacing) n = -n;
        vec3 a = abs(n);
        vec2 uv = a.y>.62 ? vLocal.xz : a.x>a.z ? vLocal.zy : vLocal.xy;
        float patina = texture2D(uSteel,uv*.31).r, bead = texture2D(uSteel,uv*1.21).r;
        float run = texture2D(uSteel,uv*vec2(.9,.17)).r;
        float wear = sat((.69-patina)*5.+(.62-bead)*1.4);
        float metal = vFinish.y;
        float rough = clamp(vFinish.x*.8+wear*.2+(bead-.62)*.4,.15,.9);
        vec3 base = vTint*(.42+patina*1.05)*(.72+.4*run)*(1.-wear*.42);
        base += vec3(.07,.036,.015)*wear*(1.-metal*.4)*.6;
        vec3 f0 = mix(vec3(.045),base*.77,metal);
        vec3 diff = base*(1.-metal*.76);
        vec3 ray = reflect(-view,n);
        float edge = fifth(1.-sat(dot(n,view)));
        vec3 env = vec3(.014,.024,.043)+smoothstep(-.23,.55,ray.y)*vec3(.118,.167,.216);
        env += vec3(.071,.138,.204)*exp(-16.*sq(ray.y-.09))*(.55+metal);
        env += glint(ray,uLight,10.)*vec3(.44,.54,.68);
        float ambient = .24+.76*sat(n.y*.52+.52);
        vec3 color = diff*vec3(.33,.43,.58)*ambient + env*mix(f0,vec3(.91),edge)*(1.-rough*.44);
        color += vec3(.84,1.,1.33)*coat(n,view,uLight,diff,f0,max(rough,.33))*.8;
        color += uFlash*whiteFlash*(diff*ambient*.65+1.95*coat(n,view,uBolt,diff,f0,max(rough,.25))+env*.28);
        color += searchColor*5.5*searchlight(vWorld)*coat(n,view,normalize(uSearch-vWorld),diff,f0,rough);
        float lampK = max(0.,vFinish.z);
        color += lampK*vTint*uGlow.rgb*(.7+.3*sat(dot(n,view)));
        color = mix(color,vec3(1.5,1.8,2.2),uGlow.a);
        gl_FragColor = vec4(air(color,-view,length(cameraPosition-vWorld)),1.);
      }`,
  })
}

const glowOf = new WeakMap<object, Vector4>()
/** Each prop keeps its own lamp strength although the material is shared. */
export function prop(geometry: BufferGeometry, material: ShaderMaterial) {
  const mesh = new Mesh(geometry, material)
  const glow = new Vector4(1, 1, 1, 0)
  glowOf.set(mesh, glow)
  mesh.onBeforeRender = () => {
    ;(material.uniforms.uGlow.value as Vector4).copy(glow)
    material.uniformsNeedUpdate = true
  }
  return { mesh, glow }
}
export type Prop = ReturnType<typeof prop>

function person(y: Yard, p: Pt, turn: number, wave: number) {
  const [x, h, z] = p
  const c = Math.cos(turn),
    s = Math.sin(turn)
  y.sphere([x, h + 0.3, z], [0.23, 0.4, 0.2], jacket)
  y.sphere([x, h + 0.78, z], [0.145, 0.17, 0.15], skin)
  y.sphere([x - s * 0.03, h + 0.83, z - c * 0.03], [0.175, 0.165, 0.18], orange)
  y.ring([x, h + 0.32, z], 0.2, 0.05, trim, [Math.PI / 2, 0, 0])
  for (const k of [-1, 1]) {
    const up = k > 0 ? wave : 0.25
    y.rod([x + c * 0.2 * k, h + 0.5, z - s * 0.2 * k], [x + c * 0.36 * k, h + 0.5 + up * 0.55, z - s * 0.36 * k], 0.065, jacket, 0.05, 6)
    y.sphere([x + c * 0.38 * k, h + 0.53 + up * 0.58, z - s * 0.38 * k], [0.06, 0.07, 0.06], skin)
  }
}

export function raftGeometry() {
  const y = new Yard()
  y.ring([0, 0.28, 0], 1.62, 0.4, orange, [Math.PI / 2, 0, 0])
  y.ring([0, 0.62, 0], 1.55, 0.26, signal, [Math.PI / 2, 0, 0])
  y.rod([0, 0.1, 0], [0, 0.22, 0], 1.5, rubber, 1.5, 24)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    y.box([Math.cos(a) * 1.62, 0.3, Math.sin(a) * 1.62], [0.84, 0.86, 0.2], trim, 0.06, [0, -a, 0])
    y.rod([Math.cos(a) * 1.98, 0.42, Math.sin(a) * 1.98], [Math.cos(a + 0.78) * 1.98, 0.42, Math.sin(a + 0.78) * 1.98], 0.03, rope, 0.03, 5)
  }
  person(y, [-0.62, 0.2, 0.35], 0.6, 1)
  person(y, [0.6, 0.2, 0.3], -0.9, 0.9)
  person(y, [0.05, 0.2, -0.66], 2.4, 1)
  y.rod([0, 0.2, 0.2], [0, 2.1, 0.2], 0.035, steel)
  y.rod([0, 2.1, 0.2], [0, 2.36, 0.2], 0.07, lamp(0xff4a1e, 16), 0.07, 8)
  return y.finish()
}

export function beaconGeometry() {
  const y = new Yard()
  y.rod([0, -1.4, 0], [0, 0.5, 0], 1.1, signal, 1.45, 26)
  y.ring([0, 0.52, 0], 1.42, 0.12, rubber, [Math.PI / 2, 0, 0])
  y.rod([0, 0.5, 0], [0, 0.66, 0], 1.32, iron, 1.32, 26)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4
    const c = Math.cos(a),
      s = Math.sin(a),
      c2 = Math.cos(a + 1.571),
      s2 = Math.sin(a + 1.571)
    y.rod([c * 1.15, 0.6, s * 1.15], [c * 0.5, 3.9, s * 0.5], 0.075, i % 2 ? cream : signal)
    for (const h of [0.3, 0.62]) {
      const r0 = 1.15 - 0.65 * h
      y.rod([c * r0, 0.6 + 3.3 * h, s * r0], [c2 * r0, 0.6 + 3.3 * h, s2 * r0], 0.04, steel)
    }
    y.box([c * 0.95, 2.05, s * 0.95], [0.75, 0.95, 0.05], shell, 0.02, [0, Math.PI / 2 - a, 0])
  }
  y.rod([0, 3.9, 0], [0, 4.05, 0], 0.66, iron, 0.66, 20)
  y.rod([0, 4.05, 0], [0, 4.75, 0], 0.36, lamp(0x8fdcff, 10), 0.36, 18)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    y.rod([Math.cos(a) * 0.48, 4.02, Math.sin(a) * 0.48], [Math.cos(a) * 0.48, 4.84, Math.sin(a) * 0.48], 0.035, steel)
  }
  y.rod([0, 4.8, 0], [0, 5.15, 0], 0.62, signal, 0.1, 20)
  y.rod([0, 5.1, 0], [0, 5.7, 0], 0.03, steel)
  return y.finish()
}

export function crateGeometry() {
  const y = new Yard()
  y.box([0, 0.25, 0], [1.7, 1.15, 1.25], [0x3d7a54, 0.5, 0.2], 0.1)
  for (const x of [-0.5, 0.5]) y.box([x, 0.25, 0], [0.16, 1.22, 1.32], steel, 0.04)
  y.box([0, 0.86, 0], [0.62, 0.1, 0.18], lamp(0x6dffb0, 8))
  y.box([0, 0.86, 0], [0.18, 0.1, 0.62], lamp(0x6dffb0, 8))
  for (const s of [-1, 1]) y.rod([-0.95, -0.2, s * 0.7], [0.95, -0.2, s * 0.7], 0.2, orange, 0.2, 12)
  return y.finish()
}

export function mineGeometry() {
  const y = new Yard()
  y.sphere([0, 0, 0], [1, 1, 1], shell)
  y.ring([0, 0, 0], 1.01, 0.07, plate, [Math.PI / 2, 0, 0])
  y.ring([0, 0, 0], 1.02, 0.03, lamp(0xff3a18, 9), [0, 0, 0])
  const g = 2.39996
  for (let i = 0; i < 16; i++) {
    const h = 1 - (2 * (i + 0.5)) / 16,
      r = Math.sqrt(1 - h * h),
      a = i * g
    const d: Pt = [Math.cos(a) * r, h, Math.sin(a) * r]
    y.rod([d[0] * 0.95, d[1] * 0.95, d[2] * 0.95], [d[0] * 1.38, d[1] * 1.38, d[2] * 1.38], 0.1, steel, 0.055, 8)
    y.sphere([d[0] * 1.4, d[1] * 1.4, d[2] * 1.4], [0.085, 0.085, 0.085], lamp(0xff3a18, 9))
  }
  return y.finish()
}

export function lighthouseGeometry() {
  const y = new Yard()
  const rock: Finish = [0x232a30, 0.62, 0.05]
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 46; i++) {
    const a = rnd() * 6.283,
      r = Math.sqrt(rnd()) * 14,
      s = 2.4 + rnd() * 3.6
    y.box([Math.cos(a) * r, -2 + (1 - r / 14) * 6 + rnd() * 1.6, Math.sin(a) * r], [s * 1.5, s * 1.3, s * 1.4], rock, s * 0.28, [rnd() * 3, rnd() * 3, rnd() * 3])
  }
  y.rod([0, 3, 0], [0, 6.4, 0], 6.2, [0x4b545b, 0.6, 0.05], 5.5, 36)
  y.ring([0, 6.4, 0], 5.5, 0.18, steel, [Math.PI / 2, 0, 0])
  const n = 7,
    h0 = 6.4,
    H = 25
  for (let i = 0; i < n; i++) {
    const r0 = 3.7 - (i / n) * 1.35,
      r1 = 3.7 - ((i + 1) / n) * 1.35
    y.rod([0, h0 + (i / n) * H, 0], [0, h0 + ((i + 1) / n) * H, 0], r0, i % 2 ? signal : cream, r1, 36)
  }
  for (let i = 0; i < 6; i++) {
    const a = i * 1.1 - 1.4,
      h = 9 + i * 3.6,
      r = 3.72 - ((h - h0) / H) * 1.35
    y.box([Math.cos(a) * r, h, Math.sin(a) * r], [0.28, 1.25, 0.85], lamp(0xffb45a, 5), 0.05, [0, -a, 0])
    y.box([Math.cos(a) * (r - 0.02), h, Math.sin(a) * (r - 0.02)], [0.24, 1.55, 1.12], iron, 0.05, [0, -a, 0])
  }
  y.box([-3.75, 7.8, 0], [0.4, 2.8, 1.5], iron, 0.08)
  y.rod([0, 31.4, 0], [0, 31.9, 0], 3.5, iron, 3.7, 36)
  for (const h of [32.5, 33.1]) y.ring([0, h, 0], 3.55, 0.06, steel, [Math.PI / 2, 0, 0])
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 6.283
    y.rod([Math.cos(a) * 3.55, 31.8, Math.sin(a) * 3.55], [Math.cos(a) * 3.55, 33.1, Math.sin(a) * 3.55], 0.045, steel, 0.045, 5)
  }
  y.rod([0, 31.9, 0], [0, 35.6, 0], 1.05, lamp(0xffdf9e, 12), 1.05, 20)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.283
    y.rod([Math.cos(a) * 2.05, 31.9, Math.sin(a) * 2.05], [Math.cos(a) * 2.05, 35.8, Math.sin(a) * 2.05], 0.08, iron, 0.08, 6)
  }
  y.ring([0, 33.8, 0], 2.05, 0.07, iron, [Math.PI / 2, 0, 0])
  y.rod([0, 35.7, 0], [0, 36.1, 0], 2.5, iron, 2.5, 30)
  y.rod([0, 36.1, 0], [0, 38.4, 0], 2.35, signal, 0.3, 30)
  y.sphere([0, 38.6, 0], [0.42, 0.42, 0.42], steel)
  y.rod([0, 38.6, 0], [0, 42, 0], 0.06, steel)
  // landing stage with lamps
  y.box([0, 2.7, 15], [6, 0.4, 13], [0x4a3a28, 0.8, 0], 0.05)
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const z = 9.5 + i * 3.7
      y.rod([s * 2.7, -6, z], [s * 2.7, 3.6, z], 0.22, black, 0.22, 10)
      y.rod([s * 2.7, 3.6, z], [s * 2.7, 5, z], 0.05, steel)
      y.box([s * 2.7, 5.1, z], [0.3, 0.26, 0.3], lamp(0xffa64a, 12), 0.05)
    }
  return y.finish()
}

function fin(y: Yard, root: Pt[], tip: Pt[], finish: Finish) {
  y.panel(root, tip, finish)
  y.panel(root, tip, finish, true)
}

export function sharkGeometry() {
  const y = new Yard()
  // hull in armoured rings, nose to -z
  const rings: [number, number, number][] = [[-3.7, 0.16, 0.14], [-3.2, 0.52, 0.42], [-2.4, 0.86, 0.72], [-1.4, 1.08, 0.92], [-0.2, 1.12, 0.98], [1, 0.98, 0.88], [2.1, 0.7, 0.68], [3.1, 0.4, 0.46], [3.9, 0.2, 0.28]]
  for (let i = 0; i < rings.length - 1; i++) {
    const [z0, w0, h0] = rings[i],
      [z1, w1, h1] = rings[i + 1]
    const a: Pt[] = [],
      b: Pt[] = []
    for (let k = 0; k <= 20; k++) {
      const t = (k / 20) * 6.2832
      a.push([Math.cos(t) * w0, Math.sin(t) * h0, z0])
      b.push([Math.cos(t) * w1 * 0.96, Math.sin(t) * h1 * 0.96, z1])
    }
    y.panel(a, b, i % 2 ? shell : plate)
    if (i > 1 && i < 7) y.ring([0, 0, z0 + 0.03], 1, 0.035, i % 2 ? lamp(0xff3416, 5) : steel, [0, 0, 0])
  }
  for (const s of [-1, 1]) {
    y.sphere([s * 0.62, 0.32, -2.75], [0.15, 0.13, 0.24], lamp(0xff3416, 14))
    y.box([s * 0.6, 0.46, -2.7], [0.1, 0.1, 0.7], steel, 0.03, [0.2, s * 0.35, 0])
    fin(y, [[s * 0.9, -0.2, -1.3], [s * 0.9, -0.25, 0.2]], [[s * 2.5, -0.75, 0.5], [s * 2.3, -0.75, 1.0]], plate)
    for (let i = 0; i < 5; i++) y.rod([s * (0.24 + i * 0.09), -0.22, -3.25 + i * 0.22], [s * (0.24 + i * 0.09), -0.5, -3.3 + i * 0.22], 0.06, steel, 0.005, 6)
    for (let i = 0; i < 3; i++) y.box([s * 1.06, 0.06, -1.1 + i * 0.3], [0.05, 0.62, 0.1], black, 0.02)
  }
  fin(y, [[0, 0.8, -0.9], [0, 0.85, 0.9]], [[0, 2.65, 0.75], [0, 2.4, 1.35]], plate)
  y.rod([0, 0.95, -0.72], [0, 2.6, 0.78], 0.045, lamp(0xff3416, 8), 0.03, 6)
  fin(y, [[0, 0.1, 3.4], [0, -0.1, 3.9]], [[0, 1.95, 5.1], [0, 1.5, 5.3]], plate)
  fin(y, [[0, 0.1, 3.9], [0, -0.1, 3.4]], [[0, -1.3, 5.0], [0, -1.55, 4.7]], plate)
  return y.finish()
}

/** One joint of a machine arm, 1 m long and 1 m in radius, along +y. */
export function jointGeometry() {
  const y = new Yard()
  y.rod([0, 0.02, 0], [0, 0.72, 0], 0.93, shell, 0.88, 20)
  y.rod([0, 0.72, 0], [0, 1.02, 0], 0.7, black, 0.7, 16)
  y.ring([0, 0.1, 0], 0.92, 0.09, plate, [Math.PI / 2, 0, 0])
  y.ring([0, 0.66, 0], 0.88, 0.07, plate, [Math.PI / 2, 0, 0])
  y.ring([0, 0.85, 0], 0.72, 0.05, lamp(0x36d6ff, 5), [Math.PI / 2, 0, 0])
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094
    y.box([Math.cos(a) * 0.93, 0.38, Math.sin(a) * 0.93], [0.16, 0.5, 0.34], plate, 0.04, [0, -a, 0])
  }
  for (const s of [-1, 1]) y.rod([s * 0.34, 0.16, 0.88], [s * 0.34, 0.6, 0.86], 0.15, steel, 0.09, 10)
  return y.finish()
}

export function clawGeometry() {
  const y = new Yard()
  y.sphere([0, 0.1, 0], [0.95, 0.7, 0.95], shell)
  y.ring([0, 0.35, 0], 0.82, 0.1, plate, [Math.PI / 2, 0, 0])
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.78,
      c = Math.cos(a),
      s = Math.sin(a)
    y.wire([[c * 0.8, 0.3, s * 0.8], [c * 1.75, 1.3, s * 1.75], [c * 1.7, 2.6, s * 1.7], [c * 0.85, 3.5, s * 0.85]], 0.24, plate, 14, false, 8)
    y.rod([c * 0.92, 3.42, s * 0.92], [c * 0.3, 3.95, s * 0.3], 0.24, steel, 0.02, 8)
    y.sphere([c * 1.76, 1.4, s * 1.76], [0.3, 0.3, 0.3], iron)
  }
  return y.finish()
}

export function orbGeometry() {
  const y = new Yard()
  y.sphere([0, 0, 0], [1, 1, 1], lamp(0xffffff, 6))
  return y.finish()
}

export function krakenGeometry() {
  const y = new Yard()
  y.sphere([0, 3, 2], [10.5, 9.5, 11.5], shell)
  for (let i = 0; i < 7; i++) {
    const t = i / 6
    const a = -0.9 + t * 1.8
    y.ring([0, 3, 2], 10.1 + 0.5 * Math.cos(a * 1.4), 0.34, i % 2 ? plate : iron, [0, a, 0], Math.PI)
  }
  for (let i = 0; i < 5; i++) y.ring([0, 6.5 + i * 1.35, 2], 9.9 * Math.sqrt(Math.max(0.05, 1 - ((3.5 + i * 1.35) / 9.9) ** 2)), 0.12, lamp(0x36d6ff, 3.4), [Math.PI / 2, 0, 0])
  // socket of the great eye, looking to -z
  y.rod([0, 4.2, -6.4], [0, 4.2, -10.2], 5.4, plate, 4.6, 40)
  y.ring([0, 4.2, -10.2], 4.55, 0.5, iron)
  y.ring([0, 4.2, -10.45], 4.0, 0.13, lamp(0xff5a22, 7))
  y.rod([0, 4.2, -9.6], [0, 4.2, -10.24], 3.95, black, 3.95, 40)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283
    y.sphere([Math.cos(a) * 4.55, 4.2 + Math.sin(a) * 4.55, -10.55], [0.4, 0.4, 0.3], steel)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) y.sphere([s * (6.6 + i * 1.1), 7.2 - i * 1.9, -4.9 + i * 1.5], [0.62, 0.62, 0.5], lamp(0xff4a1c, 7))
    y.wire([[s * 4, 10.5, -1], [s * 8, 13.5, 1], [s * 12, 13, 5], [s * 13.5, 9, 9]], 0.55, iron, 24, false, 9)
    y.wire([[s * 5, 0, -7], [s * 8, 2.4, -11], [s * 7, 0.4, -14.5], [s * 4, -2, -15]], 0.8, plate, 24, false, 10)
    y.rod([s * 4.1, -1.8, -15], [s * 2.6, -3.2, -16.4], 0.8, steel, 0.05, 10)
  }
  for (let i = 0; i < 5; i++) y.rod([(i - 2) * 2.1, 11.6 - Math.abs(i - 2) * 0.7, 4], [(i - 2) * 2.7, 16.5 - Math.abs(i - 2) * 1.3, 7.5], 0.75, plate, 0.08, 10)
  return y.finish()
}

export function eyeGeometry() {
  const y = new Yard()
  y.sphere([0, 0, 0], [3.5, 3.5, 1.5], lamp(0xff6a26, 3.2))
  y.ring([0, 0, -1.1], 2.2, 0.16, lamp(0xffd27a, 8))
  y.ring([0, 0, -1.35], 1.35, 0.1, lamp(0xffd27a, 9))
  y.sphere([0, 0, -1.05], [0.95, 0.95, 0.62], lamp(0xfff4d8, 12))
  return y.finish()
}

export function lidGeometry() {
  const y = new Yard()
  y.box([0, 2.1, 0], [8, 4.2, 0.8], plate, 0.2)
  for (let i = 0; i < 4; i++) y.box([0, 0.5 + i * 1.05, -0.44], [7.4, 0.3, 0.16], iron, 0.05)
  y.box([0, 0.06, -0.3], [7.8, 0.14, 0.4], lamp(0xff5a22, 6))
  return y.finish()
}

export function boltGeometry() {
  const y = new Yard()
  y.rod([0, 0, -0.9], [0, 0, 0.9], 0.09, lamp(0x9be9ff, 26), 0.03, 6)
  return y.finish()
}
