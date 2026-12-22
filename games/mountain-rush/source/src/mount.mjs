import { V, abs, clamp, max, min, sin, cos, smooth } from './core.mjs'
import { HW, route } from './track.mjs'

// Clearance of a point from a nearby car in the other car's local frame.
// The test extends to the first 1.6 m of the lens frustum, so a close pass
// cannot cover the view with the side of another car.
export function clearance(r, side, hood = false) {
  const c = r.you,
    a = c.p.yaw + c.angle
  let clear = 1e3
  for (let z of hood ? [-0.98, -1.48, -1.91] : [2.65, 1.9, 0.94]) {
    let x = hood ? 0 : 1.63 * side
    let px = c.p.x + cos(a) * x - sin(a) * z,
      pz = c.p.z + sin(a) * x + cos(a) * z
    let p = route(c.d - z, 0, c.dir)
    clear = min(clear, HW - abs((px - p.x) * p.rx + (pz - p.z) * p.rz))
    for (let other of r.cars) {
      if (other === c || abs(other.d - c.d) > 8) continue
      let b = other.p.yaw + other.angle,
        dx = px - other.p.x,
        dz = pz - other.p.z
      let lateral = abs(cos(b) * dx + sin(b) * dz) - 1.09
      let length = abs(cos(b) * dz - sin(b) * dx) - 2.46
      clear = min(clear, max(lateral, length))
    }
  }
  return clear
}
export function chooseMount(r, previous = 1, holdUntil = -1) {
  let side = previous || 1
  let a = clearance(r, side),
    b = clearance(r, -side)
  if (a < 0.28 && b > a + 0.26) {
    side = -side
    a = b
  }
  // Take a stable view from the centre of the hood while boxed in.
  // When seeking a replay, a previous shot's hold should not persist.
  if (a < 0.16) holdUntil = r.clock + 0.48
  if (holdUntil - r.clock > 0.5) holdUntil = -1
  let hood = r.clock < holdUntil
  const gap = hood ? clearance(r, side, true) : a
  return { side, hood, gap, holdUntil }
}
export function wheelMount(cam, r, rot, previous, noise, portrait, zoom) {
  const c = r.you,
    state = cam.userData
  let mount = chooseMount(r, previous, state.mountRace === r ? state.holdUntil : -1)
  state.mountRace = r
  state.holdUntil = mount.holdUntil
  const { side, hood: blocked } = mount
  let h = 0.434 + 0.026 * clamp(c.v / 57) + noise * 0.16
  let camera = blocked ? V(0, 1.224, -0.98) : V(side * 1.63, h, 2.64)
  cam.position.copy(camera.applyQuaternion(rot)).add(V(c.p.x, c.p.y, c.p.z))
  let dir = V(blocked ? 0 : side * (portrait ? 0.01 : -0.042), blocked ? -0.083 : -0.028, -1).applyQuaternion(
    rot
  )
  cam.up.set(0, 1, 0).applyQuaternion(rot)
  cam.lookAt(dir.add(cam.position))
  cam.up.set(0, 1, 0)
  cam.fov = portrait ? 94 : 67 + 3 * clamp(c.v / 57) + zoom * 5
  return side
}
