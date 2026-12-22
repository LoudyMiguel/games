import * as T from 'three'

// The roads, buildings and vegetation have fixed world transforms. The moving
// parts of foliage and flags live in shaders. Keep the original scene order and
// leave vehicles, lights, sky and particle systems outside this subtree.
export class Scenery extends T.Object3D {
  seal(scene, sun) {
    super.updateMatrixWorld(true)
    this.fixed = true
    const entries = (this.entries = []),
      hidden = [],
      unlit = [],
      frustum = new T.Frustum(),
      clip = new T.Matrix4()
    const all = this.children
    this.traverse((o) => {
      if (!o.isMesh || !o.frustumCulled || o.children.length || o.material.isShaderMaterial) return
      const g = o.geometry
      if (!g?.attributes.position) return
      const count = (g.index?.count || g.attributes.position.count) * (o.isInstancedMesh ? o.count : 1)
      if (count < 720) return
      const src = o.isInstancedMesh ? o : g
      if (!src.boundingBox) src.computeBoundingBox()
      // All terrain detail levels share these vertices. Instance bounds contain
      // the full population, including any instances removed by the mobile path.
      const box = src.boundingBox.clone().applyMatrix4(o.matrixWorld)
      if (box.isEmpty()) return
      box.expandByScalar(2.5)
      entries.push({ o, box })
    })
    scene.onBeforeRender = (renderer, _, camera) => {
      // Cull per view, including the oblique wet road, rear-view and cube faces.
      // A main pass can also draw shadows outside the eye's view. Keep the
      // entire orthographic light volume, even behind the car, for that pass.
      frustum.setFromProjectionMatrix(
        clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      )
      const shadows = renderer.shadowMap
      const keep = shadows.enabled && (shadows.autoUpdate || shadows.needsUpdate)
      // The renderer has updated the light and target world transforms. Use
      // the same six planes it will use when the shadow pass actually runs.
      if (keep) sun.shadow.updateMatrices(sun)
      const light = keep && sun.shadow.getFrustum()
      // Omit only leaves that already have no active rendering layer. The
      // full child list is restored before any other scene operations.
      if (this.view) this.children = this.view.children
      const list = this.view?.entries || entries
      for (let i = 0; i < list.length; i++) {
        const { o, box } = list[i]
        if (!o.visible || !o.parent.visible || !o.layers.test(camera.layers)) continue
        if (light && o.castShadow) {
          if (light.intersectsBox(box)) continue
          unlit.push(o)
          o.castShadow = false
        }
        if (!frustum.intersectsBox(box)) {
          hidden.push(o)
          o.visible = false
        }
      }
    }
    scene.onAfterRender = () => {
      this.children = all
      for (let i = 0; i < hidden.length; i++) hidden[i].visible = true
      for (let i = 0; i < unlit.length; i++) unlit[i].castShadow = true
      hidden.length = unlit.length = 0
    }
  }
  // Build the two phone draw lists in scene order, reusing the layer
  // decisions already made by CompactScene for the current road section.
  bindMobile(objects) {
    const index = new Map(objects.map((q) => [q.o, q]))
    const children = this.children.map((o) => ({ o, q: o.children.length ? null : index.get(o) }))
    for (const e of this.entries) e.q = index.get(e.o)
    const main = { entries: [], children: [] },
      mirror = { entries: [], children: [] }
    return {
      update: () => {
        main.children.length = mirror.children.length = 0
        main.entries.length = mirror.entries.length = 0
        for (const { o, q } of children) {
          if (!q || q.on) main.children.push(o)
          if (!q || q.wet) mirror.children.push(o)
        }
        for (const e of this.entries) {
          if (!e.q || e.q.on) main.entries.push(e)
          if (!e.q || e.q.wet) mirror.entries.push(e)
        }
        this.view = main
      },
      secondary: (wet) => {
        this.view = wet ? mirror : main
      },
      reset: () => {
        this.view = null
      },
    }
  }
  updateMatrixWorld(force) {
    if (!this.fixed) super.updateMatrixWorld(force)
  }
}
