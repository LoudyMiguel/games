import * as T from 'three'
import {
  V,
  C,
  PI,
  TAU,
  clamp,
  mix,
  smooth,
  noise,
  rng,
  abs,
  pow,
  sin,
  cos,
  exp,
  min,
  max,
  floor,
  round,
  obj,
  group,
  meshGeometry,
  Batch,
  Instances,
  texture,
  planeTex,
  boxGeo,
} from './core.mjs'
import {
  nearest,
  road,
  length,
  HW,
  bridges,
  onBridge,
  marks,
  at,
  START,
  END,
  bends,
  checkpoints,
  walls,
} from './track.mjs'
import { lam, air, U } from './light.mjs'
import { Runoff } from './runoff.mjs'
import { beam, scupper, Edges } from './verge.mjs'
import { nearestLamps } from './lamplight.mjs'
import { triangle } from './breeze.mjs'
import { RoadFurniture, reflectiveSheet } from './fittings.mjs'
import { height } from './land.mjs'
const chalk = C(0xf9f5e7),
  yellow = C(0xffbd15),
  metal = C(0x93989b),
  black = C(0x20272b),
  stone = C(0x8a7c69),
  concrete = C(0xaaadae),
  dark = C(0x36393a),
  safety = C(0xc8361a)
const two = { side: T.DoubleSide }
const metalM = lam('steel', two),
  cast = lam('concrete', two),
  railM = lam('', two),
  stoneM = lam('stone', two),
  bankM = lam('bank', two)
export function highway(scene) {
  const wetBanks = new Runoff(),
    facings = new Batch(),
    backfill = new Batch(),
    cap = lam('garden', two)
  const p = new Batch(),
    r = new Batch(),
    con = new Batch(),
    rocks = new Batch()
  const surf = lam('road', two)
  let poles = new Instances(boxGeo, lam('steel', { vertexColors: false })),
    dots = new Instances(boxGeo, air(new T.MeshBasicMaterial()))
  let signs = new Instances(boxGeo, lam('', { vertexColors: false })),
    faces = new Instances(boxGeo, lam('lamp', { vertexColors: false }))
  let sets = [],
    edges = new Edges()
  function strip(b, s, t, a, h, c, k, col, u = 0, v = 1, depth = 1) {
    let A = at(s, a, h),
      B = at(s, c, k),
      D = at(t, a, h),
      E = at(t, c, k)
    let m = b.v(A.x, A.y, A.z, col, u, 0)
    b.v(B.x, B.y, B.z, col, u, depth)
    b.v(E.x, E.y, E.z, col, v, depth)
    b.v(D.x, D.y, D.z, col, v, 0)
    b.i.push(m, m + 1, m + 2, m, m + 2, m + 3)
  }
  for (let i = 0; i < length; i += 120) {
    let end = min(i + 120, length),
      set = group(scene)
    sets.push({ o: set, p: road(i + 60) })
    for (let s = i; s <= end; s += 1) {
      let v = road(s),
        n = V(-v.rx * v.bank - v.rz * v.grade, 1, -v.rz * v.bank + v.rx * v.grade).normalize()
      for (let j of [-HW, HW]) {
        let a = at(s, j)
        let k = p.v(a.x, a.y, a.z, { r: v.rx, g: v.bank, b: v.rz }, j, s, n)
        if (j > 0 && s > i) p.i.push(k - 3, k - 2, k, k - 3, k, k - 1)
      }
      if (s === end) break
      for (let side of [-1, 1]) {
        let out = side * HW,
          edge = side * (HW + 0.72)
        edges.patch(s, side)
        let bridge = onBridge(s, 3)
        strip(con, s, s + 1, out, 0, edge, 0.04, concrete)
        strip(con, s, s + 1, edge, 0.04, edge, -1.08, dark)
        if (bridge) {
          walls[side > 0 ? 1 : 0][s] = 0.29
          strip(con, s, s + 1, edge, 0.04, edge, 1.04, concrete)
          strip(con, s, s + 1, edge, 1.04, out, 1.04, chalk)
          strip(con, s, s + 1, out, 1.04, out, 0.0, concrete)
          strip(con, s, s + 1, out * 0.999, 0.08, out * 0.999, 0.32, s % 4 < 2 ? yellow : black)
          strip(con, s, s + 1, out * 0.999, 0.79, out * 0.999, 0.89, dark)
        } else {
          let dist = side * 6.4
          strip(con, s, s + 1, dist, 0.05, dist, 0.18, stone)
          strip(con, s, s + 1, dist, 0.18, edge, 0.18, concrete)
          let a = at(floor(s / 12) * 12 + 6, side * 14.55)
          let dh = height(a.x, a.z) - a.y
          if (dh > 1.79) {
            walls[side > 0 ? 1 : 0][s] = clamp(dh / 3.84)
            let h = dh > 3.1 ? 3.19 : 1.98
            let x = side * 6.95,
              x2 = side * (7.29 + h * 0.21)
            strip(facings, s, s + 1, x, -1, x2, h, { r: 1, g: h, b: side }, s, s + 1, h + 1)
            wetBanks.row(s, side, h)
            strip(rocks, s, s + 1, x2, h, x2 + side * 0.67, h, stone, s, s + 1, 0.67)
            // The earth backfill ties the coping of the wall to the actual
            // hillside. Its outside edge disappears into the ground.
            const inner = (t) => at(t, x2 + side * 0.67, h)
            const outer = (t) => {
              let q = at(t, side * 14.68)
              q.y = height(q.x, q.z) - 0.471
              return q
            }
            const bank = C(0x648143)
            backfill.q(inner(s), outer(s), outer(s + 1), inner(s + 1), bank, 1, 1, bank)
            if (s % 12 === 0 || s % 12 === 11) {
              let t = s % 12 === 0 ? s : s + 1
              const q = outer(t),
                bottom = V(q.x, q.y - 2.6, q.z)
              rocks.q(at(t, x, -1), at(t, x2 + side * 0.67, -1), inner(t), at(t, x2, h), stone, 1.55, h + 1)
              rocks.q(at(t, x2 + side * 0.67, -1), bottom, q, inner(t), stone, 6, h + 1)
            }
            strip(con, s, s + 1, x2 - 0.06 * side, h - 0.18, x2 - 0.06 * side, h + 0.06, concrete)
            if (s % 6 === 0) scupper(s, side, poles, dots)
          } else {
            beam(r, strip, s, side, poles, dots)
          }
        }
      }
      if (s % 10 === 0) {
        let a = road(s, 0, 0.016)
        dots.place(a.x, a.y, a.z, 0.105, 0.023, 0.19, -a.yaw, chalk)
      }
    }
    edges.flush(scene, i + 60)
    wetBanks.flush(scene, i + 60)
    facings.finish(scene, bankM)
    backfill.finish(scene, cap)
    let o = p.finish(scene, surf, false)
    o.receiveShadow = true
    con.finish(scene, cast)
    rocks.finish(scene, stoneM)
    r.finish(set, metalM)
    poles.finish(set)
    dots.finish(set, false, false)
  }
  for (let [start, end] of bridges) {
    for (let s = start - 1; s < end + 1; s += 2) strip(con, s, s + 2, -6.89, -1.01, 6.89, -1.01, dark)
    for (let s = start + 7; s < end; s += 33) {
      let a = road(s)
      con.box(a.x, a.y - 2.21, a.z, 13.9, 2.41, 4.2, concrete, -a.yaw, true)
      let toe = a.y - 6
      for (let i of [-1, 1])
        for (let j of [-1, 1]) {
          const x = a.x + a.rx * 3.65 * i + a.rz * 2.03 * j,
            z = a.z + a.rz * 3.65 * i - a.rx * 2.03 * j
          toe = min(toe, height(x, z) - 1.34)
        }
      con.box(a.x, (toe + a.y - 3.14) * 0.5, a.z, 7.1, a.y - 3.14 - toe, 3.8, concrete, -a.yaw, true)
      if (a.y - toe > 10) {
        con.box(a.x, toe + 1.41, a.z, 9.27, 2.18, 5.46, concrete, -a.yaw, true)
        for (let i of [-1, 1]) {
          let x = a.x + a.rx * i * 2.96,
            z = a.z + a.rz * i * 2.96
          con.box(x, (toe + a.y - 3.27) * 0.5, z, 0.917, a.y - toe - 3.26, 4.12, concrete, -a.yaw, true)
        }
      }
    }
  }
  con.finish(scene, cast)
  const chevrons = [-1, 1].map(
    (sign) =>
      new Instances(
        new T.PlaneGeometry(1, 1),
        air(
          planeTex(128, 128, (g, w, h) => {
            g.fillStyle = '#272520'
            g.fillRect(0, 0, w, h)
            g.fillStyle = '#ffb816'
            g.fillRect(4, 4, w - 8, h - 8)
            g.fillStyle = '#141716'
            g.translate(64, 64)
            g.scale(sign, 1)
            g.beginPath()
            g.moveTo(-46, -54)
            g.lineTo(2, -54)
            g.lineTo(46, 0)
            g.lineTo(2, 54)
            g.lineTo(-46, 54)
            g.lineTo(-2, 0)
            g.fill()
          })
        )
      )
  )
  for (let { s, k } of bends) {
    if (abs(k) < 0.0109) continue
    let sign = Math.sign(k),
      sharp = abs(k) > 0.022,
      N = sharp ? 9 : 4
    for (let i = 0; i < N; i++) {
      let d = s + (i - N / 2 + 0.5) * (sharp ? 10 : 13)
      let a = road(d, -sign * 6.82)
      signs.place(a.x, a.y + 1.09, a.z, 0.091, 2.21, 0.095, -a.yaw, metal)
      for (let dir of [-1, 1]) {
        let ry = -a.yaw + sign * dir * 0.44 + (dir < 0 ? PI : 0),
          side = sign * dir
        chevrons[side === 1 ? 1 : 0].place(
          a.x + sin(ry) * 0.064,
          a.y + 2.12,
          a.z + cos(ry) * 0.064,
          1.12,
          1.15,
          1,
          ry,
          null
        )
      }
    }
  }
  signs.finish(scene)
  for (let f of chevrons) f.finish(scene, false, false)
  const lamps = new Batch(),
    lit = []
  const lightMap = texture(128, 128, (g, w, h) => {
    let a = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    a.addColorStop(0, '#ffecd1')
    a.addColorStop(0.08, '#fff0d1da')
    a.addColorStop(0.172, '#ffde905e')
    a.addColorStop(0.37, '#ffbd6a20')
    a.addColorStop(0.67, '#ffe3bf06')
    a.addColorStop(1, '#ffdeb100')
    g.fillStyle = a
    g.fillRect(0, 0, w, h)
  })
  const shine = new T.SpriteMaterial({
    map: lightMap,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  for (let s = 20; s < length; s += 31) {
    let bridge = onBridge(s),
      show =
        bridge ||
        s < 330 ||
        s > length - 410 ||
        (s > 1890 && s < 2230) ||
        (s > 3110 && s < 3500) ||
        (s > 4660 && s < 5300)
    if (!show) continue
    // Frame the view out of the grid instead of lining up the first
    // lamp column with the stone tower across the ravine.
    const station = s < 158 ? s - 10 : s
    for (let dir of bridge || s < 250 || s > length - 360 ? [-1, 1] : [1]) {
      let a = at(station, dir * 7.15, -1.7),
        b = at(station, dir * 7.15, 7.55),
        c = at(station, dir * 5.4, 8.33),
        d = at(station, dir * 4.64, 8.33)
      lamps.rod(a, b, 0.115, metal, 0.068)
      lamps.rod(b, c, 0.068, metal, 0.06)
      lamps.rod(c, d, 0.13, dark, 0.121)
      let v = road(station, dir * 4.95, 8.22)
      faces.place(v.x, v.y, v.z, 1.03, 0.085, 0.235, -v.yaw, C(0xffedcb))
      let glow = new T.Sprite(shine)
      glow.scale.set(5.3, 3.36, 1)
      glow.position.set(v.x, v.y - 0.04, v.z)
      scene.add(glow)
      lit.push(glow)
    }
  }
  lamps.finish(scene, metalM)
  faces.finish(scene, false, false)
  return {
    surf,
    update(pos, lite) {
      edges.update(pos, lite)
      wetBanks.update(pos, lite)
      shine.opacity = U.uDusk.value * 0.54
      for (let o of lit) o.visible = shine.opacity > 0.06 && o.position.distanceToSquared(pos) < 258 ** 2
      nearestLamps(U, lit, pos)
      for (let { o, p } of sets) o.visible = (pos.x - p.x) ** 2 + (pos.z - p.z) ** 2 < (lite ? 240 : 545) ** 2
    },
  }
}
function pattern(g, w, h) {
  g.save()
  g.fillStyle = '#14ada3'
  for (let x = -h; x < 2 * w; x += h * 0.48) {
    g.beginPath()
    g.moveTo(x, 0)
    g.lineTo(x + h * 0.3, 0)
    g.lineTo(x - h * 0.45, h)
    g.lineTo(x - h * 0.75, h)
    g.fill()
  }
  g.restore()
}
function bannerTex(txt, arabic = false) {
  return air(
    planeTex(1536, 192, (g, w, h) => {
      g.fillStyle = '#0b222a'
      g.fillRect(0, 0, w, h)
      pattern(g, w, h)
      g.fillStyle = '#0b222a'
      g.beginPath()
      g.moveTo(300, 0)
      g.lineTo(w - 155, 0)
      g.lineTo(w - 300, h)
      g.lineTo(155, h)
      g.fill()
      g.fillStyle = '#e4ff30'
      g.fillRect(0, 0, w, 9)
      g.fillRect(0, h - 9, w, 9)
      g.font = arabic ? '900 133px Cairo' : 'italic 800 138px Barlow'
      g.fillStyle = '#fff'
      g.textAlign = 'center'
      if (arabic) g.direction = 'rtl'
      g.fillText(txt, w / 2, arabic ? 130 : 141)
    })
  )
}
function signMat(en, ar) {
  return air(
    planeTex(768, 352, (g, w, h) => {
      g.fillStyle = '#07583f'
      g.fillRect(0, 0, w, h)
      g.strokeStyle = 'white'
      g.lineWidth = 8
      g.beginPath()
      g.roundRect(12, 12, w - 24, h - 24, 18)
      g.stroke()
      g.fillStyle = '#ffffff'
      g.textAlign = 'center'
      g.font = '700 94px Cairo'
      g.fillText(ar, 319, 144, 529)
      g.font = '600 71px Outfit'
      g.fillText(en, 319, 266, 542)
      g.lineWidth = 19
      g.beginPath()
      g.moveTo(651, 236)
      g.lineTo(651, 112)
      g.moveTo(601, 163)
      g.lineTo(651, 106)
      g.lineTo(701, 163)
      g.stroke()
      reflectiveSheet(g, w, h)
    })
  )
}
export function circuit(scene, ui) {
  let flags = new Batch(),
    structures = new Batch(),
    arches = []
  let flagMat = air(
    planeTex(128, 512, (g, w, h) => {
      g.fillStyle = '#dafa36'
      g.fillRect(0, 0, w, h)
      g.fillStyle = '#082127'
      g.translate(w * 0.72, h * 0.92)
      g.rotate(-PI / 2)
      g.font = 'italic 800 89px Barlow'
      g.fillText('RUSH  //', 0, 0)
    }),
    'banner'
  )
  let banner = [bannerTex('MOUNTAIN   //   RUSH'), bannerTex('FINISH')]
  let flagMesh = new Instances(new T.PlaneGeometry(1, 1, 9, 16), flagMat)
  function fins(s, n, spacing) {
    for (let j = -n; j <= n; j++)
      for (let side of [-1, 1]) {
        let d = s + j * spacing
        if (abs(d - s) < 2) continue
        let a = road(d, side * 6.8)
        structures.rod(V(a.x, a.y - 1, a.z), V(a.x, a.y + 5.1, a.z), 0.044, metal)
        flagMesh.place(
          a.x + side * a.rx * 0.42,
          a.y + 3.18,
          a.z + side * a.rz * 0.42,
          0.94,
          3.76,
          1,
          -a.yaw + side * 0.43,
          null
        )
      }
  }
  function gate(s) {
    let p = road(s),
      g = group(scene, p.x, p.y, p.z)
    g.rotation.y = -p.yaw
    let a = new T.PlaneGeometry(14.45, 1.83),
      o = obj(g, a, banner[0], 0, 6.46, 0.52),
      o2 = obj(g, a, banner[0], 0, 6.46, -0.52)
    o2.rotation.y = PI
    arches.push([o, o2])
    structures.box(p.x, p.y + 6.46, p.z, 14.47, 1.85, 1.02, black, -p.yaw, true)
    for (let side of [-1, 1]) {
      let a = road(s, side * 6.79)
      structures.box(a.x, p.y + 2.58, a.z, 0.84, 6.4, 0.94, black, -p.yaw)
      structures.box(
        a.x - side * a.rx * 0.425,
        p.y + 3.6,
        a.z - side * a.rz * 0.425,
        0.04,
        4.5,
        0.97,
        C(0xdafa36),
        -p.yaw
      )
    }
    for (let i = -12; i < 12; i++)
      for (let j = 0; j < 2; j++) {
        flags.q(
          at(s + j * 0.5, i * 0.5, 0.024),
          at(s + j * 0.5, i * 0.5 + 0.5, 0.024),
          at(s + 0.5 + j * 0.5, i * 0.5 + 0.5, 0.024),
          at(s + 0.5 + j * 0.5, i * 0.5, 0.024),
          (i + j) % 2 ? chalk : black
        )
      }
    fins(s, 3, 7.53)
  }
  gate(START)
  gate(END)
  // Woven festival pennants suspended above the village streets.
  let fabric = new Batch(),
    hues = [0x08b49b, 0xffce19, 0xeff6da, 0x1b7b64, 0xd55932].map(C)
  for (let s of [203, 238, 1925, 1954, 1987, 3182, 3212, 3241, 4765, 4793, 4829, 6607, 6647]) {
    let A = at(s, -7.27, 7.42),
      B = at(s, 7.27, 7.42)
    for (let i of [-1, 1]) structures.rod(at(s, i * 7.27, -2.4), at(s, i * 7.27, 7.67), 0.067, metal, 0.053)
    const pin = (t) => {
      let v = A.clone().lerp(B, t)
      v.y -= 1.03 * 4 * t * (1 - t)
      return v
    }
    for (let j = 0; j < 23; j++) {
      let a = pin(j / 23),
        b = pin((j + 1) / 23),
        q = pin((j + 0.53) / 23)
      q.y -= 0.66 + 0.12 * sin(s + j)
      q.x += 0.1
      q.z += 0.16
      structures.rod(a, b, 0.014, black, 0.014, 4, false)
      triangle(fabric, a, b, q, hues[(j + s) % 5], j + 0.1 * s)
    }
  }
  fabric.finish(scene, lam('pennant', two))
  let m = air(
    planeTex(256, 1024, (g, w, h) => {
      g.fillStyle = '#0f3838'
      g.fillRect(0, 0, w, h)
      g.fillStyle = '#e2ff2f'
      g.fillRect(0, 0, w, 161)
      g.fillRect(0, h - 161, w, 161)
      g.save()
      g.translate(174, 790)
      g.rotate(-PI / 2)
      g.fillStyle = '#fff'
      g.font = 'italic 800 151px Barlow'
      g.fillText('SECTOR', 0, 0, 580)
      g.restore()
    })
  )
  m.side = T.FrontSide
  for (let s of checkpoints)
    for (let side of [-1, 1]) {
      let p = road(s, side * 7.41)
      let o = obj(scene, new T.PlaneGeometry(1.24, 4.96), m, p.x, p.y + 3.62, p.z)
      o.rotation.y = -p.yaw
      let back = o.clone()
      back.rotation.y += PI
      back.position.add(V(-p.rz, 0, p.rx).multiplyScalar(0.06))
      scene.add(back)
      structures.box(p.x, p.y + 2.49, p.z, 0.24, 7.22, 0.18, black, -p.yaw)
      structures.box(p.x, p.y + 3.621, p.z, 1.228, 4.947, 0.68, black, -p.yaw)
      o.position.add(V(-p.rz, 0, p.rx).multiplyScalar(0.36))
      back.position.add(V(p.rz, 0, -p.rx).multiplyScalar(0.42))
    }
  let furniture = new RoadFurniture()
  let dest = [
    ['Fayfa', 'فيفاء'],
    ['Mountain Pass', 'الممر الجبلي'],
    ['Al Qimmah', 'القمة'],
    ['Jazan', 'جازان'],
    ['Valley Road', 'طريق الوادي'],
  ].map((v) => signMat(...v))
  for (let m of dest) m.side = T.FrontSide
  for (let [s, i, dir] of [
    [289, 0, 1],
    [845, 1, 1],
    [1980, 0, 1],
    [2740, 1, 1],
    [3540, 2, 1],
    [4698, 0, 1],
    [5610, 2, 1],
    [6568, 2, 1],
    [6570, 3, -1],
    [5183, 4, -1],
    [4240, 3, -1],
    [3285, 4, -1],
    [2524, 3, -1],
    [1840, 4, -1],
    [538, 3, -1],
  ]) {
    furniture.sign(scene, s, dir, dest[i])
  }
  furniture.finish(scene)
  structures.finish(scene, railM)
  flags.finish(scene, railM)
  flagMesh.finish(scene)
  let arabicStart
  return function (dir) {
    const start = ui?.ar ? (arabicStart ??= bannerTex(ui.l('gameTitle'), true)) : banner[0]
    for (let i = 0; i < 2; i++)
      for (let o of arches[i]) o.material = i === (dir === 1 ? 0 : 1) ? start : banner[1]
  }
}
