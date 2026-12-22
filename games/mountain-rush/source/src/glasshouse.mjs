import { PI, TAU, sin, cos, abs, mix, min, max, smooth, clamp, sqrt } from './core.mjs'
import { steps, curve, blend, station, roundedRect } from './coach.mjs'
import { sides } from './bodywork.mjs'

const lofts = [
  // Centre station, height, upper rail half width, sill half width,
  // sweep of the windshield where it meets the posts.
  [
    [-1.018, 0.788, 0.8, 0.824, 0.224],
    [-0.865, 0.887, 0.76, 0.84, 0.192],
    [-0.377, 1.191, 0.682, 0.855, 0.129],
    [-0.149, 1.282, 0.649, 0.858, 0.085],
    [0.078, 1.319, 0.635, 0.858, 0.018],
    [0.345, 1.321, 0.632, 0.857, -0.013],
    [0.637, 1.276, 0.657, 0.85, -0.059],
    [0.936, 1.185, 0.696, 0.85, -0.101],
    [1.316, 1.043, 0.753, 0.847, -0.148],
    [1.756, 0.891, 0.792, 0.835, -0.174],
  ],
  [
    [-1.273, 0.674, 0.784, 0.821, 0.255],
    [-1.116, 0.781, 0.759, 0.834, 0.231],
    [-0.712, 1.023, 0.702, 0.846, 0.176],
    [-0.408, 1.162, 0.65, 0.851, 0.104],
    [-0.13, 1.219, 0.62, 0.853, 0.033],
    [0.165, 1.228, 0.626, 0.862, -0.008],
    [0.437, 1.209, 0.65, 0.86, -0.064],
    [0.676, 1.133, 0.672, 0.854, -0.084],
    [1.137, 1.038, 0.725, 0.873, -0.073],
    [1.396, 0.969, 0.751, 0.884, -0.061],
    [1.683, 0.829, 0.811, 0.886, -0.127],
  ],
  [
    [-0.81, 0.817, 0.799, 0.834, 0.168],
    [-0.639, 0.947, 0.78, 0.849, 0.149],
    [-0.271, 1.225, 0.721, 0.857, 0.105],
    [-0.064, 1.311, 0.691, 0.864, 0.074],
    [0.198, 1.36, 0.68, 0.867, 0.024],
    [0.53, 1.353, 0.686, 0.862, -0.023],
    [0.773, 1.312, 0.703, 0.86, -0.081],
    [1.12, 1.202, 0.726, 0.854, -0.119],
    [1.43, 1.063, 0.757, 0.848, -0.149],
    [1.82, 0.894, 0.796, 0.849, -0.2],
  ],
]
export function cabinProfile(h) {
  const t = h.t,
    A = lofts[t],
    start = A[0][0],
    end = A.at(-1)[0]
  const nose = [-0.207, -0.413, -0.073][t],
    back = [0.675, 0.497, 0.837][t]
  const top = (z, q, offset = 0) => {
    const [, height, w, , shift] = station(A, z),
      u = abs(q),
      x = w * q
    const k = u * u
    const crown = max(0, height - h.over(x, z + shift * k)[1])
    return [x, height - crown * (0.096 * k + 0.033 * k * k * k) - 0.017 * k + offset, z + shift * k]
  }
  const side = (z, v, s, bias = 0) => {
    const [, , w, foot, sweep] = station(A, z)
    const a = top(z, s),
      b = h.over(foot * s, z + sweep, -0.016)
    let p = blend(a, b, v)
    p[0] += s * (0.024 * sin(v * PI) + bias)
    return p
  }
  return { start, end, nose, back, top, side }
}

export function glasshouse(c, h) {
  let { start, end, nose, back, top, side } = cabinProfile(h),
    t = h.t
  const windWidth = t === 1 ? 0.934 : 0.948
  const rearWidth = t === 1 ? 0.745 : t === 2 ? 0.853 : 0.899
  const canopy = (key, a, b, q0, q1, n = 16, m = 15, s = 0) => {
    c.grid(key, n, m, (u, v) => top(mix(a, b, v), mix(q0, q1, u), s), true)
  }
  canopy('glass', start, nose, -windWidth, windWidth, 26)
  canopy(t === 1 ? 'bayglass' : 'glass', back, end, -rearWidth, rearWidth, 26)
  const roofWidth = t === 1 ? 0.863 : 0.812
  canopy(t === 2 ? 'paint' : 'carbon', nose, back, -roofWidth, roofWidth, 24, 14)
  for (let s of sides) {
    canopy('paint', nose, back, s * roofWidth, s, 4, 14)
    for (let [a, b, q] of [
      [start, nose, windWidth],
      [back, end, rearWidth],
    ]) {
      canopy(t === 1 ? 'satin' : 'paint', a, b, s * q, s, 5, 16)
      c.line(
        'black',
        steps(16, (u) => top(mix(a, b, u), s * q)),
        0.009,
        5
      )
    }
    c.line(
      'black',
      steps(22, (u) => top(mix(nose, back, u), s * roofWidth)),
      0.0037,
      4
    )
    c.line(
      'paint',
      steps(32, (u) => top(mix(start, end, u), s, -0.009)),
      0.014,
      6
    )
    // The cutoff recedes gradually behind the B post. The lower
    // reveal runs along the fender instead of a straight horizontal.
    const a = start + 0.177,
      post = [0.439, 0.241, 0.59][t],
      b = [1.08, 0.814, 1.244][t]
    const upper = (z) => 0.066 + 0.038 * smooth(nose, a, z) + 0.12 * smooth(post, b, z)
    const lower = (z) => 0.939 - 0.72 * smooth(post + 0.038, b + 0.152, z) - 0.077 * smooth(nose, a, z)
    const sash = (z, v, k = 0) => side(z, mix(upper(z), lower(z), v), s, k)
    c.grid('paint', 6, 6, (u, v) => side(mix(start, a, u), v, s))
    c.grid('paint', 15, 9, (u, v) => side(mix(b, end, u), v, s))
    c.grid('paint', 34, 2, (u, v) => {
      const z = mix(a, b, u)
      return side(z, v * upper(z), s)
    })
    c.grid('satin', 34, 2, (u, v) => {
      const z = mix(a, b, u)
      return side(z, mix(lower(z), 1, v), s)
    })
    for (let [m, l, r, count] of [
      ['glass', a, post, 20],
      ['black', post, post + 0.048, 2],
      ['glass', post + 0.048, b, 9],
    ]) {
      c.grid(m, count, 8, (u, v) => sash(mix(l, r, u), v))
    }
    for (let z of [a, post, post + 0.048, b])
      c.line(
        'black',
        steps(8, (u) => sash(z, u)),
        0.009,
        5
      )
    for (let v of [0, 1])
      c.line(
        t === 2 && v ? 'silver' : 'black',
        steps(30, (u) => sash(mix(a, b, u), v)),
        v ? 0.007 : 0.011,
        5
      )
    // Rear sail panels bridge the engine cover on the mid-engine car.
    if (t === 1) {
      const P = (u, v) => {
        let z = mix(0.471, 1.702, u)
        const inner = top(z, s * 0.931),
          outer = h.over(s * (0.76 + 0.061 * u), z)
        const mid = blend(inner, outer, v)
        mid[0] -= s * 0.053 * sin(u * PI) * sin(v * PI)
        mid[1] += (0.051 + 0.056 * sin(v * PI)) * sin(u * PI)
        return mid
      }
      c.grid('paint', 15, 6, P)
      c.line(
        'satin',
        steps(16, (u) => P(u, 0)),
        0.012
      )
      c.grid('satin', 16, 3, (u, v) => blend(P(u, 0), top(mix(0.471, 1.702, u), s * 0.763), v))
    }
    let armX = s * 0.359
    const wiping = steps(8, (u) => top(start + 0.127 + 0.037 * u, armX - 0.382 + 0.744 * u, 0.011))
    c.line('black', wiping, 0.008, 5)
    c.line('black', [top(start + 0.074, armX - 0.255), wiping[5]], 0.009, 5)
  }
  for (let [z, w] of [
    [nose, windWidth],
    [back, rearWidth],
  ]) {
    c.line(
      'black',
      steps(20, (u) => top(z, (2 * u - 1) * w)),
      0.011,
      5
    )
  }
  canopy('black', nose - 0.048, nose, -windWidth, windWidth, 26, 2, -0.004)
  canopy('black', start, start + 0.101, -windWidth, windWidth, 26, 2, -0.005)
  canopy('black', back, back + 0.025, -rearWidth, rearWidth, 26, 1, -0.002)
  canopy('black', end - 0.14, end, -rearWidth, rearWidth, 26, 2, -0.003)
  if (t === 1) {
    engine(c, h, top)
  } else {
    for (let i = 0; i < 9; i++) {
      const p = back + 0.071 + i * 0.083
      c.line(
        'wire',
        steps(12, (u) => top(p, rearWidth * (2 * u - 1), -0.0055)),
        0.00192,
        4
      )
    }
    // Centred high-mounted brake light.
    canopy('black', back + 0.047, back + 0.114, -0.296, 0.296, 10, 1, -0.007)
    canopy('stop', back + 0.065, back + 0.09, -0.267, 0.267, 10, 1, 0.003)
  }
  if (t === 0) {
    // Shark fin antenna.
    let p = top(0.462, 0)
    c.grid('satin', 9, 10, (u, v) => {
      const a = u * TAU,
        scale = 1 - 0.86 * v
      return [cos(a) * 0.032 * scale, p[1] - 0.017 + 0.088 * v, p[2] + 0.081 * sin(a) * scale + 0.056 * v]
    })
  }
  interior(c, h, top)
}
function engine(c, h, top) {
  c.grid('black', 14, 9, (u, v) => h.over((u * 2 - 1) * 0.565, 0.601 + v * 0.994, 0.009))
  for (let s of sides) {
    const bank = (x, z, d = 0) => [s * x, 0.954 - 0.113 * (z - 0.752) + d, z]
    c.cuboid('black', bank(0.273, 1.056, -0.063), [0.169, 0.047, 0.345], 0.021, [0.117, 0, 0])
    c.cuboid('red', bank(0.241, 1.048, -0.023), [0.096, 0.043, 0.316], 0.021, [0.113, 0, 0])
    for (let i = 0; i < 6; i++) {
      const z = 0.8 + i * 0.094
      c.line(
        'alloy',
        [bank(0.013, z, -0.021), bank(0.111, z, 0.031), bank(0.154, z, 0.016), bank(0.2, z, -0.024)],
        0.027,
        7,
        3
      )
      c.rod('silver', bank(0.289, z, 0.019), bank(0.289, z, 0.024), 0.008, 0.008, 6)
      c.line('satin', [bank(0.336, z, -0.028), bank(0.401, z, -0.009), bank(0.43, z, -0.054)], 0.019, 6, 3)
    }
    for (let i = 0; i < 3; i++)
      c.line('silver', [bank(0.199 + i * 0.019, 0.791, 0.021), bank(0.199 + i * 0.019, 1.316, 0.021)], 0.0035)
    c.rod('alloy', [0.426 * s, 1.061, 0.731], [-0.415 * s, 0.932, 1.36], 0.013, 0.013, 8)
    c.rod('satin', [0.42 * s, 0.897, 1.36], [0.42 * s, 0.944, 1.36], 0.035, 0.035, 9)
    for (let i = 0; i < 3; i++) {
      c.grid('carbon', 8, 4, (u, v) =>
        top(0.716 + 0.13 * i + v * 0.067, s * (0.737 - 0.163 * u), 0.009 + 0.023 * v)
      )
    }
  }
  c.cuboid('black', [0, 0.937, 1.071], [0.041, 0.029, 0.302], 0.018, [0.123, 0, 0])
  c.rod('silver', [0, 0.996, 1.049], [0, 1.011, 1.049], 0.037, 0.031, 12)
}
function interior(c, h, top) {
  const t = h.t,
    dz = [0, -0.137, 0.137][t],
    belt = [0.802, 0.748, 0.839][t],
    lift = belt - 0.802
  // A fitted black binnacle seals the body under the transparent windows.
  c.grid(
    'black',
    18,
    23,
    (u, v) => {
      const z = mix([-0.94, -1.16, -0.726][t], [1.554, 0.652, 1.63][t], v)
      return h.over((2 * u - 1) * 0.813, z, 0.008)
    },
    true
  )
  c.cuboid('black', [0, 0.847 + lift, -0.52 + dz], [0.737, 0.043, 0.183], 0.041)
  c.cuboid('satin', [-0.35, 0.893 + lift, -0.438 + dz], [0.176, 0.047, 0.107], 0.041)
  c.rod('black', [-0.354, 0.807 + lift, -0.554 + dz], [-0.354, 0.817 + lift, -0.226 + dz], 0.047)
  c.line(
    'black',
    steps(28, (u) => [
      -0.354 + 0.169 * sin(TAU * u),
      0.816 + lift + 0.162 * cos(TAU * u),
      -0.241 + dz - 0.044 * cos(TAU * u),
    ]),
    0.019,
    6
  )
  c.cuboid('black', [0, top(-0.197 + dz, 0)[1] - 0.086, -0.22 + dz], [0.132, 0.036, 0.026], 0.013)
  for (let s of sides) {
    const x = s * 0.349,
      z = 0.332 + dz
    // Shoulder wings and an open twin harness slot on each bucket.
    c.cuboid('black', [x, 0.903 + lift, z], [0.219, 0.105, 0.063], 0.057, [-0.148, 0, 0])
    c.cuboid('black', [x, 1.115 + lift, z + 0.024], [0.135, 0.067, 0.051], 0.041, [-0.124, 0, 0])
    for (let k of sides) {
      c.line(
        'black',
        [
          [x + k * 0.196, 0.862 + lift, z - 0.062],
          [x + k * 0.207, 0.969 + lift, z - 0.056],
          [x + k * 0.124, 1.051 + lift, z + 0.021],
          [x + k * 0.101, 1.139 + lift, z + 0.015],
        ],
        0.036,
        6,
        3
      )
      c.line(
        'red',
        [
          [x + k * 0.093, 0.821 + lift, z - 0.086],
          [x + k * 0.086, 0.986 + lift, z - 0.073],
          [x + k * 0.082, 1.027 + lift, z],
          [x + k * 0.075, 1.002 + lift, z + 0.181],
          [x + k * 0.066, 0.869 + lift, z + 0.383],
        ],
        0.017,
        5,
        2
      )
    }
    c.cuboid('black', [x, 1.026 + lift, z + 0.026], [0.019, 0.071, 0.038], 0.013)
    if (t !== 1) {
      c.rod(
        'alloy',
        [0.611 * s, 0.838 + lift, z + 0.292],
        [-0.578 * s, 1.16 + lift, z + 0.251],
        0.021,
        0.021,
        8
      )
      c.line(
        'satin',
        [
          [0.752 * s, 0.843 + lift, z + 0.257],
          [0.617 * s, 1.149 + lift, z + 0.224],
          [0.517 * s, 1.191 + lift, z + 0.235],
          [0, 1.211 + lift, z + 0.238],
        ],
        0.023,
        7,
        3
      )
    } else c.cuboid('black', [0.282 * s, 0.92, z + 0.4], [0.301, 0.203, 0.042], 0.018)
  }
}
