import * as T from 'three'
import { V, C, rng, abs, min, max, Batch } from './core.mjs'
import { lam } from './light.mjs'
import { landingEdge } from './paths.mjs'

// The highway remains on its own grade. Small outer lanes cross the
// villages. A steep link becomes a stone path with stairs and landings.
export function villageLanes(scene, access, height) {
  const gates = []
  const panel = new Batch(),
    stone = new Batch(),
    edging = new Batch(),
    rails = new Batch()
  const asphalt = lam('lane', { side: T.DoubleSide })
  const face = lam('stone', { side: T.DoubleSide })
  const bond = lam('concrete', { side: T.DoubleSide })
  const steel = lam('steel', { side: T.DoubleSide })
  const trim = C(0xb5a993),
    stripe = C(0xe6dfcb),
    rock = C(0x9d8471),
    slate = C(0x3b4043),
    moss = C(0x756352),
    metal = C(0x8c8979),
    dark = C(0x4a4743)
  const r = rng(6128)
  function fill() {
    const lanes = panel.finish(scene, asphalt)
    stone.finish(scene, face)
    edging.finish(scene, bond)
    rails.finish(scene, steel)
    if (lanes) lanes.name = 'Village road'
  }
  let len = 0
  for (let { route, radius, foot, length } of access.paths) {
    const base = foot ? rock.clone().lerp(trim, r()) : slate.clone().lerp(dark, r() * 0.5)
    const sides = [-1, 1]
    const pt = (p, x, dy = 0) => V(p.x + x * p.u, p.y + dy, p.z + x * p.v)
    const ground = (v) => height(v.x, v.z)
    for (let i = 1; i < route.length; i++) {
      let a = route[i - 1],
        b = route[i],
        dy = b.y - a.y,
        d = b.run - a.run
      const A = pt(a, -radius),
        B = pt(a, radius),
        E = pt(b, -radius),
        D = pt(b, radius)
      if (!foot) {
        panel.q(A, B, D, E, base)
      } else if (abs(dy) < 0.171 * d) edging.q(A, B, D, E, base)
      else {
        const stairs = Math.ceil(abs(dy) / 0.211)
        for (let j = 1; j <= stairs; j++) {
          const s = (j - 1) / stairs,
            e = j / stairs,
            p = A.clone().lerp(E, s),
            q = B.clone().lerp(D, s)
          const u = A.clone().lerp(E, e),
            v = B.clone().lerp(D, e)
          const high = max(p.y, u.y)
          if (dy > 0) edging.q(p, q, V(q.x, high, q.z), V(p.x, high, p.z), moss)
          else edging.q(u, v, V(v.x, high, v.z), V(u.x, high, u.z), moss)
          u.y = v.y = p.y = q.y = high
          edging.q(p, q, v, u, rock.clone().lerp(trim, 0.516 + r() * 0.372))
        }
      }
      for (let index = 0; index < 2; index++) {
        let side = sides[index],
          edge = side * radius
        let p = pt(a, edge, 0.051),
          q = pt(b, edge, 0.051),
          P = pt(a, edge - 0.161 * side, 0.051),
          Q = pt(b, edge - 0.161 * side, 0.051)
        let lo = ground(p),
          hi = ground(q)
        const H = pt(a, edge, lo - a.y - 0.76),
          I = pt(b, edge, hi - b.y - 0.76)
        stone.q(H, I, q, p, moss, d, 1.07, rock)
        edging.q(p, q, Q, P, trim)
        edging.q(P, Q, pt(b, edge - 0.161 * side, -0.08), pt(a, edge - 0.161 * side, -0.08), moss)
        if (!foot) {
          let x = (radius - 0.34) * side
          panel.q(
            pt(a, x, 0.018),
            pt(b, x, 0.018),
            pt(b, x - 0.067 * side, 0.018),
            pt(a, x - 0.067 * side, 0.018),
            stripe
          )
        }
        let reach = pt(a, edge + 3.14 * side)
        let bank = reach.y - ground(reach)
        if (bank > 0.78 && a.run > 1.6 && b.run < length - 1.5) {
          const cap = foot ? 0.496 : 0.701
          let wall = pt(a, edge, cap),
            top = pt(b, edge, cap)
          stone.q(p, q, top, wall, rock, d, cap)
          edging.q(wall, top, pt(b, edge - side * 0.184, cap), pt(a, edge - side * 0.184, cap), trim)
          if (i % 7 === 2 && !foot) {
            rails.rod(
              pt(a, edge - 0.11 * side, cap),
              pt(a, edge - 0.11 * side, cap + 0.432),
              0.048,
              metal,
              0.051,
              5
            )
            rails.box(
              wall.x - side * a.u * 0.11,
              wall.y + 0.383,
              wall.z - side * a.v * 0.11,
              0.115,
              0.231,
              0.109,
              stripe
            )
          }
        }
      }
    }
    // Round off each lane with a stone-edged landing. The wall below
    // follows the actual slope and the open side faces the nearest steps.
    for (let sign of [-1, 1]) {
      const p = sign > 0 ? route.at(-1) : route[0]
      const outward = V(-sign * p.v, 0, sign * p.u)
      const arc = (t, inset = 0) => landingEdge(p, t, radius - inset, foot, sign)
      const steps = foot ? 9 : 16,
        centre = pt(p, 0)
      const pad = foot ? edging : panel
      let prev, lip, basePt
      for (let i = 0; i <= steps; i++) {
        const t = i / steps,
          b = arc(t),
          e = arc(t, 0.173)
        const low = b.clone()
        low.y = min(b.y - 0.53, ground(b) - 0.585)
        const cap = b.clone()
        cap.y += 0.075
        e.y += 0.075
        if (i) {
          const tint = foot ? trim : base
          const k = pad.v(centre.x, centre.y, centre.z, tint)
          pad.v(prev.x, p.y, prev.z, tint)
          pad.v(b.x, p.y, b.z, tint)
          pad.i.push(k, k + 1, k + 2)
          stone.q(basePt, low, cap, prev, rock, prev.distanceTo(cap), 1.18)
          edging.q(prev, cap, e, lip, trim)
          edging.q(lip, e, V(e.x, e.y - 0.134, e.z), V(lip.x, lip.y - 0.134, lip.z), moss)
        }
        if (!foot && (i === 3 || i === 13)) {
          rails.rod(e, e.clone().add(V(0, 0.64, 0)), 0.101, metal, 0.078, 7)
          rails.rod(e.clone().add(V(0, 0.64, 0)), e.clone().add(V(0, 0.75, 0)), 0.078, stripe, 0.081, 7)
        }
        prev = cap
        lip = e
        basePt = low
      }
      gates.push({ x: p.x, z: p.z, y: p.y - 0.434, outward, radius })
    }
    len += length
    if (len > 721) {
      fill()
      len = 0
    }
  }
  fill()
  return gates
}
