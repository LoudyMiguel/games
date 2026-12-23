import { Vector3, type PerspectiveCamera } from 'three'

export type Mark = { x: number; y: number; z: number; color: string; label?: string; solid?: boolean }
export type Blip = { x: number; z: number; color: string; size: number }
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const v = new Vector3()

/** The instruments drawn over the sea. */
export class Hud {
  readonly root = $('hud')
  private readonly goal = this.root.querySelector<HTMLElement>('#goal b')!
  private readonly pips = $('pips')
  private readonly clock = $('clock')
  private readonly hull = $('hull')
  private readonly hullBar = this.hull.querySelector<HTMLElement>('em i')!
  private readonly powerBar = $('power').querySelector<HTMLElement>('em i')!
  private readonly marks = $('marks')
  private readonly nodes: HTMLElement[] = []
  private readonly aim = $('aim')
  private readonly ring = $('ring')
  private readonly ringArc = this.ring.querySelectorAll('circle')[1]
  private readonly ringText = this.ring.querySelector('span')!
  private readonly sayBox = $('say')
  private readonly hit = $('hit')
  private readonly boss = $('boss')
  private readonly bossBar = this.boss.querySelector<HTMLElement>('em i')!
  private readonly bossName = this.boss.querySelector('span')!
  private readonly radar = $<HTMLCanvasElement>('radar')
  private readonly g = this.radar.getContext('2d')!
  private sayTimer = 0
  private flash = 0
  private last = ''
  private pipKey = ''

  setGoal(text: string, done = 0, total = 0) {
    if (text !== this.last) this.goal.textContent = this.last = text
    const key = done + '/' + total
    if (key === this.pipKey) return
    this.pipKey = key
    this.pips.replaceChildren(
      ...Array.from({ length: total }, (_, i) => {
        const e = document.createElement('i')
        if (i < done) e.className = 'on'
        return e
      }),
    )
  }
  setClock(seconds: number | null) {
    const text = seconds === null ? '' : `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.floor(Math.max(0, seconds) % 60)).padStart(2, '0')}`
    if (this.clock.textContent !== text) this.clock.textContent = text
    this.clock.classList.toggle('low', seconds !== null && seconds < 15)
  }
  bars(hull: number, power: number) {
    this.hullBar.style.transform = `scaleX(${Math.max(0, hull / 100)})`
    this.hull.classList.toggle('low', hull < 35)
    this.powerBar.style.transform = `scaleX(${power})`
  }
  setBoss(name: string | null, k = 0) {
    this.boss.hidden = name === null
    if (name !== null) {
      this.bossName.textContent = name
      this.bossBar.style.transform = `scaleX(${Math.max(0, k)})`
    }
  }
  progress(k: number | null, text = '') {
    this.ring.hidden = k === null
    if (k === null) return
    this.ringArc.style.strokeDashoffset = String(201 * (1 - k))
    this.ringText.textContent = text
  }
  say(text: string, seconds = 2.2, warn = false) {
    this.sayBox.textContent = text
    this.sayBox.className = warn ? 'on warn' : 'on'
    this.sayTimer = seconds
  }
  hurt() {
    this.flash = 1
  }
  clear() {
    this.sayTimer = 0
    this.sayBox.className = ''
    this.flash = 0
    this.setBoss(null)
    this.progress(null)
    this.setClock(null)
    this.aim.hidden = true
    this.pipKey = ''
    this.last = ''
    for (const n of this.nodes) n.hidden = true
  }
  update(dt: number) {
    if (this.sayTimer > 0 && (this.sayTimer -= dt) <= 0) this.sayBox.className = ''
    this.flash = Math.max(0, this.flash - dt * 2.4)
    this.hit.style.opacity = String(this.flash)
  }
  reticle(at: Vector3 | null, camera: PerspectiveCamera) {
    if (!at) {
      this.aim.hidden = true
      return
    }
    v.copy(at).project(camera)
    this.aim.hidden = v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05
    this.aim.style.transform = `translate(${(v.x * 0.5 + 0.5) * innerWidth}px, ${(0.5 - v.y * 0.5) * innerHeight}px)`
  }
  setMarks(list: Mark[], camera: PerspectiveCamera, from: Vector3) {
    const w = innerWidth,
      h = innerHeight,
      padX = Math.min(70, w * 0.13),
      top = Math.min(150, h * 0.3),
      bottom = Math.min(110, h * 0.26)
    for (let i = 0; i < Math.max(list.length, this.nodes.length); i++) {
      let n = this.nodes[i]
      const m = list[i]
      if (!m) {
        if (n) n.hidden = true
        continue
      }
      if (!n) {
        n = document.createElement('div')
        n.className = 'mark'
        n.innerHTML = '<svg viewBox="0 0 30 30"><path d="M15 27 L3 7 L15 12 L27 7 Z"/></svg><span></span>'
        this.marks.append(n)
        this.nodes[i] = n
      }
      n.hidden = false
      v.set(m.x, m.y, m.z).applyMatrix4(camera.matrixWorldInverse)
      const behind = v.z > -0.5
      v.applyMatrix4(camera.projectionMatrix)
      let x = v.x,
        y = v.y
      if (behind) {
        x = -x
        y = -Math.abs(y) - 1
      }
      let sx = (x * 0.5 + 0.5) * w,
        sy = (0.5 - y * 0.5) * h
      const out = behind || sx < padX || sx > w - padX || sy < top || sy > h - bottom
      const svg = n.firstElementChild as SVGElement
      let turn = 0
      if (out) {
        const cx = w / 2,
          cy = h * 0.52,
          dx = sx - cx,
          dy = sy - cy
        const k = Math.min((w / 2 - padX) / Math.max(1, Math.abs(dx)), (dy < 0 ? cy - top : h - bottom - cy) / Math.max(1, Math.abs(dy)))
        sx = cx + dx * k
        sy = cy + dy * k
        turn = Math.atan2(dy, dx) - Math.PI / 2
      }
      n.classList.toggle('edge', out)
      n.style.transform = `translate(${sx}px, ${sy}px)`
      svg.style.transform = `rotate(${turn}rad)`
      svg.style.fill = m.color
      const d = Math.hypot(m.x - from.x, m.z - from.z)
      const label = (m.label ? m.label + ' ' : '') + (d < 25 ? '' : Math.round(d) + ' m')
      const span = n.lastElementChild as HTMLElement
      if (span.textContent !== label) span.textContent = label
    }
  }
  drawRadar(blips: Blip[], x: number, z: number, heading: number, t: number) {
    const g = this.g,
      R = 138,
      reach = 300,
      cs = Math.cos(heading),
      sn = Math.sin(heading)
    g.clearRect(0, 0, 276, 276)
    g.save()
    g.translate(R, R)
    g.beginPath()
    g.arc(0, 0, R - 3, 0, 7)
    g.fillStyle = 'rgba(5,22,32,.66)'
    g.fill()
    g.strokeStyle = 'rgba(180,225,232,.55)'
    g.lineWidth = 3
    g.stroke()
    g.lineWidth = 1.5
    g.strokeStyle = 'rgba(180,225,232,.2)'
    for (const r of [0.33, 0.66]) {
      g.beginPath()
      g.arc(0, 0, r * R, 0, 7)
      g.stroke()
    }
    g.rotate(t * 1.6)
    const s = g.createConicGradient ? g.createConicGradient(0, 0, 0) : null
    if (s) {
      s.addColorStop(0, 'rgba(65,211,200,0)')
      s.addColorStop(0.8, 'rgba(65,211,200,0)')
      s.addColorStop(1, 'rgba(65,211,200,.38)')
      g.fillStyle = s
      g.beginPath()
      g.arc(0, 0, R - 5, 0, 7)
      g.fill()
    }
    g.rotate(-t * 1.6)
    for (const b of blips) {
      const dx = b.x - x,
        dz = b.z - z
      let rx = dx * cs + dz * sn,
        ry = -dx * sn + dz * cs
      const d = Math.hypot(rx, ry),
        k = Math.min(1, reach / Math.max(1, d)) * ((R - 14) / reach)
      rx *= k
      ry *= k
      g.fillStyle = b.color
      g.beginPath()
      g.arc(rx, ry, b.size, 0, 7)
      g.fill()
    }
    g.fillStyle = '#fff'
    g.beginPath()
    g.moveTo(0, -14)
    g.lineTo(9, 11)
    g.lineTo(0, 6)
    g.lineTo(-9, 11)
    g.fill()
    g.restore()
  }
}
