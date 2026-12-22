import { test, before } from 'node:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { unpackTerrain, sampleGrid, xs, zs, ix, iz, W, H } from './src/range.mjs'
import { bankShape, cloudDensity } from './src/banks.mjs'
import { terraceLines } from './src/terraces.mjs'
import { villageLanes } from './src/lanes.mjs'
import { landingEdge } from './src/paths.mjs'
const terrain = await unpackTerrain(readFileSync(new URL('../assets/terrain/relief.bin', import.meta.url)))
import assert from 'node:assert/strict'
import { Race, Trace, inputs, transmission } from './src/race.mjs'
import { Film, demo, Cinema } from './src/cinema.mjs'
import { route, road, mapPoint, START, END, DIST, checkpoints, length, nearest } from './src/track.mjs'
import { height, land, layout, farm, dampness } from './src/land.mjs'
import {
  Scene,
  Vector3,
  Vector4,
  PerspectiveCamera,
  Group,
  DirectionalLight,
  Mesh,
  BoxGeometry,
  InstancedMesh,
  Matrix4,
  Color,
} from 'three'
import { waterAt, waterMap, WIDTH, HEIGHT, sampleTyres } from './src/water.mjs'
import { tangentPlane } from './src/mirror.mjs'
import { chooseMount } from './src/mount.mjs'
import { addLights, alignLights } from './src/lamplight.mjs'
import { smooth } from './src/core.mjs'
import { pivots, angleAt, touched, wipeTime, wipeTurn } from './src/wipers.mjs'
import { Windscreen } from './src/splatter.mjs'
import { villageStairs } from './src/terraces.mjs'
import { Shutter } from './src/shutter.mjs'
import { Crowns } from './src/impacts.mjs'
import { isHandset, layout as screenLayout, localPoint } from './src/handset.mjs'
import { recordingSize } from './src/clips.mjs'
import { closeWebM } from './src/webm.mjs'
import { Car, coachwork } from './src/auto.mjs'
import { models } from './src/bodywork.mjs'
import { outlets } from './src/exhaust.mjs'
import { packSurface, CompactScene } from './src/compact.mjs'
import { Scenery } from './src/scenery.mjs'
import { about, motors } from './src/credits.mjs'
import { listenForAudio } from './src/audio-entry.mjs'

test('A background gesture activates one audio context, including during loading', () => {
  const events = new EventTarget()
  events.document = { hidden: false }
  let attempts = 0,
    resumes = 0
  events.AudioContext = class {
    constructor() {
      if (++attempts === 1) throw Error('Interaction required')
      this.state = 'suspended'
    }
    async resume() {
      resumes++
      this.state = 'running'
    }
  }
  const output = listenForAudio(events)
  output.wake()
  assert.equal(output.ctx, null)
  events.dispatchEvent(new Event('pointerdown'))
  const early = output.ctx
  assert.equal(early.state, 'running')
  let connected
  output.onContext = (c) => {
    connected = c
    output.onContext = null
  }
  output.wake()
  assert.equal(connected, early)
  events.dispatchEvent(new Event('click'))
  assert.equal(resumes, 1)
  early.state = 'interrupted'
  events.dispatchEvent(new Event('touchend'))
  assert.equal(early.state, 'running')
  assert.equal(resumes, 2)
  assert.equal(attempts, 2)
})

test('Saved mute and background tabs suppress audio activation', () => {
  const events = new EventTarget()
  events.document = { hidden: false }
  events.localStorage = { getItem: () => '{"audio":0}' }
  events.AudioContext = class {
    state = 'running'
  }
  const output = listenForAudio(events)
  events.dispatchEvent(new Event('pointerup'))
  assert.equal(output.ctx, null)
  output.muted = false
  events.document.hidden = true
  output.wake()
  assert.equal(output.ctx, null)
  events.document.hidden = false
  events.dispatchEvent(new Event('keydown'))
  assert.equal(output.ctx.state, 'running')
})

test('Creator and model precede all source credits in both languages', () => {
  for (const ar of [true, false]) {
    const html = about(ar)
    const [top, sources] = html.split(ar ? '<h3>المصادر</h3>' : '<h3>Sources</h3>')
    assert.match(top, /href="https:\/\/x\.com\/NawafAi_"[^>]*>[\s\S]*@NawafAi_[\s\S]*GPT 6\.3 Astra \. Codex/)
    for (const item of motors) {
      for (const entry of [item.author, item.title, item.link, item.license])
        assert.ok(sources.includes(entry))
    }
    for (const name of [
      'Poly Haven',
      'Freesound',
      'Mapzen Terrain Tiles',
      'Three.js',
      'Barlow Condensed',
      'Cairo',
      'Outfit',
    ])
      assert.ok(sources.includes(name))
  }
})

let landscape
before(() => {
  landscape = land(new Scene(), terrain)
})

test('The driving surface stays above the terrain', () => {
  let clearance = Infinity
  for (let s = 1; s < length; s += 0.5)
    for (let x = -6; x <= 6; x += 0.5) {
      let p = road(s, x)
      clearance = Math.min(clearance, p.y - height(p.x, p.z))
    }
  assert.ok(clearance > 0)
})
test('Opposite directions share the same physical road', () => {
  assert.equal(END - START, DIST)
  assert.equal(checkpoints.length, 4)
  for (let d = 0; d <= DIST; d += 3) {
    let a = route(d, 3, 1),
      b = route(DIST - d, -3, -1)
    assert.ok(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.001)
    assert.ok(Math.abs(a.k + b.k) < 1e-6)
  }
})
test('The minimap follows the exact road centre through both directions and endpoints', () => {
  const point = {}
  for (const dir of [1, -1]) {
    for (const d of [-160, -12.3, 0, 480.125, DIST / 2, DIST - 0.01, DIST, DIST + 481]) {
      const { x, z } = route(d, 0, dir)
      assert.equal(mapPoint(d, dir, point), point)
      assert.deepEqual(point, { x, z })
    }
  }
})
test('Depleted boost cannot provide uninterrupted power', () => {
  let r = new Race(1, true, 1),
    c = r.you,
    i = inputs()
  c.v = 29
  c.charge = 0.0001
  i.boost = true
  for (let n = 0; n < 60; n++) {
    r.tick(1 / 120, i)
    assert.ok(!c.boost)
  }
})
for (let dir of [1, -1]) {
  test('Race, replay samples and both endpoints for direction ' + dir, () => {
    let film = demo(dir),
      r = new Race(dir)
    assert.equal(film.count, 6)
    assert.ok(film.last > 105 && film.last < 210)
    let previous = -40
    for (let t = 0; t < film.last; t += 0.1) {
      film.populate(r, t)
      assert.ok(r.you.d >= previous - 1)
      previous = r.you.d
      for (let c of r.cars) {
        assert.ok(Number.isFinite(c.p.x + c.p.y + c.p.z + c.steer + c.v))
        assert.ok(Math.abs(c.x) <= 5.17)
        assert.ok(c.charge >= 0 && c.charge <= 1)
      }
    }
    assert.ok(r.you.d > DIST - 12)
  })
  test('Trial splits and ghost in direction ' + dir, () => {
    let r = new Race(dir, true, 0, true),
      i = inputs()
    i.gas = 1
    for (let n = 0; n < 120 * 300 && !r.you.done; n++) r.tick(1 / 120, i)
    assert.ok(r.you.done > 0)
    assert.equal(r.splits.length, 4)
    let moved = new Trace(JSON.parse(JSON.stringify(r.trace.data)))
    assert.ok(moved.at(45).d > 600)
    assert.equal(moved.at(r.clock + 5), null)
  })
}

test('Tyre samples address the same water field as the material', () => {
  const bytes = waterMap()
  assert.equal(bytes.length, WIDTH * HEIGHT)
  let shallow = 0,
    deep = 0
  for (let v = 0; v < HEIGHT; v += 13)
    for (let u = 8; u < WIDTH - 8; u += 17) {
      let x = (u + 0.5) / 8 - 8,
        s = (v + 0.5) / 4
      let f = waterAt(s, x)
      assert.ok(Math.abs(f - smooth(0.455, 0.76, bytes[v * WIDTH + u] / 255)) < 1e-7)
      assert.ok(f >= 0 && f <= 1)
      assert.equal(f, waterAt(s + 2048, x))
      assert.ok(waterAt(s, x, 1.28) >= f)
      if (f === 0) shallow++
      if (f > 0.61) deep++
    }
  assert.ok(deep > 60 && shallow > 60)
})
test('Each contact follows its axle through yaw, camber and reversing the route', () => {
  for (let direction of [1, -1]) {
    const race = new Race(direction, true, 1, true),
      car = race.you
    for (let distance = 4; distance < DIST; distance += 17) {
      car.d = distance
      car.x = 3 * Math.sin(distance * 0.08)
      car.angle = 0.33 * Math.cos(distance * 0.223)
      car.p = route(car.d, car.x, direction)
      sampleTyres(car, race.wet)
      let water = 0,
        balance = 0
      assert.equal(car.patches.length, 4)
      for (let w of car.patches) {
        let a = road(w.s, w.x)
        let yaw = car.p.yaw + car.angle
        let ex = car.p.x + Math.cos(yaw) * w.lateral + Math.sin(yaw) * w.forward
        let ez = car.p.z + Math.sin(yaw) * w.lateral - Math.cos(yaw) * w.forward
        assert.ok(Math.hypot(a.x - ex, a.z - ez) < 0.136)
        assert.equal(w.water, waterAt(w.s, w.x, 1.28))
        water += w.water
        balance += w.side * w.water
      }
      assert.equal(car.water, water * 0.25)
      assert.equal(car.waterSide, balance * 0.5)
    }
  }
})
test('The local water mirror follows the slope and banking', () => {
  for (let s = START; s <= END; s += 2) {
    let x = 3.5 * Math.cos(s * 0.025),
      p = road(s, x)
    const plane = tangentPlane(s, x)
    assert.ok(plane.normal.y > 0.92)
    assert.ok(Math.abs(plane.distanceToPoint(new Vector3(p.x, p.y, p.z))) < 1e-6)
    assert.ok(Math.abs(plane.normal.dot(new Vector3(p.rx, p.bank, p.rz))) < 1e-6)
    const camera = new Vector3(p.x, p.y + 1.45, p.z)
    const reflected = camera.clone().addScaledVector(plane.normal, -2 * plane.distanceToPoint(camera))
    assert.ok(Math.abs(plane.distanceToPoint(camera) + plane.distanceToPoint(reflected)) < 1e-6)
  }
})
test('The gearbox resists oscillation near a shift point', () => {
  const c = { v: 13.51, shift: 0, gear: 1 }
  transmission(c, 1 / 120)
  assert.equal(c.gear, 2)
  for (let i = 0; i < 300; i++) {
    c.v = 13.4 + Math.sin(i) * 0.33
    transmission(c, 1 / 120)
    assert.equal(c.gear, 2)
  }
  c.v = 11.9
  transmission(c, 1 / 120)
  assert.equal(c.gear, 1)
})
test('Beam axes turn with the body, with inactive rivals well outside the scene', () => {
  const lights = {},
    car = new Group()
  addLights(lights)
  car.position.set(14, 47, -31)
  car.rotation.set(0.16, -2.71, 0.033)
  alignLights(lights, car)
  const depth = lights.uHead.value.clone().sub(car.position).applyQuaternion(car.quaternion.clone().invert())
  assert.ok(Math.abs(depth.y - 0.613) < 1e-6)
  assert.ok(Math.abs(depth.z + 2.375) < 1e-6)
  assert.ok(Math.abs(lights.uAim.value.dot(lights.uAcross.value)) < 1e-6)
  assert.ok(lights.uChasers.value[0].y < -1000)
})
test('Film reconstructs the throttle, gear, road water and speed used by the mixer', () => {
  let race = new Race(1, false, 1, true),
    film = new Film(race),
    action = inputs(),
    samples = []
  for (let frame = 1; frame <= 225; frame++) {
    action.gas = frame % 40 > 4 ? 1 : 0.13
    action.brake = frame > 184 ? 0.67 : 0
    for (let j = 0; j < 5; j++) {
      race.tick(1 / 120, action)
      film.write(race)
    }
    const c = race.you
    samples.push([frame / 24, c.gear, c.throttle, c.v, c.water])
  }
  let playback = new Cinema(film)
  assert.equal(playback.scene.rain, true)
  assert.equal(playback.scene.wet, 1.28)
  for (let [time, gear, gas, speed, water] of samples) {
    playback.seek(time)
    let car = playback.scene.you
    assert.equal(gear, car.gear)
    assert.ok(Math.abs(car.throttle - gas) < 1e-5)
    assert.ok(Math.abs(car.v - speed) < 1e-5)
    assert.ok(Math.abs(car.water - water) < 0.0002)
  }
})
for (let dir of [1, -1]) {
  test('Wheel camera finds clearance across the wet run, direction ' + dir, () => {
    let film = demo(dir, true),
      cinema = new Cinema(film, true),
      race = cinema.scene,
      side = 1
    assert.ok(cinema.clips.some((q) => q.cam === 15))
    assert.ok(cinema.clips.some((q) => q.cam === 14))
    let minimum = 1e3,
      hold = -1
    for (let time = 0; time < film.last; time += 1 / 60) {
      film.populate(race, time)
      const mount = chooseMount(race, side, hold)
      side = mount.side
      hold = mount.holdUntil
      minimum = Math.min(mount.gap, minimum)
    }
    assert.ok(minimum > 0.16, String(minimum))
  })
}

test('Both wipers clear the whole blade on both strokes and park at rest', () => {
  for (const p of pivots) {
    assert.equal(angleAt(p, -1), p.rest)
    assert.equal(angleAt(p, wipeTime), p.rest)
    assert.equal(angleAt(p, wipeTurn), p.rest + p.swing)
    for (let t = 0; t <= wipeTime; t += 0.003) {
      const angle = angleAt(p, t)
      assert.ok(angle >= p.rest && angle <= p.rest + p.swing)
      for (const r of [p.r0, (p.r0 + p.r1) / 2, p.r1]) {
        let x = p.x - Math.cos(angle) * r,
          y = p.y + Math.sin(angle) * r
        assert.ok(touched(x, y, t - 0.002, t + 0.002))
      }
    }
    const a = angleAt(p, wipeTurn)
    assert.ok(touched(p.x - Math.cos(a) * p.r1, p.y + Math.sin(a) * p.r1, wipeTurn - 0.25, wipeTurn + 0.25))
  }
  for (const [x, y] of [
    [-0.49, 0.36],
    [1.09, 0.35],
    [-0.42, 0.22],
    [0.31, 0.32],
  ])
    assert.ok(!touched(x, y, 0, wipeTime))
})

test('Only the driver view triggers an automatic sweep, leaving beads beyond the tips', () => {
  const options = { uSeat: { value: 0 }, uShower: { value: 0.9 }, uSpatter: { value: null } }
  const glass = new Windscreen(options)
  for (let i = 0; i < 40; i++) glass.hit(-0.1 + 0.001 * i, -0.04, 3.8)
  glass.hit(-0.47, 0.24, 2.7)
  glass.sweepGlass(0.4)
  assert.equal(glass.triggered, false)
  assert.equal(glass.sweep, -1)
  options.uSeat.value = 1
  glass.sweepGlass(0.04)
  assert.equal(glass.triggered, true)
  assert.ok(glass.sweep >= 0)
  assert.equal(glass.startSweep(), false)
  for (let i = 0; i < 80; i++) glass.sweepGlass(1 / 60)
  assert.equal(glass.sweep, -1)
  assert.equal(glass.drops.length, 1)
  assert.equal(glass.drops[0].x, -0.47)
  assert.equal(glass.startSweep(), true)
  glass.reset()
  assert.equal(glass.drops.length, 0)
  assert.equal(glass.sweep, -1)
  assert.equal(glass.triggered, false)
})

test('Rain impacts follow the banked asphalt, remain in bounds and switch off in dry skies', () => {
  const uNoise = { value: { image: { data: new Uint8Array(512 * 512 * 4).fill(120) } } }
  const uShower = { value: 1 },
    rain = new Crowns(new Scene(), { uNoise, uShower })
  for (const s of [0, START, 504, 1850, 3100, 4384, END, length]) {
    rain.refresh(s, false)
    const count = rain.geo.instanceCount,
      [position, locus] = rain.fields
    assert.ok(count > 1200 && count < position.count)
    assert.ok(rain.mesh.visible)
    for (let i = 0; i < count; i += 12) {
      const x = locus.getX(i),
        d = locus.getY(i)
      assert.ok(d >= 0 && d <= length && Math.abs(x) < 6.1)
      const p = road(d, x)
      assert.ok(Math.hypot(p.x - position.getX(i), p.y - position.getY(i), p.z - position.getZ(i)) < 0.001)
    }
  }
  rain.refresh(END, true)
  assert.equal(rain.mesh.visible, false)
  uShower.value = 0
  rain.refresh(START, false)
  assert.equal(rain.mesh.visible, false)
})

test('The shutter tracks moving cars and excludes paused frames, cuts and jumps', () => {
  const cam = new PerspectiveCamera(58, 16 / 9, 0.165, 6100),
    vehicle = new Group(),
    pack = [{ g: vehicle }],
    blur = new Shutter(),
    u = blur.uniforms
  cam.position.set(0, 1.42, 6)
  cam.updateMatrixWorld()
  vehicle.updateMatrixWorld()
  blur.update(cam, pack, 0, 0, 2, 1080)
  assert.equal(u.exposureRatio.value, 0)
  const local = new Vector4(0, 0.75, -1.2, 1)
  const original = local
    .clone()
    .applyMatrix4(vehicle.matrixWorld)
    .applyMatrix4(cam.matrixWorldInverse)
    .applyMatrix4(cam.projectionMatrix)
  vehicle.position.set(0.06, 0.02, -0.91)
  vehicle.rotation.y = 0.02
  cam.position.set(0.06, 1.44, 5.09)
  cam.rotation.y = 0.021
  vehicle.updateMatrixWorld()
  cam.updateMatrixWorld()
  blur.update(cam, pack, 1 / 60, 0, 4, 1080)
  assert.ok(u.exposureRatio.value > 0)
  const point = local.clone().applyMatrix4(vehicle.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
  const recovered = point.clone().applyMatrix4(u.inCar.value[0]).applyMatrix4(u.carToClip.value[0])
  assert.ok(original.clone().sub(recovered).length() < 1e-6)
  const background = point.clone().applyMatrix4(u.lastClip.value)
  assert.ok(background.sub(recovered).length() > 0.9)
  for (let [t, lens] of [
    [1 / 60, 0],
    [2 / 60, 1],
    [3.2, 1],
    [-1, 1],
    [2.4, 1],
  ]) {
    blur.update(cam, pack, t, lens, 4, 1080)
    assert.equal(u.exposureRatio.value, 0)
  }
  vehicle.visible = false
  blur.update(cam, pack, 2.42, 1, 0, 1080)
  assert.equal(u.tapLimit.value, 5)
  assert.ok(u.carCentre.value.every((a) => a.y > 10000))
})

test('Finished rivals slow to separate parking slots beyond the timing gate', () => {
  for (let dir of [1, -1]) {
    const r = new Race(dir, false, 1, true)
    for (let i = 0; i < 245 * 120; i++) r.tick(1 / 120, inputs())
    const field = r.cars.slice(1).sort((a, b) => a.done - b.done)
    for (let [i, c] of field.entries()) {
      assert.ok(c.done > 0 && c.v < 0.05)
      assert.ok(c.d > DIST + 40 && c.d <= DIST + 76.1)
      assert.ok(Math.abs(c.x - 3.24) < 0.04)
      if (i) assert.ok(field[i - 1].d - c.d >= 6.98)
    }
  }
})

test('Village paths avoid the race corridor and reject deep ravines', () => {
  const site = (t, x, y) => {
    let p = road(t, x)
    return { x: p.x, z: p.z, y, near: Math.abs(x), w: 9, d: 8, r: 4.41, ry: 0 }
  }
  const scene = new Scene()
  const near = [site(300, 28, 16), site(328, 29, 20)]
  assert.equal(
    villageStairs(scene, near, () => 18),
    1
  )
  assert.ok(scene.children.length > 0)
  for (let part of scene.children) assert.ok(part.geometry.attributes.position.array.every(Number.isFinite))
  assert.equal(
    villageStairs(new Scene(), near, () => 3),
    0
  )
  assert.equal(
    villageStairs(new Scene(), [site(300, 21, 13), site(300, -21, 13)], () => 13),
    0
  )
})
test('The radar grid samples the same triangles as the visible terrain and clamps at the outer edge', () => {
  assert.equal(terrain.h.length, W * H)
  assert.equal(terrain.wet.length, W * H)
  assert.ok(terrain.wet.every((v) => v <= 31))
  for (const [a, lookup] of [
    [xs, ix],
    [zs, iz],
  ]) {
    for (let i = 0; i < a.length; i++) assert.ok(Math.abs(lookup(a[i]) - i) < 1e-7)
    assert.equal(lookup(-1e6), 0)
    assert.equal(lookup(1e6), a.length - 1)
  }
  for (let j = 0; j < H - 1; j += 23)
    for (let i = 0; i < W - 1; i += 19) {
      const h = terrain.h,
        k = i + j * W
      for (const [u, v] of [
        [0.25, 0.75],
        [0.76, 0.14],
        [0.6, 0.6],
      ]) {
        const x = xs[i] + u * (xs[i + 1] - xs[i]),
          z = zs[j] + v * (zs[j + 1] - zs[j])
        const expected =
          (1 - Math.max(u, v)) * h[k] +
          Math.min(u, v) * h[k + W + 1] +
          Math.abs(v - u) * (v > u ? h[k + W] : h[k + 1])
        assert.ok(Math.abs(sampleGrid(h, x, z) - expected) < 1e-6)
      }
    }
})

test('Changing detail keeps a continuous seam between mountain patches', () => {
  let simplified = 0
  const checked = new Set()
  for (const { levels } of landscape.groups) {
    if (!levels || levels.length === 1) continue
    const idx = levels[0].index.array,
      w = idx[1],
      h = levels[0].attributes.position.count / w
    for (const layer of levels.slice(1)) {
      assert.equal(layer.attributes.position, levels[0].attributes.position)
      if (checked.has(layer.index)) continue
      checked.add(layer.index)
      const reduced = layer.index.array,
        seen = new Set()
      let area = 0
      for (let i = 0; i < reduced.length; i += 3) {
        const a = reduced[i],
          b = reduced[i + 1],
          c = reduced[i + 2]
        const x = a % w,
          y = Math.floor(a / w)
        const twice = (Math.floor(b / w) - y) * ((c % w) - x) - (Math.floor(c / w) - y) * ((b % w) - x)
        assert.ok(twice > 0 && Math.max(a, b, c) < w * h)
        area += twice
        for (const [l, r] of [
          [a, b],
          [b, c],
          [c, a],
        ]) {
          let code = Math.min(l, r) * w * h + Math.max(l, r)
          if (!seen.delete(code)) seen.add(code)
        }
      }
      assert.equal(area, 2 * (w - 1) * (h - 1))
      const edge = (l, r) => assert.ok(seen.delete(l * w * h + r))
      for (let x = 1; x < w; x++) for (let row of [0, w * (h - 1)]) edge(row + x - 1, row + x)
      for (let y = w; y < w * h; y += w) for (let side of [0, w - 1]) edge(y - w + side, y + side)
      assert.equal(seen.size, 0)
      simplified += idx.length - reduced.length
    }
  }
  assert.ok(simplified > 0)
})

test('Village walls sit on graded ground and every entry clears the soil', () => {
  assert.ok(layout.homes.length > 450 && layout.rounds.length > 7)
  for (let p of layout.all) {
    assert.ok(p.embed < 1.2)
    for (let i = 0; i <= 16; i++)
      for (let j = 0; j <= 16; j++) {
        const u = (i / 8 - 1) * (p.w * 0.5 + 0.58),
          v = (j / 8 - 1) * (p.d * 0.5 + 0.58)
        const h = height(p.x + u * p.c + v * p.s, p.z - u * p.s + v * p.c) - p.y
        assert.ok(
          h < 0.405 && h >= -p.embed - 0.014,
          'Foundation at ' + p.x + ', ' + p.z + ' has relative height ' + h
        )
      }
  }
})

test('Roads and stairways on the slopes avoid the race route and stay above the land', () => {
  assert.ok(layout.access.paths.some((p) => p.foot))
  assert.ok(layout.access.paths.some((p) => !p.foot))
  const scene = new Scene()
  const gates = villageLanes(scene, layout.access, height)
  const stairs = villageStairs(scene, layout.homes, height, layout.access.taken, gates)
  assert.ok(stairs > 80 && gates.filter((g) => g.degree > 0).length >= 12)
  for (let a of layout.access.paths) {
    const { route, radius, foot } = a
    assert.ok(a.maxGrade <= (foot ? 0.792 : 0.406))
    for (const side of [-1, 1]) {
      const end = side < 0 ? route[0] : route.at(-1)
      for (let i = 0; i <= 64; i++)
        for (let j = 1; j <= 6; j++) {
          const q = landingEdge(end, i / 64, (radius * j) / 6, foot, side)
          assert.ok(q.y > height(q.x, q.z) && nearest(q.x, q.z).d > 10.5)
        }
    }
    for (let p of route)
      for (let side of [-1, -0.5, 0, 0.5, 1]) {
        let x = p.x + side * radius * p.u,
          z = p.z + side * radius * p.v
        assert.ok(p.y > height(x, z))
        assert.ok(nearest(x, z).d > 10.5)
      }
  }
  for (let child of scene.children) {
    let xyz = child.geometry.attributes.position
    assert.ok(xyz.array.every(Number.isFinite))
    for (let k = 0; k < xyz.count; k += 2) assert.ok(nearest(xyz.getX(k), xyz.getZ(k)).d > 8.6)
  }
})

test('Farm walls follow irregular contour lines outside the raceway', () => {
  const built = (x, z, m) => layout.occupied(x, z, m) || layout.access.taken(x, z, m)
  const lines = terraceLines(height, built, farm, dampness)
  assert.ok(lines.length > 1500)
  for (let path of lines) {
    assert.ok(path.at(-1).run > 9.6)
    let prior = -1
    for (let p of path) {
      assert.ok(Number.isFinite(p.x + p.y + p.z) && p.run > prior)
      assert.ok(nearest(p.x, p.z).d > 13.2)
      prior = p.run
    }
  }
})

test('Both flyovers remain above the surveyed slopes in either direction', () => {
  let cam = new PerspectiveCamera(50, 16 / 9, 0.165, 6450)
  for (let dir of [1, -1]) {
    const cinema = new Cinema(demo(dir), true)
    const views = cinema.clips.filter((c) => c.cam === 8 || c.cam === 9)
    assert.equal(views.length, 2)
    for (let q of views)
      for (let j = 0; j < 60; j++) {
        cinema.seek(q.t + (q.dt * j) / 60)
        cinema.camera(cam)
        const { x, y, z } = cam.position
        assert.ok(Number.isFinite(x + y + z + cam.fov) && y > height(x, z) + 10)
        const line = cam.getWorldDirection(new Vector3())
        assert.ok(line.y < 0)
      }
  }
})

test('Mist has a continuous volume with open air at all six outer faces', () => {
  const { n, h, base, height, width } = bankShape
  const v = cloudDensity()
  assert.equal(v.length, n * n * h)
  assert.deepEqual(v, cloudDensity())
  // In a texture using clamp-to-edge, a nonzero border makes a visible
  // slab that extends from the last texel to the far plane.
  const key = (x, z, y) => x + n * (z + n * y)
  let filled = 0,
    columns = 0
  for (let x = 0; x < n; x++)
    for (let z = 0; z < n; z++) {
      let mature = 0
      for (let y = 0; y < h; y++) {
        if (!v[key(x, z, y)]) continue
        assert.ok(x > 0 && x < n - 1 && z > 0 && z < n - 1 && y > 0 && y < h - 1)
        if (v[key(x, z, y - 1)] && v[key(x, z, y + 1)]) mature++
        filled++
      }
      if (mature) columns++
    }
  assert.ok(columns > n * n * 0.16 && filled > n * n * h * 0.02)
  // Test the bank between the flyover and the southern ridge. It has
  // intermediate densities in front of the slope, not a single card.
  const sample = (x, y, z) =>
    v[
      key(
        Math.floor((x / width + 0.5) * n),
        Math.floor((z / width + 0.5) * n),
        Math.floor(((y - base) * h) / height)
      )
    ]
  let densities = new Set()
  for (let z = 780; z < 1100; z += 15) densities.add(sample(77, 142, z))
  assert.ok(densities.size >= 5)
})

test('The canopy ambience remains playable and separate from the visible effects', () => {
  const asset = (path) => readFileSync(new URL(path, import.meta.url))
  assert.equal(
    createHash('sha256').update(asset('../assets/audio/canopy.mp3')).digest('hex'),
    '00263c83c92f92d006a6c8061549a33e5dc62f845a14c359705a37b3332504a9'
  )
  assert.match(asset('./src/waves.mjs').toString(), /canopy\.mp3/)
  assert.match(asset('./src/sound.mjs').toString(), /loop\(['"]canopy['"]/)
  assert.doesNotMatch(asset('./src/effects.mjs').toString(), /birdMat|this\.birds|flock/i)
})
test('Phones and both iPadOS browsing modes get steering and pedals', () => {
  const touch = { touches: 5, coarse: true, shortSide: 390 }
  for (let ua of ['iPhone OS 17_0 like Mac OS X', 'Android 14; Pixel) Mobile Safari', 'IEMobile']) {
    assert.equal(isHandset({ ...touch, ua }), true)
  }
  for (let ua of ['Android 14; Chrome/120', 'Kindle', 'Windows NT 10.0', 'X11; CrOS']) {
    assert.equal(isHandset({ ...touch, ua }), false)
  }
  assert.equal(isHandset({ ua: 'Mozilla/5.0 (iPad; CPU OS 17_3) Mobile/15E148 Safari' }), true)
  assert.equal(isHandset({ platform: 'iPad', touches: 5 }), true)
  for (const touches of [1, 5]) {
    assert.equal(
      isHandset({
        touches,
        platform: 'MacIntel',
        ua: 'Macintosh; Intel Mac OS X',
        coarse: false,
        shortSide: 1024,
      }),
      true
    )
    assert.equal(isHandset({ touches, ua: 'Macintosh; Intel Mac OS X', shortSide: 768 }), true)
  }
  assert.equal(isHandset({ platform: 'MacIntel', ua: 'Macintosh; Intel Mac OS X', touches: 0 }), false)
  assert.equal(isHandset({ ...touch, platform: 'Win32', ua: 'Windows NT 10.0', shortSide: 768 }), false)
  assert.equal(isHandset({ coarse: false, touches: 0, shortSide: 390 }), false)
  assert.equal(isHandset({ ...touch, shortSide: 720 }), false)
  assert.equal(isHandset({ ...touch, ua: '', mobile: true }), true)
})
test('Portrait touch input maps into the same landscape as a physical turn', () => {
  for (let [w, h] of [
    [568, 320],
    [812, 375],
    [852, 393],
    [932, 430],
    [1024, 768],
    [1366, 1024],
  ]) {
    const p = screenLayout(h, w, true),
      l = screenLayout(w, h, true)
    assert.deepEqual(p, { w, h, rotated: true })
    assert.deepEqual(l, { w, h, rotated: false })
    assert.deepEqual(screenLayout(h, w, false), { w: h, h: w, rotated: false })
    for (let [x, y] of [
      [0, 0],
      [w, h],
      [43, h - 56],
      [w - 63, h - 48],
      [w / 2, h / 2],
    ]) {
      assert.deepEqual(localPoint(p, h - y, x), localPoint(l, x, y))
    }
  }
})
test('Recordings fit the encoder and retain aspect ratio with even dimensions', () => {
  for (let [w, h] of [
    [3840, 2160],
    [2532, 1170],
    [1531, 807],
    [844, 390],
    [569, 319],
  ]) {
    for (let phone of [true, false]) {
      const [x, y] = recordingSize(w, h, phone)
      assert.ok(x % 2 === 0 && y % 2 === 0)
      assert.ok(x <= (phone ? 1280 : 1920) && y <= (phone ? 720 : 1080))
      assert.ok(Math.abs(x / y - w / h) < 0.012)
    }
  }
})
test('Live WebM duration is added once without changing the encoded packets', async () => {
  const bytes = Buffer.from(
    '1a45dfa3801853806701ffffffffffffff1549a966872ad7b1830f42401654ae6b8212341f43b67586112233445566',
    'hex'
  )
  const result = await closeWebM(new Blob([bytes], { type: 'video/webm' }), 5432.5)
  const data = Buffer.from(await result.arrayBuffer())
  assert.equal(result.type, 'video/webm')
  assert.equal(data.length, bytes.length + 11)
  const index = data.indexOf(Buffer.from('448988', 'hex'))
  assert.ok(index > 0)
  assert.equal(data.readDoubleBE(index + 3), 5432.5)
  assert.deepEqual(data.slice(index + 11), bytes.slice(index))
  assert.equal(await closeWebM(result, 47), result)
  const unknown = new Blob([bytes.slice(0, 23)])
  assert.equal(await closeWebM(unknown, 100), unknown)
})
test('All three chassis and their mirror models have valid surfaces and matching dimensions', () => {
  const bounds = new Set()
  assert.equal(models.length, 3)
  for (const [i, name] of models.entries()) {
    const parts = coachwork(i)
    assert.equal(coachwork(i), parts)
    const count = (geo) => [...geo.values()].reduce((sum, g) => sum + g.index.count / 3, 0)
    assert.ok(count(parts.distance) < 0.14 * count(parts.skin))
    for (let part of Object.values(parts))
      for (let g of part.values()) {
        for (let attr of Object.values(g.attributes)) assert.ok(attr.array.every(Number.isFinite), name)
        assert.ok(g.index.array.every((v) => v < g.attributes.position.count))
      }
    for (let key of ['glass', 'tail', 'paint', 'carbon', 'plate', 'stop', 'head', 'brand'])
      assert.ok(parts.skin.has(key), key)
    const length = (part) => {
      let a = Infinity,
        b = -Infinity
      for (let g of part.values()) {
        g.computeBoundingBox()
        a = Math.min(a, g.boundingBox.min.z)
        b = Math.max(b, g.boundingBox.max.z)
      }
      return b - a
    }
    const m = length(parts.skin)
    assert.ok(m > 4.6 && m < 5.1 && Math.abs(m - length(parts.distance)) < 0.08)
    bounds.add(Math.round(m * 100))
    const tyre = parts.wheel.get('rubber')
    tyre.computeBoundingBox()
    assert.ok(Math.abs(tyre.boundingBox.max.y - 0.371) < 0.001)
    const tips = outlets(i)
    assert.equal(tips.length, i === 0 ? 4 : 2)
    assert.ok(tips.every(([x, y, z]) => y > 0.23 && z > 2.25 && tips.some(([other]) => other === -x)))
  }
  assert.equal(bounds.size, 3)
})
test('Close rivals and long-lens replays retain the full body even after a mirror pass', () => {
  const car = { g: new Group(), root: new Group(), proxy: new Group(), body: new Group() }
  const detail = (d, p = 470, mirror = false) => {
    Car.prototype.detail.call(car, new Vector3(0, 0, d), p, true, mirror)
    assert.notEqual(car.root.visible, car.proxy.visible)
    return car.root.visible
  }
  assert.ok(!detail(65))
  assert.ok(detail(11))
  assert.ok(detail(13))
  assert.ok(!detail(13, 300, true))
  assert.ok(detail(13))
  assert.ok(!detail(32))
  assert.ok(detail(32, 4200))
})
test('Scenery culling is local to each view and preserves offscreen shadow casters', () => {
  const scene = new Scene(),
    world = new Scenery(),
    sun = new DirectionalLight()
  const camera = new PerspectiveCamera(65, 1, 0.1, 100)
  const renderer = { shadowMap: { enabled: true, autoUpdate: true } }
  sun.position.set(0, 0, 30)
  scene.add(world, sun, sun.target)
  const front = new Mesh(new BoxGeometry(1, 1, 1, 6, 6, 6))
  const back = front.clone(),
    caster = front.clone(),
    hidden = front.clone()
  front.position.z = -12
  back.position.set(-3, 0, 12)
  caster.position.set(3, 0, 12)
  caster.castShadow = true
  hidden.position.z = 12
  hidden.visible = false
  world.add(front, back, caster, hidden)
  world.seal(scene, sun)
  scene.updateMatrixWorld(true)
  const visible = () => world.children.map((o) => o.visible)
  const pass = (expected) => {
    camera.updateMatrixWorld()
    scene.onBeforeRender(renderer, scene, camera)
    assert.deepEqual(visible(), expected)
    scene.onAfterRender(renderer, scene, camera)
    assert.deepEqual(visible(), [true, true, true, false])
  }
  pass([true, false, true, false])
  renderer.shadowMap.autoUpdate = false
  pass([true, false, false, false])
  camera.rotation.y = Math.PI
  pass([false, true, true, false])
})
test('Mobile reflections and quality changes restore layers, instance data and shadows', () => {
  const scene = new Scene(),
    mesh = new InstancedMesh(new BoxGeometry(), undefined, 2)
  mesh.material.userData.surfaceKind = 'ivy'
  mesh.castShadow = true
  mesh.layers.enable(4)
  mesh.setMatrixAt(0, new Matrix4())
  mesh.setMatrixAt(1, new Matrix4().makeTranslation(100, 0, 0))
  mesh.setColorAt(0, new Color(0xff0000))
  mesh.setColorAt(1, new Color(0x00ff00))
  scene.add(mesh)
  const { instanceMatrix, instanceColor } = mesh,
    mask = mesh.layers.mask
  const compact = new CompactScene(scene, true)
  compact.update(new Vector3(), true)
  assert.equal(mesh.count, 1)
  assert.equal(mesh.castShadow, false)
  compact.secondary(true)
  assert.equal(mesh.layers.mask, 0)
  compact.secondary(false)
  assert.equal(mesh.layers.mask, mask)
  const eye = new Vector3(100, 0, 0)
  compact.update(eye, true)
  assert.equal(mesh.count, 1)
  assert.equal(mesh.instanceMatrix.array[12], 100)
  assert.deepEqual([...mesh.instanceColor.array.slice(0, 3)], [0, 1, 0])
  compact.secondary(true)
  compact.update(eye, false)
  assert.equal(mesh.layers.mask, mask)
  assert.equal(mesh.castShadow, true)
  assert.equal(mesh.count, 2)
  assert.equal(mesh.instanceMatrix, instanceMatrix)
  assert.equal(mesh.instanceColor, instanceColor)
})
test('Mobile view lists retain scene order, nested groups and all full-detail children', () => {
  const scene = new Scene(),
    world = new Scenery(),
    camera = new PerspectiveCamera()
  const renderer = { shadowMap: { enabled: false } }
  const close = new Mesh(new BoxGeometry()),
    far = close.clone(),
    rail = close.clone()
  const nested = new Group()
  nested.add(close.clone())
  close.position.z = -20
  far.position.z = -350
  rail.position.z = -142
  scene.add(world)
  world.add(close, far, nested, rail)
  world.seal(scene, new DirectionalLight())
  const compact = new CompactScene(scene, true, world)
  function check(expected) {
    scene.onBeforeRender(renderer, scene, camera)
    assert.deepEqual(
      world.children.map((o) => o.id),
      expected.map((o) => o.id)
    )
    scene.onAfterRender(renderer, scene, camera)
    assert.equal(world.children.length, 4)
  }
  compact.update(new Vector3(), true)
  check([close, nested, rail])
  compact.secondary(true)
  check([close, nested])
  compact.secondary(false)
  compact.update(new Vector3(0, 0, -350), true)
  check([far, nested, rail])
  compact.reset()
  check([close, far, nested, rail])
})
test('Packing terrain preserves position, UV precision and normalized lighting', () => {
  const g = landscape.groups.find((q) => q.levels).levels[0].clone(),
    before = g.clone()
  packSurface(g)
  assert.deepEqual(g.attributes.position.array, before.attributes.position.array)
  for (const [k, tol] of [
    ['normal', 0.004],
    ['color', 0.002],
    ['uv', 0.00002],
  ]) {
    let a = before.attributes[k],
      b = g.attributes[k]
    assert.ok(b.array.byteLength < a.array.byteLength)
    for (let i = 0; i < a.count; i += 13)
      for (let j = 0; j < a.itemSize; j++) {
        assert.ok(Math.abs(a.getComponent(i, j) - b.getComponent(i, j)) < tol)
      }
  }
})
