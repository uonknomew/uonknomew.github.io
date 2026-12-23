import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { GROUPS, ITEMS } from './items.js'
import { SPINS } from './spins.js'
const $ = s => document.querySelector(s), root = document.documentElement
const q = new URLSearchParams(location.search); let pref; try { pref = localStorage.getItem('folio-language') } catch {}
const cs = /^(cs|cz|sk)/i.test(q.get('lang') || pref || navigator.language), L = cs ? 0 : 1, t = (a, b) => cs ? a : b
if (q.get('lang')) try { localStorage.setItem('folio-language', cs ? 'cs' : 'en') } catch {}
root.lang = t('cs', 'en')
$('#normal').textContent = t('Klasika', 'Classic'); $('.version').setAttribute('aria-label', t('Verze webu', 'Website version'))
$('#lang').textContent = t('EN', 'CZ'); $('#lang').href = '?lang=' + t('en', 'cs'); $('#hello span').textContent = t('Napište mi', 'Say hello'); $('#hello').setAttribute('aria-label', $('#hello span').textContent); $('#sms').textContent = t('Jen SMS, prosím nevolejte', 'Text only, no calls please')
$('#hint span').textContent = t('Tažením otočíte', 'Drag to rotate'); $('#close').textContent = t('Zavřít', 'Close'); $('#stage').setAttribute('aria-label', t('3D náhled. Tažením nebo šipkami nahoru a dolů otáčíte. Klávesami plus a minus měníte velikost.', '3D view. Drag or use up and down to rotate. Use plus and minus to zoom.'))
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const ease = (() => { const f = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3; return x => { if (x >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; f(.16, 0, m) < x ? lo = m : hi = m } return f(0, 1, (lo + hi) / 2) } })()

// ---------- stage ----------
const canvas = $('#stage'), R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.VSMShadowMap
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60), world = new T.Group(), turn = new T.Group(); world.add(turn); scene.add(world)
// a photo studio for reflections: big soft boxes in a grey room
const studio = (bg, boxes, blur) => { const s = new T.Scene(); s.background = new T.Color(...bg); for (const [x, y, z, w, h, e, c = 0xffffff] of boxes) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(e), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }
  const p = new T.PMREMGenerator(R), x = p.fromScene(s, blur).texture; p.dispose(); return x }
scene.environment = studio([.3, .305, .32], [[-7, 5, 5, 6, 8, 3.4, 0xfff6ea], [8, 3, 3, 3, 9, 2.8, 0xeef3ff], [0, 9, 0, 10, 7, 2.6], [1, 1, -9, 9, 3, 1.2], [0, -8, 0, 20, 20, .3], [-3, .5, 9, 1.2, 8, 1.5], [4.5, 0, 8, .5, 9, 1.7]], .03)
const key = new T.DirectionalLight(0xfff8ee, 2.1); key.position.set(-3.2, 5.6, 4.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.blurSamples = 16; key.shadow.bias = -.0006; key.shadow.normalBias = .01; Object.assign(key.shadow.camera, { left: -2.4, right: 2.4, top: 2.6, bottom: -2.2, near: 1, far: 14 }); scene.add(key)
const disc = new T.Mesh(new T.CylinderGeometry(1.5, 1.54, .09, 128), new T.MeshStandardMaterial({ roughness: .62 })); disc.position.y = -.045; disc.receiveShadow = true; world.add(disc)
const under = new T.Mesh(new T.PlaneGeometry(9, 9), new T.ShadowMaterial({ opacity: .2 })); under.rotation.x = -Math.PI / 2; under.position.y = -.092; under.receiveShadow = true; world.add(under)
const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 60, 128, 128, 128); r.addColorStop(0, '#000b'); r.addColorStop(.5, '#0005'); r.addColorStop(1, '#0000'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const m = new T.Mesh(new T.PlaneGeometry(4.5, 4.5), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = -.091; return m })(); world.add(blob)

// ---------- things that stand on it ----------
const tex = new T.TextureLoader()
const aniso = R.capabilities.getMaxAnisotropy(), dark = new T.MeshStandardMaterial({ color: 0x17171a, roughness: .35, metalness: .75 }), markTex = tex.load('../assets/mark.webp', x => { x.colorSpace = T.SRGBColorSpace })
// Products are photographed from 96 sides ahead of time, shadow included, so the model files themselves never go online.
// Small frames follow the hand, and a sharp one replaces them as soon as it stops.
const TAU = Math.PI * 2, wrap = (i, n) => ((i % n) + n) % n, shelves = {}
function shelf(src) { return shelves[src] ||= (() => { const m = SPINS[src], small = [], sharp = new Map(), url = (d, i) => `spin/${src}/${d}/${i}.webp`
  const load = i => small[i] ||= fetch(url('s', i)).then(r => { if (!r.ok) throw Error(url('s', i)); return r.blob() }).then(b => (small[i].blob = b), e => { small[i] = null; throw e })
  const hd = i => { if (!sharp.has(i)) { sharp.set(i, fetch(url('hd', i)).then(r => r.blob()).catch(() => null)); if (sharp.size > 14) sharp.delete(sharp.keys().next().value) } return sharp.get(i) }
  let all; const rest = () => all ||= (async () => { const q = []; for (const s of [8, 4, 2, 1]) for (let k = 0; k <= m.n / 2; k += s) for (const i of [k, m.n - k]) { const x = wrap(i, m.n); q.includes(x) || q.push(x) } await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) await load(q.shift()).catch(() => {}) })) })()
  return { m, load, hd, rest, near: i => { for (let d = 0; d <= m.n / 2; d++) for (const x of [i + d, i - d]) { const k = wrap(x, m.n); if (small[k]?.blob) return k } return -1 }, blob: i => small[i].blob } })() }
const bitmap = b => createImageBitmap(b, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none', imageOrientation: 'flipY' })
function spinner(it) { const S = shelf(it.src), { m } = S, g = new T.Group(), map = new T.Texture(), mat = new T.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, premultipliedAlpha: true }), face = new T.Mesh(new T.PlaneGeometry(m.w, m.h), mat)
  map.colorSpace = T.SRGBColorSpace; map.premultiplyAlpha = false; map.flipY = false; map.generateMipmaps = false; map.minFilter = map.magFilter = T.LinearFilter; face.renderOrder = 5; g.add(face)
  const up = Math.atan(.1); face.rotation.x = -up; face.position.set(m.x, m.oy + m.y * Math.cos(up), -m.y * Math.sin(up)) // same camera height as the pictures were taken from
  let shown = '', want = '', w0 = 0, h0 = 0, dead = false
  const put = async (key, b) => { if (key === shown || key === want) return; want = key; const bmp = b && await bitmap(b).catch(() => null); if (!bmp || dead || want !== key) return bmp?.close(); const old = map.image; if (bmp.width !== w0 || bmp.height !== h0) { map.dispose(); w0 = bmp.width; h0 = bmp.height } map.image = bmp; map.needsUpdate = true; shown = key; want = ''; mat.visible = true; setTimeout(() => old?.close?.(), 120) }
  mat.visible = false
  g.userData = { h: m.oh, w: m.ow, r: m.r - .1, spin: { step: TAU / (m.n / 2),
    turn(a, still) { const i = wrap(Math.round(a / TAU * m.n), m.n), k = S.near(i); if (still && i % 2 === 0) { const j = i / 2; if (shown === 'h' + j || want === 'h' + j) return; S.hd(j).then(b => { if (b && this.last === i) put('h' + j, b) }); if (shown[0] !== 'h') k >= 0 && put('s' + k, S.blob(k)) } else if (k >= 0) put('s' + k, S.blob(k)); this.last = i } },
    end() { dead = true; map.image?.close?.(); map.dispose(); mat.dispose(); face.geometry.dispose() } }
  return S.load(0).then(b => put('s0', b)).then(() => { S.rest(); return g }) }
function plate(w, h, r) { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI)
  const g = new T.ShapeGeometry(s, 24), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h); return g }
let vid = null
const compact = () => matchMedia('(max-width:760px), (max-aspect-ratio:4/5)').matches && !matchMedia('(max-height:520px) and (orientation:landscape)').matches
const portrait = () => innerHeight > innerWidth * 1.05
function screen(it) {
  const tall = portrait() && (it.tall || it.tallStill), ph = it.kind === 'phone', ar = ph ? 9 / 16 : tall ? it.tall || .78 : it.ar
  const base = it.yt ? `../media/yt-${it.yt}` : `media/${it.src}${tall ? '-m' : ''}`
  let h = ph ? 1.94 : it.kind === 'card' ? 1.72 : tall ? 1.8 : 1.62, w = h * ar; const max = it.kind === 'wide' && !tall ? 3.5 : 2.75; if (w > max) { w = max; h = w / ar }
  const r = ph ? .13 : .035, e = ph ? .05 : .03, d = ph ? .11 : .07, g = new T.Group(), body = new T.Mesh(new RoundedBoxGeometry(w + e * 2, h + e * 2, d, 6, Math.min(d / 2.05, r)), dark); body.castShadow = true
  if (ph) { body.geometry.dispose(); const s = plate(w + e * 2, h + e * 2, r + e); const sh = new T.Shape(); s.dispose(); const W = w + e * 2, H = h + e * 2, q = r + e, x = -W / 2, y = -H / 2; sh.moveTo(x + q, y); sh.lineTo(x + W - q, y); sh.absarc(x + W - q, y + q, q, -Math.PI / 2, 0); sh.lineTo(x + W, y + H - q); sh.absarc(x + W - q, y + H - q, q, 0, Math.PI / 2); sh.lineTo(x + q, y + H); sh.absarc(x + q, y + H - q, q, Math.PI / 2, Math.PI); sh.lineTo(x, y + q); sh.absarc(x + q, y + q, q, Math.PI, 1.5 * Math.PI)
    body.geometry = new T.ExtrudeGeometry(sh, { depth: d - .03, bevelSize: .014, bevelThickness: .015, bevelSegments: 5, curveSegments: 20 }).translate(0, 0, -(d - .03) / 2) }
  const m = new T.MeshBasicMaterial({ toneMapped: false }), face = new T.Mesh(plate(w, h, r), m); face.position.z = d / 2 + .002
  const back = new T.Mesh(new T.PlaneGeometry(.5, .5), new T.MeshBasicMaterial({ map: markTex, transparent: true, toneMapped: false })); back.position.z = -d / 2 - .003; back.rotation.y = Math.PI
  const still = tex.load(it.file || base + '.webp', x => { x.colorSpace = T.SRGBColorSpace; x.anisotropy = aniso; if (!m.map) { m.map = x; m.needsUpdate = true } })
  g.add(body, face, back); for (const o of g.children) o.position.y += h / 2 + e; g.userData = { h: h + e * 2, w: w + e * 2, flat: 1 }
  g.userData.end = () => { still.dispose(); m.dispose(); face.geometry.dispose(); body.geometry.dispose(); back.geometry.dispose(); back.material.dispose() }
  if (!it.still) { const v = document.createElement('video'); Object.assign(v, { src: base + '.mp4', muted: true, loop: true, playsInline: true, preload: 'auto' }); v.setAttribute('playsinline', ''); g.userData.video = v
    const vt = new T.VideoTexture(v); vt.colorSpace = T.SRGBColorSpace; vt.anisotropy = aniso; const on = () => { m.map = vt; m.needsUpdate = true }; v.requestVideoFrameCallback ? v.requestVideoFrameCallback(on) : v.addEventListener('playing', on, { once: true }); const cleanup = g.userData.end; g.userData.end = () => { v.pause(); v.removeAttribute('src'); v.load(); vt.dispose(); cleanup() } }
  return Promise.resolve(g)
}

// ---------- choosing ----------
let spun = false, cur = -1, obj = null, job = 0, rx = 0, ry = 0, vx = 0, vy = 0, zoom = 1, zt = 1, drag = null, touched = false, idle = 0, inn = null, outs = [], home = 0
const layers = document.querySelectorAll('#bg i'); let layer = 0
// The tour visits the highlights once. Arrows always step through the full collection.
const highlights = ['swiss-peak','quokka','aguaje','polevka','prales','mac-tweaks','bart']
  .map(id => ITEMS.findIndex(it => it.id === id)).filter(i => i >= 0)
const transport = $('#transport'), tour = $('#tour'), meter = $('#tour i')
const duration = 8500
let touring = false, elapsed = 0, clock = 0, angle = 0, hintTimer
transport.setAttribute('aria-label', t('Prohlídka projektů', 'Project tour'))
$('#roster').setAttribute('aria-label', t('Všechny projekty', 'All projects'))
for (const [id, delta, label] of [['#prev',-1,t('Předchozí projekt','Previous project')], ['#next',1,t('Další projekt','Next project')]]) {
  const b = $(id)
  b.setAttribute('aria-label', label)
  b.title = label
  b.onclick = () => pick(cur + delta)
}
function updateTour(on) {
  touring = on
  clock = 0

  $('#tourIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3l15 9-15 9Z')
  $('#tour span').textContent = on ? t('Pozastavit','Pause tour') : t('Prohlídka','Play tour')
  tour.setAttribute('aria-label', on ? t('Pozastavit prohlídku','Pause tour') : t('Spustit prohlídku','Play tour'))
  tour.classList.toggle('running',on)
}
function stopTour() {
  if (angle) {
    ry += angle
    idle = performance.now()
    angle = 0
  }
  elapsed = 0
  if (!touring) return
  updateTour(false)
  if (cur >= 0) history.replaceState(null,'','#' + ITEMS[cur].id)
}
function tickTour(now) {
  if (!touring || !obj || document.hidden) { clock = 0; return }
  if (clock) elapsed += Math.max(0, now - clock)
  clock = now
  const u = Math.min(1, elapsed / duration)
  meter.style.transform = 'scaleX(' + u + ')'
  // Pause on the sharp front view before moving on.
  if (obj.userData.spin && !calm) {
    const k = Math.min(1, Math.max(0,(u - .14) / .62))
    angle = k === 1 ? 0 : .86 * Math.sin(Math.PI * k) ** 2
  }
  if (u < 1) return
  const next = highlights[highlights.indexOf(cur) + 1]
  if (next === undefined) { stopTour(); elapsed = 0 }
  else pick(next, true)
}
tour.onclick = () => {
  if (touring) {
    updateTour(false)
    history.replaceState(null,'','#' + ITEMS[cur].id)
    return
  }
  if (!elapsed && cur === highlights[highlights.length-1]) pick(highlights[0], true)
  else if (!elapsed && obj?.userData.spin) { ry = 0; vx = 0; zoom = zt = 1 }
  history.replaceState(null,'', location.pathname + location.search)
  updateTour(true)
  kick()
}
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('#tour, .clickSound')) stopTour()
}, true)
document.addEventListener('focusin', e => {
  if (e.target !== tour && !e.target.matches('.clickSound') && e.target.matches(':focus-visible')) stopTour()
})
document.addEventListener('click', e => {
  if (e.target.closest('#acts, #hello, #roster')) stopTour()
}, true)
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', e => { calm = e.matches; if (calm) stopTour() })
function hint() {
  clearTimeout(hintTimer)
  $('#hint').classList.add('on')
  hintTimer = setTimeout(() => $('#hint').classList.remove('on'), 5000)
}

const tiles = []
for (const [g, label] of GROUPS) { const d = document.createElement('div'), s = document.createElement('small'); s.textContent = label[L]; d.append(s)
  ITEMS.forEach((it, i) => { if (it.g !== g) return; const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', it.name[L] + ', ' + it.client); b.dataset.name = it.name[L]; if (it.kind === 'model') b.className = 'cut'
    b.style.backgroundImage = `url(tiles/${it.id}.webp)`; b.onclick = () => pick(i); b.onpointerenter = () => it.kind === 'model' && shelf(it.src).load(0).catch(() => {}); tiles[i] = b; d.append(b) }); $('#roster').append(d) }
function fit() { const el = $('#name'), s = el.firstChild; if (!s) return; el.style.fontSize = '100px'; const w = s.getBoundingClientRect().width / (s._k || 1), pt = portrait(); el.style.fontSize = Math.min(100 * innerWidth * (pt ? .93 : .9) / w, innerHeight * (pt ? .27 : .5)) + 'px' }
function pick(i, quiet) {
  if (!quiet) stopTour()
  i = (i + ITEMS.length) % ITEMS.length; if (i === cur) return; const it = ITEMS[i], my = ++job; cur = i
  elapsed = clock = angle = 0
  root.classList.remove('midnight')
  meter.style.transform = 'scaleX(0)'
  $('#lang').href = '?lang=' + t('en','cs') + '#' + it.id
  tiles.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); layer ^= 1; layers[layer].style.backgroundImage = ''; layers[layer].style.setProperty('--a', it.bg[0]); layers[layer].style.setProperty('--b', it.bg[1]); layers[layer].classList.add('on'); layers[layer ^ 1].classList.remove('on')
  root.style.setProperty('--ink', it.ink); document.querySelector('meta[name=theme-color]').content = it.bg[1]
  const s = document.createElement('span'); s.textContent = it.name[L]; $('#name').replaceChildren(s); fit(); if (!calm) s.animate([{ transform: 'translateY(26%) scaleY(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.16,0,0,1)' })
  root.classList.toggle('lite', !!it.lite); $('#client').textContent = it.me ? 'Bárt Brabec' : it.name[L] + ' · ' + it.client; $('#line').textContent = it.line[L]
  const a = $('#acts'); a.replaceChildren(); const add = (tag, text, cls, on) => { const b = document.createElement(tag); b.textContent = text; if (cls) b.className = cls; on(b); a.append(b); return b }
  if (it.sound) { const lab = m => m ? t('Pustit zvuk', 'Turn on sound') : t('Ztlumit', 'Mute'); add('button', lab(1), '', b => b.onclick = () => { const v = obj?.userData.video; if (!v) return; v.muted = !v.muted; if (!v.muted) v.currentTime = 0; b.textContent = lab(v.muted) }) }
  if (it.yt) add('button', t('Pustit celé video', 'Watch the whole video'), '', b => b.onclick = () => film(it))
  if (it.href) add('a', it.go + ' ↗', it.sound ? 'quiet' : '', b => { b.href = it.href; b.target = '_blank'; b.rel = 'noopener' })
  if (it.me) add('button', t('Napište mi', 'Say hello'), '', b => b.onclick = e => { e.stopPropagation(); card(true) })
  if (!quiet) history.replaceState(null, '', '#' + it.id)
  disc.material.color.set(it.bg[0]).lerp(new T.Color(it.bg[1]), .42)
  if (obj) { obj.userData.video?.pause(); outs.push({ o: obj, t0: performance.now() }); obj = null }
  ;(it.kind === 'model' ? spinner(it) : screen(it)).then(o => {
    if (my !== job) return o.userData.end?.()
    outs = outs.filter(x => { if (x.o === o) { x.o.userData.pivot?.remove(o); return false } return true })
    const p = new T.Group(); p.add(o); turn.add(p); o.userData.pivot = p; o.scale.setScalar(1); o.position.set(0, 0, 0); obj = o; home = 0; const dr = Math.max(.62, o.userData.flat ? o.userData.w * .36 : (o.userData.r || .8) + .1); disc.scale.set(dr / 1.5, 1, dr / 1.5); blob.scale.setScalar(dr / 1.5); rx = 0; ry = home; vx = vy = 0; zoom = zt = 1; spun = false; idle = performance.now(); if (!touched && !hintTimer) hint(); inn = { p, t0: performance.now() + 60 }; frame(); o.userData.video?.play().catch(() => {}); kick()
  }).catch(e => { if (my === job) { console.error(e); stopTour(); fallback(it) } })
  kick()
}
function fallback(it) { layers[layer].style.backgroundImage = `url(tiles/${it.id}.webp),linear-gradient(103deg,var(--a) 57%,var(--b) 57.1%)`; layers[layer].style.backgroundSize = 'auto 40%,cover'; layers[layer].style.backgroundPosition = 'center'; layers[layer].style.backgroundRepeat = 'no-repeat' }
// keep the object clear of the text and the tiles, whatever the window
function frame() { const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1); if (R.domElement.width !== Math.round(w * d) || R.domElement.height !== Math.round(h * d)) { R.setPixelRatio(d); R.setSize(w, h, false) }
  const top = $('#name').offsetTop + $('#name').offsetHeight * (portrait() ? .5 : .3), bottom = Math.min($('#transport').getBoundingClientRect().top, compact() ? $('#info').getBoundingClientRect().top : h) - 8, oh = (obj?.userData.h || 1.7), ow = Math.max(obj?.userData.w || 2, portrait() ? 1.9 : 2.6)
  const el = .1, dr = disc.scale.x * 1.54, vis = Math.max(120, bottom - top), mid = (top + bottom) / 2, max = w * (portrait() ? .96 : .68) / Math.max(ow, dr * (portrait() ? 1.66 : 2)), v3 = new T.Vector3()
  let px = Math.min(vis / (oh + .5), max), cy = oh / 2; cam.aspect = w / h; cam.zoom = 1
  const y = (Y, z) => (1 - v3.set(0, Y, z).project(cam).y) / 2 * h
  for (let i = 0; i < 7; i++) { const dist = h / px / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(0, cy + dist * el, dist); cam.lookAt(0, cy, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    const a = y(oh, 0), b = y(-.1, dr); cy -= ((a + b) / 2 - mid) / px; px = Math.min(px * vis / (b - a), max) } }
let raf = 0, last = 0, entry = 0
const kick = () => { raf ||= requestAnimationFrame(loop) }
function loop(now) { raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now
  tickTour(now)
  outs = outs.filter(x => { const k = calm ? 1 : Math.max(0, Math.min(1, (now - x.t0) / 140)), p = x.o.userData.pivot; if (!p) return false; p.scale.setScalar(1 - .75 * k); p.position.y = -.2 * k; p.rotation.y = x.o.userData.flat ? k * 1.1 : 0; if (k < 1) return true; turn.remove(p); p.remove(x.o); x.o.userData.end?.(); return false })
  if (inn) { const k = calm ? 1 : Math.max(0, Math.min(1, (now - inn.t0) / 600)), e = ease(k); inn.p.position.y = (1 - e) * .75; inn.p.visible = k > 0 || calm; inn.p.scale.setScalar(.72 + .28 * e); inn.p.rotation.y = obj?.userData.flat ? (1 - e) * -1.1 : 0; entry = obj?.userData.spin ? (1 - e) * -2.4 : 0; if (k === 1) inn = null }
  if (!drag) { ry += vx * dt; rx += vy * dt; const f = Math.exp(-3.2 * dt); vx *= f; vy *= f; const rest = now - idle
    const flat = obj?.userData.flat, spin = obj?.userData.spin, hold = flat ? 900 : 4500, full = TAU
    // screens sway a little. Products stop on the nearest sharp picture and swing back to their good side later
    if (flat && rest > hold) { const front = Math.round(ry / full) * full; ry += (front + (calm ? 0 : Math.sin((rest - hold) / 1700) * .2) - ry) * Math.min(1, dt * Math.min(2.6, (rest - hold) / 500)) }
    if (spin && Math.abs(vx) < .5) { vx = 0; const to = spun && rest > hold ? Math.round(ry / full) * full : Math.round(ry / spin.step) * spin.step; ry += (to - ry) * Math.min(1, dt * (spun && rest > hold ? 2.6 : 9)); if (Math.abs(to - ry) < .002) { ry = to; if (rest > hold) spun = false } } }
  if (!drag && now - idle > 700) rx += (0 - rx) * Math.min(1, dt * 2.4)
  rx = Math.max(-.5, Math.min(.85, rx)); const sp = obj?.userData.spin; if (sp) { rx = 0; const a = ry + entry + angle; sp.turn(a, !drag && !inn && vx === 0 && (!touring || !angle) && ry === Math.round(ry / sp.step) * sp.step) } turn.rotation.y = sp ? 0 : ry; world.rotation.x = rx; zoom += (zt - zoom) * Math.min(1, dt * 11); cam.zoom = zoom; cam.updateProjectionMatrix()
  if (obj && ITEMS[cur].me && Math.abs(ry) >= TAU - .0001 && !root.classList.contains('midnight')) midnight()
  R.render(scene, cam); if (!document.hidden) kick() }

// The chrome mark has a second face after one full turn.
function midnight() {
  root.classList.remove('lite')
  root.classList.add('midnight')
  layers[layer].style.setProperty('--a', '#102442')
  layers[layer].style.setProperty('--b', '#0b1021')
  root.style.setProperty('--ink', '#acfff4')
  document.querySelector('meta[name=theme-color]').content = '#0b1021'
  disc.material.color.set('#153755')
  const name = $('#name span')
  name.textContent = 'uonknomew'
  fit()
  frame()
  if (!calm) name.animate([{opacity:0,transform:'translateY(.12em)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'})
}

// ---------- hands ----------
const pts = new Map(); let pinch = 0
canvas.addEventListener('pointerdown', e => { if (e.button) return; canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); drag = { x: e.clientX, y: e.clientY, t: performance.now() }; vx = vy = 0; canvas.classList.add('drag'); card(false); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / zt } })
canvas.addEventListener('pointermove', e => { if (!drag || !pts.has(e.pointerId)) return; pts.set(e.pointerId, e)
  if (pts.size === 2) { const [a, b] = [...pts.values()]; zt = clampZ(Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch); return }
  const n = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 3.6 / Math.min(innerWidth, 900) / Math.sqrt(zoom), dt = Math.max(8, n - drag.t) / 1000; ry += dx * k; rx += dy * k * .7; vx = vx * .6 + dx * k / dt * .4; vy = vy * .6 + dy * k * .7 / dt * .4; vx = Math.max(-14, Math.min(14, vx)); drag = { x: e.clientX, y: e.clientY, t: n }; idle = n; spun = true
  if (!touched && Math.abs(dx) > 1) { touched = true; $('#hint').classList.remove('on') } })
const up = e => { pts.delete(e.pointerId); if (pts.size) { const p = [...pts.values()][0]; drag = { x: p.clientX, y: p.clientY, t: performance.now() }; return } if (drag && performance.now() - drag.t > 80) vx = vy = 0; drag = null; idle = performance.now(); canvas.classList.remove('drag') }
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)
const clampZ = z => Math.max(1, Math.min(3.4, z))
canvas.addEventListener('wheel', e => { e.preventDefault(); stopTour(); zt = clampZ(zt * Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0022))); idle = performance.now() }, { passive: false })
canvas.addEventListener('dblclick', () => { zt = zt > 1.2 ? 1 : 2.2; idle = performance.now() })
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey || $('#film').open) return; if (e.key === 'Escape') stopTour()
  if (e.target === canvas && ['ArrowDown','ArrowUp','+','=','-'].includes(e.key)) {
    e.preventDefault(); stopTour(); idle = performance.now()
    if (e.key.startsWith('Arrow')) { vx = 0; ry += (e.key === 'ArrowDown' ? -1 : 1) * (obj?.userData.spin?.step || Math.PI/12) }
    else zt = clampZ(zt * (e.key === '-' ? 1/1.2 : 1.2))
    return
  }
  if (e.key === 'ArrowRight') pick(cur + 1); else if (e.key === 'ArrowLeft') pick(cur - 1); else if (e.key === 'Escape') card(false); else return; if (e.key !== 'Escape') { tiles[cur].focus({ preventScroll: true }) } e.preventDefault() })
function card(on) { $('#card').hidden = !on; $('#hello').setAttribute('aria-expanded', on) }
$('#hello').onclick = e => { e.stopPropagation(); card($('#card').hidden) }; document.addEventListener('click', e => { if (!e.target.closest('#card')) card(false) })
function film(it) { obj?.userData.video?.pause(); const f = document.createElement('iframe'); f.title = it.line[L]; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = `https://www.youtube-nocookie.com/embed/${it.yt}?autoplay=1&rel=0&playsinline=1`; $('#film div').replaceChildren(f); $('#film').showModal() }
$('#close').onclick = () => $('#film').close(); $('#film').onclick = e => { if (e.target === $('#film')) $('#film').close() }; $('#film').onclose = () => { $('#film div').replaceChildren(); obj?.userData.video?.play().catch(() => {}) }
let pt = portrait(); addEventListener('resize', () => { fit(); const n = portrait(); if (n !== pt) { pt = n; const i = cur; if (ITEMS[i].kind !== 'model') { cur = -1; pick(i, true); return } } frame(); kick() })
document.addEventListener('visibilitychange', () => { clock = 0; if (document.hidden) obj?.userData.video?.pause(); else if (!$('#film').open) { idle = performance.now(); obj?.userData.video?.play().catch(() => {}); kick() } })
addEventListener('hashchange', () => { const i = ITEMS.findIndex(x => '#' + x.id === location.hash); if (i >= 0) { stopTour(); pick(i) } })
const start = Math.max(0, ITEMS.findIndex(x => '#' + x.id === location.hash))
updateTour(!calm && !location.hash)
pick(start, true)
document.fonts.ready.then(() => { fit(); frame() })
// Only fetch a full set of angles for a product once it's on stage.
Promise.all(ITEMS.filter(x => x.kind === 'model').map(x => shelf(x.src).load(0).catch(() => {}))).then(() => { root.dataset.ready = 1 })
window.__stage = { pick, ITEMS, R, scene, cam, props: [disc, under, blob], get obj() { return obj }, get angle() { return ry + angle }, set(y, x = 0) { ry = y; rx = x; vx = vy = 0; idle = performance.now() + 1e7 } }
