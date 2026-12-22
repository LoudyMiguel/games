import * as T from 'three'
import {
  V,
  C,
  PI,
  TAU,
  rad,
  clamp,
  mix,
  smooth,
  damp,
  wrap,
  abs,
  sin,
  cos,
  exp,
  min,
  max,
  floor,
  round,
  group,
} from './core.mjs'
import { length, HW, road, marks, at, START, END, DIST, route, progress } from './track.mjs'
import { Pipeline, Atmosphere, U, skies, beams } from './light.mjs'
import { alignLights } from './lamplight.mjs'
import { BounceField } from './bounce.mjs'
import { loadSurfaces } from './materials.mjs'
import { land, forest } from './land.mjs'
import { paddocks } from './paddock.mjs'
import { highway, circuit } from './highway.mjs'
import { towns } from './towns.mjs'
import { Car, Reflection, paints } from './auto.mjs'
import { Race, Trace, inputs, timeStr, GRID, speedKmh } from './race.mjs'
import { AudioRack, loadSound } from './sound.mjs'
import { listenForAudio } from './audio-entry.mjs'
import { Film, demo, Cinema } from './cinema.mjs'
import { Photograph } from './photo.mjs'
import { Cockpit } from './cabin.mjs'
import { wheelMount } from './mount.mjs'
import { Shower } from './shower.mjs'
import { Effects } from './effects.mjs'
import { CompactScene } from './compact.mjs'
import { Scenery } from './scenery.mjs'
import { Garage } from './garage.mjs'
import { Clips } from './clips.mjs'
import { Display, ThumbPads } from './handset.mjs'
import { UI, $, storeGet, storeSet, optCounts, settings } from './ui.mjs'

const refresh = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 1)))
const forward = (a) => V(sin(a), 0, -cos(a))
const showcase = 6027
const pace = 1 / 120
class Game {
  constructor() {
    this.s = settings()
    this.state = 'loading'
    this.panel = ''
    this.audio = new AudioRack(listenForAudio())
    this.syncAudio()
    this.keys = new Set()
    this.touches = new Map()
    this.input = inputs()
    this.gamepad = false
    this.padKeys = []
    this.time = 0
    this.shake = 0
    this.zoom = 0
    this.throttleFov = 0
    this.clock = 0
    this.buffer = 0
    this.display = new Display()
    this.touch = this.display.phone
    this.scale = 1
    this.perfAge = 0
    this.frames = 0
    this.lite = false
    this.ui = new UI(this)
    this.busy = false
  }
  async init() {
    let s = this.s
    await Promise.all([
      loadSound(),
      loadSurfaces(this.touch),
      document.fonts.load('italic 800 52px Barlow'),
      document.fonts.load('700 50px Barlow'),
      document.fonts.load('700 52px Cairo', 'فيفاء'),
      document.fonts.load('600 45px Outfit'),
    ])
    await this.load(8)
    let renderer = (this.renderer = new T.WebGLRenderer({
      canvas: $('world'),
      powerPreference: 'high-performance',
      alpha: false,
      antialias: false,
    }))
    let scene = (this.scene = new T.Scene())
    let cam = (this.cam = new T.PerspectiveCamera(60, this.display.w / this.display.h, 0.165, 6450))
    cam.layers.enable(1)
    this.atm = new Atmosphere(scene, renderer)
    if (this.touch) this.atm.sun.shadow.mapSize.set(1536, 1536)
    this.pipe = new Pipeline(renderer)
    this.size()
    await this.load(17)
    const world = new Scenery()
    scene.add(world)
    land(world, undefined, this.touch)
    await this.load(35)
    this.track = highway(world)
    this.circuit = circuit(world, this.ui)
    paddocks(world)
    await this.load(52)
    towns(world)
    this.forest = forest(world)
    world.seal(scene, this.atm.sun)
    await this.load(72)
    this.compact = this.touch ? new CompactScene(scene, true, world) : null
    this.fx = new Effects(scene)
    this.shower = new Shower(scene, U)
    this.cars = Array.from(
      { length: 6 },
      (_, i) => new Car(scene, [s.paint, 1, 4, 2, 3, 5][i], i === 0, false, i)
    )
    this.car = this.cars[0]
    this.car.stripes.visible = !!s.stripe
    this.ghostCar = new Car(scene, 2, false, true)
    this.configure()
    this.cabin = new Cockpit(scene, this.car, renderer)
    this.ref = new Reflection(renderer, scene)
    this.bounce = new BounceField(renderer, U, this.lite || this.touch)
    this.clips = new Clips(this)
    this.inputs()
    await this.load(84)
    this.menu()
    this.changeLight()
    this.prepareMotion()
    this.draw(0)
    await this.load(100)
    this.audio.start()
    $('load').style.opacity = 0
    $('load').style.pointerEvents = 'none'
    setTimeout(() => ($('load').hidden = true), 540)
    this.last = performance.now()
    this.frame(this.last)
  }
  prepareMotion() {
    // Warm the rolling wheels, impacts and boost before they first
    // appear, in the same linear target used by a live race.
    const stage = new T.Scene(),
      r = this.renderer,
      previous = r.getRenderTarget()
    for (const mesh of [this.car.wheels[0].swept, this.fx.sparks[0], this.car.jets]) {
      const sample = mesh.isInstancedMesh
        ? new T.InstancedMesh(mesh.geometry, mesh.material, 1)
        : new T.Mesh(mesh.geometry, mesh.material)
      stage.add(sample)
    }
    try {
      r.setRenderTarget(this.pipe.targets[0])
      r.compile(stage, this.cam, this.scene)
    } finally {
      r.setRenderTarget(previous)
    }
  }
  async load(progress) {
    document.querySelector('.loader em').style.width = 60 + progress * 0.4 + '%'
    if (progress === 52)
      $('loading').textContent = this.s.ar ? 'إنشاء طريق السباق' : 'Shaping the switchbacks'
    if (progress === 84) $('loading').textContent = this.s.ar ? 'تجهيز السيارة' : 'Preparing your car'
    await refresh()
  }
  syncAudio() {
    const audio = this.audio
    audio.volume = (this.s.volume + 1) * 0.2
    audio.entry.muted = audio.muted = !this.s.audio
  }
  size() {
    let w = this.display.w,
      h = this.display.h,
      a = w / h,
      q = this.s.quality
    this.cam.aspect = a
    this.cam.clearViewOffset()
    let mobile = this.touch || a < 1.1
    this.portable = this.touch && q <= 1
    let maxPixels = [
      this.portable ? 9.6e5 : mobile ? 1.35e6 : 3.78e6,
      this.portable ? 6.24e5 : 1.08e6,
      mobile ? 1.86e6 : 4.25e6,
      mobile ? 3.15e6 : 8.35e6,
    ][q]
    let ratio = min(devicePixelRatio, Math.sqrt(maxPixels / (w * h))) * (q === 0 ? this.scale : 1)
    this.lite = this.portable || q === 1 || (q === 0 && this.scale < 0.78)
    this.pipe.size(round(w * ratio), round(h * ratio), this.lite ? 0 : q === 3 ? 4 : 2)
  }
  changeLight(weather = this.s.weather) {
    let state = this.state,
      p = state === 'menu' ? at(showcase, 0, 1.38) : this.car.g.position.clone().add(V(0, 1.41, 0))
    let actors = [...this.cars, this.ghostCar],
      visible = actors.map((c) => c.g.visible)
    actors.forEach((c) => (c.g.visible = false))
    this.atm.set(weather)
    this.atm.follow({ position: p }, this.time, p)
    this.compact?.reset()
    this.forest.reset()
    this.bounce.capture(this.scene)
    this.bounce.bake(this.atm)
    this.track.update(p, this.lite)
    this.forest.update(p, this.lite, this.portable)
    this.compact?.update(p, this.portable)
    alignLights(U, this.car.g)
    this.ref.update(p)
    actors.forEach((c, i) => (c.g.visible = visible[i]))
  }
  configure() {
    const { model, kit, rims } = this.s
    this.car.kit = kit
    this.car.choose(model, (model + rims) % 3)
    this.car.livery(kit)
    this.ghostCar.choose(model)
    this.cabin?.select(this.car)
    // One of each silhouette per row on the starting grid.
    this.cars[1].choose((model + 1) % 3)
    this.cars[2].choose((model + 2) % 3)
    if (this.state === 'garage' || this.state === 'menu') this.car.pose(road(showcase))
  }
  menu() {
    this.garage = null
    this.clips?.stop()
    this.clearTouch()
    this.pads.auto(false)
    this.state = 'menu'
    this.panel = ''
    this.race = null
    this.ghost = null
    this.film = null
    this.cam.clearViewOffset()
    this.car.g.visible = true
    this.car.pose(road(showcase))
    this.cars.slice(1).forEach((car) => (car.g.visible = false))
    this.ghostCar.g.visible = false
    this.fx.reset()
    this.shake = 0
    this.zoom = 0
    this.ui.select = -1
    this.ui.home()
    this.ui.state()
    this.circuit(this.s.mode % 2 === 1 ? -1 : 1)
  }
  start() {
    let s = this.s
    this.garage = null
    this.clearTouch()
    this.panel = ''
    this.count = 3.0
    this.state = 'count'
    $('hud').classList.remove('quiet')
    this.keys.delete('Enter')
    this.keys.delete('Space')
    this.clock = 0
    this.buffer = 0
    this.mountSide = 1
    this.shake = 0
    this.zoom = 0
    this.throttleFov = 0
    this.smoothedYaw = null
    this.cam.clearViewOffset()
    this.fx.reset()
    let dir = s.mode % 2 === 1 ? -1 : 1
    let r = (this.race = new Race(dir, s.mode >= 2, s.level, !!skies[s.weather].rain))
    this.circuit(dir)
    this.film = new Film(r)
    this.recordKey = 'best-' + [s.mode, s.weather, s.level].join('-')
    this.record = storeGet(this.recordKey)
    this.ghost = r.trial && this.record?.data ? new Trace(this.record.data) : null
    this.pb = false
    this.saved = false
    let palette = [1, 4, 2, 3, 5, 0, 6, 7].filter((x) => x !== s.paint)
    for (let i = 0; i < this.cars.length; i++) {
      let a = this.cars[i]
      a.g.visible = i < r.cars.length
      if (i) a.paint.color.set(paints[palette[i - 1]][1])
    }
    this.ui.ready(r)
    this.ui.state()
    this.pose()
    this.position(0)
    this.audio.event('begin')
    this.last = performance.now()
    if (this.gamepad && this.s.audio) {
      setTimeout(() => {
        if (
          this.s.audio &&
          this.audio.ctx?.state === 'suspended' &&
          this.state === 'count' &&
          !document.hidden
        ) {
          this.ui.notice(this.ui.l('tapSound'), 4400)
        }
      }, 470)
    }
  }
  finish() {
    this.clips.stop()
    let r = this.race,
      t = r.you.done
    this.pb = !this.record || this.record.time > t
    if (this.pb) {
      this.record = { time: t, splits: r.splits, data: r.trial ? r.trace.data : undefined }
      this.saved = storeSet(this.recordKey, this.record)
    }
    this.pose()
    this.state = 'result'
    this.panel = 'result'
    this.ui.state()
    this.audio.event('win')
  }
  pose() {
    let r = this.race
    for (let c of r.cars) {
      let a = this.cars[c.id]
      a.g.visible = abs(c.d - r.you.d) < 335
      if (!a.g.visible) continue
      a.pose(
        c.p,
        c.angle,
        c.lean,
        c.nod,
        c.steer,
        c.spin,
        c.brake || this.state === 'count',
        c.boost,
        this.time,
        c.patches,
        c.v
      )
    }
    let ghost = this.ghost?.at(r.clock)
    this.ghostCar.g.visible = false
    if (ghost && abs(r.you.d - ghost.d) < 242) {
      let d = Math.hypot(ghost.d - r.you.d, ghost.x - r.you.x)
      if (d > 2.4) {
        let p = route(ghost.d, ghost.x, r.dir)
        this.ghostCar.g.visible = true
        this.ghostCar.ghostMat.opacity = smooth(2.4, 6.2, d) * 0.24
        this.ghostCar.pose(p, ghost.angle)
      }
    }
  }
  pause() {
    if (this.panel || !['run', 'count'].includes(this.state)) return
    this.panel = 'pause'
    this.keys.clear()
    this.clearTouch()
    this.ui.state()
  }
  openCinema(preview) {
    let dir = this.s.mode % 2 === 1 ? -1 : 1
    let film = preview ? demo(dir, !!skies[this.s.weather].rain) : this.film
    if (!film || film.last < 0.1) return
    let m = (this.movie = new Cinema(film, preview))
    this.movieActive = performance.now()
    m.restore = {
      state: this.state,
      panel: this.panel,
      race: this.race,
      ghost: this.ghost,
      shake: this.shake,
      zoom: this.zoom,
      throttleFov: this.throttleFov,
    }
    this.state = 'cinema'
    this.panel = ''
    this.ghost = null
    this.shake = 0
    this.zoom = 0
    this.throttleFov = 0
    this.race = m.scene
    this.mountSide = 1
    this.smoothedYaw = null
    this.fx.reset()
    if (!preview && m.restore.panel === 'pause') m.seek(max(0, m.duration - 16))
    let pal = [1, 4, 2, 3, 5, 6, 7, 0].filter((i) => i !== this.s.paint)
    if (preview) this.cars.slice(1).forEach((c, i) => c.paint.color.set(paints[pal[i]][1]))
    this.pose()
    this.ui.movie()
    this.ui.state()
    this.last = performance.now()
  }
  closeCinema() {
    this.clips.stop()
    let m = this.movie
    this.movie = null
    this.fx.reset()
    Object.assign(this, m.restore)
    if (this.state === 'menu') this.menu()
    else {
      this.pose()
      this.ui.state()
    }
    this.movieActive = 0
    this.last = performance.now()
  }
  back() {
    if (this.state === 'garage') {
      this.menu()
      return
    }
    if (this.state === 'cinema') {
      this.closeCinema()
      return
    }
    if (this.state === 'photo') {
      this.photo.restore()
      this.state = this.photo.prev
      this.panel = this.photo.panel
      if (this.photo.film) {
        this.movie = this.photo.film
        this.movieActive = performance.now()
        this.last = performance.now()
      }
      this.photo = null
      this.car.g.visible = true
    } else if (this.panel === 'result') {
      this.menu()
      return
    } else if (this.panel === 'credits') this.panel = 'guide'
    else if (this.panel === 'pause') this.panel = ''
    else if (this.panel) this.panel = this.state === 'menu' ? '' : 'pause'
    else if (this.state !== 'menu') {
      this.pause()
      return
    }
    this.ui.select = -1
    this.ui.state()
  }
  photoMode() {
    this.photo = new Photograph(this)
    if (this.movie) {
      this.photo.film = this.movie
      this.photo.mode = 3
      this.photo.refresh()
      this.movie = null
    }
    this.state = 'photo'
    this.panel = ''
    this.car.g.visible = true
    this.ui.state()
  }
  savePhoto() {
    const high = this.photo?.highRes
    const canvas = $('world')
    try {
      if (high) {
        let landscape = this.display.w >= this.display.h
        const factor = min(
          (landscape ? 3840 : 2160) / this.display.w,
          (landscape ? 2160 : 3840) / this.display.h
        )
        this.pipe.size(round(this.display.w * factor), round(this.display.h * factor), 2)
      }
      this.draw(0)
      let name = this.ui.l('gameTitle') + ' – ' + Date.now() + '.png'
      canvas.toBlob((blob) => {
        if (!blob) return
        let link = document.createElement('a')
        link.download = name
        link.href = URL.createObjectURL(blob)
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 12500)
      }, 'image/png')
    } finally {
      if (high) {
        this.size()
        this.draw(0)
        this.last = performance.now()
      }
    }
  }
  action(a, n = 1, id = '') {
    if (this.state === 'loading') return
    if (this.clips?.open) {
      this.clips.action(a)
      return
    }
    let s = this.s
    this.audio.start()
    if (a === 'record') {
      this.clips.toggle()
      return
    }
    if (a === 'library') {
      this.clips.review()
      return
    }
    if (a !== 'audio') this.audio.tick()
    if (a === 'next' || a === 'prev') {
      this.change('mode', a === 'prev' ? -1 : 1)
    } else if (a === 'garage' && this.state === 'menu') {
      this.garage = new Garage(this)
      this.state = 'garage'
      this.ui.select = -1
      this.ui.state()
    } else if (a === 'rotate' && this.garage) this.garage.rotate()
    else if (a === 'angle' && this.garage) this.garage.cue(n)
    else if (a === 'bars') this.change('stripe', 1)
    else if (a === 'carBack' || a === 'carNext') this.change('model', a === 'carBack' ? -1 : 1)
    else if (a === 'conditions') this.change('weather', 1)
    else if (a === 'paint') this.change('paint', n - s.paint)
    else if (a === 'lang') this.change('ar', 1)
    else if (a === 'audio') this.change('audio', 1)
    else if (a === 'option') this.change(id, n)
    else if (a === 'full') this.display.toggle()
    else if (a === 'play' || a === 'restart') {
      if (this.touch && a === 'play') this.display.fullscreen()
      this.start()
    } else if (a === 'autoGas') this.pads.auto(!this.pads.autoGas)
    else if (a === 'wipe' && this.state === 'run' && this.s.view === 5) this.fx.glass.startSweep()
    else if (a === 'recover' && this.panel === 'pause' && this.state === 'run') {
      this.race.reset()
      this.back()
    } else if (a === 'guide' || a === 'setup' || a === 'credits') {
      this.panel = a
      this.ui.state()
    } else if (a === 'back' || a === 'resume') this.back()
    else if (a === 'pause') this.pause()
    else if (a === 'menu') this.menu()
    else if (a === 'photo') this.photoMode()
    else if (a === 'lens') this.change('view', 1)
    else if (a === 'save') this.savePhoto()
    else if (a === 'picture' && this.photo) this.photo.action(id, n)
    else if (a === 'preview' || a === 'replay') this.openCinema(a === 'preview')
    else if (a === 'toggle' && this.movie) {
      if (this.movie.time >= this.movie.duration) this.movie.seek(0)
      this.movie.playing = !this.movie.playing
    } else if (a === 'filmCam' && this.movie) this.movie.style = (this.movie.style + 1) % 9
  }
  change(k, n) {
    let count = optCounts[k],
      s = this.s
    s[k] = (s[k] + n + count) % count
    if (k === 'ar') {
      s.languageChosen = true
      this.ui.lang()
      this.circuit(s.mode % 2 === 1 ? -1 : 1)
      if (this.race) {
        const selected = this.ui.select
        this.ui.ready(this.race)
        this.ui.select = selected
      }
    }
    if (k === 'model' || k === 'rims') this.configure()
    if (k === 'kit') this.car.livery(s.kit)
    if (k === 'paint') {
      this.car.paint.color.set(paints[s.paint][1])
      this.cabin.select(this.car)
    }
    if (k === 'stripe') this.car.stripes.visible = !!s.stripe
    if (k === 'weather') this.changeLight()
    if (k === 'quality') {
      this.scale = 1
      this.size()
    }
    if (k === 'mode') this.circuit(s.mode % 2 === 1 ? -1 : 1)
    if (k === 'view' && !this.panel) this.ui.notice(this.ui.choice('view'))
    this.syncAudio()
    if (k === 'audio' && s.audio) this.audio.start()
    if (k !== 'ar') this.ui.home()
    storeSet('settings', s)
    if (this.panel === 'setup') this.ui.dialog(true)
  }
  dispatchMenu(key) {
    let ui = this.ui,
      focus = document.activeElement,
      button = focus?.dataset?.a
    if (key === 'Escape') {
      this.back()
      return
    }
    if (key === 'ArrowUp' || key === 'ArrowDown') {
      ui.focus(key === 'ArrowUp' ? -1 : 1)
      return
    }
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      let delta = key === 'ArrowRight' ? 1 : -1
      if (this.panel === 'setup') {
        if (!focus?.dataset?.id) {
          ui.focus(0)
          return
        }
        this.action('option', delta, focus.dataset.id)
      } else if (!this.panel && this.state === 'menu') this.action(delta === 1 ? 'next' : 'prev')
      return
    }
    if (key === 'Enter' || key === 'Space') {
      if (button && !focus.closest('[hidden]') && focus.offsetWidth && document.activeElement === focus)
        focus.click()
      else if (!this.panel && this.state === 'menu') this.action('play')
      else if (
        this.panel === 'pause' ||
        this.panel === 'guide' ||
        this.panel === 'credits' ||
        this.panel === 'setup'
      )
        this.action('back')
      else if (this.panel === 'result') this.action('restart')
    }
  }
  command(code) {
    if (this.state === 'loading') return
    if (this.clips?.open) {
      if (code === 'Escape') this.clips.close()
      else if (code === 'ArrowLeft' || code === 'ArrowRight')
        this.clips.action(code === 'ArrowLeft' ? 'older' : 'newer')
      else if (code === 'Enter' || code === 'Space') {
        const b = document.activeElement
        if (b?.matches('#clips button')) b.click()
        else if (this.clips.video.paused) this.clips.video.play().catch(() => {})
        else this.clips.video.pause()
      }
      return
    }
    if (code === 'KeyO' && (!this.panel || this.clips?.active) && this.state !== 'photo') {
      this.action('record')
      return
    }
    if (code === 'KeyM') {
      this.action('audio')
      return
    }
    if (code === 'KeyF') {
      this.action('full')
      return
    }
    if (code === 'KeyX' && !this.panel && this.state === 'run' && this.s.view === 5 && !this.input.look) {
      this.fx.glass.startSweep()
      return
    }
    if (this.state === 'garage') {
      if (code === 'Escape' || code === 'Backspace' || code === 'KeyV') this.back()
      else if (code === 'ArrowLeft' || code === 'ArrowRight')
        this.change('model', code === 'ArrowLeft' ? -1 : 1)
      else if (code === 'KeyC') this.action('angle')
      else if (code === 'KeyT') this.action('conditions')
      else if (code === 'KeyP') this.action('save')
      else if (code === 'KeyL') this.change('kit', 1)
      else if (code === 'KeyR') this.change('rims', 1)
      else if (code === 'KeyX') this.action('bars')
      else if (code === 'KeyZ') this.action('rotate')
      else if (code === 'Enter' && !document.activeElement?.closest('#garage')) this.action('play')
      else this.dispatchMenu(code)
      return
    }
    if (this.state === 'cinema') {
      this.movieActive = performance.now()
      let m = this.movie
      if (code === 'Escape' || code === 'Backspace') this.back()
      if (code === 'KeyC') this.action('filmCam')
      if (code === 'KeyV') this.photoMode()
      if (code === 'Digit5' || code === 'Digit6') m.style = Number(code.slice(-1))
      if (code === 'KeyH') m.hide = !m.hide
      if (code === 'Enter' || code === 'Space' || code === 'KeyP') this.action('toggle')
      if (code === 'ArrowLeft' || code === 'ArrowRight') m.seek(m.time + (code === 'ArrowLeft' ? -5 : 5))
      return
    }
    if (this.state === 'photo') {
      if (code === 'Escape' || code === 'KeyP') this.back()
      if (code === 'KeyH') $('photoHud').hidden = !$('photoHud').hidden
      if (code === 'Enter') this.savePhoto()
      if (code === 'KeyT') this.photo.action('sky')
      if (code === 'KeyK') this.photo.action('resolution')
      if (code === 'KeyI') this.photo.action('indirect')
      if (code === 'KeyC') this.photo.action('mode')
      if (code === 'KeyB') this.photo.action('lens')
      if (code === 'BracketLeft' || code === 'BracketRight')
        this.photo.action('exp', code === 'BracketRight' ? 1 : -1)
      return
    }
    if (code === 'KeyP' || code === 'Escape') {
      this.back()
      return
    }
    if (this.panel || this.state === 'menu') {
      if (code === 'KeyV' && !this.panel) this.action('garage')
      else if (code === 'KeyH' && !this.panel) this.action('guide')
      else if (code === 'KeyG' && !this.panel) this.action('setup')
      else if (code === 'KeyT' && !this.panel) this.action('conditions')
      else this.dispatchMenu(code)
      return
    }
    if (code === 'KeyC') this.change('view', 1)
    if (/^Digit[1-6]$/.test(code)) this.change('view', Number(code.slice(-1)) - 1 - this.s.view)
    if (code === 'KeyH' && this.state === 'run') $('hud').classList.toggle('quiet')
    if (code === 'KeyV' && this.state === 'run') {
      this.pause()
      this.photoMode()
    }
    if (code === 'KeyR' && this.state === 'run') this.race.reset()
  }
  clearTouch() {
    this.pads?.clear()
  }
  inputs() {
    this.pads = new ThumbPads(this)
    const resize = () => {
      if (this.display.update()) {
        this.clearTouch()
        this.photo?.pointers.clear()
        this.garage?.pointers.clear()
        this.size()
      }
    }
    addEventListener('resize', resize)
    window.visualViewport?.addEventListener('resize', resize)
    screen.orientation?.addEventListener?.('change', () => requestAnimationFrame(resize))
    // The phone may have turned while the level was being prepared.
    resize()
    document.addEventListener('visibilitychange', () => {
      this.clips.sync()
      if (document.hidden) {
        this.keys.clear()
        this.pause()
        this.audio.entry.ctx?.suspend().catch(() => {})
      } else {
        this.audio.start()
        this.last = performance.now()
      }
    })
    addEventListener('blur', () => {
      this.keys.clear()
      this.clearTouch()
      this.pause()
    })
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return
      const code = e.code
      if (code === 'Enter' && e.target.closest?.('#card.credits a')) return
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Enter', 'Escape'].includes(code))
        e.preventDefault()
      if (e.repeat) return
      this.keys.add(code)
      this.audio.start()
      this.command(code)
    })
    addEventListener('keyup', (e) => this.keys.delete(e.code))
    document.addEventListener('click', (e) => {
      let b = e.target.closest('button[data-a]')
      if (!b) return
      let k = b.dataset.a,
        n =
          (k === 'picture' || k === 'paint') && b.dataset.n
            ? Number(b.dataset.n)
            : e.target.closest('.backOpt')
              ? -1
              : 1
      if (!e.detail && b.dataset.id) n = 1
      if (b.matches('.opt')) this.ui.select = this.ui.list().indexOf(b)
      if (b.dataset.tone !== undefined) n = Number(b.dataset.tone)
      if (e.detail) b.blur()
      this.action(k, n, b.dataset.id)
    })
    document.addEventListener('pointerdown', (e) => {
      if (this.clips.open) return
      if (this.movie) {
        this.movieActive = performance.now()
        this.movie.hide = false
      }
      let b = e.target.closest('button[data-key]')
      if (b) {
        this.pads.down(e, b)
      } else if (this.garage && !e.target.closest('button,#carBar,.garageTop')) {
        this.garage.down(this.display.event(e))
        this.display.stage.setPointerCapture?.(e.pointerId)
      } else if (this.state === 'photo' && !e.target.closest('button'))
        this.photo.pointerDown(this.display.event(e))
    })
    const release = (e) => {
      this.pads.release(e.pointerId)
      this.photo?.pointers.delete(e.pointerId)
      this.garage?.pointers.delete(e.pointerId)
    }
    addEventListener('pointerup', release)
    addEventListener('pointercancel', release)
    $('scrub').addEventListener('input', () => {
      if (this.movie) {
        this.movie.seek((this.movie.duration * $('scrub').value) / 1000)
        this.fx.reset()
      }
    })
    addEventListener('pointermove', (e) => {
      this.movieActive = performance.now()
      if (this.clips.open) return
      if (this.garage) this.garage.move(this.display.event(e))
      this.pads.move(e)
      if (this.photo) this.photo.pointerMove(this.display.event(e))
    })
    addEventListener(
      'wheel',
      (e) => {
        if (this.clips.open) return
        if (this.garage) this.garage.magnify(exp(e.deltaY * 0.001))
        if (this.state === 'photo') {
          this.photo.move()
          this.photo.dist = clamp(this.photo.dist + e.deltaY * 0.009, 2.93, 24)
        }
      },
      { passive: true }
    )
    $('world').addEventListener('webglcontextlost', (e) => {
      e.preventDefault()
      this.pause()
      this.ui.notice(this.ui.l('restoring'))
    })
    $('world').addEventListener('webglcontextrestored', () => this.changeLight())
  }
  controls() {
    let k = this.keys
    let held = (code) => k.has(code) || [...this.touches.values()].includes(code)
    let turn = +(held('ArrowRight') || held('KeyD')) - +(held('ArrowLeft') || held('KeyA'))
    let gas = +(held('ArrowUp') || held('KeyW')),
      brake = +(held('ArrowDown') || held('KeyS'))
    let boost = held('ShiftLeft') || held('ShiftRight'),
      drift = held('Space'),
      look = held('KeyQ')
    let pad
    try {
      pad = Array.from(navigator.getGamepads?.() || []).find((p) => p?.connected)
    } catch {}
    this.gamepad = !!pad
    if (pad) {
      let axis = pad.axes[0] || 0,
        btn = (i) => !!pad.buttons[i]?.pressed
      let menu = this.panel || this.state === 'menu' || this.state === 'garage'
      let bindings =
        this.state === 'cinema' || this.state === 'photo'
          ? [
              [0, 'Enter'],
              [1, 'Escape'],
              [3, 'KeyC'],
              [9, 'KeyP'],
            ]
          : menu
            ? [
                [0, 'Enter'],
                [1, 'Escape'],
                [3, 'KeyV'],
                [9, 'Enter'],
                [12, 'ArrowUp'],
                [13, 'ArrowDown'],
                [14, 'ArrowLeft'],
                [15, 'ArrowRight'],
              ]
            : [
                [1, 'KeyR'],
                [3, 'KeyC'],
                [5, 'KeyX'],
                [9, 'KeyP'],
              ]
      for (let [i, code] of bindings) if (btn(i) && !this.padKeys[i]) this.command(code)
      this.padKeys = pad.buttons.map((b) => b.pressed)
      if (abs(axis) > 0.12) turn = Math.sign(axis) * ((abs(axis) - 0.12) / 0.88) ** 1.26
      gas = max(gas, pad.buttons[7]?.value || 0)
      brake = max(brake, pad.buttons[6]?.value || 0)
      boost ||= btn(2)
      drift ||= btn(0)
      look ||= btn(4)
    }
    if (this.touch) {
      if (brake) gas = 0
      else if (
        this.pads.autoGas ||
        [...this.touches.values()].some((k) => k === 'ShiftLeft' || k === 'Space')
      )
        gas = 1
    }
    this.input = { gas, brake, turn, drift, boost, look }
  }
  position(dt) {
    let cam = this.cam,
      g = this.state
    let aspect = this.display.w / this.display.h,
      portrait = aspect <= 1.1
    cam.clearViewOffset()
    this.cabin.g.visible = false
    U.uSeat.value = 0
    if (g === 'garage') this.followAt = this.garage.place(cam, dt)
    else if (g === 'menu' || g === 'result') {
      let menu = g === 'menu',
        p = menu ? road(showcase) : this.race.you.p
      let u = this.time * 0.27
      let yaw = p.yaw + (menu ? 0.674 + 0.064 * sin(u) : -0.675 + 0.082 * sin(u))
      let dist = menu ? 8.02 + 0.145 * cos(u * 0.819) : 7.88
      let h = 1.71 + 0.115 * cos(u * 0.65)
      if (portrait) dist = 6.4
      else if (menu && this.touch) dist = 8.48
      let v = V(p.x, p.y, p.z)
      cam.position.copy(v).addScaledVector(forward(yaw), -dist)
      cam.position.y += h - dist * p.grade * cos(yaw - p.yaw)
      cam.fov = portrait
        ? (2 * Math.atan(3.25 / (dist * aspect))) / rad
        : (2 * Math.atan((1.777 / aspect) * Math.tan(19.65 * rad))) / rad
      cam.lookAt(v.clone().add(V(0, 0.728, 0)))
      // Leave room for the menu on its reading side. Keep the car and road unmirrored.
      const offset = (this.s.ar ? 1 : -1) * (portrait ? 0 : menu ? 0.144 : 0.173)
      cam.setViewOffset(
        this.display.w,
        this.display.h,
        this.display.w * offset,
        -this.display.h * (portrait ? -0.001 : this.touch && menu ? -0.032 : 0.028),
        this.display.w,
        this.display.h
      )
      this.followAt = v
    } else if (g === 'cinema' && this.movie.view() < 0) {
      this.car.g.visible = true
      this.followAt = this.movie.camera(cam)
    } else if (g === 'photo') {
      let c = this.race.you
      this.photo.place(cam, c.p, c, dt, portrait)
    } else {
      let r = this.race,
        c = r.you,
        p = c.p,
        view = g === 'cinema' ? this.movie.view() : this.s.view,
        speed = c.v
      let begin = g === 'count' ? smooth(0.33, 2.87, this.count) : 0
      let back = this.input.look && this.state === 'run'
      let cockpit = view >= 2 && !back && begin === 0
      this.car.g.visible = !cockpit || view === 2 || view === 4
      let far = view === 1,
        hood = view === 2
      let d = back ? 6.32 : cockpit ? (hood ? -1.013 : -2.32) : far ? 9.19 : 7.19
      let height = cockpit ? (hood ? 1.28 : 0.83) : far ? 3.66 : 2.76
      let sRatio = clamp(speed / 57)
      let fov = cockpit ? (hood ? 71 : 76) : far ? 56 : 54
      fov += sRatio * 7.1 + this.zoom * 6.3
      if (portrait) {
        fov = min(94, fov + 19.2)
        if (!cockpit) {
          d += 1.6
          height += 0.51
        }
      }
      let angle = p.yaw + (back ? PI : 0)
      let ahead = route(c.d + (back ? -1 : 1) * (9 + speed * 0.068), c.x, r.dir)
      let lead = clamp(wrap(ahead.yaw - p.yaw) * 0.32, -0.16, 0.16)
      let diff = angle + c.angle * (cockpit ? 0.26 : 0.13) + lead
      if (this.smoothedYaw === null || abs(wrap(this.smoothedYaw - diff)) > 1.2) this.smoothedYaw = diff
      this.smoothedYaw += wrap(diff - this.smoothedYaw) * (1 - exp(-16 * dt))
      let yaw = this.smoothedYaw
      let arm = angle + (back ? 0 : c.angle * 0.22 - lead * 0.28)
      let rate = p.grade * (back ? -1 : 1)
      let grade = mix(rate, ahead.grade * (back ? -1 : 1), 0.4)
      let tilt = cockpit ? (hood ? -0.078 : -0.025) : far ? -0.146 : -0.144
      let noise =
        (sin(this.time * 159) + sin(this.time * 193) * 0.5) *
        (0.004 * sRatio + 0.022 * this.zoom + 0.13 * this.shake)
      let sx = cos(this.time * 127) * this.shake * 0.22
      let pos = V(p.x, p.y, p.z)
      cam.position.copy(pos).addScaledVector(forward(cockpit && hood ? angle + c.angle : arm), -d)
      cam.position.y += height - d * rate + noise
      cam.position.x += p.rx * sx
      cam.position.z += p.rz * sx
      let target = cam.position.clone().addScaledVector(forward(yaw), 12)
      target.y += (tilt + grade) * 12 + c.nod * 0.27
      if (begin > 0) {
        let a = p.yaw - 0.76 * begin
        let from = pos.clone().addScaledVector(forward(a), -6.54)
        from.y += 1.52 - p.grade * 5
        cam.position.lerp(from, begin)
        target.lerp(V(p.x, p.y + 0.84, p.z), begin)
        fov = mix(fov, portrait ? 78 : 46, begin)
      }
      cam.fov = fov
      cam.lookAt(target)
      cam.rotateZ(
        p.bank * (cockpit ? 0.84 : 0.34) * (back ? -1 : 1) -
          c.lean * 0.26 +
          this.shake * 0.016 * sin(this.time * 67)
      )
      if (cockpit && view === 5)
        this.cabin.pose(cam, r, this.car, this.time, noise, portrait, this.zoom, lead)
      if (cockpit && view === 4)
        this.mountSide = wheelMount(cam, r, this.car.g.quaternion, this.mountSide, noise, portrait, this.zoom)
      // Follow the simulated pedal, including analog input and recorded replays.
      // Ease out on lift-off. Apply after the seat and wheel lenses set their FOV.
      if (!this.panel && (g === 'run' || (g === 'cinema' && this.movie.playing))) {
        const pedal = c.brake ? 0 : clamp(c.throttle)
        const degrees = pedal * smooth(0, 5, speed) * (2.6 + 2.8 * smooth(6, 47, speed))
        const rate = degrees > this.throttleFov ? 6.5 : c.brake ? 6 : 3.8
        this.throttleFov = damp(this.throttleFov, degrees, rate, dt)
      }
      if (!back && g !== 'count') {
        const weight = portrait ? 0.54 : view === 5 ? 0.68 : cockpit ? 0.8 : 1
        cam.fov += this.throttleFov * weight * (1 - 0.44 * this.zoom)
      }
      this.followAt = pos.clone().addScaledVector(forward(angle), 21)
    }
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld(true)
  }
  events() {
    let r = this.race,
      l = (k) => this.ui.l(k)
    for (let e of r.events) {
      if (e.name === 'split') {
        let prev = this.record?.splits?.[e.arg - 1]
        let delta = prev ? r.splits[e.arg - 1] - prev : 0
        let result = prev
          ? (delta < 0 ? '−' : '+') + abs(delta).toFixed(2) + ' ' + l('sec').toUpperCase()
          : timeStr(r.clock, true)
        this.ui.message(
          l('split') + ' 0' + e.arg + '  /  ' + result,
          '+23%  ' + l('boost'),
          delta > 0.01 ? '#ffb260' : 'var(--mint)'
        )
      } else if (e.name === 'wall' || e.name === 'hit') {
        this.shake = e.name === 'wall' ? 0.68 : 0.365
        this.fx.hit(r.you, e.arg)
      } else if (e.name === 'drift')
        this.ui.message(l('drift') + '  ' + e.arg + ' ' + l('m'), l('boost') + ' +', 'var(--mint)')
      else if (e.name === 'reset') this.ui.notice(l('recover'))
      this.audio.event(e.name, e.arg)
    }
    r.events.length = 0
  }
  simulate(dt) {
    if (this.state === 'count') {
      let last = Math.ceil(this.count)
      this.count -= dt
      if (this.count <= 0) {
        this.state = 'run'
        this.audio.event('go')
      } else if (Math.ceil(this.count) !== last && last < 4) this.audio.event('count')
    }
    if (this.state === 'run') {
      this.buffer += dt
      let r = this.race,
        c = r.you,
        prev = c.boost
      while (this.buffer >= pace && !c.done) {
        r.tick(pace, this.input)
        this.film.write(r)
        this.buffer -= pace
      }
      if (c.boost && !prev) this.audio.event('boost')
      this.events()
      this.shake = damp(this.shake, 0, 7, dt)
      this.zoom = damp(this.zoom, c.boost ? 1 : 0, c.boost ? 6 : 3.6, dt)
      this.fx.drive(this.race, dt, this.lite)
      this.pose()
      if (c.done) {
        this.finish()
        return
      }
    }
    if (this.state === 'count' || this.state === 'run') this.ui.hud(dt)
  }
  draw(dt) {
    this.position(dt)
    alignLights(U, this.car.g, this.cars)
    beams(
      this.race
        ? this.race.cars.map((c, i) => ({
            s: progress(c.d, c.dir),
            x: c.x * c.dir,
            angle: c.angle * c.dir,
            dir: c.dir,
            boost: c.boost,
            brake: c.brake,
            model: this.cars[i].model,
          }))
        : [{ s: showcase, x: 0, angle: 0, dir: 1 }]
    )
    let cam = this.cam,
      pos = this.followAt
    this.atm.follow(cam, this.time, pos)
    this.track.update(cam.position, this.lite)
    this.forest.update(cam.position, this.lite, this.portable)
    this.compact?.update(cam.position, this.portable)
    this.compact?.secondary(true)
    const span = 0.672 * this.pipe.h * abs(cam.projectionMatrix.elements[5])
    for (const car of this.cars) car.detail(cam.position, span * (this.lite ? 0.46 : 0.698), this.lite, true)
    let live = this.state === 'run'
    let focus = this.race?.you
    this.shower.move(focus, live || (this.state === 'cinema' && this.movie.view() >= 0), this.lite)
    this.cabin.wipers.pose(this.fx.glass.sweep)
    this.cabin.renderBehind(this.car, this.atm.sky, this.time, this.lite)
    this.ref.capture(this.car, this.atm.sky, this.lite ? 1 : this.s.quality)
    this.pipe.mirror.render(
      this.scene,
      cam,
      focus ? progress(focus.d, focus.dir) : showcase,
      focus ? focus.x * focus.dir : 0,
      this.track.surf,
      this.atm.sky
    )
    this.compact?.secondary(false)
    for (const car of this.cars) car.detail(cam.position, span, this.lite)
    let show = this.state === 'cinema' && this.movie.playing
    let open = this.s.motion && dt > 0 && !this.panel && (live || show)
    let lens = show
      ? this.movie.style * 100 + this.movie.clip.cam + 1000
      : live
        ? this.s.view + (this.input.look ? 50 : 0)
        : 0
    this.pipe.draw(
      this.scene,
      cam,
      this.cars,
      open ? this.race.clock : -1,
      lens * 2 + (this.mountSide === 1 ? 1 : 0),
      live ? this.zoom : 0,
      this.atm.sun
    )
    this.clips?.frame()
  }
  frame(now) {
    const elapsed = (now - this.last) * 0.001
    if (this.clips.open) {
      this.last = now
      requestAnimationFrame((t) => this.frame(t))
      return
    }
    let dt = clamp(elapsed, 0, 0.098)
    this.last = now
    this.controls()
    this.clips.sync()
    let live = this.state === 'run' || this.state === 'count'
    if (
      this.state !== 'photo' &&
      (!this.panel || this.state === 'result') &&
      (!this.movie || this.movie.playing)
    )
      this.time += dt
    if (live && !this.panel) this.simulate(dt)
    if (this.movie) {
      let previous = this.movie.clip
      this.movie.tick(dt)
      if (previous !== this.movie.clip) {
        this.smoothedYaw = null
        this.mountSide = this.movie.preview && this.race.dir === 1 && this.race.you.d < 1300 ? -1 : 1
      }
      if (this.movie.playing) this.fx.drive(this.race, dt, this.lite)
      this.pose()
      this.ui.movie()
    }
    if (this.fx.glass.triggered) {
      if (this.cabin.g.visible && !this.panel && this.state !== 'photo') this.audio.event('wipe')
      this.fx.glass.triggered = false
    }
    this.audio.update(
      this.race,
      this.movie ? { gas: this.race.you.throttle } : this.input,
      live || !!this.movie,
      !!this.panel || this.state === 'photo' || !!(this.movie && !this.movie.playing),
      dt,
      this.movie ? max(0, this.movie.view()) : this.s.view,
      this.movie ? this.cam.position.distanceTo(this.car.g.position) : 7,
      this.mountSide,
      U.uShower.value
    )
    let idle = this.panel || this.state === 'menu' || this.state === 'result'
    if (!idle || !this.lastDraw || now - this.lastDraw >= 31) {
      this.draw(dt)
      this.lastDraw = now
    }
    if (this.s.quality === 0 && live && !this.panel && elapsed > 0 && elapsed < 0.25) {
      this.perfAge += elapsed
      this.frames++
      if (this.perfAge > 2.2) {
        let fps = this.frames / this.perfAge
        if (fps < 48 && this.scale > 0.65) {
          this.scale = max(0.65, this.scale - 0.13)
          this.size()
        }
        this.frames = 0
        this.perfAge = 0
      }
    }
    requestAnimationFrame((t) => this.frame(t))
  }
}
let game = new Game()
if (DEBUG) {
  window.game = game
  game.U = U
}
game.init().catch((err) => {
  console.error(err.stack || err)
  $('loading').textContent = game.ui.l('noGraphics')
})
