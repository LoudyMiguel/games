import * as T from 'three'
import { texture, TAU, PI, cos, sin } from './core.mjs'
import { air, U } from './light.mjs'
import { sidewall } from './rims.mjs'
import { rotorMap } from './runningGear.mjs'

export const solid = (c) => air(new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }))
function metal(c, m = 0.6, r = 0.27, e = 0.85, type = '') {
  return air(
    new T.MeshStandardMaterial({
      color: c,
      metalness: m,
      roughness: r,
      envMapIntensity: e,
      side: T.DoubleSide,
    }),
    type
  )
}
function lit(r, g, b) {
  let m = solid(0xffffff)
  m.color.setRGB(r, g, b)
  return m
}
function mapLabel(w, h, draw) {
  return air(new T.MeshBasicMaterial({ map: texture(w, h, draw), alphaTest: 0.43, side: T.DoubleSide }))
}
function honeycomb() {
  const m = metal(0xffffff, 0.44, 0.42, 0.256)
  m.map = texture(512, 512, (g, w, h) => {
    g.fillStyle = '#030509'
    g.fillRect(0, 0, w, h)
    for (let j = -1; j <= 13; j++)
      for (let k = -1; k <= 9; k++) {
        const cx = (w * (k + (j % 2) * 0.5)) / 8,
          cy = (h * j) / 10
        const outline = (off, r, col) => {
          g.fillStyle = col
          g.beginPath()
          for (let i = 0; i < 6; i++) {
            let a = (TAU * i) / 6
            g.lineTo(cx + sin(a) * r, cy + cos(a) * r + off)
          }
          g.closePath()
          g.fill()
        }
        outline(0, 34.5, '#656871')
        outline(-2, 31.1, '#22252c')
        outline(-4, 28, '#08090d')
      }
  })
  m.map.wrapS = m.map.wrapT = T.RepeatWrapping
  return m
}
let common, sets
export const raceNumbers = ['07', '38', '24', '63', '91', '12']
export function numberPlate(id) {
  return mapLabel(512, 136, (g, w, h) => {
    let number = '0' + raceNumbers[id],
      ar = number.split('').map((x) => '٠١٢٣٤٥٦٧٨٩'[+x])
    g.fillStyle = '#e7e7dc'
    g.fillRect(0, 0, w, h)
    g.strokeStyle = '#181d24'
    g.lineWidth = 5
    g.strokeRect(4, 4, 504, 128)
    g.fillStyle = '#171c24'
    g.textAlign = 'center'
    g.font = 'bold 48px Cairo'
    g.fillText('ف ي ف', 331, 51)
    g.font = 'bold 44px Arial'
    g.fillText(ar.join(' '), 115, 47)
    g.fillRect(8, 63, 430, 4)
    g.fillRect(223, 6, 4, 125)
    g.fillRect(440, 6, 4, 125)
    g.font = 'bold 51px Arial'
    g.fillText(number.split('').join(' '), 116, 117)
    g.fillText('F Y F', 332, 117)
    g.font = 'bold 24px Arial'
    g.fillText('KSA', 475, 114)
    g.fillStyle = '#007453'
    g.fillRect(453, 14, 42, 68)
    g.strokeStyle = 'white'
    g.lineWidth = 3
    for (let i = -2; i <= 2; i++) {
      g.beginPath()
      g.moveTo(474, 57)
      g.quadraticCurveTo(474, 21, 474 + 8 * i, 26 + Math.abs(i) * 7)
      g.stroke()
    }
    for (let s of [-1, 1]) {
      g.beginPath()
      g.moveTo(474 - s * 13, 69)
      g.lineTo(474 + s * 13, 55)
      g.stroke()
    }
  })
}
function init() {
  U.uSidewall = { value: sidewall() }
  let glass = metal(0x14202e, 0.37, 0.09, 0.26, 'windscreen')
  glass.transparent = true
  glass.depthWrite = false
  glass.opacity = 0.62
  glass.forceSinglePass = true
  const bayglass = metal(0x12202d, 0.27, 0.124, 0.17, 'windscreen')
  bayglass.transparent = true
  bayglass.depthWrite = false
  bayglass.opacity = 0.42
  bayglass.forceSinglePass = true
  const rotor = metal(0xdadce1, 0.74, 0.44, 0.68)
  rotor.map = rotorMap()
  const glow = texture(128, 128, (g, w, h) => {
    const a = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    a.addColorStop(0, 'rgba(255,255,255,1)')
    a.addColorStop(0.16, 'rgba(255,255,255,.64)')
    a.addColorStop(0.4, 'rgba(255,255,255,.16)')
    a.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = a
    g.fillRect(0, 0, w, h)
  })
  common = {
    rubber: metal(0x1b1b1d, 0.045, 0.54, 0.29, 'tread'),
    carbon: metal(0x1e222c, 0.51, 0.296, 0.37, 'carbon'),
    black: metal(0x080b10, 0.18, 0.41, 0.235),
    silver: metal(0xdee1e6, 0.861, 0.183, 0.928),
    alloy: metal(0x616876, 0.81, 0.256, 0.817),
    satin: metal(0x272935, 0.744, 0.242, 0.455, 'satin'),
    glass,
    bayglass,
    mirror: metal(0xdde6f1, 0.956, 0.068, 1.04, 'windscreen'),
    red: metal(0xc71a17, 0.36, 0.21, 0.46),
    titanium: metal(0x354692, 0.775, 0.202, 0.977),
    copper: metal(0x965329, 0.817, 0.259, 0.84),
    gold: metal(0xffbe72, 0.773, 0.166, 0.824),
    wire: metal(0x2f1b11, 0.54, 0.351, 0.37),
    soot: metal(0x151620, 0.298, 0.386, 0.27),
    void: solid(0x030304),
    head: lit(2.56, 2.799, 3.14),
    ice: lit(0.41, 0.584, 0.81),
    amber: lit(1.14, 0.206, 0.018),
    ruby: lit(0.757, 0.019, 0.011),
    grille: honeycomb(),
    rotor,
    glow,
  }
  sets = ['SAQR', 'BARQ', 'NIMR'].map((label, t) => ({
    ...common,
    brand: mapLabel(512, 92, (g, w, h) => {
      g.fillStyle = '#f6f7ff'
      g.textAlign = 'center'
      g.font = 'italic bold 75px Arial'
      g.fillText(label.split('').join('   '), 256, 73)
    }),
    brakeMark: mapLabel(256, 64, (g, w, h) => {
      g.fillStyle = 'white'
      g.textAlign = 'center'
      g.font = 'italic bold 56px Arial'
      g.fillText(label, 128, 56)
    }),
    caliper: metal([0xfb1721, 0xffb40b, 0xf24116][t], 0.31, 0.228, 0.709),
  }))
}
export function finishes(t) {
  if (!common) init()
  return sets[t]
}
