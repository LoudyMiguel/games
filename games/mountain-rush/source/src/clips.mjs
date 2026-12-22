import { closeWebM } from './webm.mjs'
import { min, max, round, floor } from './core.mjs'

const el = (id) => document.getElementById(id)
const stamp = (ms) =>
  String(floor(ms / 60000)).padStart(2, '0') + ':' + String(floor(ms / 1000) % 60).padStart(2, '0')
const filename = (title, t, ext) =>
  title + ' ' + new Date(t).toISOString().replace('T', ' ').replace(/:/g, '-').slice(0, 19) + '.' + ext

export function recordingSize(w, h, mobile) {
  const scale = min(1, (mobile ? 1280 : 1920) / max(w, h), (mobile ? 720 : 1080) / min(w, h))
  // Multiples of two keep both luma and chroma planes fully aligned.
  return [max(2, round((w * scale) / 2) * 2), max(2, round((h * scale) / 2) * 2)]
}

function encoder(stream, phone) {
  const audio = stream.getAudioTracks().length > 0
  const formats = [
    'video/mp4;codecs=avc1.42E028' + (audio ? ',mp4a.40.2' : ''),
    'video/mp4',
    'video/webm;codecs=vp8' + (audio ? ',opus' : ''),
    'video/webm',
    '',
  ]
  for (const mimeType of formats)
    try {
      if (mimeType && MediaRecorder.isTypeSupported && !MediaRecorder.isTypeSupported(mimeType)) continue
      return new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        videoBitsPerSecond: phone ? 4900000 : 11500000,
        audioBitsPerSecond: 160000,
      })
    } catch {}
  throw Error('No supported video encoder')
}

// Record the clean, composited game frame. The source can resize partway
// through a race. Keep one even-sized landscape capture surface for the
// whole clip and letterbox changes in aspect without stretching the car.
export class Clips {
  constructor(g) {
    this.g = g
    this.active = null
    this.clips = []
    this.open = false
    this.surface = el('world')
    this.video = el('playback')
    this.enabled = !!(window.MediaRecorder && this.surface.captureStream)
    this.refresh()
  }
  refresh() {
    const l = (k) => this.g.ui.l(k),
      a = this.active
    document.querySelectorAll('[data-a="record"]').forEach((b) => {
      const text = l(a ? 'stopRec' : 'startRec')
      b.setAttribute('aria-label', text)
      b.setAttribute('aria-pressed', String(!!a))
      b.title = text + ' [O]'
      b.classList.toggle('live', !!a)
      b.disabled = !!a?.ending
      b.hidden = !this.enabled
      const t = b.querySelector('time')
      if (t) t.textContent = a ? stamp(a.elapsed) : l('rec')
      const label = b.querySelector('span')
      if (label) label.textContent = text
    })
    document.querySelectorAll('[data-a="library"]').forEach((b) => {
      b.hidden = !!a || !this.clips.length
      b.setAttribute('aria-label', l('clips'))
      b.title = l('clips')
    })
  }
  toggle() {
    if (this.active) this.stop()
    else this.start()
  }
  start() {
    if (this.active || this.open) return
    const g = this.g
    if (!this.enabled) {
      g.ui.notice(g.ui.l('noRecord'))
      return
    }
    const [w, h] = recordingSize(this.surface.width, this.surface.height, g.touch)
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const a = {
      canvas,
      w,
      h,
      elapsed: 0,
      then: performance.now(),
      last: -Infinity,
      parts: [],
      date: Date.now(),
    }
    try {
      a.ctx = canvas.getContext('2d', { alpha: false })
      if (!a.ctx) throw Error('No drawing context')
      a.stream = canvas.captureStream(30)
      // Tap the game limiter only. Recording does not request a microphone,
      // camera, system audio or access to any other app.
      if (g.audio.ready && g.audio.ctx.createMediaStreamDestination) {
        a.mix = g.audio.ctx.createMediaStreamDestination()
        g.audio.output.connect(a.mix)
        for (const track of a.mix.stream.getAudioTracks()) a.stream.addTrack(track)
      }
      const rec = (a.rec = encoder(a.stream, g.touch))
      rec.ondataavailable = (e) => {
        if (e.data.size) a.parts.push(e.data)
      }
      rec.onstop = () => this.finish(a)
      rec.onerror = () => {
        a.failed = true
        this.stop()
      }
      this.active = a
      rec.start(1000)
      this.refresh()
      if (g.movie) {
        g.movie.hide = false
        g.movieActive = performance.now()
      }
    } catch {
      this.clean(a)
      this.active = null
      this.refresh()
      g.ui.notice(g.ui.l('noRecord'), 4000)
    }
  }
  clean(a) {
    if (a.mix)
      try {
        this.g.audio.output.disconnect(a.mix)
      } catch {}
    a.stream?.getTracks().forEach((track) => track.stop())
    a.canvas.width = a.canvas.height = 1
  }
  sync() {
    const a = this.active
    if (!a || a.ending) return
    const g = this.g,
      now = performance.now()
    const held = !!(document.hidden || g.panel || g.state === 'photo' || (g.movie && !g.movie.playing))
    try {
      if (held && a.rec.state === 'recording') a.rec.pause()
      if (!held && a.rec.state === 'paused') {
        a.rec.resume()
        a.then = now
      }
    } catch {
      this.stop()
    }
    if (!held) {
      const before = floor(a.elapsed / 1000)
      a.elapsed += now - a.then
      if (floor(a.elapsed / 1000) !== before) this.refresh()
    }
    a.then = now
  }
  frame() {
    const a = this.active
    if (!a || a.ending || a.rec.state !== 'recording') return
    const now = performance.now()
    if (now - a.last < 31.5) return
    // Advance by an entire interval even if the display is running at
    // 90 or 120 Hz. Do not encode a burst of duplicate catch-up frames.
    a.last = max(now - 5, a.last + 1000 / 30)
    const { w, h, ctx } = a,
      s = this.surface
    if (!s.width || !s.height) return
    const factor = min(w / s.width, h / s.height)
    const x = round((w - s.width * factor) * 0.5),
      y = round((h - s.height * factor) * 0.5)
    if (x || y) {
      ctx.fillStyle = '#010507'
      ctx.fillRect(0, 0, w, h)
    }
    ctx.drawImage(s, x, y, w - 2 * x, h - 2 * y)
  }
  stop(show = true) {
    const a = this.active
    if (!a || a.ending) return
    a.ending = true
    a.show = show
    this.refresh()
    if (a.rec.state !== 'inactive') a.rec.stop()
  }
  async finish(a) {
    if (this.active !== a) return
    a.ending = true
    this.clean(a)
    if (a.parts.length) {
      const mime = (a.parts[0].type || a.rec.mimeType || 'video/webm').split(';')[0]
      const name = filename(this.g.ui.l('gameTitle'), a.date, mime.includes('mp4') ? 'mp4' : 'webm')
      const parts = mime.includes('webm')
        ? [await closeWebM(new Blob(a.parts, { type: mime }), a.elapsed)]
        : a.parts
      const file = new File(parts, name, { type: mime, lastModified: a.date })
      this.active = null
      const clip = {
        file,
        url: URL.createObjectURL(file),
        w: a.w,
        h: a.h,
        elapsed: a.elapsed,
        failed: a.failed,
      }
      this.clips.push(clip)
      if (this.g.panel === 'pause' || this.g.panel === 'result') this.g.ui.dialog()
      if (a.show !== false) this.review()
    } else {
      this.active = null
      this.g.ui.notice(this.g.ui.l('noClip'), 3800)
    }
    this.refresh()
  }
  review(index = this.clips.length - 1) {
    if (!this.clips.length || this.active) return
    const g = this.g
    if (!this.open) {
      this.returnFocus = document.activeElement
      g.pause()
      if (g.movie) {
        g.movie.playing = false
        g.movieActive = performance.now()
      }
      g.keys.clear()
      g.clearTouch()
      this.open = true
      el('shell').inert = true
      el('clips').hidden = false
      if (g.audio.monitor) g.audio.monitor.gain.value = 0
    }
    this.index = (index + this.clips.length) % this.clips.length
    let c = this.clips[this.index]
    this.video.pause()
    this.video.src = c.url
    this.video.load()
    const position = this.index + 1 + ' / ' + this.clips.length
    el('clipTitle').textContent =
      g.ui.l('clips') + '   ' + (g.s.ar ? '\u2066' + position + '\u2069' : position)
    el('clipDetails').textContent =
      stamp(c.elapsed) +
      '    ·    ' +
      c.w +
      ' × ' +
      c.h +
      '    ·    ' +
      (c.file.size / 1048576).toFixed(1) +
      ' ' +
      g.ui.l('mb')
    el('clipTip').textContent = g.ui.l(c.failed ? 'partialClip' : 'clipTip')
    el('clipPrev').hidden = el('clipNext').hidden = this.clips.length < 2
    let share = false
    try {
      share = !!(navigator.share && navigator.canShare?.({ files: [c.file] }))
    } catch {}
    el('shareClip').hidden = !share
    el('saveClip').focus({ preventScroll: true })
  }
  close() {
    if (!this.open) return
    this.video.pause()
    this.video.removeAttribute('src')
    this.video.load()
    el('clips').hidden = true
    el('shell').inert = false
    this.open = false
    if (this.g.audio.monitor) this.g.audio.monitor.gain.value = 1
    this.g.last = performance.now()
    this.g.keys.clear()
    this.returnFocus?.focus?.({ preventScroll: true })
  }
  action(k) {
    const c = this.clips[this.index]
    if (!c) return
    if (k === 'closeClip') this.close()
    if (k === 'older' || k === 'newer') this.review(this.index + (k === 'older' ? -1 : 1))
    if (k === 'saveClip') {
      const link = document.createElement('a')
      link.download = c.file.name
      link.href = c.url
      document.body.append(link)
      link.click()
      link.remove()
    }
    if (k === 'shareClip') {
      this.video.pause()
      navigator.share({ files: [c.file], title: this.g.ui.l('gameTitle') }).catch((e) => {
        if (e.name !== 'AbortError') el('clipTip').textContent = this.g.ui.l('useSave')
      })
    }
  }
}
