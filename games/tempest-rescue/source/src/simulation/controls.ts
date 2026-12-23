import { touchControls } from './touch.ts'
import { clamp } from './math.ts'
import type { Chase } from './camera.ts'
import type { Helm } from './vessel.ts'

type Pointer = { x: number; y: number }
const known = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyJ', 'KeyK', 'KeyR'])

/** Keys, mouse, fingers and gamepad, all turned into: helm, fire, boost and looking around. */
export class Controls {
  readonly helm: Helm = { thrust: 0, turn: 0 }
  private readonly keys = new Set<string>()
  private readonly fingers = new Map<number, Pointer>()
  readonly touch?: ReturnType<typeof touchControls>
  private readonly pads = { fire: false, boost: false }
  private pad = { fire: false, boost: false, x: 0, y: 0, start: false, a: false }
  active = false
  onPause: () => void = () => {}
  onHide: () => void = () => {}
  private lastCursor = 0

  constructor(canvas: HTMLCanvasElement, camera: Chase, unlock: () => void) {
    const wake = () => {
      canvas.classList.remove('idle')
      clearTimeout(this.lastCursor)
      this.lastCursor = window.setTimeout(() => canvas.classList.add('idle'), 2000)
    }
    if (matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).get('controls') === 'touch') {
      this.touch = touchControls(camera, unlock, wake)
      for (const id of ['fire', 'boost'] as const) {
        const b = document.getElementById(id)!
        const set = (on: boolean) => {
          this.pads[id] = on
          b.classList.toggle('live', on)
        }
        b.addEventListener('pointerdown', (e) => {
          e.preventDefault()
          b.setPointerCapture(e.pointerId)
          unlock()
          set(true)
        })
        for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => set(false))
        b.addEventListener('contextmenu', (e) => e.preventDefault())
      }
    }
    document.addEventListener('visibilitychange', () => {
      this.clear()
      if (document.hidden) this.onHide()
    })
    window.addEventListener('blur', () => this.clear())
    window.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      unlock()
      if (event.code === 'Escape' || event.code === 'KeyP') {
        if (!event.repeat) this.onPause()
        return
      }
      if (!this.active || !known.has(event.code)) return
      event.preventDefault()
      this.keys.add(event.code)
      if (event.code === 'KeyR') camera.reset()
    })
    window.addEventListener('keyup', (event) => this.keys.delete(event.code))
    canvas.addEventListener('pointerdown', (e) => {
      wake()
      unlock()
      canvas.setPointerCapture(e.pointerId)
      this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    })
    canvas.addEventListener('pointermove', (e) => {
      wake()
      const p = this.fingers.get(e.pointerId)
      if (!p) return
      const x = e.clientX,
        y = e.clientY
      if (this.fingers.size === 2) {
        for (const [id, b] of this.fingers)
          if (id !== e.pointerId) {
            const old = Math.max(1, Math.hypot(b.x - p.x, b.y - p.y))
            const dist = Math.max(1, Math.hypot(b.x - x, b.y - y))
            camera.zoom(Math.log(old / dist))
            this.touch?.sync()
          }
      } else camera.pan(x - p.x, y - p.y)
      p.x = x
      p.y = y
    })
    const release = (e: PointerEvent) => this.fingers.delete(e.pointerId)
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) canvas.addEventListener(n, release)
    canvas.addEventListener('contextmenu', (e) => e.preventDefault())
    canvas.addEventListener(
      'wheel',
      (e) => {
        wake()
        camera.zoom(e.deltaY * (e.deltaMode === 1 ? 0.037 : 0.00125))
        this.touch?.sync()
        e.preventDefault()
      },
      { passive: false },
    )
    wake()
  }

  clear() {
    this.keys.clear()
    this.fingers.clear()
    this.touch?.clear()
    this.pads.fire = this.pads.boost = false
    for (const id of ['fire', 'boost']) document.getElementById(id)?.classList.remove('live')
  }

  private readPad() {
    const g = navigator.getGamepads?.().find((q) => q && q.connected)
    const p = this.pad
    p.fire = p.boost = false
    p.x = p.y = 0
    if (!g) return
    const dead = (v: number) => (Math.abs(v) < 0.14 ? 0 : v),
      on = (i: number) => Boolean(g.buttons[i]?.pressed)
    p.x = dead(g.axes[0] ?? 0) + Number(on(15)) - Number(on(14))
    p.y = -dead(g.axes[1] ?? 0) + Number(on(12)) - Number(on(13)) + (g.buttons[7]?.value ?? 0) - (g.buttons[6]?.value ?? 0)
    p.fire = on(0) || on(5)
    p.boost = on(2) || on(4) || on(1)
    const start = on(9)
    if (start && !p.start) this.onPause()
    p.start = start
    const a = on(0)
    if (a && !p.a && !this.active) (document.activeElement as HTMLElement | null)?.click?.()
    p.a = a
  }

  sample() {
    this.readPad()
    const held = (key: string, arrow: string) => Number(this.keys.has(key) || this.keys.has(arrow))
    const t = this.touch?.helm
    this.helm.thrust = this.active ? clamp(held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') + (t?.thrust ?? 0) + this.pad.y, -1, 1) : 0
    this.helm.turn = this.active ? clamp(held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + (t?.turn ?? 0) + this.pad.x, -1, 1) : 0
    return this.helm
  }
  get fire() {
    return this.active && (this.keys.has('Space') || this.keys.has('KeyJ') || this.pads.fire || this.pad.fire)
  }
  get boost() {
    return this.active && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.keys.has('KeyK') || this.pads.boost || this.pad.boost)
  }
}
