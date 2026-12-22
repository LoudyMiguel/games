import { Coach, steps } from './coach.mjs'
import { texture, PI, TAU, sin, cos, abs, mix, clamp, smooth, sqrt, rng } from './core.mjs'
import { sides } from './bodywork.mjs'

export function rotorMap() {
  // A ceramic disc etched with drillings, streaks and radial wear.
  return texture(768, 768, (g, w, h) => {
    let rnd = rng(33712),
      scale = w / 0.489
    g.translate(w / 2, h / 2)
    g.fillStyle = '#757373'
    g.fillRect(-w / 2, -h / 2, w, h)
    for (let j = 0; j < 460; j++) {
      const shade = Math.round(142 + rnd() * 42)
      g.strokeStyle = 'rgb(' + shade + ',' + shade + ',' + (shade - 1) + ')'
      g.lineWidth = 0.8 + rnd() * 0.81
      g.beginPath()
      g.arc(0, 0, (0.104 + j * 0.00026) * scale, 0, TAU)
      g.stroke()
    }
    for (let r of [0.134, 0.135, 0.216, 0.2175, 0.222]) {
      g.strokeStyle = '#686262'
      g.beginPath()
      g.arc(0, 0, r * scale, 0, TAU)
      g.stroke()
    }
    for (let i = 0; i < 28; i++)
      for (let j = 0; j < 4; j++) {
        const r = (0.147 + 0.018 * j + 0.003 * (i % 2)) * scale,
          a = (i * TAU) / 28 + j * 0.057
        let x = r * cos(a),
          y = r * sin(a)
        g.fillStyle = '#eeeeed'
        g.beginPath()
        g.arc(x, y + 1.75, 6.8, 0, TAU)
        g.fill()
        g.fillStyle = '#211e1f'
        g.beginPath()
        g.arc(x, y, 6.75, 0, TAU)
        g.fill()
      }
  })
}
function axisPoint(d, r, a) {
  return [d, r * sin(a), r * cos(a)]
}
function spin(c, m, profile, n = 48, uv = false) {
  c.patch(
    m,
    profile.map(([r, d]) =>
      steps(n, (u) => {
        const p = axisPoint(d, r, TAU * u)
        return uv ? [...p, 0.5 + p[2] / 0.489, 0.5 + p[1] / 0.489] : p
      })
    )
  )
}
export function spokeAt(t, u, g) {
  const r = 0.057 + 0.215 * u
  const shift = [0.094 * u, 0.399 * u, 0.022 * u][t]
  const arc = [0.241 * smooth(0.08, 0.95, u), 0.191 * smooth(0.36, 1, u), 0.078 * u][t]
  const width = [
    mix(0.021, 0.011, u),
    g === 1 ? mix(0.026, 0.015, u) : mix(0.016, 0.006, u),
    mix(0.012, 0.0068, u),
  ][t]
  const d = 0.13 + 0.035 * sin(u * PI * 0.869) + 0.012 * u - (t === 2 ? 0.013 * u : 0)
  return { r, mid: shift + g * arc, w: width / r, d }
}
function aeroSpokes(c, t) {
  const n = [5, 6, 10][t]
  for (let i = 0; i < n; i++)
    for (let g of sides) {
      const point = (u, k, x) => {
        const { r, mid, w, d } = spokeAt(t, u, g)
        return axisPoint(d + x - 0.003 * k * g, r, (TAU * i) / n + mid + k * w)
      }
      const profile = [
        [-1, -0.032],
        [-1, -0.006],
        [-0.791, 0],
        [0.784, 0],
        [1, -0.004],
        [1, -0.029],
        [-1, -0.032],
      ]
      const mat = t === 0 ? 'satin' : t === 1 ? 'copper' : 'alloy'
      c.patch(
        mat,
        steps(8, (u) => profile.map(([k, x]) => point(u, k, x)))
      )
      c.face(
        mat,
        profile.map(([k, x]) => point(0, k, x))
      )
      c.face(
        mat,
        profile.map(([k, x]) => point(1, k, x))
      )
      c.grid(t === 1 ? 'gold' : 'silver', 9, 1, (u, v) =>
        point(0.116 + 0.884 * u, g * mix(t === 0 ? 0.024 : 0.28, 0.793, v), 0.001)
      )
    }
}
function caliper(t) {
  const c = new Coach()
  // This carrier is fixed to the steering knuckle, not to the tyre.
  const foot = (a, d, r) => axisPoint(d, r, a)
  const profile = [
    [0.162, 0.054],
    [0.176, 0.094],
    [0.19, 0.104],
    [0.226, 0.103],
    [0.244, 0.09],
    [0.244, -0.02],
    [0.168, -0.017],
  ]
  c.patch(
    'caliper',
    steps(14, (u) =>
      profile.map(([r, x]) => foot(mix(-0.62, 0.62, u), x, r - 0.019 * smooth(0.351, 0.5, abs(u - 0.5))))
    )
  )
  for (let j of sides) {
    c.face(
      'caliper',
      profile.map(([r, x]) => foot(j * 0.62, x, r - 0.019))
    )
    for (let k = 0; k < 2; k++)
      c.rod(
        'black',
        foot(j * (0.446 - 0.139 * k), 0.103, 0.208),
        foot(j * (0.446 - 0.139 * k), 0.111, 0.208),
        0.007,
        0.006,
        6
      )
  }
  c.grid('brakeMark', 5, 1, (u, v) => [...foot((u - 0.5) * 0.569, 0.107, 0.188 + v * 0.033), u, v])
  return c.build()
}
export function runningGear(t) {
  const c = new Coach(),
    sp = new Coach(),
    blur = new Coach()
  // Contact patch radius and hub positions match road sampling.
  spin(
    c,
    'rubber',
    [
      [0.267, -0.147],
      [0.31, -0.153],
      [0.339, -0.148],
      [0.365, -0.117],
      [0.371, -0.087],
      [0.371, 0.097],
      [0.367, 0.119],
      [0.358, 0.137],
      [0.343, 0.147],
      [0.32, 0.155],
      [0.294, 0.154],
      [0.287, 0.158],
      [0.281, 0.158],
      [0.279, 0.141],
      [0.267, 0.141],
    ],
    56
  )
  spin(
    c,
    'rubber',
    [
      [0.332, 0.15],
      [0.334, 0.154],
      [0.337, 0.151],
    ],
    56
  )
  spin(
    c,
    'black',
    [
      [0.279, -0.148],
      [0.255, -0.133],
      [0.255, 0.122],
      [0.286, 0.156],
    ],
    48
  )
  spin(
    c,
    'alloy',
    [
      [0.273, 0.092],
      [0.256, 0.129],
      [0.257, 0.158],
      [0.267, 0.164],
      [0.274, 0.162],
      [0.28, 0.158],
      [0.286, 0.143],
    ],
    56
  )
  spin(
    c,
    t === 1 ? 'copper' : 'silver',
    [
      [0.267, 0.16],
      [0.267, 0.165],
      [0.273, 0.165],
      [0.278, 0.161],
    ],
    56
  )
  spin(
    c,
    'satin',
    [
      [0.248, 0.121],
      [0.255, 0.14],
      [0.256, 0.16],
      [0.261, 0.161],
    ],
    48
  )
  spin(
    c,
    'rotor',
    [
      [0.218, -0.014],
      [0.222, 0.003],
      [0.222, 0.016],
      [0.217, 0.023],
      [0.104, 0.023],
      [0.097, 0.021],
    ],
    48,
    true
  )
  spin(
    c,
    'black',
    [
      [0.126, 0.021],
      [0.117, 0.037],
      [0.085, 0.037],
      [0.077, 0.105],
      [0.064, 0.116],
    ],
    32
  )
  spin(
    c,
    t === 1 ? 'copper' : 'satin',
    [
      [0.069, 0.086],
      [0.082, 0.119],
      [0.071, 0.142],
      [0.042, 0.151],
      [0.031, 0.153],
      [0.001, 0.151],
    ],
    32
  )
  spin(
    c,
    'silver',
    [
      [0.046, 0.144],
      [0.041, 0.156],
      [0.039, 0.155],
    ],
    32
  )
  for (let i = 0; i < 5; i++) {
    let a = (i * TAU) / 5
    c.rod('black', axisPoint(0.141, 0.056, a), axisPoint(0.149, 0.056, a), 0.011, 0.012, 8)
    c.rod('silver', axisPoint(0.148, 0.056, a), axisPoint(0.156, 0.056, a), 0.008, 0.007, 6)
  }
  c.rod(
    t === 1 ? 'black' : t === 2 ? 'alloy' : 'red',
    [0.146, 0, 0],
    [0.168, 0, 0],
    0.035,
    0.029,
    t === 0 ? 6 : 16
  )
  c.rod(t === 2 ? 'silver' : 'black', [0.168, 0, 0], [0.172, 0, 0], 0.022, 0.022, 14)
  c.rod('alloy', [0.172, 0, 0], [0.174, 0, 0], 0.013, 0.011, 10)
  aeroSpokes(sp, t)
  spin(
    blur,
    'swept',
    steps(6, (u) => {
      const { r, d } = spokeAt(t, u, 1)
      return [r, d]
    }),
    42
  )
  return { wheel: c.build(), spokes: sp.build(), caliper: caliper(t), blur: blur.build() }
}
