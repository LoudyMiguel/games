import { PI, sin, cos, TAU, mix, abs, min, max, smooth, clamp } from './core.mjs'
import { Coach, steps, station } from './coach.mjs'
import { sides, axleZ, base } from './bodywork.mjs'
import { cabinProfile } from './glasshouse.mjs'
import { pipePoint } from './stern.mjs'

// Silhouette for mirrors and small cars in the distance. Sample the
// production profiles directly to keep the silhouette and graphic
// placement matched. Eight material batches include all four wheels.
function running(c) {
  for (let s of sides)
    for (let i = 0; i < 2; i++) {
      const x = i ? 0.928 : 0.877
      const hoop = (k, r) =>
        steps(15, (u) => [s * (x + k), 0.365 + sin(u * TAU) * r, axleZ[i] + cos(u * TAU) * r])
      c.patch(
        'black',
        [
          [0.15, 0.258],
          [0.151, 0.326],
          [0.116, 0.371],
          [-0.121, 0.371],
          [-0.142, 0.28],
        ].map((a) => hoop(...a))
      )
      c.patch(
        'alloy',
        [
          [0.15, 0.279],
          [0.156, 0.266],
          [0.149, 0.264],
          [0.131, 0.058],
        ].map((a) => hoop(...a))
      )
      c.face('black', hoop(0.133, 0.065).slice(0, -1))
      for (let k = 0; k < 6; k++)
        c.grid('black', 1, 1, (u, v) => {
          let a = ((k + u * 0.65 + 0.313 * v) * TAU) / 6,
            r = 0.069 + 0.181 * v
          return [s * (x + 0.152), 0.365 + r * sin(a), axleZ[i] + r * cos(a)]
        })
    }
}
function screens(c, h) {
  const { top, side, nose, back, start, end } = cabinProfile(h)
  for (let [a, b, m] of [
    [start, nose, 'satin'],
    [nose, back, h.t === 2 ? 'paint' : 'black'],
    [back, end, 'satin'],
  ]) {
    c.grid(m, 8, 5, (u, v) => top(mix(a, b, v), 2 * u - 1))
    for (let s of sides) c.grid(b === end ? 'paint' : 'satin', 5, 2, (u, v) => side(mix(a, b, u), v, s))
  }
  for (let s of sides) {
    c.line(
      'paint',
      steps(10, (u) => top(mix(start, end, u), s)),
      0.022,
      4
    )
    c.rod('satin', top(nose, s), side(start + 0.195, 0.98, s), 0.021, 0.018, 5)
    c.rod('black', side(nose, 0.86, s), [s * 1.08, 0.867, nose - 0.254], 0.026, 0.039, 5)
    c.cuboid('paint', [s * 1.044, 0.888, nose - 0.258], [0.086, 0.04, 0.058])
  }
}
function ends(c, h, s, d) {
  const t = h.t,
    z = d === 1 ? h.b : h.a,
    back = d === 1
  const line = (u) =>
    back
      ? [0.611, 0.633, 0.615][t] + 0.054 * smooth(0.47, 0.94, u)
      : [0.438, 0.335, 0.472][t] + [0.03, 0.107, 0.019][t] * smooth(0.44, 0.973, u)
  const F = (u, v, k) => h.end(d, s * u, mix(h.deck(s * u, z)[1] - 0.047, line(u), v), k)
  c.patch(
    'paint',
    steps(13, (u) => [h.deck(s * u, z), F(u, 0, 0), F(u, 0, -0.023)])
  )
  c.patch(
    'paint',
    steps(13, (u) => [F(u, 1, -0.024), F(u, 1, 0.011), F(u, 1.258, 0.015)])
  )
  c.grid('black', 14, 3, (u, v) => F(u, v, -0.024))
  c.grid('black', 14, 3, (u, v) => h.end(d, s * u, mix(line(u) - 0.041, 0.096, v), -0.024))
  c.grid('paint', 2, 3, (u, v) => h.end(d, s * (0.886 + u * 0.114), mix(line(u), base, v), 0.006 * (1 - u)))
  c.grid('black', 12, 1, (u, v) => h.end(d, s * u, 0.104 + 0.042 * v, 0.048))
  if (back) {
    if (t !== 1)
      c.grid('paint', 13, 2, (u, v) =>
        h.end(d, s * u, 0.422 + u * 0.025 + v * (t === 0 ? 0.101 : 0.159), 0.013)
      )
    else
      c.grid('paint', 6, 2, (u, v) =>
        h.end(d, s * (0.895 - 0.131 * v - 0.102 * u), mix(line(0.866), base, v), 0.011)
      )
    const [cx, y, pz] = pipePoint(t, s)
    for (let k = 0; k < (t === 0 ? 2 : 1); k++) {
      const x = cx + (t === 0 ? (k - 0.5) * 0.177 : 0)
      const r = t === 1 ? 0.103 : 0.084
      const ring = (u, q) => [
        x + (t === 2 ? 0.167 : r) * cos(TAU * u) * q,
        y + r * sin(TAU * u) * q,
        pz + 0.053 * q - 0.271 * (abs(x) - abs(cx)),
      ]
      c.patch('alloy', [steps(10, (u) => ring(u, 1.09)), steps(10, (u) => ring(u, 0.786))])
      c.face('black', steps(10, (u) => ring(u, 0.786)).slice(0, -1))
    }
    if (t === 0) {
      c.grid('tail', 14, 1, (u, v) => F(0.958 * u, 0.172 + 0.139 * v, 0.003))
      c.grid('tail', 10, 1, (u, v) => F(0.354 + 0.605 * u, 0.846 - 0.47 * u * u * u - 0.123 * v, 0.001))
      for (let i = 0; i < 5; i++)
        c.grid('tail', 1, 1, (u, v) => F(0.439 + 0.081 * i + 0.042 * u + 0.049 * v, 0.362 + 0.273 * v, 0.004))
    } else if (t === 1) {
      c.grid('tail', 11, 1, (u, v) => F(0.19 + 0.748 * u, 0.218 + 0.144 * v, 0.004))
      for (let i = 0; i < 3; i++)
        c.grid('tail', 1, 1, (u, v) => F(0.344 + 0.176 * i + 0.042 * u + 0.146 * v, 0.346 + 0.413 * v, 0.004))
    }
  } else {
    if (t !== 2) c.grid('paint', 8, 2, (u, v) => F((t === 0 ? 0.479 : 0.485) * u, v, 0.001))
    if (t === 0) c.grid('head', 9, 1, (u, v) => F(0.498 + 0.453 * u, 0.203 + 0.245 * v, 0.008))
    if (t === 1) c.grid('head', 9, 1, (u, v) => F(0.557 + 0.389 * u, 0.755 - 0.601 * u + 0.16 * v, 0.007))
    c.grid('paint', 1, 2, (u, v) =>
      h.end(
        d,
        s * (t === 1 ? 0.041 + 0.296 * v + 0.111 * u : 0.484 + 0.119 * v + 0.091 * u),
        mix(line(0.58) - 0.04, base, v),
        0.014
      )
    )
  }
  if (t === 2)
    for (let i = 0; i < 2; i++)
      c.grid(back ? 'tail' : 'head', 16, 1, (u, v) => {
        let r = 0.719 + 0.281 * v,
          a = u * TAU,
          x = back ? 0.532 + 0.256 * i : 0.585 + 0.209 * i
        return F(x + (back ? 0.111 : 0.095) * cos(a) * r, 0.48 + 0.414 * sin(a) * r, 0.006)
      })
}
export function distanceCar(h) {
  const c = new Coach(),
    t = h.t
  const rows = h.rows.filter(
    (z, i) =>
      !i ||
      i === h.rows.length - 1 ||
      i % 3 === 0 ||
      axleZ.some((x) => {
        const gap = abs(z - x)
        return (gap > 0.408 && gap < 0.453) || (gap < 0.42 && i % 2 === 0)
      })
  )
  c.patch(
    'paint',
    rows.map((z) => steps(16, (u) => h.deck(sin((u - 0.5) * PI), z)))
  )
  for (let s of sides) {
    c.patch(
      'paint',
      rows.map((z) => [0, 0.258, 0.498, 0.746, 1].map((k) => h.side(s, z, mix(h.arch(z), h.d(z)[4], k))))
    )
    c.patch(
      'black',
      rows.map((z) => [h.side(s, z, h.arch(z)), [s * 0.637, 0.121, h.warp(z, 1, base)]])
    )
    c.cuboid('black', [s * 0.841, 0.144, 0], [0.14, 0.046, 0.948])
    for (let d of sides) ends(c, h, s, d)
    if (t === 1)
      c.face('black', [
        [s * 0.905, 0.552, 0.249],
        [s * 1.049, 0.812, 0.918],
        [s * 1.036, 0.249, 0.834],
      ])
  }
  c.cuboid('black', [0, 0.177, 0], [0.749, 0.061, 2.191])
  if (t === 0) {
    for (let s of sides) {
      c.cuboid('black', [s * 0.491, 1.073, 1.94], [0.019, 0.151, 0.103], 0, [0.54, 0, 0])
      c.cuboid('black', [s * 1.058, 1.245, 2.152], [0.009, 0.083, 0.193])
    }
    c.grid('black', 10, 1, (u, v) => {
      let k = abs(2 * u - 1)
      return [(2 * u - 1) * 1.065, 1.18 + 0.074 * v + 0.038 * k ** 5, 1.865 + 0.333 * v + 0.083 * k * k]
    })
  } else c.cuboid('black', [0, t === 2 ? 1.013 : 0.985, h.b - 0.081], [0.886, 0.031, 0.079])
  const y = t === 1 ? 0.311 : 0.505
  c.grid('plate', 1, 1, (u, v) => [(u - 0.5) * 0.408, y + (v - 0.5) * 0.109, h.b + 0.072, u, v])
  screens(c, h)
  running(c)
  return c.build()
}
