// How one piece gives the stage to the next. Every neighbouring pair has its
// own move, taken from what the two things are. A move is a pure function of
// f, from 0 (the first piece alone) to 1 (the second one alone), so it plays
// the same in both directions and at any speed.
//
// For each piece: x, y in screens (y is up), away (2 = twice as far), turns
// rx, ry, rz in radians with an optional pivot height, lift off the ground,
// pull (0 = close-up, 1 = the whole object). lid, fold, off, roll, gap and
// spin move the parts of a laptop, a phone and a pair of jars.
const { PI, sin, cos, min } = Math
const clamp = t => t < 0 ? 0 : t > 1 ? 1 : t
const seg = (f, a, b) => { const t = clamp((f - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10) }
const soft = (f, a, b) => { const t = clamp((f - a) / (b - a)); return t * t * (3 - 2 * t) }
const lerp = (a, b, f) => a + (b - a) * f
const edge = p => .56 + p.w * p.fit / 2       // just outside the picture
const gone = f => ({ o: 1 - soft(f, 0, .45) }), come = f => ({ o: soft(f, .5, 1) })

// ---------- moves for any two pieces ----------
// The camera cranes down from one shelf to the next.
const crane = { time: 1.6, bg: 'pan',
  a: f => { const g = seg(f, 0, 1); return { y: 1.15 * g, rx: -.24 * g } },
  b: f => { const g = 1 - seg(f, 0, 1); return { y: -1.15 * g, rx: .24 * g } },
  na: f => ({ y: -.8 * seg(f, 0, 1) }), nb: f => ({ y: .95 * (1 - seg(f, 0, 1)) }) }
// It rises over the first piece, looks down on it and lands at the second.
const over = { time: 1.95,
  a: f => ({ lid: -.9 * seg(f, 0, .55), pull: seg(f, 0, .5), rx: 1.12 * seg(f, .04, .7), y: -1.3 * seg(f, .22, .92) }),
  b: f => ({ rx: 1.05 * (1 - seg(f, .3, 1)), y: .98 * (1 - seg(f, .16, .92)), away: 1 + .5 * (1 - seg(f, .2, 1)) }),
  na: f => ({ y: .5 * seg(f, 0, .6), ...gone(f) }), nb: f => ({ sy: lerp(.25, 1, seg(f, .35, 1)), o: soft(f, .35, .75) }) }
// It walks on past the first piece, towards the second one further back.
const past = { time: 1.75, top: 'a',
  a: (f, c) => { const g = seg(f, 0, .86); return { away: lerp(1, .36, g), x: -(.6 + c.a.w * c.a.fit * 1.45) * g, y: -.34 * g, ry: .16 * g } },
  b: f => { const g = 1 - seg(f, .05, 1); return { away: 1 + 2.3 * g, x: .25 * g } },
  na: f => ({ x: -1.45 * seg(f, 0, .8), s: 1 + .5 * seg(f, 0, .8), o: 1 - soft(f, .2, .46) }), nb: f => ({ s: lerp(.4, 1, seg(f, .1, 1)), o: soft(f, .44, .86) }) }
// The table tips, one slides off and the other slides into its place.
const slope = f => .25 * sin(PI * soft(f, 0, 1))
const along = (d, f, c) => ({ x: d * cos(slope(f)), y: -d * sin(slope(f)) * c.ratio, rz: -slope(f) })
const tip = { time: 1.9,
  a: (f, c) => along(edge(c.a) * 1.12 * seg(f, .1, .86) ** 1.25, f, c),
  b: (f, c) => along(-edge(c.b) * 1.12 * (1 - seg(f, .2, 1)), f, c),
  na: f => ({ r: slope(f), x: 1.05 * seg(f, .06, .75), y: .3 * seg(f, .06, .75) }), nb: f => ({ r: slope(f), x: -1.05 * (1 - seg(f, .3, 1)), y: -.3 * (1 - seg(f, .3, 1)) }) }
// The second one is pushed in along the table and shoves the first one away.
const shove = { time: 1.8,
  a: (f, c) => { const touch = min(0, shove.b(f, c).x - c.b.w * c.b.fit / 2 - c.a.w * c.a.fit / 2), hit = clamp(-touch * 9)
    return { x: min(touch, -edge(c.a) * seg(f, .36, 1)), rz: .05 * hit * (1 - seg(f, .5, .8)), pivot: -1 } },
  b: (f, c) => { const g = 1 - seg(f, 0, .94); return { x: edge(c.b) * g, spin: [6.5 * g, 6.5 * g] } },
  na: f => ({ x: -1.02 * seg(f, 0, .94) }), nb: f => ({ x: 1.02 * (1 - seg(f, 0, .94)) }) }
// The camera walks round to the other side, where the next one was standing.
const round = { time: 1.95, top: 'a',
  a: (f, c) => ({ ry: -2.7 * seg(f, 0, .92), x: (edge(c.a) + .2) * seg(f, .22, .95), away: 1 - .22 * sin(PI * seg(f, 0, 1)) }),
  b: f => { const g = 1 - seg(f, .06, 1); return { ry: PI * g, away: 1 + 1.35 * g, x: -.2 * sin(PI * g) } },
  na: f => ({ x: .5 * seg(f, 0, .5), ...gone(f) }), nb: f => ({ x: -.24 * (1 - seg(f, .35, 1)), o: soft(f, .45, .9) }) }

// ---------- one for every neighbouring pair ----------
const PAIRS = {
  // The laptop is closed and put away. The phone was standing behind it.
  vanoce: { time: 2.15, top: 'a',
    a: f => ({ lid: seg(f, 0, .56), pull: seg(f, 0, .5), rx: .2 * seg(f, 0, .5), y: -.95 * seg(f, .46, .96) }),
    b: f => { const g = 1 - seg(f, .3, 1); return { away: 1 + .95 * g, y: -.03 * g } },
    na: gone, nb: f => ({ y: .2 * (1 - seg(f, .3, .85)), o: soft(f, .28, .62) }) },
  // The bag is put down in front of the phone and swings on its handle.
  polevka: { time: 1.85, top: 'b',
    a: f => ({ away: 1 + 1.5 * seg(f, 0, .66), y: -.02 * seg(f, 0, .66) }),
    b: f => { const t = clamp((f - .3) / .7); return { lift: 1.15 * (1 - seg(f, .06, .74)), rz: .085 * sin(PI * 3 * t) * (1 - t) ** 1.4, pivot: 1 } },
    na: f => ({ s: 1 - .35 * seg(f, 0, .6), ...gone(f) }), nb: f => ({ y: -.62 * (1 - seg(f, .14, .82)) }) },
  // The next laptop comes out of the laptop bag and unfolds.
  'swiss-peak': { time: 2.5, top: 'a',
    a: f => ({ y: -1.02 * seg(f, .26, .7) }),
    b: (f, c) => { const g = seg(f, .56, 1); return { pull: 1 - g, away: lerp(c.b.w / (.82 * c.a.w), 1, g), y: (.27 * seg(f, .03, .42) - .02 - .2 * seg(f, .4, .74)) * (1 - g) * min(1, .1 + c.ratio), fold: 1 - seg(f, .4, .84) } },
    na: f => ({ y: .7 * seg(f, .28, .74), o: 1 - soft(f, .4, .7) }), nb: come },
  aguaje: past,
  // Two jars close in front of the phone like a pair of doors.
  adele: { time: 1.8, top: 'b',
    a: (f, c) => { const g = seg(f, 0, .8); return { away: 1 + 1.7 * g, x: -c.b.w * .265 * g } },
    b: f => { const g = 1 - seg(f, .06, .92); return { gap: .82 * g, spin: [-3.1 * g, 3.1 * g] } },
    na: f => ({ clip: `inset(-20% ${50 * seg(f, 0, .6)}%)` }), nb: f => ({ clip: `inset(-20% ${50 * (1 - seg(f, .4, 1))}%)` }) },
  quokka: crane,
  darky: over,
  matcha: shove,
  // A bottle passes right in front of the lens and wipes the picture.
  'mineral-steel': { time: 2.05, top: 'a', bg: 'wipe',
    a: (f, c) => { const near = lerp(1, .2, seg(f, 0, .46)), side = c.a.w * .285
      return { away: near, x: lerp(0, .62 - side / .2, seg(f, 0, .46)) - 1.75 * soft(f, .4, 1), y: -.1 * seg(f, 0, .4), spin: [-1.4 * f, -1.4 * f] } },
    b: f => ({ away: 1 + .07 * (1 - seg(f, .4, 1)) }),
    wipe: (f, c) => f < .4 ? 1.1 : .5 + PAIRS['mineral-steel'].a(f, c).x + c.a.w * .285 / PAIRS['mineral-steel'].a(f, c).away,
    na: () => ({}), nb: () => ({}) },
  // The same laptop: another desktop slides in and the camera leans back.
  aquas: { time: 1.6, same: f => seg(f, .28, 1), swipe: 'x', slide: f => seg(f, 0, .6), top: 'b', a: () => ({}), b: () => ({}),
    na: gone, nb: f => ({ s: lerp(1.3, 1, seg(f, .3, 1)), o: soft(f, .35, .8) }) },
  // The camera steps back and the phone comes into the picture beside it.
  'music-taste': { time: 1.85, top: 'b',
    a: f => { const g = seg(f, 0, .84); return { away: 1 + 5.4 * g, y: -.01 * g } },
    b: f => { const g = 1 - seg(f, 0, .96); return { away: lerp(1, .3, g), y: -1.8 * g, x: .34 * g, ry: -.7 * g } },
    na: f => ({ s: 1 - .75 * seg(f, 0, .7), ...gone(f) }), nb: f => ({ s: 1 + 1.3 * (1 - seg(f, .2, 1)), o: soft(f, .3, .8) }) },
  // The same phone: a thumb flicks to the next post.
  chladek: { time: 1.25, same: f => seg(f, 0, 1), swipe: 'y', slide: f => seg(f, 0, .92), top: 'b', a: () => ({}), b: () => ({}),
    na: f => ({ y: -.2 * seg(f, 0, .7), o: 1 - soft(f, .05, .5) }), nb: f => ({ y: .2 * (1 - seg(f, .3, 1)), o: soft(f, .5, .95) }) },
  // The phone is picked up from its stand, then a Mac opens.
  prales: { time: 2.15,
    a: f => ({ off: 1.25 * seg(f, 0, .56) + .75 * seg(f, .34, .72), y: -.75 * seg(f, .34, .72) }),
    b: f => ({ y: -.8 * (1 - seg(f, .3, .66)), open: 1 - seg(f, .48, 1), hide: f < .3 }),
    na: f => ({ y: -.45 * seg(f, 0, .5), ...gone(f) }), nb: come },
  // The app goes back to its icon. The phone turns upright on its magnet.
  'mac-tweaks': { time: 2,
    a: f => ({ tile: seg(f, 0, .56) }),
    b: f => ({ y: -1.1 * (1 - seg(f, .2, .66)), roll: PI / 2 * (1 - seg(f, .56, 1)) }),
    na: gone, nb: f => ({ r: .1 * (1 - seg(f, .5, 1)), y: .32 * (1 - seg(f, .36, .92)), o: soft(f, .4, .75) }) },
  // The same phone spins once and shows something else on its front.
  langos: { time: 1.95, same: f => seg(f, 0, 1),
    a: f => ({ ry: 2 * PI * seg(f, 0, 1), hide: f >= .5 }), b: f => ({ ry: 2 * PI * seg(f, 0, 1), hide: f < .5 }),
    na: f => ({ sx: cos(PI / 2 * seg(f, .08, .5)), o: 1 - soft(f, .24, .36) }), nb: f => ({ sx: sin(PI / 2 * seg(f, .5, .92)), o: soft(f, .64, .76) }) },
  'napij-se': tip,
  gaming: round,
  // Built up from blocks, like the game on the screen.
  ochutnavka: { time: 1.9, bg: 'blocks', top: 'b', a: () => ({}), b: () => ({}), blocks: f => f, na: () => ({}), nb: () => ({}) },
  // Nothing holds the laptop down any more. It drifts off among the stars.
  rlcraft: { time: 2.4, top: 'a',
    a: f => { const g = seg(f, 0, 1) * .6 + f * f * .4; return { away: 1 + 2.7 * g, x: .74 * g ** 1.3, y: .7 * g ** 1.5, rx: -.95 * g, ry: 1.5 * g, rz: .75 * g, lid: .3 * g } },
    b: () => ({}),
    na: f => ({ r: -.06 * seg(f, 0, .7), y: -.12 * seg(f, 0, .7), s: 1 - .3 * seg(f, 0, .7), o: 1 - soft(f, .1, .62) }), nb: come }
}
const KEYS = Object.keys(PAIRS)
export const TIMES = KEYS.map(k => PAIRS[k].time)

// A direct jump joins two pieces that never stand side by side in the tour.
const ANY = [past, crane, round, tip, over, shove]
export const handover = (a, b, ids, me) => b === a + 1 ? PAIRS[ids[a]] : me ? crane : ANY[(a * 5 + b * 3) % ANY.length]

// The very first piece has nobody to take over from.
export const opening = {
  mac: f => ({ lid: 1 - seg(f, 0, .8), pull: 1 - seg(f, .2, 1), rx: .3 * (1 - seg(f, .2, 1)) }),
  phone: f => ({ y: -1.1 * (1 - seg(f, 0, .6)), roll: PI / 2 * (1 - seg(f, .5, 1)) }),
  app: f => ({ open: 1 - seg(f, 0, 1) }),
  model: f => ({ lift: 1.1 * (1 - seg(f, 0, .9)) }),
  none: () => ({})
}
export const opened = f => ({ o: soft(f, .4, 1) })
