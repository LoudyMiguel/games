import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Matrix4,
  Points,
  Quaternion,
  ShaderMaterial,
  Vector3,
} from 'three'
import type { World } from '../render/world.ts'
import type { Chase } from '../simulation/camera.ts'

export type RGB = readonly [number, number, number]
export const CYAN: RGB = [0.25, 1.25, 2.1]
export const RED: RGB = [2.4, 0.3, 0.12]
export const AMBER: RGB = [2.3, 1.05, 0.28]
export const GREEN: RGB = [0.35, 1.9, 0.75]
export const WHITE: RGB = [1.7, 1.8, 2.0]

type Spark = { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; full: number; size: number; grow: number; drag: number; fall: number; c: RGB }
const CAP = 900

// Lights and sparks: soft round points that add light, seen through the haze. Lamps are listed again on every frame, sparks live on their own.
export class Glows {
  readonly group = new Group()
  private readonly geo = new BufferGeometry()
  private readonly pos = new Float32Array(CAP * 3)
  private readonly col = new Float32Array(CAP * 4)
  private readonly sparks: Spark[] = []
  private n = 0
  private readonly points: Points
  private readonly beams: InstancedMesh
  private beamCount = 0
  private readonly fov = { value: 1 }
  private readonly m = new Matrix4()
  private readonly q = new Quaternion()

  constructor(world: World) {
    this.geo.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage))
    this.geo.setAttribute('tone', new BufferAttribute(this.col, 4).setUsage(DynamicDrawUsage))
    this.points = new Points(
      this.geo,
      new ShaderMaterial({
        uniforms: { uFov: this.fov },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader: `
          attribute vec4 tone; uniform float uFov; varying vec3 vTone;
          void main() {
            vec4 eye = modelViewMatrix*vec4(position,1.);
            float d = length(eye.xyz);
            vTone = tone.rgb*exp(-max(0.,d-20.)*.0021);
            gl_Position = projectionMatrix*eye;
            gl_Position.z -= .0009*gl_Position.w;
            float px = tone.a*uFov/max(.5,-eye.z);
            float small = min(1.,px/2.2);
            vTone *= small*small;
            gl_PointSize = clamp(px,2.2,420.);
          }`,
        fragmentShader: `
          varying vec3 vTone;
          void main() {
            vec2 q = gl_PointCoord*2.-1.;
            float r = dot(q,q);
            if (r>1.) discard;
            float f = 1.-r;
            gl_FragColor = vec4(vTone*(f*f*f*.2+exp(-r*30.)*1.3),1.);
          }`,
      }),
    )
    this.points.frustumCulled = false
    this.points.renderOrder = 6
    const column = new CylinderGeometry(1, 1, 1, 14, 1, true)
    column.translate(0, 0.5, 0)
    this.beams = new InstancedMesh(
      column,
      new ShaderMaterial({
        uniforms: { uTime: world.uTime },
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        blending: AdditiveBlending,
        vertexShader: `
          varying vec3 vTone; varying float vH, vEdge;
          void main() {
            vec4 w = modelMatrix*instanceMatrix*vec4(position,1.);
            vec3 n = normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
            vec3 v = normalize(cameraPosition-w.xyz);
            vEdge = abs(dot(n,normalize(vec3(v.x,0.,v.z)+vec3(.0001))));
            vH = position.y;
            float d = length(cameraPosition-w.xyz);
            vTone = instanceColor*exp(-max(0.,d-30.)*.0017)*smoothstep(4.,16.,d);
            gl_Position = projectionMatrix*viewMatrix*w;
          }`,
        fragmentShader: `
          varying vec3 vTone; varying float vH, vEdge; uniform float uTime;
          void main() {
            float h = 1.-vH;
            float pulse = .72+.28*sin(vH*26.-uTime*4.6);
            gl_FragColor = vec4(vTone*vEdge*vEdge*h*h*pulse*.34,1.);
          }`,
      }),
      16,
    )
    this.beams.instanceColor = new BufferAttribute(new Float32Array(48), 3) as never
    this.beams.frustumCulled = false
    this.beams.renderOrder = 5
    this.group.add(this.points, this.beams)
  }

  begin() {
    this.n = 0
    this.beamCount = 0
  }

  lamp(x: number, y: number, z: number, c: RGB, size: number, k = 1) {
    if (this.n >= CAP || k <= 0) return
    const i = this.n++
    this.pos[i * 3] = x
    this.pos[i * 3 + 1] = y
    this.pos[i * 3 + 2] = z
    this.col[i * 4] = c[0] * k
    this.col[i * 4 + 1] = c[1] * k
    this.col[i * 4 + 2] = c[2] * k
    this.col[i * 4 + 3] = size
  }

  beam(x: number, y: number, z: number, c: RGB, width: number, height: number) {
    if (this.beamCount >= 16) return
    const i = this.beamCount++
    this.m.compose(new Vector3(x, y, z), this.q.identity(), new Vector3(width, height, width))
    this.beams.setMatrixAt(i, this.m)
    ;(this.beams.instanceColor!.array as Float32Array).set(c, i * 3)
  }

  spark(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, c: RGB, fall = 9.8, drag = 0.6, grow = 0) {
    if (this.sparks.length > CAP - 160) return
    this.sparks.push({ x, y, z, vx, vy, vz, life, full: life, size, grow, drag, fall, c })
  }

  burst(x: number, y: number, z: number, c: RGB, count: number, speed: number, size = 0.5) {
    this.spark(x, y, z, 0, 0, 0, 0.24, size * 14, c, 0, 0, size * 26)
    this.spark(x, y, z, 0, 0, 0, 0.5, size * 7, c, 0, 0, size * 4)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 6.283,
        b = Math.random() * 1.5,
        v = speed * (0.35 + Math.random() * 0.8)
      this.spark(x, y, z, Math.cos(a) * Math.cos(b) * v, Math.sin(b) * v, Math.sin(a) * Math.cos(b) * v, 0.4 + Math.random() * 0.8, size * (0.5 + Math.random() * 0.8), Math.random() < 0.35 ? WHITE : c, 13)
    }
  }

  end(dt: number, camera: Chase, height: number) {
    this.fov.value = height / (2 * Math.tan((camera.camera.fov * Math.PI) / 360)) * 1.15
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i]
      s.life -= dt
      if (s.life <= 0) {
        this.sparks[i] = this.sparks[this.sparks.length - 1]
        this.sparks.pop()
        continue
      }
      const k = Math.exp(-s.drag * dt)
      s.vx *= k
      s.vz *= k
      s.vy = s.vy * k - s.fall * dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.z += s.vz * dt
      s.size += s.grow * dt
      const f = s.life / s.full
      this.lamp(s.x, s.y, s.z, s.c, s.size, f * f)
    }
    this.geo.setDrawRange(0, this.n)
    this.geo.attributes.position.needsUpdate = true
    this.geo.attributes.tone.needsUpdate = true
    this.beams.count = this.beamCount
    this.beams.instanceMatrix.needsUpdate = true
    this.beams.instanceColor!.needsUpdate = true
  }

  clear() {
    this.sparks.length = 0
  }
}
