import * as T from 'three'
import { texture, clamp, mix, smooth, round, PI, sin, cos, TAU } from './core.mjs'
import { rev, timeStr, speedKmh } from './race.mjs'

const pearl = '#e6f2ff',
  cool = '#98a8b8',
  mint = '#5dffe8',
  amber = '#ffd246',
  red = '#ff4a27'
const shape = (g, color, x, y, w, h, r = 0) => {
  g.fillStyle = color
  g.beginPath()
  g.roundRect(x, y, w, h, r)
  g.fill()
}
function label(g, t, x, y, size, c = pearl, font = 'Barlow', align = 'center', slope = false) {
  g.fillStyle = c
  g.textAlign = align
  g.font = (slope ? 'italic 800 ' : '700 ') + size + 'px ' + font
  g.fillText(t, x, y)
}

export class Cluster {
  constructor() {
    this.tex = texture(1024, 368, (g) => (this.g = g))
    this.tex.anisotropy = 4
    this.tex.minFilter = T.LinearFilter
    this.tex.generateMipmaps = false
    this.last = -1e3
  }
  tick(c, r, t, force) {
    if (!force && t >= this.last && t - this.last < 1 / 36) return
    this.last = t
    const g = this.g,
      kmh = speedKmh(c.v)
    g.clearRect(0, 0, 1024, 368)
    shape(g, '#070c14', 0, 0, 1024, 368)
    const halo = g.createRadialGradient(514, 296, 3, 514, 296, 416)
    halo.addColorStop(0, '#354b62')
    halo.addColorStop(0.29, '#203039')
    halo.addColorStop(1, '#0a1117')
    shape(g, halo, 0, 2, 1024, 363)
    let rpm = rev(c.v, c.gear),
      dir = r.dir
    for (let i = 0; i < 36; i++) {
      let u = i / 35
      let a = PI * (1.16 + 0.68 * u),
        x = 512 + cos(a) * 406,
        y = 345 + sin(a) * 294
      let color = u < 0.64 ? mint : u < 0.83 ? amber : red
      g.save()
      g.translate(x, y)
      g.rotate(a + PI * 0.5)
      shape(g, rpm > u ? color : '#334458', -9, -15, 18, 32, 3)
      g.restore()
    }
    for (let i = 0; i < 9; i++) {
      let a = PI * (1.16 + (0.68 * i) / 8)
      label(g, i, 512 + cos(a) * 356, 357 + sin(a) * 271, 25, i > 6 ? red : pearl)
    }
    label(g, kmh, 507, 244, 186, pearl, 'Barlow', 'center', true)
    label(g, 'KM / H', 505, 282, 27, cool, 'Outfit')
    label(g, c.gear, 709, 217, 98, amber, 'Barlow', 'center', true)
    label(g, 'GEAR', 709, 249, 22, cool, 'Outfit')
    label(g, c.boost ? 'BOOST' : 'CHARGE', 297, 171, 23, c.boost ? mint : cool, 'Outfit')
    for (let i = 0; i < 12; i++) shape(g, c.charge * 12 > i ? mint : '#334655', 234 + i * 11, 188, 8, 19, 2)
    label(g, Math.floor(c.charge * 100) + '%', 297, 243, 30)
    label(g, timeStr(r.clock, true), 59, 62, 38)
    label(g, this.model, 960, 62, 31, cool, 'Outfit', 'right')
    label(g, (dir === 1 ? '▲' : '▼') + '   ' + Math.round(c.p.y) + ' M', 41, 349, 21, cool, 'Outfit', 'left')
    label(
      g,
      c.brake ? 'BRAKE' : c.slip > 0.3 ? 'SLIP' : 'SPORT',
      965,
      349,
      28,
      c.brake ? red : c.slip > 0.3 ? amber : mint,
      'Outfit',
      'right'
    )
    shape(g, '#243542', 305, 336, 416, 5, 2)
    shape(g, '#bddd49', 305, 336, 416 * clamp((c.d + 32) / 6812), 5, 2)
    this.tex.needsUpdate = true
  }
}
