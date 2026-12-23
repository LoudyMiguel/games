import { AdditiveBlending, CylinderGeometry, DoubleSide, Group, Mesh, ShaderMaterial, Vector3, type Object3D } from 'three'
import { clamp, smooth } from '../simulation/math.ts'
import type { Sea } from '../ocean/spectrum.ts'
import type { World } from '../render/world.ts'
import type { Spray } from '../atmosphere/spray.ts'
import type { Chase } from '../simulation/camera.ts'
import type { Controls } from '../simulation/controls.ts'
import type { Encounters } from '../simulation/encounters.ts'
import type { Vessel } from '../simulation/vessel.ts'
import { Floater, Kraken, Shark, type Stage, type Target } from './actors.ts'
import { Cannon } from './cannon.ts'
import { Cues } from './cues.ts'
import { AMBER, CYAN, Glows, GREEN, RED } from './fx.ts'
import { Hud, type Blip, type Mark } from './hud.ts'
import * as P from './props.ts'

type Thing = { prop: P.Prop; ride: Floater; x: number; z: number; done: boolean; k: number; aim?: Target }
type Job = {
  id: string
  name: string
  line: string
  brief: string
  armed: boolean
  power: number
  start(g: Game): void
  tick(g: Game, dt: number): void
  stars(g: Game): number
}
const C = { raft: '#ffb24a', light: '#8fdcff', home: '#eaf4f6', foe: '#ff5b2e', repair: '#6dffb0' }
const SAVE = 'tempest-rescue-save'

const jobs: Job[] = [
  {
    id: 'lights',
    name: 'First Light',
    line: 'Light five beacons before the fleet runs aground',
    brief: 'The storm has put out the beacons and ships are coming in blind. Pass close to each beacon to light it again.',
    armed: false,
    power: 0.72,
    start(g) {
      let x = 0,
        z = 0,
        a = 0
      for (let i = 0; i < 5; i++) {
        a += [0.12, 0.75, -0.85, -0.7, 0.95][i]
        const d = [150, 165, 185, 175, 190][i]
        x += Math.sin(a) * d
        z -= Math.cos(a) * d
        g.addBeacon(x, z)
      }
      g.left = 88
    },
    tick(g) {
      const n = g.beacons.filter((b) => b.done).length
      g.hud.setGoal('Light the beacons', n, 5)
      const next = g.beacons.find((b) => !b.done)
      if (next) g.mark(next, C.light, 5.5)
      if (n === 5) g.finish(true)
    },
    stars: (g) => 1 + Number((g.left ?? 0) >= 11) + Number((g.left ?? 0) >= 22),
  },
  {
    id: 'flares',
    name: 'Flares in the Dark',
    line: 'Pull four crews out of the water',
    brief: 'A freighter is gone and its crews are on rafts. Come close, slow down, and hold steady while they climb aboard. Then bring everyone to the lighthouse.',
    armed: false,
    power: 0.82,
    start(g) {
      for (const [x, z] of [[40, -150], [-130, -250], [95, -330], [-30, -450]]) g.addRaft(x, z)
      g.addHome(170, -520)
      g.left = 145
    },
    tick(g) {
      const n = g.rafts.filter((r) => r.done).length
      if (n < 4) {
        g.hud.setGoal('Rescue the crews', n, 4)
        for (const r of g.rafts) if (!r.done) g.mark(r, C.raft, 3.6)
      } else g.goHome(4, 4)
    },
    stars: (g) => 1 + Number((g.left ?? 0) >= 18) + Number((g.left ?? 0) >= 38),
  },
  {
    id: 'fins',
    name: 'Iron Fins',
    line: 'Machine sharks hunt the survivors. Hunt them back',
    brief: 'Something with metal teeth is circling the rafts. You have a light cannon now: it aims by itself, you hold the fire button. Green crates repair the hull. Shoot mines before you touch them.',
    armed: true,
    power: 0.85,
    start(g) {
      for (const [x, z] of [[-30, -190], [120, -330], [-90, -430]]) g.addRaft(x, z)
      for (const [x, z] of [[10, -95], [-52, -120], [60, -240], [30, -290], [90, -270], [10, -390], [-40, -370], [-110, -350]]) g.addMine(x, z)
      for (const [x, z] of [[50, -170], [30, -350], [-130, -400]]) g.addCrate(x, z)
      g.addSharks(3)
      g.more = 7
    },
    tick(g, dt) {
      const n = g.rafts.filter((r) => r.done).length,
        k = 10 - g.more - g.sharks.filter((s) => s.alive).length
      if (g.more > 0 && g.sharks.filter((s) => s.alive).length < 4 && (g.wait -= dt) <= 0) {
        g.addSharks(1)
        g.more--
        g.wait = 2.5
      }
      if (n < 3) for (const r of g.rafts) if (!r.done) g.mark(r, C.raft, 3.6)
      g.hud.setGoal(n < 3 ? 'Rescue the crews, beat the sharks' : 'Beat the last sharks', n + k, 13)
      if (n === 3 && k === 10) g.finish(true)
    },
    stars: (g) => 1 + Number(g.hull >= 40) + Number(g.hull >= 70),
  },
  {
    id: 'wave',
    name: 'The Great Wave',
    line: 'A wall of water is coming. Get everyone aboard first',
    brief: 'The radar shows a wave as tall as a tower. Save three crews before it arrives. When it comes, turn your bow straight into it and climb.',
    armed: false,
    power: 0.8,
    start(g) {
      for (const [x, z] of [[-45, -150], [70, -265], [-40, -370]]) g.addRaft(x, z)
      g.waveIn = 68
      g.waveOn = true
      g.summon()
    },
    tick(g, dt) {
      const n = g.rafts.filter((r) => r.done).length
      const d = g.waveDistance()
      if (n < 3) {
        g.hud.setGoal('Get the crews aboard before the wave', n, 3)
        for (const r of g.rafts) if (!r.done) g.mark(r, C.raft, 3.6)
        g.left = Math.max(0, d / 29)
        if (d < 26) g.finish(false, 'The wave reached the rafts first. Go faster between them: boost on the straight parts.')
      } else {
        g.left = null
        // no long wait when everybody is aboard early
        if (d > 760) g.sea.rogue.hurry(dt * 75)
        g.hud.setGoal(d > 0 ? 'Bow into the wave!' : 'Hold on!', 3, 3)
        const off = g.waveOff()
        g.camera.seat = d < 650 && d > 120 ? 0.09 : 0.25
        if (d > 90 && d < 620) {
          const a = g.waveAngle
          g.marks.push({ x: g.boat.position.x + Math.sin(a) * d, y: g.boat.position.y + 14, z: g.boat.position.z - Math.cos(a) * d, color: C.foe, label: 'Wave' })
        }
        if (d < 330 && d > 40 && Math.abs(off) > 0.6) g.warn('Turn into the wave!')
        if (d < 88 && d > -8 && Math.abs(off) > 1.0 && (g.wait -= dt) <= 0) {
          g.wait = 0.75
          g.hurt(24, g.boat.position, 0.9)
        }
        if (d < -95) g.finish(true)
      }
      if (d < 700 && !g.told) {
        g.told = true
        g.cues.play('horn')
        g.hud.say('There it is', 2.6, true)
      }
    },
    stars: (g) => 1 + Number(g.hull >= 60) + Number(g.spare >= 17),
  },
  {
    id: 'deep',
    name: 'The Machine Below',
    line: 'It sank the fleet. End it',
    brief: 'The thing that pulls ships under is coming up for you. Break the glowing claws. A red line on the water shows where an arm will fall, so keep moving. When the eye opens, give it everything.',
    armed: true,
    power: 0.7,
    start(g) {
      g.kraken.reset()
      g.kraken.t = 0
      g.boss = true
      g.wait = 16
    },
    tick(g, dt) {
      const k = g.kraken
      const arms = k.state === 'arms' || k.state === 'wait'
      g.hud.setGoal(k.state === 'dying' || k.state === 'gone' ? 'It is breaking apart' : arms ? 'Break the claws' : 'Shoot the eye', Math.max(0, k.phase - (arms || k.state === 'rise' || k.state === 'open' ? 1 : 0)), 3)
      g.camera.seat = arms ? 0.11 : 0.2
      g.hud.setBoss('The Machine Below', k.hp / k.full)
      if (k.state === 'rise' || k.state === 'open' || k.state === 'dying') g.blips.push({ x: k.center.x, z: k.center.z, color: C.foe, size: 13 })
      for (const a of k.arms) if (a.alive) g.blips.push({ x: a.root.x, z: a.root.z, color: C.foe, size: 7 })
      if (k.state !== 'dying' && k.state !== 'gone' && (g.wait -= dt) <= 0) {
        g.sweep(60)
        g.wait = 17
        const a = g.boat.heading + (Math.random() - 0.5) * 1.2
        g.addCrate(g.boat.position.x + Math.sin(a) * 75, g.boat.position.z - Math.cos(a) * 75)
      }
      if (k.state === 'gone') g.finish(true)
    },
    stars: (g) => 1 + Number(g.hull >= 35) + Number(g.hull >= 65),
  },
  {
    id: 'run',
    name: 'Rescue Run',
    line: '',
    brief: 'Save as many people as you can. Every raft adds time. Sharks and mines join in as you go.',
    armed: true,
    power: 0.8,
    start(g) {
      g.left = 42
      g.addRaft(20, -140)
    },
    tick(g) {
      const open = g.rafts.filter((r) => !r.done)
      const n = g.rafts.length - open.length
      if (n > g.told2) {
        g.told2 = n
        g.left! += Math.max(9, 19 - n * 0.6)
        const a = g.boat.heading + (Math.random() - 0.5) * 1.9,
          d = 135 + Math.min(110, n * 11)
        const x = g.boat.position.x + Math.sin(a) * d,
          z = g.boat.position.z - Math.cos(a) * d
        g.addRaft(x, z)
        if (n >= 2) for (let i = 0; i < Math.min(5, 1 + n / 3); i++) g.addMine(x + (Math.random() - 0.5) * 90, z + 18 + Math.random() * 70)
        if (n >= 3 && g.sharks.filter((s) => s.alive).length < Math.min(4, n / 3)) g.addSharks(1)
        if (n % 3 === 0) g.addCrate(x + 24, z + 40)
        g.sweep(330)
      }
      g.hud.setGoal(`${g.saved} people saved`)
      for (const r of open) g.mark(r, C.raft, 3.6)
    },
    stars: () => 0,
  },
]

const $ = (id: string) => document.getElementById(id)!
/** inside a frame on another page the keyboard is taken only after the player has clicked the game */
const focus = (e?: HTMLElement) => {
  if (document.hasFocus()) e?.focus({ preventScroll: true })
}
type Store = { stars: Record<string, number>; best: number; sound: boolean; flashes: boolean; creatures: boolean; shake: boolean }

export class Game {
  state: 'menu' | 'play' | 'card' | 'free' = 'menu'
  paused = false
  readonly group = new Group()
  readonly hud = new Hud()
  readonly cues = new Cues()
  readonly glows: Glows
  readonly cannon: Cannon
  readonly kraken: Kraken
  readonly stage: Stage
  job: Job | null = null
  hull = 100
  power = 1
  left: number | null = null
  time = 0
  saved = 0
  spare = 0
  rafts: Thing[] = []
  beacons: Thing[] = []
  crates: Thing[] = []
  mines: Thing[] = []
  sharks: Shark[] = []
  home: { x: number; z: number; prop: P.Prop } | null = null
  marks: Mark[] = []
  blips: Blip[] = []
  boss = false
  more = 0
  wait = 0
  told = false
  told2 = 0
  waveIn = 0
  waveOn = false
  waveAngle = 0
  private over = 0
  private won = false
  private why = ''
  private lastWarn = 0
  private lastBeep = 0
  private frame = 0
  private heal = 0
  private readonly mat: ShaderMaterial
  private readonly geo: Record<string, ReturnType<typeof P.raftGeometry>> = {}
  private readonly ray: Mesh
  store: Store = { stars: {}, best: 0, sound: true, flashes: true, creatures: true, shake: true }
  onSettings: (s: Store) => void = () => {}

  constructor(
    world: World,
    readonly boat: Vessel,
    readonly sea: Sea,
    private readonly spray: Spray,
    readonly camera: Chase,
    readonly controls: Controls,
    readonly events: Encounters,
    private readonly clock: () => number,
  ) {
    try {
      Object.assign(this.store, JSON.parse(localStorage.getItem(SAVE) || '{}'))
    } catch {
      /* no saved game */
    }
    this.mat = P.propMaterial(world)
    this.glows = new Glows(world)
    this.cannon = new Cannon(P.boltGeometry(), P.propMaterial(world), this.group)
    const orb = P.orbGeometry()
    const orbs = Array.from({ length: 9 }, () => {
      const o = P.prop(orb, this.mat)
      o.mesh.visible = false
      this.group.add(o.mesh)
      return o
    })
    this.kraken = new Kraken(this.group, { head: P.krakenGeometry(), eye: P.eyeGeometry(), lid: P.lidGeometry(), joint: P.jointGeometry(), claw: P.clawGeometry(), orb }, this.mat, P.propMaterial(world), orbs)
    this.kraken.reset()
    this.kraken.joints.visible = false
    // the two turning beams of the lighthouse
    const cone = new CylinderGeometry(9, 0.7, 170, 20, 1, true)
    cone.translate(0, 85, 0)
    cone.rotateX(Math.PI / 2)
    this.ray = new Mesh(
      cone,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        blending: AdditiveBlending,
        vertexShader: `varying float vL, vEdge; void main(){ vec4 w=modelMatrix*vec4(position,1.); vL=position.z/170.; vec3 n=normalize(mat3(modelMatrix)*normal); vEdge=abs(dot(n,normalize(cameraPosition-w.xyz))); gl_Position=projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `varying float vL, vEdge; void main(){ float k=pow(clamp(1.-vL,0.,1.),2.2)*vEdge*vEdge; gl_FragColor=vec4(vec3(1.,.8,.5)*k*.42,1.); }`,
      }),
    )
    const back = this.ray.clone()
    back.rotation.y = Math.PI
    this.ray.add(back)
    this.ray.visible = false
    this.ray.renderOrder = 5
    this.group.add(this.ray, this.glows.group)
    const near = (at?: Vector3) => (at ? 1 - smooth(12, 130, Math.hypot(at.x - boat.position.x, at.z - boat.position.z)) : 1)
    this.stage = {
      glows: this.glows,
      sea,
      boat,
      splash: (x, z, power) => spray.splash(x, sea.height(x, z), z, power, clock()),
      hurt: (n, from, push = 0) => this.hurt(n, from, push),
      sound: (name, at) => this.cues.play(name, near(at)),
      shake: (k) => this.store.shake && camera.shake(k),
    }
    controls.onPause = () => this.togglePause()
    controls.onHide = () => {
      if (this.state === 'play' && !this.paused) this.togglePause()
      else this.cues.pause(document.hidden)
    }
    $('stop').addEventListener('click', () => this.togglePause())
    $('endless').addEventListener('click', () => this.brief(jobs[5]))
    $('free').addEventListener('click', () => this.freeSail())
    $('more').addEventListener('click', () => this.settings())
  }

  // ---- building the scene of a mission
  private g(name: 'raft' | 'beacon' | 'crate' | 'mine' | 'shark' | 'house') {
    return (this.geo[name] ??= { raft: P.raftGeometry, beacon: P.beaconGeometry, crate: P.crateGeometry, mine: P.mineGeometry, shark: P.sharkGeometry, house: P.lighthouseGeometry }[name]())
  }
  private thing(name: 'raft' | 'beacon' | 'crate' | 'mine', x: number, z: number, tilt: number, draft: number): Thing {
    const prop = P.prop(this.g(name), this.mat)
    prop.mesh.position.set(x, 0, z)
    this.group.add(prop.mesh)
    return { prop, ride: new Floater(prop.mesh, Math.random() * 6, tilt, draft), x, z, done: false, k: 0 }
  }
  addRaft(x: number, z: number) {
    this.rafts.push(this.thing('raft', x, z, 0.9, 0.05))
  }
  addBeacon(x: number, z: number) {
    const b = this.thing('beacon', x, z, 0.55, -0.1)
    b.prop.glow.set(0.03, 0.03, 0.03, 0)
    this.beacons.push(b)
  }
  addCrate(x: number, z: number) {
    this.crates.push(this.thing('crate', x, z, 0.9, 0.1))
  }
  addMine(x: number, z: number) {
    const m = this.thing('mine', x, z, 0.6, 0.1)
    const self = this
    m.aim = {
      aim: m.prop.mesh.position,
      weight: 0.75,
      radius: 1.6,
      get alive() {
        return !m.done && Math.hypot(m.prop.mesh.position.x - self.boat.position.x, m.prop.mesh.position.z - self.boat.position.z) < 75
      },
      hit: () => this.blow(m, false),
    }
    this.mines.push(m)
  }
  addSharks(n: number) {
    for (let i = 0; i < n; i++) {
      const a = this.boat.heading + (Math.random() - 0.5) * 2.4,
        d = 62 + i * 12
      this.sharks.push(new Shark(this.g('shark'), this.mat, this.group, new Vector3(this.boat.position.x + Math.sin(a) * d, -2, this.boat.position.z - Math.cos(a) * d), this.sharks.length))
    }
  }
  addHome(x: number, z: number) {
    const prop = P.prop(this.g('house'), this.mat)
    prop.mesh.position.set(x, 0, z)
    prop.mesh.rotation.y = Math.atan2(-x, 200 - z) + 0.35
    this.group.add(prop.mesh)
    this.home = { x, z, prop }
    this.ray.visible = true
  }
  sweep(reach: number) {
    const far = (t: Thing) => Math.hypot(t.x - this.boat.position.x, t.z - this.boat.position.z) > reach
    for (const list of [this.mines, this.crates]) for (const t of list) if (far(t)) this.remove(t)
    this.mines = this.mines.filter((t) => !t.done)
    this.crates = this.crates.filter((t) => !t.done)
  }
  private remove(t: Thing) {
    t.done = true
    this.group.remove(t.prop.mesh)
  }
  private wipe() {
    for (const t of [...this.rafts, ...this.beacons, ...this.crates, ...this.mines]) this.group.remove(t.prop.mesh)
    for (const s of this.sharks) this.group.remove(s.prop.mesh as Object3D)
    if (this.home) this.group.remove(this.home.prop.mesh)
    this.rafts = []
    this.beacons = []
    this.crates = []
    this.mines = []
    this.sharks = []
    this.home = null
    this.ray.visible = false
    this.boss = false
    this.kraken.reset()
    this.kraken.joints.visible = false
    this.cannon.reset()
    this.glows.clear()
    this.events.waves = false
    this.sea.rogue.dismiss()
    this.waveOn = false
  }

  // ---- giant wave
  summon() {
    this.events.waves = true
    this.waveAngle = 0.12
    const p = this.boat.position
    this.sea.rogue.summon(this.clock(), p.x + Math.sin(this.waveAngle) * 360, p.z - Math.cos(this.waveAngle) * 360, this.waveAngle, this.waveIn, 92)
  }
  waveDistance() {
    const r = this.sea.rogue,
      p = this.boat.position
    return r.distance - ((p.x - r.x) * r.nx + (p.z - r.z) * r.nz)
  }
  waveOff() {
    const d = this.waveAngle - this.boat.heading
    return Math.atan2(Math.sin(d), Math.cos(d))
  }

  // ---- damage, warnings, results
  hurt(n: number, from: Vector3, push = 0) {
    if (this.state !== 'play' || this.over > 0) return
    this.hull = Math.max(0, this.hull - n)
    this.heal = 0
    this.hud.hurt()
    this.stage.shake(clamp(n / 16, 0.35, 1))
    this.cues.play('hurt')
    if (push) {
      const dx = this.boat.position.x - from.x,
        dz = this.boat.position.z - from.z,
        l = Math.max(0.1, Math.hypot(dx, dz))
      this.boat.shove(dx / l, dz / l, push)
    }
    if (this.hull <= 0) this.finish(false, 'The hull gave way. Keep moving and pick up the green crates.')
  }
  private blow(m: Thing, onBoat: boolean) {
    if (m.done) return
    const p = m.prop.mesh.position
    this.remove(m)
    this.glows.burst(p.x, p.y + 0.5, p.z, AMBER, 46, 20, 0.7)
    this.glows.burst(p.x, p.y + 0.5, p.z, RED, 16, 10, 0.9)
    this.stage.splash(p.x, p.z, 4)
    this.stage.sound('boom', p)
    if (onBoat) this.hurt(16, p, 1.2)
  }
  warn(text: string) {
    if (this.time - this.lastWarn < 1.6) return
    this.lastWarn = this.time
    this.hud.say(text, 1.5, true)
    this.cues.play('tick')
  }
  mark(t: Thing, color: string, up: number) {
    const p = t.prop.mesh.position
    this.marks.push({ x: p.x, y: p.y + up, z: p.z, color })
    this.blips.push({ x: p.x, z: p.z, color, size: 9 })
  }
  goHome(done: number, total: number) {
    const h = this.home!
    this.hud.setGoal('Bring them to the lighthouse', done, total)
    this.marks.push({ x: h.x, y: 44, z: h.z, color: C.home })
    if (Math.hypot(h.x - this.boat.position.x, h.z - this.boat.position.z) < 44) this.finish(true)
  }
  finish(won: boolean, why = '') {
    if (this.over > 0) return
    this.over = 0.001
    this.won = won
    this.why = why
    this.controls.active = false
    this.boat.boost = 1
    this.boat.cruise = won ? 0.35 : 0.1
    this.cues.play(won ? 'win' : 'lose')
    if (this.job!.id !== 'run') this.hud.say(won ? 'Well done!' : this.hull <= 0 ? 'Hull lost' : 'Too late', 3, !won)
    this.hud.progress(null)
  }

  // ---- screens
  menu() {
    this.wipe()
    this.state = 'menu'
    this.paused = false
    this.over = 0
    this.job = null
    this.controls.active = false
    this.controls.clear()
    this.hud.root.hidden = true
    this.hud.clear()
    $('touch').hidden = true
    $('card').hidden = true
    $('menu').hidden = false
    document.body.className = ''
    this.sea.power = 1
    this.events.setEnabled(false)
    this.boat.cruise = 0.5
    this.boat.agility = 1
    this.boat.boost = 1
    this.camera.behind(false)
    this.cues.pause(false)
    let open = true
    $('list').replaceChildren(
      ...jobs.slice(0, 5).map((j, i) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.className = 'job'
        const s = this.store.stars[j.id] ?? 0
        b.disabled = !open
        b.innerHTML = `<span class="n">${i + 1}</span><span><b>${j.name}</b><small>${open ? j.line : 'Locked: finish the one before it'}</small></span><span class="stars" role="img" aria-label="${s} of 3 stars">${stars(s)}</span>`
        b.addEventListener('click', () => this.brief(j))
        open = s > 0
        return b
      }),
    )
    $('endless').textContent = this.store.best ? `Rescue Run: best ${this.store.best}` : 'Rescue Run'
    const list = [...document.querySelectorAll<HTMLButtonElement>('.job:not(:disabled)')]
    focus(list.find((b) => !b.querySelector('.stars .on')) ?? list[0])
  }
  private card(html: string, bind: Record<string, () => void>) {
    const c = $('card')
    c.firstElementChild!.innerHTML = html
    c.hidden = false
    let first = true
    for (const [id, f] of Object.entries(bind)) {
      const b = c.querySelector<HTMLButtonElement>(`[data-do="${id}"]`)
      if (!b) continue
      b.addEventListener('click', f)
      if (first) focus(b)
      first = false
    }
  }
  private brief(j: Job) {
    const touch = Boolean(this.controls.touch)
    const how = touch
      ? `Left thumb steers: push up for more speed, down to slow down.${j.armed ? ' Hold Fire to shoot.' : ''} Hold Boost for a burst of power.`
      : `A and D steer, W for more speed, S to slow down.${j.armed ? ' Hold Space to shoot.' : ''} Hold Shift for a burst of power.`
    $('menu').hidden = true
    this.card(`<h2>${j.name}</h2><p>${j.brief}</p><p>${how}</p><div class="row"><button class="btn go" data-do="go">Set sail</button><button class="btn" data-do="back">Back</button></div>`, {
      go: () => this.begin(j),
      back: () => this.menu(),
    })
  }
  begin(j: Job) {
    this.wipe()
    this.job = j
    this.state = 'play'
    this.paused = false
    this.over = 0
    this.hull = 100
    this.power = 1
    this.left = null
    this.time = this.saved = this.spare = this.more = this.wait = this.told2 = this.heal = 0
    this.told = false
    this.lastWarn = -9
    $('menu').hidden = $('card').hidden = true
    document.body.className = j.armed ? '' : 'unarmed'
    this.hud.root.hidden = false
    this.hud.clear()
    $('touch').hidden = !this.controls.touch
    $('tips').innerHTML = this.controls.touch ? '' : `<kbd>A</kbd> <kbd>D</kbd> steer &nbsp; <kbd>W</kbd> <kbd>S</kbd> speed &nbsp; ${j.armed ? '<kbd>Space</kbd> fire &nbsp; ' : ''}<kbd>Shift</kbd> boost`
    this.sea.power = j.power
    this.events.setEnabled(this.store.creatures && !j.id.startsWith('deep'))
    this.boat.place(0, 0, 0, 0.5)
    this.boat.agility = 1.45
    this.boat.cruise = 0.55
    this.camera.behind(true)
    this.spray.resetSurface()
    this.controls.clear()
    this.controls.active = true
    j.start(this)
    this.kraken.joints.visible = this.boss
    this.hud.say(j.name, 2.4)
    focus($('sea'))
  }
  freeSail() {
    this.wipe()
    this.state = 'free'
    this.paused = false
    this.job = null
    $('menu').hidden = $('card').hidden = true
    document.body.className = 'free'
    this.hud.root.hidden = false
    this.hud.clear()
    $('tips').innerHTML = this.controls.touch ? '' : '<kbd>A</kbd> <kbd>D</kbd> steer &nbsp; <kbd>W</kbd> <kbd>S</kbd> speed &nbsp; drag to look around'
    $('touch').hidden = !this.controls.touch
    this.sea.power = 1
    this.events.waves = this.store.creatures
    this.events.setEnabled(this.store.creatures)
    this.events.restart()
    this.boat.cruise = 0
    this.boat.agility = 1
    this.controls.clear()
    this.controls.active = true
    this.camera.behind(false)
    this.controls.touch?.sync()
    focus($('sea'))
  }
  private toggles() {
    const s = this.store
    const row = (k: keyof Store, text: string) => `<label>${text}<input type="checkbox" role="switch" data-k="${k}" ${s[k] ? 'checked' : ''}></label>`
    return `<div id="opts">${row('sound', 'Sound')}${row('flashes', 'Lightning flashes')}${row('shake', 'Camera shake')}${row('creatures', 'Whales and other sea life')}</div>`
  }
  private bindToggles() {
    for (const i of document.querySelectorAll<HTMLInputElement>('#opts input'))
      i.addEventListener('change', () => {
        ;(this.store as unknown as Record<string, boolean>)[i.dataset.k!] = i.checked
        this.save()
        this.apply()
      })
  }
  apply() {
    this.cues.muted = !this.store.sound
    this.onSettings(this.store)
  }
  private settings() {
    $('menu').hidden = true
    this.card(`<h2>Settings</h2>${this.toggles()}<p>Made by Loudy Miguel, on the open source sea of Storm Passage by Heldeneye. See CREDITS.md.</p><div class="row"><button class="btn go" data-do="back">Back</button></div>`, { back: () => this.menu() })
    this.bindToggles()
  }
  togglePause() {
    if ((this.state !== 'play' && this.state !== 'free') || this.over > 0) return
    this.paused = !this.paused
    this.controls.clear()
    this.controls.active = !this.paused
    this.cues.pause(this.paused)
    if (!this.paused) {
      $('card').hidden = true
      focus($('sea'))
      return
    }
    const play = this.state === 'play'
    this.card(`<h2>Paused</h2>${this.toggles()}<div class="row"><button class="btn go" data-do="on">Continue</button>${play ? '<button class="btn" data-do="again">Start again</button>' : ''}<button class="btn" data-do="menu">Menu</button></div>`, {
      on: () => this.togglePause(),
      again: () => {
        this.cues.pause(false)
        this.begin(this.job!)
      },
      menu: () => this.menu(),
    })
    this.bindToggles()
  }
  private save() {
    try {
      localStorage.setItem(SAVE, JSON.stringify(this.store))
    } catch {
      /* private window: progress lasts until the page closes */
    }
  }
  private result() {
    this.state = 'card'
    const j = this.job!
    this.hud.root.hidden = true
    $('touch').hidden = true
    const time = `${Math.floor(this.time / 60)}:${String(Math.floor(this.time % 60)).padStart(2, '0')}`
    if (j.id === 'run') {
      const best = this.saved > this.store.best
      if (best) this.store.best = this.saved
      this.save()
      this.card(`<h2 class="good">${this.saved} saved</h2><p>${best ? 'Your best run so far.' : `Your best is ${this.store.best}.`} ${this.why || 'The time ran out.'}</p><div class="row"><button class="btn go" data-do="again">Run again</button><button class="btn" data-do="menu">Menu</button></div>`, { again: () => this.begin(j), menu: () => this.menu() })
      return
    }
    if (!this.won) {
      this.card(`<h2 class="bad">Not this time</h2><p>${this.why || 'The clock ran out. Use boost on the straight parts and cut the corners.'}</p><div class="row"><button class="btn go" data-do="again">Try again</button><button class="btn" data-do="menu">Menu</button></div>`, { again: () => this.begin(j), menu: () => this.menu() })
      return
    }
    const n = clamp(j.stars(this), 1, 3)
    this.store.stars[j.id] = Math.max(n, this.store.stars[j.id] ?? 0)
    this.save()
    const next = jobs[jobs.indexOf(j) + 1]
    const last = next.id === 'run'
    this.card(
      `<h2 class="good">${last ? 'The sea is free' : 'Mission done'}</h2><div class="stars" role="img" aria-label="${n} of 3 stars">${stars(n)}</div><dl><dt>Time</dt><dd>${time}</dd>${this.saved ? `<dt>People saved</dt><dd>${this.saved}</dd>` : ''}<dt>Hull left</dt><dd>${Math.round(this.hull)}%</dd></dl>${last ? '<p>The machine is gone and every ship can come home. Try Rescue Run for a new record.</p>' : ''}<div class="row"><button class="btn go" data-do="next">${last ? 'Rescue Run' : 'Next mission'}</button><button class="btn" data-do="again">Again</button><button class="btn" data-do="menu">Menu</button></div>`,
      { next: () => this.brief(next), again: () => this.begin(j), menu: () => this.menu() },
    )
  }

  // ---- every frame
  update(dt: number) {
    const { glows, boat, stage } = this
    glows.begin()
    this.marks.length = this.blips.length = 0
    this.frame++
    const t = this.clock()
    if (this.home) this.lighthouse(t)
    if (this.state === 'play') this.play(dt, t)
    else if (this.state === 'card' && this.boss) this.kraken.update(dt, stage)
    if (this.state === 'free' || this.state === 'menu') boat.boost = 1
  }

  private lighthouse(t: number) {
    const h = this.home!,
      p = this.boat.position,
      m = h.prop.mesh
    const c = Math.cos(m.rotation.y),
      s = Math.sin(m.rotation.y)
    this.glows.lamp(h.x, 33.8, h.z, AMBER, 30, 0.75)
    for (const side of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const lx = side * 2.7,
          lz = 9.5 + i * 3.7
        this.glows.lamp(h.x + lx * c + lz * s, 5.1, h.z - lx * s + lz * c, AMBER, 3, 0.6)
      }
    this.ray.position.set(h.x, 33.8, h.z)
    this.ray.rotation.set(0.05, t * 0.55, 0, 'YXZ')
    const dx = p.x - h.x,
      dz = p.z - h.z,
      d = Math.hypot(dx, dz)
    if (d < 24) {
      p.x = h.x + (dx / d) * 24
      p.z = h.z + (dz / d) * 24
      this.boat.speed *= 0.9
    }
    if (this.frame % 4 === 0) {
      const a = Math.random() * 6.28
      this.stage.splash(h.x + Math.cos(a) * 15, h.z + Math.sin(a) * 15, 0.8 + Math.random() * 1.6)
    }
  }

  private play(dt: number, t: number) {
    const { boat, stage, glows, hud, sea } = this
    const p = boat.position
    this.time += dt
    const ended = this.over > 0
    // engine
    const boosting = !ended && this.controls.boost && this.power > 0.02
    if (boosting) {
      if (boat.boost === 1) this.cues.play('boost')
      this.power = Math.max(0, this.power - dt / 3.4)
    } else this.power = Math.min(1, this.power + dt / 7.5)
    boat.boost = boosting ? 1.85 : 1
    // everything afloat
    for (const r of this.rafts) {
      if (r.done) continue
      r.ride.update(sea, dt)
      const q = r.prop.mesh.position,
        f = 0.75 + 0.25 * Math.sin(t * 17 + r.x)
      glows.lamp(q.x, q.y + 2.4, q.z, RED, 6, f)
      if (Math.random() < 0.5) glows.spark(q.x, q.y + 2.4, q.z, (Math.random() - 0.5) * 2 - 1, 1.5 + Math.random() * 2, (Math.random() - 0.5) * 2, 0.7, 0.35, AMBER, 1, 1)
      glows.beam(q.x, q.y, q.z, AMBER, 2.4, 70)
    }
    for (const b of this.beacons) {
      b.ride.update(sea, dt)
      const q = b.prop.mesh.position
      const next = this.beacons.find((x) => !x.done) === b
      if (b.done) {
        b.k = Math.min(1, b.k + dt * 1.6)
        const blink = 0.55 + 0.45 * Math.sin(t * 2.4 + b.x)
        b.prop.glow.set(b.k, b.k, b.k, 0).multiplyScalar(0.6 + 0.6 * blink)
        glows.lamp(q.x, q.y + 4.4, q.z, CYAN, 15, 0.5 + 0.5 * blink)
      } else {
        if (next) glows.beam(q.x, q.y, q.z, CYAN, 3, 90)
        if (Math.hypot(q.x - p.x, q.z - p.z) < 14 && !ended) {
          b.done = true
          this.cues.play('light')
          this.hud.say('Beacon lit', 1.1)
          glows.burst(q.x, q.y + 4.4, q.z, CYAN, 34, 11, 0.45)
        }
      }
    }
    for (const c of this.crates) {
      if (c.done) continue
      c.ride.update(sea, dt)
      const q = c.prop.mesh.position
      glows.lamp(q.x, q.y + 1.1, q.z, GREEN, 5, 0.6 + 0.3 * Math.sin(t * 5))
      glows.beam(q.x, q.y, q.z, GREEN, 0.9, 26)
      this.blips.push({ x: q.x, z: q.z, color: C.repair, size: 6 })
      if (Math.hypot(q.x - p.x, q.z - p.z) < 8 && !ended) {
        this.remove(c)
        this.hull = Math.min(100, this.hull + 28)
        this.cues.play('repair')
        glows.burst(q.x, q.y + 1, q.z, GREEN, 24, 9, 0.35)
        this.hud.say('Hull repaired', 1)
      }
    }
    for (const m of this.mines) {
      if (m.done) continue
      m.ride.update(sea, dt)
      const q = m.prop.mesh.position,
        d = Math.hypot(q.x - p.x, q.z - p.z)
      const f = 0.5 + 0.5 * Math.sin(t * (d < 30 ? 14 : 5) + m.x)
      m.prop.glow.set(f, f, f, 0)
      glows.lamp(q.x, q.y + 0.6, q.z, RED, 4.5, 0.3 + 0.7 * f)
      this.blips.push({ x: q.x, z: q.z, color: C.foe, size: 4 })
      if (d < 9 && !ended) {
        const cs = Math.cos(boat.heading),
          sn = Math.sin(boat.heading),
          dx = q.x - p.x,
          dz = q.z - p.z
        const side = Math.abs(dx * cs + dz * sn),
          along = Math.abs(dx * sn - dz * cs)
        if (side < 3.6 && along < 7.6) this.blow(m, true)
      }
    }
    let rushing = this.sharks.filter((s) => s.alive && (s.state === 'rush' || s.state === 'leap')).length
    for (const s of this.sharks) {
      s.update(dt, stage, !ended && rushing < 2)
      if (s.state === 'rush') rushing++
      if (s.alive) this.blips.push({ x: s.prop.mesh.position.x, z: s.prop.mesh.position.z, color: C.foe, size: 6 })
      else if (s.gone) this.group.remove(s.prop.mesh)
    }
    this.sharks = this.sharks.filter((s) => !s.gone)
    if (this.boss) this.kraken.update(dt, stage)
    // cannon
    const targets: Target[] = this.boss ? this.kraken.targets() : []
    for (const s of this.sharks) targets.push(s)
    for (const m of this.mines) if (!m.done && m.aim) targets.push(m.aim)
    if (this.job!.armed) {
      this.cannon.update(dt, stage, targets, !ended && this.controls.fire)
      hud.reticle(ended ? null : (this.cannon.target?.aim ?? null), this.camera.camera)
    }
    if (!ended) {
      this.pickUp(dt)
      this.job!.tick(this, dt)
      // the hull is patched slowly when nothing has hit it for a while
      if ((this.heal += dt) > 9) this.hull = Math.min(100, this.hull + dt * 1.6)
      if (this.left !== null && this.over === 0) {
        if (!this.waveOn) this.left -= dt
        const s = Math.ceil(this.left)
        if (s !== this.lastBeep && s <= 10 && s > 0) this.cues.play('tick')
        this.lastBeep = s
        if (this.left <= 0 && !this.waveOn) {
          this.left = 0
          this.finish(false, this.job!.id === 'run' ? 'The time ran out.' : '')
        }
      }
      hud.setClock(this.left)
    } else {
      this.over += dt
      if (this.over > (this.boss && this.won ? 1.5 : 2.6)) this.result()
    }
    hud.bars(this.hull, this.power)
    if (this.home) this.blips.push({ x: this.home.x, z: this.home.z, color: C.home, size: 9 })
  }

  private pickUp(dt: number) {
    const { boat, hud } = this
    const p = boat.position
    let near: Thing | null = null,
      nd = 1e9
    for (const r of this.rafts) {
      if (r.done) continue
      const q = r.prop.mesh.position,
        d = Math.hypot(q.x - p.x, q.z - p.z)
      if (d < nd) {
        nd = d
        near = r
      }
    }
    boat.cruise = 0.55
    if (!near) return hud.progress(null)
    const q = near.prop.mesh.position
    const front = ((q.x - p.x) * Math.sin(boat.heading) - (q.z - p.z) * Math.cos(boat.heading)) / Math.max(1, nd)
    // ease off by itself when a raft is close ahead
    if (nd < 18 || (nd < 52 && front > 0.6)) boat.cruise = 0.1
    if (nd < 17) {
      // the current of the hull must not push the raft away: it is drawn alongside
      const fast = Math.abs(boat.speed) > 11.5
      if (!fast) {
        near.k += dt / 1.25
        if (this.frame % 14 === 0) this.cues.play('winch')
        if (nd > 6.5) {
          near.prop.mesh.position.x += ((p.x - q.x) / nd) * dt * 2.6
          near.prop.mesh.position.z += ((p.z - q.z) / nd) * dt * 2.6
        }
      }
      hud.progress(clamp(near.k, 0, 1), fast ? 'Slow down' : 'Pulling them in')
      if (near.k >= 1) {
        const w = this.waveOn ? this.waveDistance() / 29 : 0
        this.remove(near)
        this.saved += 3
        this.cues.play('saved')
        this.glows.burst(q.x, q.y + 1.5, q.z, GREEN, 26, 9, 0.35)
        hud.say('Three aboard', 1.3)
        if (this.waveOn && this.rafts.every((r) => r.done)) this.spare = w
        hud.progress(null)
      }
    } else {
      near.k = Math.max(0, near.k - dt * 0.4)
      hud.progress(null)
    }
  }

  /** After the camera has moved: marks on the screen, radar and lights. */
  draw(dt: number, height: number) {
    const cam = this.camera.camera
    this.glows.end(dt, this.camera, height)
    this.hud.update(dt)
    if (this.state === 'play') {
      cam.updateMatrixWorld()
      this.hud.setMarks(this.over > 0 ? [] : this.marks, cam, this.boat.position)
      if (this.frame % 2 === 0) this.hud.drawRadar(this.blips, this.boat.position.x, this.boat.position.z, this.boat.heading, this.clock())
    }
  }
  get jobs() {
    return jobs
  }
}
const stars = (n: number) => [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')
