import * as T from 'three'
import { V, C, rng, box } from './core.mjs'
import { U } from './light.mjs'
import { suspendedMist } from './airborne.mjs'
import { Windscreen } from './splatter.mjs'
import { Spray } from './spray.mjs'
export class Effects {
  constructor(scene) {
    const r = (this.r = rng(703))
    this.glass = new Windscreen(U)
    this.spray = new Spray(scene)
    suspendedMist(scene, U)
    const fleck = new T.MeshBasicMaterial({ color: C(0xffac34).multiplyScalar(4) })
    this.sparks = Array.from({ length: 46 }, () => {
      let o = box(scene, fleck, 0, 0, 0, 0.025, 0.025, 0.24, false)
      o.visible = false
      o.v = V()
      o.age = 0
      return o
    })
  }
  reset() {
    this.spray.reset()
    this.glass.reset()
    for (let o of this.sparks) o.visible = false
  }
  hit(c, side) {
    for (let o of this.sparks) {
      o.visible = true
      o.age = 0.14 + this.r() * 0.38
      let p = c.p
      o.position.set(p.x + p.rx * side, p.y + 0.4, p.z + p.rz * side)
      let a = this.r() * 9
      o.v.set(-p.rz * 12 - a * p.rx * side, this.r() * 5, -a * p.rz * side + p.rx * 12)
      o.lookAt(o.position.clone().add(o.v))
    }
  }
  drive(race, dt, lite = false) {
    this.spray.advance(race, dt, lite)
    this.glass.advance(race, dt)
    for (let o of this.sparks)
      if (o.visible) {
        o.age -= dt
        o.v.y -= dt * 13
        o.position.addScaledVector(o.v, dt)
        o.visible = o.age > 0
      }
  }
}
