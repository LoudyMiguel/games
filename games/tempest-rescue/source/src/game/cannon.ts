import { InstancedMesh, Matrix4, Quaternion, Vector3, type BufferGeometry, type Group, type ShaderMaterial } from 'three'
import type { Stage, Target } from './actors.ts'
import { CYAN } from './fx.ts'

type Bolt = { p: Vector3; v: Vector3; t: number; to: Target | null }
const FORWARD = new Vector3(0, 0, -1)
/** The light cannon on the wheelhouse roof. It finds its own target in front of the boat. */
export class Cannon {
  readonly mesh: InstancedMesh
  readonly bolts: Bolt[] = []
  target: Target | null = null
  private cool = 0
  shots = 0
  constructor(geometry: BufferGeometry, material: ShaderMaterial, group: Group) {
    this.mesh = new InstancedMesh(geometry, material, 40)
    this.mesh.frustumCulled = false
    material.uniforms.uGlow.value.set(1, 1, 1, 0)
    group.add(this.mesh)
  }
  reset() {
    this.bolts.length = 0
    this.target = null
    this.mesh.count = 0
  }
  private pick(s: Stage, list: Target[]) {
    const b = s.boat,
      fx = Math.sin(b.heading),
      fz = -Math.cos(b.heading)
    let best: Target | null = null,
      score = Infinity
    for (const t of list) {
      if (!t.alive) continue
      const dx = t.aim.x - b.position.x,
        dz = t.aim.z - b.position.z,
        d = Math.hypot(dx, dz)
      if (d > 118) continue
      const front = (dx * fx + dz * fz) / Math.max(1, d)
      if (front < -0.35) continue
      let k = (d * (1.6 - front * 0.6)) / t.weight
      if (t === this.target) k *= 0.72
      if (k < score) {
        score = k
        best = t
      }
    }
    return best
  }
  update(dt: number, s: Stage, list: Target[], firing: boolean) {
    this.cool -= dt
    this.target = this.pick(s, list)
    if (firing && this.cool <= 0 && this.bolts.length < 40) {
      this.cool = 0.24
      this.shots++
      const from = s.boat.local(new Vector3(), 0, 4.9, -2.6)
      const dir = new Vector3()
      if (this.target) dir.copy(this.target.aim).sub(from).normalize()
      else dir.set(Math.sin(s.boat.heading), 0.02, -Math.cos(s.boat.heading))
      this.bolts.push({ p: from, v: dir.multiplyScalar(125).add(s.boat.course), t: 0, to: this.target })
      s.glows.lamp(from.x, from.y, from.z, CYAN, 6, 1.4)
      s.glows.spark(from.x, from.y, from.z, 0, 0, 0, 0.12, 5, CYAN, 0, 0, -20)
      s.sound('fire')
    }
    const m = new Matrix4(),
      q = new Quaternion(),
      n = new Vector3(),
      one = new Vector3(1, 1, 1)
    let count = 0
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i]
      b.t += dt
      let done = b.t > 1.5
      if (b.to && b.to.alive) {
        n.copy(b.to.aim).sub(b.p)
        const d = n.length(),
          step = b.v.length() * dt
        if (d < b.to.radius + step) {
          b.to.hit(1)
          s.glows.burst(b.to.aim.x - n.x / d, b.to.aim.y, b.to.aim.z - n.z / d, CYAN, 7, 9, 0.28)
          s.sound('ping', b.p)
          done = true
        } else {
          const sp = b.v.length()
          b.v.lerp(n.multiplyScalar(sp / d), 1 - Math.exp(-9 * dt)).setLength(sp)
        }
      }
      b.p.addScaledVector(b.v, dt)
      if (!done && b.p.y < s.sea.height(b.p.x, b.p.z)) {
        s.splash(b.p.x, b.p.z, 0.35)
        done = true
      }
      if (done) {
        this.bolts.splice(i, 1)
        continue
      }
      q.setFromUnitVectors(FORWARD, n.copy(b.v).normalize())
      this.mesh.setMatrixAt(count++, m.compose(b.p, q, one))
      s.glows.lamp(b.p.x, b.p.y, b.p.z, CYAN, 2.4, 0.8)
    }
    this.mesh.count = count
    this.mesh.instanceMatrix.needsUpdate = true
  }
}
