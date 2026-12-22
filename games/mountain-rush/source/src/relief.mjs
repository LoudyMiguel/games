import packed from '../../assets/terrain/relief.bin'
import { unpackTerrain } from './range.mjs'
import { assetBytes } from './bytes.mjs'
export async function readRelief() {
  return unpackTerrain(await assetBytes(packed))
}
