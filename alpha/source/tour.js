// The tour is one clock. Every piece holds the stage for DWELL seconds and
// then hands over to the next one. Position and pose depend on the clock
// alone, so it can run faster, stop or go backwards at any moment.
import { ITEMS } from './items.js'
import { TIMES } from './moves.js'
export const DWELL = 6.4
const N = ITEMS.length, clamp = t => Math.min(1, Math.max(0, t))
export const START = []
let sum = 0
for (let i = 0; i < N; i++) { START.push(sum); sum += DWELL + (TIMES[i] || 0) }
export const TOTAL = sum, SPAN = sum / N
const ease = t => .5 - .5 * Math.cos(Math.PI * clamp(t))
const lerp = (a, b, f) => a + (b - a) * f

// Where the clock stands: which piece, how far through it, and how far along
// the strip of pieces the viewer is.
export function place(time) {
  let i = N - 1
  while (i > 0 && START[i] > time) i--
  const t = time - START[i]
  return { i, u: clamp(t / DWELL), at: i + (i < N - 1 ? ease((t - DWELL) / TIMES[i]) : 0) }
}

// How each piece is looked at while it has the stage, from its first moment
// (0) to its last (1). Things that stand on a table stay put and the camera
// moves; roll and spin are for what can really turn on its own axis.
const VIEWS = {
  // A slow step closer to the display.
  vanoce: u => ({ zoom: 1 + .034 * ease(u) }),
  // Leaning round the edge of the phone and back.
  polevka: u => ({ yaw: -.3 * Math.sin(Math.PI * ease(u)), zoom: 1 + .02 * ease(u) }),
  // Round to the side pocket, then back to the front.
  'swiss-peak': u => ({ yaw: lerp(lerp(-.3, .92, ease(u / .58)), -.12, ease((u - .58) / .42)), tilt: .15 - .1 * Math.sin(Math.PI * u) }),
  // Along the banner from its left side to its right.
  aguaje: u => ({ yaw: lerp(.055, -.055, ease(u)), zoom: 1.012 }),
  // A portrait: one quiet arc in one direction.
  adele: u => ({ yaw: lerp(.24, -.2, ease(u)), tilt: .02 }),
  // The camera waits and the jars show their print all the way round.
  quokka: u => ({ tilt: .27, spin: [2.5 * ease(u), -2.5 * ease(u)] }),
  // Stepping back until the whole window is in view.
  darky: u => ({ zoom: 1.045 - .045 * ease(u) }),
  // Three reasons, three looks.
  matcha: u => ({ yaw: .2 - .2 * ease((u - .24) / .16) - .2 * ease((u - .6) / .16), zoom: 1 + .012 * ease((u - .24) / .16) + .012 * ease((u - .6) / .16) }),
  // From the lids down to the base.
  'mineral-steel': u => ({ yaw: lerp(.32, -.34, ease(u)), tilt: lerp(.5, .03, ease(u / .8)), zoom: 1 - .05 * Math.sin(Math.PI * ease(u / .8)) }),
  // Looking slightly down on the page.
  aquas: u => ({ tilt: .06 * Math.sin(Math.PI * ease(u)) }),
  // Round the open laptop from one corner to the other.
  'music-taste': u => ({ yaw: lerp(-.3, .3, ease(u)), tilt: .13 }),
  // A post you look at straight on.
  chladek: u => ({ tilt: .1 - .1 * ease(u / .7) }),
  // Flying into the leaves.
  prales: u => ({ zoom: 1 + .1 * ease(u) }),
  'mac-tweaks': () => ({}),
  // Pulling out from the guest to the whole studio.
  langos: u => ({ zoom: 1.075 - .075 * ease(u / .75), yaw: .1 * (1 - ease(u / .75)) }),
  // The phone tips on its magnet as if someone was drinking from it.
  'napij-se': u => ({ roll: .085 * Math.sin(Math.PI * ease(u / .5)) - .05 * Math.sin(Math.PI * ease((u - .5) / .5)) }),
  // Sitting down in front of the computer.
  gaming: u => ({ tilt: lerp(.42, .09, ease(u / .85)), zoom: 1 + .045 * ease(u / .85) }),
  // From the height of the glass up to her eyes.
  ochutnavka: u => ({ tilt: lerp(-.13, .07, ease(u)), yaw: -.09 }),
  // Low over the keyboard, a player's view.
  rlcraft: u => ({ tilt: .06, yaw: .17 - .1 * ease(u), zoom: 1 + .07 * ease(u) }),
  bart: () => ({})
}
export function pose(it, u) {
  return { yaw: 0, tilt: 0, zoom: 1, roll: 0, spin: null, ...VIEWS[it.id](u) }
}
