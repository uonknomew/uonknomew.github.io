// The tour is one clock. Every piece holds the stage for DWELL seconds and
// then hands over to the next one in MOVE seconds. Position and pose depend on
// the clock alone, so it can run faster, stop or go backwards at any moment.
import { ITEMS } from './items.js'
export const DWELL = 6.6, MOVE = 1.35, SPAN = DWELL + MOVE
export const TOTAL = ITEMS.length * SPAN - MOVE
const clamp = t => Math.min(1, Math.max(0, t))
const ease = t => .5 - .5 * Math.cos(Math.PI * clamp(t))
const lerp = (a, b, f) => a + (b - a) * f
// Leaves gently, covers most of the way early and settles for longer.
const glide = t => { t = 1 - (1 - clamp(t)) ** 1.45; return t * t * t * (t * (t * 6 - 15) + 10) }

// Where the clock stands: which piece, how far through it, and how far along
// the strip of pieces the viewer is.
export function place(time) {
  const i = Math.min(ITEMS.length - 1, Math.max(0, Math.floor(time / SPAN))), t = time - i * SPAN
  return { i, u: clamp(t / DWELL), at: i + glide((t - DWELL) / MOVE) }
}

// The view of one piece at u, from its first moment (0) to its last (1).
export function pose(it, u) {
  const sway = Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u), swell = Math.sin(Math.PI * u) ** 2
  if (it.kind === 'model') {
    const bag = it.src === 'peak', high = it.src === 'whim' ? .31 : bag ? .14 : .21
    const start = it.turn || 0, side = start > .18 ? -.89 : bag ? .89 : .58, front = bag ? -.19 : 0
    const pass = ease(u / .56), back = ease((u - .56) / .44)
    return { yaw: lerp(lerp(start, side, pass), front, back), tilt: lerp(lerp(high, high * .35, pass), high, back), zoom: lerp(lerp(1, 1.035, pass), 1, back) }
  }
  if (it.kind === 'phone' || it.kind === 'card') return { yaw: .34 * sway, tilt: .03 * swell, zoom: 1 + .035 * swell }
  if (it.kind === 'film') return { yaw: .2 * sway, tilt: .135 - .05 * swell, zoom: 1 + .03 * swell }
  if (it.kind === 'wide') return { yaw: .05 * sway, tilt: 0, zoom: 1 + .022 * swell }
  return { yaw: 0, tilt: 0, zoom: 1 }
}

// Pieces stand around one big turntable. d is the distance from the front,
// in pieces: how far aside in screen widths, how much further away, how far
// it has turned. `size` is the width of the piece in screen widths.
export function travel(d, size) {
  const near = .22 + size * .75, out = .53 + size / 2, k = Math.abs(d)
  return { x: Math.sign(d) * (near * k + (out - near) * k ** 3), away: 1 + .45 * k * k, turn: .95 * d }
}
