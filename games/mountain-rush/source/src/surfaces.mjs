import thicketMap from '../../assets/materials/thicket.webp'
import thicketN from '../../assets/materials/thicketN.jpg'
import aroadColor from '../../assets/materials/roadColor.webp'
import aroadNormal from '../../assets/materials/roadNormal.jpg'
import afineNormal from '../../assets/materials/fineNormal.jpg'
import agutter from '../../assets/materials/gutter.webp'
import arock from '../../assets/materials/rock.webp'
import arockN from '../../assets/materials/rockN.jpg'
import agrass from '../../assets/materials/grass.webp'
import astone from '../../assets/materials/stone.webp'
import astoneN from '../../assets/materials/stoneN.jpg'
import astucco from '../../assets/materials/stucco.webp'
import aconcrete from '../../assets/materials/concrete.webp'
import amoss from '../../assets/materials/moss.webp'
import amonsoon from '../../assets/materials/monsoon.webp'
import amorning from '../../assets/materials/morning.webp'
import arain from '../../assets/materials/rain.webp'
import adusk from '../../assets/materials/dusk.webp'

export const surfaces = {
  roadColor: [aroadColor, true],
  roadNormal: [aroadNormal, false],
  fineNormal: [afineNormal, false],
  gutter: [agutter, true],
  rock: [arock, true],
  rockN: [arockN, false],
  grass: [agrass, true],
  groundCover: [thicketMap, true],
  groundCoverN: [thicketN, false],
  stone: [astone, true],
  stoneN: [astoneN, false],
  stucco: [astucco, true],
  concrete: [aconcrete, true],
  moss: [amoss, true],
  monsoon: [amonsoon, false],
  morning: [amorning, false],
  rain: [arain, false],
  dusk: [adusk, false],
}
