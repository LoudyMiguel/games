import * as T from 'three'
import { V, max, round, clamp } from './core.mjs'
import { road } from './track.mjs'
// The road rises over 430 m and its banking changes sign through the
// switchbacks. Re-fit a local water plane at all four tyre patches every frame.
export function tangentPlane(s, x) {
  const a = road(s - 1.4, x),
    b = road(s + 1.4, x),
    p = road(s, x)
  const up = V(p.rx, p.bank, p.rz)
    .cross(V(b.x - a.x, b.y - a.y, b.z - a.z))
    .normalize()
  return new T.Plane().setFromNormalAndCoplanarPoint(up, V(p.x, p.y, p.z))
}
export class WetMirror {
  constructor(renderer, uniforms) {
    this.r = renderer
    this.u = uniforms
    this.mirror = new T.PerspectiveCamera()
    this.rt = new T.WebGLRenderTarget(32, 32, {
      type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      minFilter: T.LinearMipmapLinearFilter,
      magFilter: T.LinearFilter,
      generateMipmaps: true,
      depthBuffer: true,
      samples: 0,
    })
    this.rt.texture.name = 'Wet road reflection'
    this.u.uMirror = { value: this.rt.texture }
    this.u.uMirrorView = { value: new T.Matrix4() }
    this.u.uMirrorPlane = { value: new T.Vector4() }
    this.u.uMirrorActive = { value: 0 }
  }
  resize(w, h, samples) {
    let q = samples === 4 ? 0.9 : samples === 0 ? 0.46 : 0.692
    this.rt.setSize(max(4, round(w * q)), max(4, round(h * q)))
  }
  render(scene, camera, s, x, surface, sky) {
    const mirror = this.mirror,
      r = this.r,
      u = this.u
    let plane = tangentPlane(s, x),
      n = plane.normal
    let distance = plane.distanceToPoint(camera.position)
    if (distance <= 0.05 || distance > 105) {
      u.uMirrorActive.value = 0
      return
    }
    u.uMirrorActive.value = clamp(1 - (distance - 30) / 75)
    u.uMirrorPlane.value.set(n.x, n.y, n.z, plane.constant)
    const eye = mirror.position.copy(camera.position).addScaledVector(n, -2 * distance)
    const front = camera.getWorldDirection(V()).reflect(n)
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(n)
    mirror.lookAt(front.add(eye))
    mirror.near = camera.near
    mirror.far = camera.far
    mirror.updateMatrixWorld()
    const mat = mirror.projectionMatrix.copy(camera.projectionMatrix)
    const el = mat.elements
    // Widen the mirrored frustum slightly for normal-map perturbations at the edges.
    el[0] *= 0.963
    el[5] *= 0.963
    el[8] *= 0.963
    el[9] *= -0.963
    u.uMirrorView.value.multiplyMatrices(mat, mirror.matrixWorldInverse)
    // Oblique near clipping excludes the underside of the mountain, even
    // on the downhill course. Geometry above the water stays in this pass.
    plane.constant += 0.011
    plane.applyMatrix4(mirror.matrixWorldInverse)
    let clip = new T.Vector4(...plane.normal.toArray(), plane.constant)
    let corner = new T.Vector4(Math.sign(clip.x), Math.sign(clip.y), 1, 1).applyMatrix4(mat.clone().invert())
    clip.multiplyScalar(2 / clip.dot(corner))
    el[2] = clip.x
    el[6] = clip.y
    el[10] = clip.z + 1
    el[14] = clip.w
    mirror.projectionMatrixInverse.copy(mat).invert()
    let shadow = r.shadowMap.autoUpdate,
      prev = r.getRenderTarget()
    let old = sky.position.clone()
    surface.visible = false
    sky.position.copy(eye)
    r.shadowMap.autoUpdate = false
    try {
      r.setRenderTarget(this.rt)
      r.render(scene, mirror)
    } finally {
      r.setRenderTarget(prev)
      r.shadowMap.autoUpdate = shadow
      surface.visible = true
      sky.position.copy(old)
    }
  }
}
