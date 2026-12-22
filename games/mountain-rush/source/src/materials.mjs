import * as T from 'three'
import { arrived, assetBytes } from './bytes.mjs'
export let rawGeometry, species, relief, branchGeometry
import { WIDTH, HEIGHT, waterMap } from './water.mjs'
export const maps = {}
export function scalarTexture(bytes, w, h, mips = true) {
  let tex = new T.DataTexture(bytes, w, h, T.RedFormat, T.UnsignedByteType)
  tex.minFilter = mips ? T.LinearMipmapLinearFilter : T.LinearFilter
  tex.magFilter = T.LinearFilter
  tex.generateMipmaps = mips
  tex.wrapS = T.ClampToEdgeWrapping
  tex.wrapT = T.RepeatWrapping
  tex.needsUpdate = true
  return tex
}
function phoneTexture(t, key) {
  const image = t.image,
    w = image.width,
    h = image.height
  const sky = ['monsoon', 'morning', 'rain', 'dusk'].includes(key)
  const cap = sky
    ? 2048
    : /^leaves/.test(key)
      ? 1782
      : /^tree/.test(key)
        ? 1008
        : ['roadColor', 'roadNormal', 'fineNormal'].includes(key)
          ? 1024
          : 768
  if (w <= cap) return
  const canvas = document.createElement('canvas')
  canvas.width = cap
  canvas.height = Math.round((h * cap) / w)
  const g = canvas.getContext('2d')
  if (!g) return
  g.imageSmoothingQuality = 'high'
  g.drawImage(image, 0, 0, canvas.width, canvas.height)
  t.image = canvas
  t.needsUpdate = true
}
export async function loadSurfaces(phone = false) {
  const [{ surfaces }, collection, survey] = await Promise.all([
    import('./surfaces.mjs'),
    import('./flora.mjs'),
    import('./relief.mjs'),
  ])
  const landscape = survey.readRelief()
  const { plants } = collection
  species = collection.species
  const tex = new T.TextureLoader()
  const jobs = Object.entries({ ...surfaces, ...plants }).map(async ([key, [src, srgb]]) => {
    let t
    for (let turn = 0; !t; turn++) {
      try {
        t = await tex.loadAsync(src)
      } catch (e) {
        if (turn > 2) throw new Error('Could not load ' + src)
        await new Promise((r) => setTimeout(r, 600 * (turn + 1)))
      }
    }
    arrived(src)
    if (phone) phoneTexture(t, key)
    t.name = key
    t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace
    t.wrapS = T.RepeatWrapping
    if (!['monsoon', 'morning', 'rain', 'dusk'].includes(key)) t.wrapT = T.RepeatWrapping
    t.anisotropy = ['roadColor', 'roadNormal', 'fineNormal', 'gutter'].includes(key)
      ? phone
        ? 8
        : 12
      : phone
        ? 2
        : 4
    maps[key] = t
  })
  maps.water = scalarTexture(waterMap(), WIDTH, HEIGHT)
  maps.water.anisotropy = 8
  ;[relief, rawGeometry, branchGeometry] = await Promise.all([
    landscape,
    assetBytes(collection.rawGeometry),
    assetBytes(collection.branches),
    ...jobs,
  ])
}
