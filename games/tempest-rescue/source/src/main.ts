import { Scene, WebGLRenderer } from 'three'
import { StormAudio } from './atmosphere/audio.ts'
import { Lightning } from './atmosphere/lightning.ts'
import { rain } from './atmosphere/rain.ts'
import { makeSky } from './atmosphere/sky.ts'
import { Spray } from './atmosphere/spray.ts'
import { makeBoat } from './boat/boat.ts'
import { Depth } from './depth/depth.ts'
import { Ocean } from './ocean/grid.ts'
import { Lens } from './render/post.ts'
import { loadMaps, placeLights, worldUniforms } from './render/world.ts'
import { Chase } from './simulation/camera.ts'
import { Controls } from './simulation/controls.ts'
import { Encounters } from './simulation/encounters.ts'
import { Vessel } from './simulation/vessel.ts'
import { Game } from './game/game.ts'

declare function loadingProgress(percent: number): void
const loading = document.getElementById('loading')!
const meter = document.getElementById('progress')!
meter.dataset.started = 'true'
meter.textContent = 'Building the storm'
loadingProgress(100)

function showError(error: unknown) {
  console.error(error)
  meter.hidden = true
  document.getElementById('failure')!.textContent =
    'This device cannot show the 3D sea. The game needs WebGL 2: try another browser or a newer phone.'
  document.getElementById('retry')!.hidden = false
}

function reveal() {
  loading.classList.add('ready')
  loading.setAttribute('aria-hidden', 'true')
  window.setTimeout(() => loading.remove(), 450)
}

async function launch() {
  const canvas = document.querySelector<HTMLCanvasElement>('#sea')!
  const renderer = new WebGLRenderer({
    canvas,
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  })
  const compact = matchMedia('(pointer:coarse)').matches
  const hdr =
    renderer.extensions.has('EXT_color_buffer_float') ||
    renderer.extensions.has('EXT_color_buffer_half_float')
  const maps = loadMaps()
  const sound = new StormAudio()
  const world = worldUniforms(await maps)
  const ocean = new Ocean(renderer, world, hdr, compact)
  const depth = new Depth(world, hdr, compact)
  const vessel = new Vessel()
  const boat = makeBoat(world)
  const spray = new Spray(world, compact)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const seed = crypto.getRandomValues(new Uint32Array(1))[0]
  const storm = new Lightning(world, !reduced, seed ^ 0x243f6a88)
  const events = new Encounters(ocean.sea.rogue, seed, false)
  events.waves = false
  const camera = new Chase()
  const post = new Lens(renderer, world, hdr)
  const startTime = 2.3
  let time = startTime
  const unlock = () => {
    sound.unlock()
    game.cues.unlock()
  }
  const controls = new Controls(canvas, camera, unlock)
  document.addEventListener('click', unlock)
  const game = new Game(world, vessel, ocean.sea, spray, camera, controls, events, () => time)
  game.onSettings = (s) => {
    sound.mute(!s.sound)
    storm.enabled = s.flashes && !reduced
  }
  game.apply()
  const scene = new Scene()
  scene.add(makeSky(world), ocean.mesh, boat.group, spray.group, storm.mesh, rain(world, compact), game.group)

  // Slow devices get fewer pixels: the picture size follows the measured pace.
  let quality = 1,
    slow = 0,
    count = 0
  function resize() {
    const w = Math.max(1, innerWidth),
      h = Math.max(1, innerHeight)
    const scale = Math.min(devicePixelRatio, Math.sqrt(((compact ? 1.31e6 : 2.53e6) * quality) / (w * h)))
    post.resize(Math.round(w * scale), Math.round(h * scale))
    camera.resize(w / h)
  }
  window.addEventListener('resize', resize)
  resize()
  vessel.position.set(-57, 0, -9.12)
  for (let i = 6; i > 0; i--) ocean.sea.update(startTime - 0.6 - i * 0.18, 0.18)
  for (let i = 11; i >= 0; i--) {
    const t = startTime - i * 0.05
    ocean.sea.update(t, 0.05)
    vessel.step(0.05, ocean.sea, controls.helm)
    camera.update(vessel, ocean.sea, 0.05)
    spray.update(vessel, ocean.sea, camera.camera.position, t, 0.05)
  }
  game.menu()

  /** One step of the world. show: also draw it. */
  function step(dt: number, show = true) {
    const live = game.paused ? 0 : dt
    if (live > 0) {
      time += live
      world.uTime.value = time
      events.update(time - startTime, vessel.position)
      ocean.sea.update(time, live)
      vessel.step(live, ocean.sea, controls.sample())
      game.update(live)
    } else controls.sample()
    camera.update(vessel, ocean.sea, dt)
    const thunder = storm.update(time - startTime, camera.camera.position, vessel.position, events.enabled)
    if (live > 0) {
      spray.update(vessel, ocean.sea, camera.camera.position, time, live)
      sound.update(time, vessel, ocean.sea.surge, thunder, camera.camera, storm.mesh.position, events, storm.pressure)
    }
    sound.pause(game.paused || document.hidden)
    game.draw(live, world.uSize.value.y)
    if (!show) return
    boat.update(vessel, time, renderer)
    placeLights(world, vessel)
    ocean.upload(renderer, vessel, time)
    world.uStorm.value = ocean.sea.surge
    depth.render(renderer, camera.camera, events, storm.reveal)
    post.render(scene, camera.camera, live)
  }
  let last = 0
  let manual = false
  function tick(ms: number) {
    if (manual) return
    const delta = last === 0 ? 1 / 60 : Math.max(0, Math.min(0.067, (ms - last) * 0.001))
    const real = ms - last
    last = ms
    step(delta)
    if (real < 200 && !document.hidden) {
      slow += real
      if (++count === 50) {
        const mean = slow / 50
        if (mean > 27 && quality > 0.3) {
          quality *= 0.78
          resize()
        } else if (mean < 17.5 && quality < 1 && quality > 0.3) {
          quality = Math.min(1, quality * 1.04)
          resize()
        }
        slow = count = 0
      }
    }
    requestAnimationFrame(tick)
  }
  Object.assign(window, { game, stepGame: step, holdGame: () => (manual = true) })
  requestAnimationFrame((ms) => {
    try {
      tick(ms)
      reveal()
    } catch (error) {
      showError(error)
    }
  })
}
launch().catch(showError)
