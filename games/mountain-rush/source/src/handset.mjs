// iPadOS Safari can use the same desktop UA as macOS, even with a trackpad.
// Keep the pads independent of pointer precision and available viewport width.
export function isIPad({ ua = '', platform = '', touches = 0 }) {
  if (/iPad/i.test(ua) || /^iPad/i.test(platform)) return true
  if (/iPhone|iPod|Windows NT|Android|CrOS/i.test(ua)) return false
  return (platform === 'MacIntel' || /Macintosh/i.test(ua)) && touches > 0
}
// Do not switch the driving layout in response to an individual tap.
export function isHandset({
  ua = '',
  mobile = false,
  coarse = false,
  touches = 0,
  shortSide = Infinity,
  platform = '',
}) {
  if (isIPad({ ua, platform, touches })) return true
  if (/Tablet|Kindle|Silk\//i.test(ua)) return false
  if (/iPhone|iPod|Windows Phone|IEMobile|Android.+Mobile/i.test(ua)) return true
  if (/Windows NT|Macintosh|CrOS|X11|Android/i.test(ua)) return false
  if (mobile && shortSide <= 620) return true
  return coarse && touches > 0 && shortSide <= 540
}
export function layout(width, height, phone) {
  const rotated = phone && width < height
  return { rotated, w: rotated ? height : width, h: rotated ? width : height }
}
export function localPoint(view, x, y) {
  return view.rotated ? { x: y, y: view.h - x } : { x, y }
}
export class Display {
  constructor() {
    const nav = navigator
    const device = {
      ua: nav.userAgent,
      platform: nav.platform,
      touches: nav.maxTouchPoints,
      mobile: nav.userAgentData?.mobile,
      coarse: matchMedia('(pointer:coarse)').matches,
      shortSide: Math.min(screen.width, screen.height),
    }
    this.phone = isHandset(device)
    this.stage = document.getElementById('stage')
    this.stage.toggleAttribute('data-ipad', isIPad(device))
    this.stage.classList.toggle('handset', this.phone)
    this.update()
  }
  update() {
    const { w, h, rotated } = layout(innerWidth, innerHeight, this.phone)
    const changed = this.w !== w || this.h !== h || this.rotated !== rotated
    if (changed) {
      this.w = w
      this.h = h
      this.rotated = rotated
      this.stage.style.width = w + 'px'
      this.stage.style.height = h + 'px'
      this.stage.classList.toggle('turned', rotated)
    }
    return changed
  }
  event(e) {
    if (!this.rotated) return e
    const { x, y } = localPoint(this, e.clientX, e.clientY)
    return { pointerId: e.pointerId, clientX: x, clientY: y }
  }
  async fullscreen() {
    // The CSS quarter turn also works when native orientation or fullscreen
    // is unavailable, so a rejected request never blocks the start.
    try {
      const root = document.documentElement
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' })
        else if (root.webkitRequestFullscreen) await root.webkitRequestFullscreen()
      }
      if (this.phone && (document.fullscreenElement || document.webkitFullscreenElement))
        await screen.orientation?.lock?.('landscape')
    } catch {}
  }
  toggle() {
    try {
      if (document.fullscreenElement) document.exitFullscreen()?.catch(() => {})
      else if (document.webkitFullscreenElement) document.webkitExitFullscreen?.()
      else this.fullscreen()
    } catch {}
  }
}
// Pointer capture keeps a thumb held while it crosses the gap between
// pads. Hit testing stays in screen coordinates, including when rotated.
export class ThumbPads {
  constructor(game) {
    this.game = game
    this.keys = game.touches
    this.pads = document.getElementById('touch')
    this.pads.hidden = !game.touch
    document.getElementById('hud').classList.toggle('touch', game.touch)
    this.banks = new Map()
    this.buttons = Array.from(this.pads.querySelectorAll('button[data-key]'))
    this.pads.addEventListener('contextmenu', (e) => e.preventDefault())
    this.pads.addEventListener('lostpointercapture', (e) => this.release(e.pointerId))
    this.auto(false)
  }
  auto(on) {
    this.autoGas = this.game.touch && on
    const b = document.getElementById('autoGas')
    b.setAttribute('aria-pressed', String(this.autoGas))
  }
  assign(id, b) {
    const previous = this.keys.get(id)
    if (b) this.keys.set(id, b.dataset.key)
    else this.keys.delete(id)
    if (previous !== b?.dataset.key) {
      for (const el of this.buttons)
        el.classList.toggle('active', [...this.keys.values()].includes(el.dataset.key))
    }
  }
  down(e, b) {
    if (!this.game.touch || this.game.panel || !['count', 'run'].includes(this.game.state)) return
    e.preventDefault()
    this.banks.set(e.pointerId, b.closest('.drivekeys'))
    this.assign(e.pointerId, b)
    try {
      b.setPointerCapture(e.pointerId)
    } catch {}
  }
  move(e) {
    if (!this.banks.has(e.pointerId)) return
    const bank = this.banks.get(e.pointerId)
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('button[data-key]')
    if (target && target.closest('.drivekeys') === bank) {
      this.assign(e.pointerId, target)
    } else if (bank) {
      const r = bank.getBoundingClientRect(),
        x = e.clientX,
        y = e.clientY
      if (x < r.left - 20 || x > r.right + 20 || y < r.top - 20 || y > r.bottom + 20)
        this.assign(e.pointerId, null)
    }
  }
  release(id) {
    this.banks.delete(id)
    this.assign(id, null)
  }
  clear() {
    this.banks.clear()
    this.keys.clear()
    this.buttons.forEach((b) => b.classList.remove('active'))
  }
}
