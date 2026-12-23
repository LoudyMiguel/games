import { InstancedMesh, Matrix4, Quaternion, Vector3, type BufferGeometry, type Group, type Object3D, type ShaderMaterial } from 'three'
import { clamp, damp, smooth } from '../simulation/math.ts'
import type { Sea } from '../ocean/spectrum.ts'
import type { Vessel } from '../simulation/vessel.ts'
import { AMBER, CYAN, RED, WHITE, type Glows } from './fx.ts'
import { prop, type Prop } from './props.ts'

export interface Target {
  aim: Vector3
  alive: boolean
  weight: number
  radius: number
  hit(power: number): void
}
export interface Stage {
  glows: Glows
  sea: Sea
  boat: Vessel
  splash(x: number, z: number, power: number): void
  hurt(amount: number, from: Vector3, push?: number): void
  sound(name: string, at?: Vector3): void
  shake(k: number): void
}
const UP = new Vector3(0, 1, 0)
const v1 = new Vector3(),
  q1 = new Quaternion()

/** Lets a light object ride the waves: height, tilt and a soft landing. */
export class Floater {
  y = 0
  private vy = 0
  private started = false
  private readonly q = new Quaternion()
  constructor(
    readonly body: Object3D,
    public spin: number,
    private readonly tilt = 0.8,
    private readonly draft = 0,
  ) {}
  update(sea: Sea, dt: number) {
    const p = this.body.position,
      e = 1.5
    const h = sea.height(p.x, p.z)
    const nx = sea.height(p.x + e, p.z) - h,
      nz = sea.height(p.x, p.z + e) - h
    if (!this.started) {
      this.y = h
      this.started = true
    }
    this.vy += ((h - this.y) * 46 - this.vy * 8.5) * dt
    this.vy = clamp(this.vy, -11, 11)
    this.y += this.vy * dt
    if (Math.abs(this.y - h) > 1.4) this.y = h + Math.sign(this.y - h) * 1.4
    p.y = this.y + this.draft
    v1.set(-nx * this.tilt, e, -nz * this.tilt).normalize()
    this.q.setFromUnitVectors(UP, v1).multiply(q1.setFromAxisAngle(UP, this.spin))
    this.body.quaternion.slerp(this.q, 1 - Math.exp(-7 * dt))
  }
}

/** A machine shark: circles, turns red, rushes the boat and leaps at it. */
export class Shark implements Target {
  readonly prop: Prop
  readonly aim = new Vector3()
  alive = true
  weight = 1
  radius = 2.2
  hp = 5
  state: 'circle' | 'rush' | 'leap' | 'away' | 'dead' = 'circle'
  private t = 0
  private angle: number
  private wait: number
  private side: number
  private flash = 0
  private bitten = false
  private readonly vel = new Vector3()
  private heading = 0
  private pitch = 0
  private roll = 0
  constructor(geometry: BufferGeometry, material: ShaderMaterial, group: Group, at: Vector3, order: number, private readonly rage = 1) {
    this.prop = prop(geometry, material)
    this.prop.mesh.position.copy(at)
    this.prop.mesh.frustumCulled = false
    group.add(this.prop.mesh)
    this.angle = order * 2.1
    this.side = order % 2 ? 1 : -1
    this.wait = 1.6 + (order % 4) * 1.7
  }
  hit(power: number) {
    if (!this.alive) return
    this.hp -= power
    this.flash = 1
    if (this.hp <= 0) {
      this.alive = false
      this.state = 'dead'
      this.t = 0
      this.vel.y = 7
    }
  }
  update(dt: number, s: Stage, mayRush: boolean) {
    const m = this.prop.mesh,
      p = m.position,
      b = s.boat.position
    this.t += dt
    this.flash = Math.max(0, this.flash - dt * 6)
    const dx = b.x - p.x,
      dz = b.z - p.z,
      d = Math.hypot(dx, dz)
    const sea = s.sea.height(p.x, p.z)
    let tx = 0,
      tz = 0,
      speed = 0,
      depth = -0.35
    if (this.state === 'circle') {
      this.angle += dt * 0.42 * this.side
      const r = 32
      const gx = b.x + Math.sin(this.angle) * r + s.boat.course.x * 1.2,
        gz = b.z + Math.cos(this.angle) * r + s.boat.course.z * 1.2
      tx = gx - p.x
      tz = gz - p.z
      speed = Math.min(34, 9 + Math.hypot(tx, tz) * 0.9)
      if (d < 75) this.wait -= dt
      if (this.wait <= 0 && mayRush && d < 60) {
        this.state = 'rush'
        this.t = 0
        s.sound('shark', p)
      }
    } else if (this.state === 'rush') {
      const lead = Math.min(1.1, d / 34)
      tx = dx + s.boat.course.x * lead
      tz = dz + s.boat.course.z * lead
      speed = this.t < 0.9 ? 7 : (27 + 4 * this.rage) * smooth(0.9, 1.5, this.t)
      depth = this.t < 0.9 ? 0.25 : -0.15
      if (this.t > 0.9 && d < 15) {
        this.state = 'leap'
        this.t = 0
        this.bitten = false
        this.vel.y = 8.6
        s.splash(p.x, p.z, 1.3)
        s.sound('leap', p)
      } else if (this.t > 7) this.state = 'away'
    } else if (this.state === 'leap') {
      tx = this.vel.x
      tz = this.vel.z
      speed = Math.max(17, Math.hypot(this.vel.x, this.vel.z))
      this.vel.y -= 15 * dt
      p.y += this.vel.y * dt
      const lx = dx * Math.cos(s.boat.heading) + dz * Math.sin(s.boat.heading),
        lz = -dx * Math.sin(s.boat.heading) + dz * Math.cos(s.boat.heading)
      if (!this.bitten && Math.abs(lx) < 3.4 && Math.abs(lz) < 8.2 && p.y - b.y < 5.5) {
        this.bitten = true
        s.hurt(9, p, 0.8)
        s.glows.burst(p.x, p.y, p.z, RED, 14, 8, 0.35)
      }
      if (this.t > 0.35 && p.y < sea) {
        s.splash(p.x, p.z, 1.5)
        this.state = 'away'
        this.t = 0
      }
    } else if (this.state === 'away') {
      tx = -dx
      tz = -dz
      const k = this.side * 0.8
      const ax = tx + tz * k
      tz = tz - tx * k
      tx = ax
      speed = 21
      depth = -1.5
      if (d > 34 || this.t > 4) {
        this.state = 'circle'
        this.angle = Math.atan2(p.x - b.x, p.z - b.z)
        this.wait = (4.2 + Math.random() * 3.4) / this.rage
      }
    } else {
      this.vel.y -= 11 * dt
      p.y += this.vel.y * dt
      p.x += this.vel.x * dt * 0.7
      p.z += this.vel.z * dt * 0.7
      this.roll += dt * 5
      if (Math.random() < 0.6) s.glows.spark(p.x, p.y, p.z, (Math.random() - 0.5) * 5, 2 + Math.random() * 4, (Math.random() - 0.5) * 5, 0.7, 0.4, AMBER)
      this.prop.glow.set(0.2, 0.2, 0.2, this.flash * 0.6)
      if (p.y < sea - 5) {
        m.visible = false
        this.t = 99
      }
      m.rotation.set(this.pitch, this.heading, this.roll, 'YXZ')
      return
    }
    const len = Math.max(0.001, Math.hypot(tx, tz)),
      turn = this.state === 'leap' ? 0 : this.state === 'rush' ? 5 : 3
    if (turn) {
      this.vel.x = damp(this.vel.x, (tx / len) * speed, turn, dt)
      this.vel.z = damp(this.vel.z, (tz / len) * speed, turn, dt)
    }
    p.x += this.vel.x * dt
    p.z += this.vel.z * dt
    if (this.state !== 'leap') {
      p.y = damp(p.y, sea + depth, 9, dt)
      this.vel.y = 0
      this.pitch = damp(this.pitch, 0, 5, dt)
    } else this.pitch = damp(this.pitch, clamp(this.vel.y * 0.09, -0.9, 0.9), 9, dt)
    const want = Math.atan2(-this.vel.x, -this.vel.z)
    const off = Math.atan2(Math.sin(want - this.heading), Math.cos(want - this.heading))
    this.heading += off * (1 - Math.exp(-9 * dt))
    this.roll = damp(this.roll, clamp(-off * 2, -0.6, 0.6), 5, dt)
    m.rotation.set(this.pitch, this.heading + Math.sin(this.t * 9) * 0.07, this.roll, 'YXZ')
    const angry = this.state === 'rush' || this.state === 'leap'
    const g = angry ? 1.5 + 0.8 * Math.sin(this.t * 26) : 0.65
    this.prop.glow.set(g, g, g, this.flash * 0.75)
    this.aim.set(p.x, p.y + 0.6, p.z)
    const fx = -Math.sin(this.heading),
      fz = -Math.cos(this.heading)
    s.glows.lamp(p.x + fx * 2.7, p.y + 0.55, p.z + fz * 2.7, RED, angry ? 3.6 : 1.7, angry ? 1.3 : 0.6)
    if (this.state === 'rush' && this.t > 0.7 && Math.random() < 0.55) s.splash(p.x, p.z, 0.32)
  }
  get gone() {
    return this.state === 'dead' && this.t >= 99
  }
}

const JOINTS = 17
/** A machine arm of the kraken: rises, winds up with a glow, and slams across the deck. */
export class Arm implements Target {
  readonly aim = new Vector3()
  readonly root = new Vector3()
  readonly claw: Prop
  readonly orb: Prop
  alive = false
  weight = 1.1
  radius = 2.6
  hp = 6
  full = 6
  state: 'under' | 'rise' | 'idle' | 'aim' | 'slam' | 'back' | 'broken' = 'under'
  t = 0
  rise = 0
  private lean = -0.1
  private curl = 1
  private dir = 0
  private wait = 2
  private flash = 0
  private struck = false
  /** place in front of the boat that this arm keeps while it hunts: angle and distance */
  bearing = 0
  private reach = 25
  private readonly drive = new Vector3()
  private readonly tip = new Vector3()
  private readonly tipQ = new Quaternion()
  constructor(private readonly index: number, group: Group, claw: BufferGeometry, orb: BufferGeometry, material: ShaderMaterial, private readonly joints: InstancedMesh) {
    this.claw = prop(claw, material)
    this.orb = prop(orb, material)
    this.claw.mesh.frustumCulled = this.orb.mesh.frustumCulled = false
    group.add(this.claw.mesh, this.orb.mesh)
    this.hide()
  }
  hide() {
    this.state = 'under'
    this.alive = false
    this.rise = 0
    this.claw.mesh.visible = this.orb.mesh.visible = false
    const m = new Matrix4().makeScale(0, 0, 0)
    for (let i = 0; i < JOINTS; i++) this.joints.setMatrixAt(this.index * JOINTS + i, m)
  }
  emerge(bearing: number, hp: number, s: Stage) {
    this.bearing = bearing
    this.reach = 25
    const a = s.boat.heading + bearing,
      x = s.boat.position.x + Math.sin(a) * 27,
      z = s.boat.position.z - Math.cos(a) * 27
    this.root.set(x, 0, z)
    this.drive.copy(s.boat.course)
    if (hp) this.hp = this.full = hp
    this.state = 'rise'
    this.alive = true
    this.t = 0
    this.lean = -0.35
    this.curl = 0.7
    this.wait = 0.3 + Math.random() * 1.2
    this.dir = Math.atan2(s.boat.position.x - x, s.boat.position.z - z)
    this.claw.mesh.visible = this.orb.mesh.visible = true
    s.splash(x, z, 3.2)
    s.sound('rise', this.root)
  }
  hit(power: number) {
    if (!this.alive) return
    this.hp -= power
    this.flash = 1
    if (this.hp <= 0) {
      this.alive = false
      this.state = 'broken'
      this.t = 0
    }
  }
  /** The machine swims with the boat, so the fight stays in front of the player. */
  private swim(dt: number, s: Stage, ahead: number) {
    const c = s.boat.course,
      b = s.boat.position
    if (this.state === 'slam' || (this.state === 'aim' && this.t > 0.55)) {
      // the blow is aimed: from here on the arm keeps its course, so steering away works
      this.root.x += this.drive.x * dt
      this.root.z += this.drive.z * dt
      return
    }
    this.drive.x = damp(this.drive.x, c.x, 5, dt)
    this.drive.z = damp(this.drive.z, c.z, 5, dt)
    this.reach = damp(this.reach, this.state === 'aim' ? 14.5 : 24 + 3 * Math.sin(this.t * 0.7 + this.index), 2.4, dt)
    const a = ahead + this.bearing + 0.16 * Math.sin(this.t * 0.55 + this.index * 1.9)
    const k = this.state === 'broken' ? 0 : 1 - Math.exp(-1.7 * dt)
    const slow = this.state === 'broken' ? 0.7 : 1
    this.root.x += this.drive.x * slow * dt + (b.x + Math.sin(a) * this.reach - this.root.x) * k
    this.root.z += this.drive.z * slow * dt + (b.z - Math.cos(a) * this.reach - this.root.z) * k
    const dx = this.root.x - b.x,
      dz = this.root.z - b.z,
      d = Math.max(0.1, Math.hypot(dx, dz))
    if (d < 9) {
      this.root.x += (dx / d) * (9 - d) * 0.5
      this.root.z += (dz / d) * (9 - d) * 0.5
    }
  }
  update(dt: number, s: Stage, maySlam: boolean, ahead: number) {
    if (this.state === 'under') return
    this.t += dt
    this.swim(dt, s, ahead)
    if (Math.random() < 0.22) s.splash(this.root.x, this.root.z, 0.55)
    this.flash = Math.max(0, this.flash - dt * 6)
    const b = s.boat.position,
      dx = b.x - this.root.x,
      dz = b.z - this.root.z,
      d = Math.hypot(dx, dz)
    const want = Math.atan2(dx, dz)
    const follow = (rate: number) => {
      this.dir += Math.atan2(Math.sin(want - this.dir), Math.cos(want - this.dir)) * (1 - Math.exp(-rate * dt))
    }
    const water = s.sea.height(this.root.x, this.root.z)
    this.root.y = damp(this.root.y, water - 1.2, 3, dt)
    let glow = 0.8
    const sway = Math.sin(this.t * 1.7 + this.index * 2)
    if (this.state === 'rise') {
      this.rise = smooth(0, 1.3, this.t)
      follow(3)
      if (this.t > 1.35) this.go('idle')
      if (Math.random() < 0.35) s.splash(this.root.x, this.root.z, 0.8)
    } else if (this.state === 'idle') {
      follow(2.6)
      this.lean = damp(this.lean, -0.12 + sway * 0.1, 2.5, dt)
      this.curl = damp(this.curl, 1.15 + sway * 0.25, 2.5, dt)
      this.wait -= dt
      if (this.wait <= 0 && maySlam && d < 32) {
        this.go('aim')
        s.sound('wind', this.root)
      }
    } else if (this.state === 'aim') {
      if (this.t < 0.55) follow(7)
      this.lean = damp(this.lean, -0.62, 5, dt)
      this.curl = damp(this.curl, 0.12, 5, dt)
      glow = 1.4 + 1.2 * Math.sin(this.t * 24)
      // the path of the blow is marked on the water
      for (let i = 1; i <= 6; i++) {
        const r = i * 3.1,
          x = this.root.x + Math.sin(this.dir) * r,
          z = this.root.z + Math.cos(this.dir) * r
        s.glows.lamp(x, s.sea.height(x, z) + 0.5, z, RED, 2.6, (0.35 + 0.5 * smooth(0, 1.2, this.t)) * (0.7 + 0.3 * Math.sin(this.t * 24)))
      }
      if (this.t > 1.55) {
        this.go('slam')
        this.struck = false
      }
    } else if (this.state === 'slam') {
      this.lean = damp(this.lean, 1.42, 9.5, dt)
      this.curl = damp(this.curl, 0.16, 8, dt)
      glow = 2
      if (!this.struck && this.lean > 1.06) {
        this.struck = true
        const sx = Math.sin(this.dir),
          sz = Math.cos(this.dir)
        for (let i = 1; i <= 5; i++) s.splash(this.root.x + sx * i * 3.7, this.root.z + sz * i * 3.7, 1.5)
        s.sound('slam', this.root)
        s.shake(clamp(1.3 - d / 45, 0, 1))
        // hull against the line of the arm: test three stations of the boat
        const fx = Math.sin(s.boat.heading),
          fz = -Math.cos(s.boat.heading)
        let best = 99
        for (const k of [-4.6, 0, 4.6]) {
          const px = b.x + fx * k - this.root.x,
            pz = b.z + fz * k - this.root.z
          const along = clamp(px * sx + pz * sz, 0, 19.5)
          best = Math.min(best, Math.hypot(px - sx * along, pz - sz * along))
        }
        if (best < 3) s.hurt(12, this.root, 1.3)
      }
      if (this.t > 1.15) this.go('back')
    } else if (this.state === 'back') {
      this.lean = damp(this.lean, -0.12, 2, dt)
      this.curl = damp(this.curl, 1.1, 2, dt)
      if (this.t > 1.5) {
        this.go('idle')
        this.wait = 1.8 + Math.random() * 2
      }
    } else if (this.state === 'broken') {
      this.rise = 1 - smooth(0.7, 2.1, this.t)
      this.lean += dt * 0.5
      glow = Math.random() < 0.4 ? 1.2 : 0
      if (Math.random() < 0.5) s.glows.spark(this.aim.x, this.aim.y, this.aim.z, (Math.random() - 0.5) * 8, Math.random() * 6, (Math.random() - 0.5) * 8, 0.8, 0.45, AMBER)
      if (this.t > 2.2) {
        this.hide()
        return
      }
    }
    this.place(glow, s)
  }
  private go(state: Arm['state']) {
    this.state = state
    this.t = 0
  }
  private place(glow: number, s: Stage) {
    const L = (19.5 / JOINTS) * (0.25 + 0.75 * this.rise),
      sx = Math.sin(this.dir),
      sz = Math.cos(this.dir)
    let x = this.root.x,
      y = this.root.y - 5 * (1 - this.rise),
      z = this.root.z
    const m = new Matrix4(),
      q = new Quaternion(),
      p = new Vector3(),
      k = new Vector3(),
      dir = new Vector3(),
      axis = new Vector3(sz, 0, -sx),
      side = new Vector3()
    for (let i = 0; i < JOINTS; i++) {
      const u = i / (JOINTS - 1)
      const a = this.lean * Math.min(1, 0.35 + u * 2.2) + this.curl * u ** 1.8 * 1.5 + 0.12 * Math.sin(this.t * 2.3 - i * 0.55 + this.index) * u
      const w = 0.16 * Math.sin(this.t * 1.5 - i * 0.4 + this.index * 1.7) * u
      dir.set(sx * Math.sin(a), Math.cos(a), sz * Math.sin(a)).addScaledVector(axis, w).normalize()
      q.setFromUnitVectors(UP, dir)
      const r = (1.35 - 0.85 * u) * (0.4 + 0.6 * this.rise)
      m.compose(p.set(x, y, z), q, k.set(r, L * 1.04, r))
      this.joints.setMatrixAt(this.index * JOINTS + i, m)
      x += dir.x * L
      y += dir.y * L
      z += dir.z * L
    }
    this.tip.set(x, y, z)
    this.tipQ.copy(q)
    this.claw.mesh.position.copy(this.tip)
    this.claw.mesh.quaternion.copy(q)
    const c = this.state === 'aim' || this.state === 'slam' ? 0.95 : 0.8
    this.claw.mesh.scale.setScalar(c)
    this.claw.glow.set(glow, glow, glow, this.flash * 0.6)
    this.aim.copy(side.set(0, 1.9, 0).applyQuaternion(q)).add(this.tip)
    this.orb.mesh.position.copy(this.aim)
    const hurt = this.alive ? 0.75 + 0.25 * Math.sin(this.t * 7) : 0.2
    this.orb.mesh.scale.setScalar(0.62 * (0.7 + (0.3 * Math.max(0, this.hp)) / this.full))
    const angry = this.state === 'aim' || this.state === 'slam'
    if (angry) this.orb.glow.set(1.5 * hurt, 0.25 * hurt, 0.08 * hurt, this.flash)
    else this.orb.glow.set(0.25 * hurt, 1.0 * hurt, 1.5 * hurt, this.flash)
    s.glows.lamp(this.aim.x, this.aim.y, this.aim.z, angry ? RED : CYAN, angry ? 6 : 4.2, this.alive ? 0.9 : 0.3)
  }
}

type Orb = { p: Vector3; v: Vector3; t: number; target: Target & { hp: number }; live: boolean }
/** The kraken: arms first, then the head comes up and the eye opens. */
export class Kraken implements Target {
  readonly head: Prop
  readonly eye: Prop
  readonly lids: Prop[]
  readonly arms: Arm[] = []
  readonly aim = new Vector3()
  readonly joints: InstancedMesh
  readonly center = new Vector3()
  readonly orbs: Orb[] = []
  alive = false
  weight = 0.8
  radius = 4.6
  phase = 0
  readonly full = 90
  hp = this.full
  state: 'wait' | 'arms' | 'rise' | 'open' | 'dive' | 'dying' | 'gone' = 'wait'
  t = 0
  private yaw = 0
  private lid = 0
  private y = -26
  private flash = 0
  private next = 1.5
  private floorHp = 0
  constructor(group: Group, g: { head: BufferGeometry; eye: BufferGeometry; lid: BufferGeometry; joint: BufferGeometry; claw: BufferGeometry; orb: BufferGeometry }, material: ShaderMaterial, jointMaterial: ShaderMaterial, private readonly orbPool: Prop[]) {
    this.head = prop(g.head, material)
    this.eye = prop(g.eye, material)
    this.lids = [prop(g.lid, material), prop(g.lid, material)]
    this.joints = new InstancedMesh(g.joint, jointMaterial, JOINTS * 5)
    this.joints.frustumCulled = false
    this.head.mesh.add(this.eye.mesh, ...this.lids.map((l) => l.mesh))
    this.eye.mesh.position.set(0, 4.2, -10)
    for (const x of [this.head, this.eye, ...this.lids]) x.mesh.frustumCulled = false
    group.add(this.head.mesh, this.joints)
    for (let i = 0; i < 5; i++) this.arms.push(new Arm(i, group, g.claw, g.orb, material, this.joints))
    this.head.mesh.visible = false
  }
  reset() {
    this.phase = 0
    this.hp = this.full
    this.state = 'wait'
    this.t = 0
    this.alive = false
    this.head.mesh.visible = false
    this.y = -26
    for (const a of this.arms) a.hide()
    for (const o of this.orbs) o.live = false
    for (const o of this.orbPool) o.mesh.visible = false
    this.joints.instanceMatrix.needsUpdate = true
  }
  hit(power: number) {
    if (!this.alive) return
    this.hp = Math.max(this.floorHp, this.hp - power)
    this.flash = 1
  }
  targets(): Target[] {
    const list: Target[] = this.arms.filter((a) => a.alive)
    if (this.alive) list.push(this)
    for (const o of this.orbs) if (o.live) list.push(o.target)
    return list
  }
  get armsLeft() {
    return this.arms.filter((a) => a.state !== 'under' && a.state !== 'broken').length + this.waiting
  }
  waiting = 0
  /** the way the boat has been going lately: hard turns leave the monster behind for a moment */
  private ahead = 0
  private sway = 0
  private pending: { at: number; hp: number }[] = []
  update(dt: number, s: Stage) {
    this.t += dt
    this.flash = Math.max(0, this.flash - dt * 7)
    const turn = Math.atan2(Math.sin(s.boat.heading - this.ahead), Math.cos(s.boat.heading - this.ahead))
    this.ahead += this.state === 'wait' ? turn : turn * (1 - Math.exp(-1.3 * dt))
    if (this.state === 'wait' && this.t > 4) this.startArms(s)
    if (this.state === 'arms') {
      for (let i = this.pending.length - 1; i >= 0; i--) {
        const w = this.pending[i]
        if ((w.at -= dt) > 0) continue
        const arm = this.arms.find((a) => a.state === 'under')
        if (!arm) continue
        this.pending.splice(i, 1)
        // the free place in front of the boat that is farthest from the other arms
        const used = this.arms.filter((a) => a.state !== 'under').map((a) => a.bearing)
        let best = 0,
          room = -1
        for (const c of [0.42, -0.42, 0.85, -0.85, 0.05]) {
          const r = Math.min(...used.map((u) => Math.abs(u - c)), 2) + Math.random() * 0.1
          if (r > room) {
            room = r
            best = c
          }
        }
        arm.emerge(best, w.hp, s)
      }
      this.waiting = this.pending.length
      const busy = this.arms.filter((a) => a.state === 'aim' || a.state === 'slam').length
      for (const a of this.arms) a.update(dt, s, busy < (this.phase > 2 ? 2 : 1), this.ahead)
      if (!this.pending.length && this.arms.every((a) => a.state === 'under')) {
        this.state = 'rise'
        this.t = 0
        this.sway = 0
        this.center.set(s.boat.position.x + Math.sin(this.ahead + 0.24) * 50, 0, s.boat.position.z - Math.cos(this.ahead + 0.24) * 50)
        const p = this.center
        this.yaw = Math.atan2(-(s.boat.position.x - p.x), -(s.boat.position.z - p.z))
        this.head.mesh.visible = true
        s.sound('roar', this.center)
        s.splash(p.x, p.z, 7)
        s.shake(0.8)
      }
    }
    const b = s.boat.position
    if (this.state === 'rise' || this.state === 'open' || this.state === 'dive' || this.state === 'dying') {
      // it swims in front of the boat, from side to side
      this.sway += dt
      const a = this.ahead + (this.state === 'open' ? 0.33 * Math.tanh(2.4 * Math.cos(this.sway * 0.5)) : 0.3),
        r = this.state === 'dying' ? 52 : 46,
        k = 1 - Math.exp(-1.5 * dt)
      this.center.x += s.boat.course.x * dt + (b.x + Math.sin(a) * r - this.center.x) * k
      this.center.z += s.boat.course.z * dt + (b.z - Math.cos(a) * r - this.center.z) * k
    }
    const dx = b.x - this.center.x,
      dz = b.z - this.center.z,
      d = Math.hypot(dx, dz)
    if (this.state === 'rise' || this.state === 'open' || this.state === 'dive' || this.state === 'dying') {
      const sea = s.sea.height(this.center.x, this.center.z)
      let level = sea - 0.5
      if (this.state === 'rise') {
        level = sea - 0.5 - 24 * (1 - smooth(0, 2.4, this.t))
        if (Math.random() < 0.7) s.splash(this.center.x + (Math.random() - 0.5) * 22, this.center.z + (Math.random() - 0.5) * 22, 2.4)
        if (this.t > 3) {
          this.state = 'open'
          this.t = 0
          this.alive = true
          this.next = 1.6
          this.floorHp = this.full * (1 - this.phase / 3)
          s.sound('eye', this.center)
        }
      } else if (this.state === 'open') {
        if (Math.random() < 0.3) s.splash(this.center.x + (Math.random() - 0.5) * 22, this.center.z + (Math.random() - 0.5) * 22, 1.2)
        if ((this.next -= dt) <= 0) {
          this.next = 2.7 - this.phase * 0.35
          this.shoot(s)
        }
        if (this.hp <= this.floorHp + 0.001) {
          this.alive = false
          this.t = 0
          for (const o of this.orbs) o.live = false
          if (this.phase >= 3) {
            this.state = 'dying'
            s.sound('roar', this.center)
          } else {
            this.state = 'dive'
            s.sound('hurtboss', this.center)
          }
          s.glows.burst(this.aim.x, this.aim.y, this.aim.z, AMBER, 60, 24, 1)
          s.shake(1)
        }
      } else if (this.state === 'dive') {
        level = sea - 0.5 - 24 * smooth(0.4, 2.4, this.t)
        if (Math.random() < 0.6) s.splash(this.center.x + (Math.random() - 0.5) * 20, this.center.z + (Math.random() - 0.5) * 20, 1.8)
        if (this.t > 2.8) {
          this.head.mesh.visible = false
          this.startArms(s)
        }
      } else {
        level = sea - 0.5 - 24 * smooth(2.6, 6, this.t)
        const m = this.head.mesh
        if (this.t < 4.6 && Math.random() < 0.34) {
          const px = m.position.x + (Math.random() - 0.5) * 17,
            py = m.position.y + 2 + Math.random() * 10,
            pz = m.position.z + (Math.random() - 0.5) * 17
          s.glows.burst(px, py, pz, Math.random() < 0.5 ? AMBER : WHITE, 18, 17, 0.8)
          s.sound('boom', m.position)
          s.shake(0.5)
        }
        if (this.t > 6.4) {
          m.visible = false
          this.state = 'gone'
        }
      }
      this.y = this.state === 'rise' || this.state === 'dive' || this.state === 'dying' ? level : damp(this.y, level, 2.2, dt)
      const want = Math.atan2(-dx, -dz)
      this.yaw += Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw)) * (1 - Math.exp(-2.4 * dt))
      const m = this.head.mesh,
        wild = this.state === 'dying' ? 0.12 : 0.03
      m.position.set(this.center.x, this.y, this.center.z)
      m.rotation.set(Math.sin(this.t * 1.1) * wild - 0.04, this.yaw + Math.sin(this.t * 0.7) * 0.05, Math.sin(this.t * 0.9) * wild, 'YXZ')
      this.lid = damp(this.lid, this.state === 'open' ? 1 : 0, 5, dt)
      this.lids.forEach((l, i) => {
        const k = i ? -1 : 1
        l.mesh.position.set(0, 4.2 + k * this.lid * 3.7, -11.1 + this.lid * 0.8)
        l.mesh.rotation.set(0, 0, i ? Math.PI : 0)
        l.mesh.scale.setScalar(0.98)
        l.mesh.scale.y = 1 - 0.55 * this.lid
        l.glow.set(1, 1, 1, this.flash * 0.3)
      })
      const beat = 0.85 + 0.35 * Math.sin(this.t * 5)
      const power = this.state === 'dying' ? (Math.random() < 0.5 ? 0.2 : 1.6) : 1
      this.head.glow.set(power, power, power, this.flash * 0.22)
      this.eye.glow.set(beat * power, beat * power, beat * power, this.flash * 0.7)
      m.updateMatrixWorld()
      this.aim.set(0, 4.2, -11.2).applyMatrix4(m.matrixWorld)
      if (this.lid > 0.3 && this.state !== 'dying') s.glows.lamp(this.aim.x, this.aim.y, this.aim.z, AMBER, 26, 0.55 * this.lid * beat)
      // ramming the monster is a bad idea
      if (d < 17 && this.state === 'open') {
        s.boat.position.x += (dx / Math.max(1, d)) * (17 - d) * 0.6
        s.boat.position.z += (dz / Math.max(1, d)) * (17 - d) * 0.6
        s.boat.speed *= 0.96
      }
    }
    this.moveOrbs(dt, s)
    this.joints.instanceMatrix.needsUpdate = true
    const jg = (this.joints.material as ShaderMaterial).uniforms.uGlow.value
    const pulse = 0.8 + 0.4 * Math.sin(this.t * 3)
    jg.set(pulse, pulse, pulse, 0)
  }
  private startArms(s: Stage) {
    this.phase++
    this.state = 'arms'
    this.t = 0
    const n = 1 + this.phase
    this.pending = Array.from({ length: n }, (_, i) => ({ at: 0.3 + i * 1.5, hp: 8 + 3 * this.phase }))
    this.waiting = n
    s.sound('alarm')
  }
  private shoot(s: Stage) {
    const n = this.phase
    for (let i = 0; i < n; i++) {
      let o = this.orbs.find((q) => !q.live)
      if (!o) {
        if (this.orbs.length >= this.orbPool.length) return
        const orb: Orb = { p: new Vector3(), v: new Vector3(), t: 0, live: false, target: null as never }
        orb.target = {
          aim: orb.p,
          radius: 1.8,
          weight: 1.7,
          hp: 1,
          get alive() {
            return orb.live
          },
          hit() {
            orb.live = false
            orb.t = -1
          },
        } as Orb['target']
        this.orbs.push(orb)
        o = orb
      }
      o.live = true
      o.t = 0
      o.p.copy(this.aim)
      const a = (i - (n - 1) / 2) * 0.55
      const dx = s.boat.position.x - this.aim.x,
        dz = s.boat.position.z - this.aim.z,
        l = Math.max(1, Math.hypot(dx, dz))
      o.v.set((dx / l) * Math.cos(a) - (dz / l) * Math.sin(a), 0.32, (dz / l) * Math.cos(a) + (dx / l) * Math.sin(a)).multiplyScalar(17)
    }
    s.sound('spit', this.aim)
  }
  private moveOrbs(dt: number, s: Stage) {
    this.orbs.forEach((o, i) => {
      const m = this.orbPool[i]
      if (!o.live) {
        if (o.t === -1) {
          s.glows.burst(o.p.x, o.p.y, o.p.z, AMBER, 16, 10, 0.5)
          s.sound('pop', o.p)
          o.t = 0
        }
        m.mesh.visible = false
        return
      }
      o.t += dt
      const b = s.boat.position
      const dx = b.x - o.p.x,
        dy = b.y + 2 - o.p.y,
        dz = b.z - o.p.z,
        d = Math.max(0.5, Math.hypot(dx, dy, dz))
      const k = o.t < 2.6 ? 1.5 * dt : 0
      o.v.x += ((dx / d) * 18 - o.v.x) * k
      o.v.y += ((dy / d) * 18 - o.v.y) * k
      o.v.z += ((dz / d) * 18 - o.v.z) * k
      o.p.addScaledVector(o.v, dt)
      m.mesh.visible = true
      m.mesh.position.copy(o.p)
      m.mesh.scale.setScalar(0.75 + 0.1 * Math.sin(o.t * 20))
      m.glow.set(1.5, 0.55, 0.12, 0)
      s.glows.lamp(o.p.x, o.p.y, o.p.z, AMBER, 6, 0.9)
      if (Math.random() < 0.6) s.glows.spark(o.p.x, o.p.y, o.p.z, 0, 0, 0, 0.5, 1.1, AMBER, 0, 0, -1.6)
      if (d < 4.4) {
        o.live = false
        s.glows.burst(o.p.x, o.p.y, o.p.z, AMBER, 24, 13, 0.6)
        s.hurt(8, o.p, 0.7)
      } else if (o.t > 7 || o.p.y < s.sea.height(o.p.x, o.p.z)) {
        o.live = false
        s.splash(o.p.x, o.p.z, 1.2)
      }
    })
  }
}
