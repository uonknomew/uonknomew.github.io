(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const t = museumLanguage
const root = document.documentElement, stage = $('#stage'), world = $('#world')
const walls = $$('.wall'), N = walls.length, STEP = 360 / N
const floor = $('.floor'), ceiling = $('.ceiling')
// WebKit can flatten the nested 3D transforms of a room containing video.
const webkit = CSS.supports('font', '-apple-system-body')
root.classList.toggle('projected', webkit)
let lastCamera = ''
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const fine = matchMedia('(pointer:fine)').matches
const TAN = Math.tan(Math.PI / N)
const near = i => ((i - cur) % N + N + N / 2) % N - N / 2 // shortest way round to wall i
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// his ease: cubic-bezier(.16,0,0,1)
const ease = (() => { const x1 = .16, y1 = 0, x2 = 0, y2 = 1
  const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return x => { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; f(x1, x2, m) < x ? lo = m : hi = m } return f(y1, y2, (lo + hi) / 2) } })()

let cur = 0, ang = 0, G = {}, par = { x: 0, y: 0, tx: 0, ty: 0 }, raf = 0, tween = null, overlay = null

function layout() {
  const vw = innerWidth, vh = innerHeight, pt = vh > vw * 1.05, tiny = vh < 520 && !pt
  root.classList.toggle('pt', pt); root.classList.toggle('tiny', tiny)
  const s = pt ? .9 : tiny ? .84 : .8, W = vw, H = (pt ? Math.min(.62, Math.max(.46, 1 - 282/vh)) : tiny ? .67 : .7) * vh / s
  const d = W / 2 / TAN, p = s * d, R = d / Math.cos(Math.PI / N)
  G = { vw, vh, pt, s, W, H, d, p, eye: -vh * (pt ? .06 : tiny ? .07 : .045) }
  lastCamera = ''
  if (!webkit) stage.style.perspective = p + 'px'
  walls.forEach((w, i) => {
    w.style.cssText = `width:${W}px;height:${H}px;left:${-W / 2}px;top:${-H / 2}px;transform:rotateY(${-i * STEP}deg) translateZ(${-d}px);--wh:${H}px;--minp:${11 / s}px`
    const hang = $('.hang', w), units = +(pt ? w.dataset.hp : w.dataset.hl)
    const exit = w.classList.contains('exit')
    const zw = W * (exit && !pt ? .68 : .9), zh = H * (exit && pt ? .56 : .7), top = H * .17
    const u = Math.min(zw / 100, zh / units)
    const left = exit && !pt ? W * .05 + (zw - 100 * u) / 2 : (W - 100 * u) / 2
    hang.style.cssText = `--u:${u}px;left:${left}px;top:${top + (zh - units * u) / 2}px;width:${100 * u}px;height:${units * u}px`
    hang.classList.toggle('roomy', u * 3 > 11 / s * 2.96 + 8)
  })
  for (const [el, y] of [[floor, H / 2], [ceiling, -H / 2]]) {
    const k = 1200, sc = 2 * R / k
    el.style.cssText = `width:${k}px;height:${k}px;left:${-k / 2}px;top:${-k / 2}px;transform:translateY(${y}px) rotateX(${y > 0 ? 90 : -90}deg) scale(${sc})`
  }
  if (webkit) {
    for (const plane of [floor,ceiling]) plane.removeAttribute('style')
    world.style.setProperty('--horizon', (vh/2+G.eye*s)+'px')
  }
  par.x = par.y = par.tx = par.ty = 0
  draw()
}
// Project the sides of each wall onto the screen. Limit offscreen edges
// so a wall passing behind the camera never grows to an enormous size.
function drawProjected(yaw) {
  const {p, W, H, s, eye} = G
  const rad = Math.PI / 180
  const limit = Math.atan(W*.95/p) / rad
  const eyeY = eye + par.y * rad * p
  walls.forEach((wall, i) => {
    const center = ((i*STEP - yaw) % 360 + 540) % 360 - 180
    const a = Math.max(-limit, center - STEP/2), b = Math.min(limit, center + STEP/2)
    if (b <= a) { wall.style.visibility='hidden'; return }
    const l = p*Math.tan(a*rad), r = p*Math.tan(b*rad)
    const depth = x => s*(Math.cos(center*rad) + Math.sin(center*rad)*x/p)
    const dl=depth(l), dr=depth(r), scale=Math.max(dl,dr)
    const upper = z => (1-z/scale)*(H/2-eyeY)
    const lower = z => H-(1-z/scale)*(H/2+eyeY)
    wall.style.visibility=''
    wall.style.transform = `translate(${(l+r)/2}px,${eyeY*scale}px) scale(${(r-l)/W},${scale})`
    wall.style.clipPath = `polygon(0 ${upper(dl)}px,100% ${upper(dr)}px,100% ${lower(dr)}px,0 ${lower(dl)}px)`
  })
  floor.style.backgroundPositionX=ceiling.style.backgroundPositionX=(-yaw*p*rad)+'px'
}
function draw() {
  const yaw = ang + par.x
  const camera = `translate3d(0,${G.eye}px,${G.p}px) rotateX(${par.y}deg) rotateY(${yaw}deg)`
  if (camera === lastCamera) return
  lastCamera = camera
  if (webkit) drawProjected(yaw)
  else {
    world.style.transform = camera
    walls.forEach((w, i) => { const r = ((i * STEP - ang) % 360 + 540) % 360 - 180; w.style.visibility = Math.abs(r) < 95 ? '' : 'hidden' })
  }
  // on a phone the turning mark is out of sight from the next room, and its layers would slice that room's picture
  const l = Math.abs((ang % 360 + 540) % 360 - 180); $('.sculpt').style.display = G.pt && l > STEP - 1 ? 'none' : ''
}
function loop() {
  raf = 0; let busy = false
  if (tween) { const t = Math.min(1, (performance.now() - tween.t0) / tween.ms); ang = tween.a + (tween.b - tween.a) * ease(t); if (t < 1) busy = true; else { ang = tween.b; tween = null } }
  const dx = par.tx - par.x, dy = par.ty - par.y
  if (Math.abs(dx) + Math.abs(dy) > .004) { par.x += dx * .12; par.y += dy * .12; busy = true }
  if (spin.on) { spinStep(); busy = true }
  draw(); if (busy) kick()
}
const kick = () => { raf ||= requestAnimationFrame(loop) }
// the stage must never scroll (hash targets and focus would otherwise shift the room)
const pin = () => { if (stage.scrollTop || stage.scrollLeft) stage.scrollTop = stage.scrollLeft = 0; if (root.scrollTop || document.body.scrollTop) root.scrollTop = document.body.scrollTop = 0 }
stage.addEventListener('scroll', pin); addEventListener('scroll', pin)

// ---------- rooms ----------
function hydrate(i) { for (const k of [i - 1, i, i + 1]) { const w = walls[(k + N) % N]
  $$('img[data-src]', w).forEach(m => { m.src = m.dataset.src; m.removeAttribute('data-src') })
  $$('video[data-poster]', w).forEach(v => { v.poster = v.dataset.poster; v.removeAttribute('data-poster') }) } }
const label = i => walls[i].getAttribute('aria-label')
// The ticket shows one stamp per room. The map also provides large targets
// for opening the smaller pictures on a phone.
const atlas = $('#atlas'), mapKey = $('#mapKey'), night = $('#night')
const stampKey = 'museum-ticket-v1'
let progress = {}
try { progress = JSON.parse(localStorage.getItem(stampKey)) || {} } catch {}
const stamps = new Set(walls.map(w => w.id).filter(id => progress.rooms?.includes?.(id)))
const unlocked = () => stamps.size === N
let dark = unlocked() && !!progress.dark
const saveTicket = () => {
  try { localStorage.setItem(stampKey, JSON.stringify({rooms:[...stamps],dark})) } catch {}
}
const roomThumbnails = walls.map(w=>{
  const m = $('.frame video,.frame img',w)
  return m.dataset.poster || m.dataset.src || m.poster || m.src
})
const ticketSlots = walls.map((w,i)=>{
  const slot = document.createElement('i')
  $('#seals').append(slot)
  const button = document.createElement('button')
  button.className = 'destination'
  const img = new Image()
  img.loading='lazy'; img.alt=''; img.dataset.thumb=roomThumbnails[i]
  const title = document.createElement('span')
  title.textContent = label(i)
  button.append(img,title)
  button.onclick = () => {
    close(true)
    go(i)
    mapKey.focus({preventScroll:true})
  }
  $('#rooms').append(button)
  return {slot, button}
})
function ticket() {
  root.classList.toggle('afterDark',dark)
  ticketSlots.forEach(({button,slot},i)=>{
    const done = stamps.has(walls[i].id)
    for (const x of [button, slot]) {
      x.classList.toggle('stamped',done)
      x.setAttribute('aria-current', i === cur ? 'true' : 'false')
    }
    button.setAttribute('aria-label', label(i)+(done ? t(', razítko získáno',', stamped') : ''))
  })
  night.hidden=!unlocked()
  night.textContent=dark?t('Rozsvítit','Lights on'):t('Zhasnout','Lights off')
  $('#goal').textContent=unlocked()?t('Máte všechna razítka. Vyzkoušejte noční prohlídku!','All stamps collected. Try the night tour!'):t('Otevřete v každé místnosti jedno dílo. Za šest razítek získáte noční prohlídku.','Open one work in each room. Six stamps unlock the night tour.')
}
night.onclick=()=>{dark=!dark;saveTicket();ticket();close(true)}
let stampTimer
function earnStamp(ex) {
  clearTimeout(stampTimer)
  const id = ex.closest('.wall').id, notice = $('.award')
  notice.textContent=''
  if(stamps.has(id)) return
  stamps.add(id)
  if(unlocked()) dark=true
  ticket();saveTicket()
  notice.textContent=unlocked()?t('Noční prohlídka odemčena!','Night tour unlocked!'):t('Razítko do sbírky!','Room stamped!')
  stampTimer=setTimeout(()=>{notice.textContent=''},3000)
}
function map() {
  if(overlay===atlas) return close(true)
  if(overlay) return
  overlay=atlas;atlas.hidden=false
  for(const image of $$('img[data-thumb]',atlas)){
    image.src=image.dataset.thumb
    delete image.dataset.thumb
  }
  $('#worksTitle').textContent=t('V této místnosti','In this room')+' · '+label(cur)
  const list=$('#roomList')
  list.replaceChildren()
  $$('.ex',walls[cur]).forEach(ex=>{
    const button=document.createElement('button')
    const m=$('img,video',ex), thumb=new Image()
    thumb.alt='';thumb.src=m.poster||m.src
    const name=document.createElement('span')
    name.textContent=$('b',ex).textContent
    button.append(thumb,name)
    button.onclick=()=>{close(true);openPiece(ex)}
    list.append(button)
  })
  $('.sheet',atlas).scrollTop=0
  settle();atlas.classList.add('open')
  $('.dismiss',atlas).focus({preventScroll:true})
}
mapKey.onclick=map

function settle() {
  const off = !!overlay
  ticket()
  stage.inert = off; $('.turn').inert = off; $('.top').inert = off; talk.classList.toggle('off', off)
  walls.forEach((w, i) => $$('video', w).forEach(v => { if (i === cur && !off && !calm && !document.hidden) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}) } else v.pause() }))
  $('#prev').setAttribute('aria-label', t('Předchozí místnost, ', 'Previous room, ') + label((cur + N - 1) % N)); $('#next').setAttribute('aria-label', t('Další místnost, ', 'Next room, ') + label((cur + 1) % N))
  spin.on = cur === 0 && !off && !calm; kick(); pin()
}
function go(i, quiet) {
  const n = ((i % N) + N) % N
  cur = n; hydrate(n)
  const target = n * STEP + 360 * Math.round((ang - n * STEP) / 360)
  if (calm) { ang = target; tween = null } else tween = { a: ang, b: target, t0: performance.now(), ms: 560 }
  settle(); say('GUIDE', walls[n].dataset.say)
  if (!quiet) history.replaceState(null, '', n ? '#' + walls[n].id : location.pathname + location.search)
}
const step = d => { const a = document.activeElement; if (a && stage.contains(a)) a.blur(); go(cur + d) }
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1)

// drag or swipe the room round; with a mouse, drag a frame to hang it crooked
let drag = null, downCur = 0
addEventListener('pointerdown', () => { downCur = cur }, true)
stage.addEventListener('pointerdown', e => {
  if (overlay || e.button) return
  const ex = e.target.closest('.ex'), sc = e.target.closest('.sculpt')
  if (sc && e.pointerType === 'mouse') { drag = { kind: 'spin', x: e.clientX, t: performance.now() }; spin.hold = true }
  else drag = { kind: ex && e.pointerType === 'mouse' ? 'tilt' : 'turn', ex, x: e.clientX, y: e.clientY, a: ang, moved: false, tilt0: ex ? parseFloat(ex.style.getPropertyValue('--tilt')) || 0 : 0 }
  drag.id = e.pointerId
})
addEventListener('pointermove', e => {
  if (fine && !overlay && !calm) { par.tx = -(e.clientX / G.vw - .5) * 5; par.ty = (e.clientY / G.vh - .5) * 2.4; kick() }
  if (!drag || e.pointerId !== drag.id) return
  if (e.pointerType === 'mouse' && !(e.buttons & 1)) return drop(e)
  const dx = e.clientX - drag.x
  if (drag.kind === 'spin') { const now = performance.now(); spin.a += dx * .7; spin.v = dx * .7 / Math.max(8, now - drag.t) * 16; drag.x = e.clientX; drag.t = now; if (calm) spinStep(); kick(); return }
  if (!drag.moved) { const dy = e.clientY - drag.y; if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
    drag.moved = true; if (Math.abs(dy) > Math.abs(dx) * 1.5) drag.kind = 'none'
    stage.classList.add('drag'); try { stage.setPointerCapture(drag.id) } catch {} }
  if (drag.kind === 'tilt') { drag.ex.style.transition = 'none'; drag.ex.style.setProperty('--tilt', Math.max(-9, Math.min(9, drag.tilt0 + dx * .1)) + 'deg') }
  else if (drag.kind === 'turn') { tween = null; ang = drag.a - dx / G.vw * STEP * 1.15; kick() }
})
function drop(e) {
  if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return
  const d = drag; drag = null; stage.classList.remove('drag'); spin.hold = false
  if (d.kind === 'tilt' && d.moved) { d.ex.style.transition = ''; d.ex.style.setProperty('--tilt', (parseFloat(d.ex.style.getPropertyValue('--tilt')) * .88).toFixed(2) + 'deg') }
  if (d.kind === 'turn' && d.moved) { const off = (ang - d.a) / STEP; go(cur + (Math.abs(off) > .16 ? Math.sign(off) : 0)) }
  if (d.moved) { const stop = ev => { ev.preventDefault(); ev.stopPropagation() }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 80) }
}
addEventListener('pointerup', drop); addEventListener('pointercancel', drop)
stage.addEventListener('pointerleave', () => { par.tx = par.ty = 0; kick() })
// a click on a wall you were not facing only walks you to it
walls.forEach((w, i) => w.addEventListener('click', e => { if (e.detail && i !== downCur) { e.preventDefault(); e.stopPropagation(); if (i !== cur) go(cur + near(i)) } }, true))

// ---------- the mark turns ----------
const spin = { a: 20, v: 0, on: false, hold: false, el: $('.spin'), base: .32 }
$$('i', spin.el).forEach((l, k, all) => { const m = (all.length - 1) / 2, z = (k - m) * .11; l.style.transform = `translateZ(calc(var(--u)*${z.toFixed(3)}))`; l.style.filter = `brightness(${.55 + .45 * Math.abs(k - m) / m})` })
function spinStep() { if (!spin.hold) { spin.v += (spin.base - spin.v) * .03; spin.a += spin.v } spin.el.style.transform = `rotateY(${spin.a}deg)` }
spinStep()

// ---------- the guide ----------
const who = $('#who'), line = $('#line'), heard = $('#heard'), talk = $('#talk'); let typing = 0, full = ''
function say(name, text, now) {
  clearInterval(typing); who.textContent = name==='GUIDE' ? t('PRŮVODCE','GUIDE') : t('DÍLO','EXHIBIT'); full = text; heard.textContent = text
  if (now || calm) { line.textContent = text; return }
  let n = 0; line.textContent = ''
  typing = setInterval(() => { n += 2; line.textContent = full.slice(0, n); if (n >= full.length) clearInterval(typing) }, 24)
}
talk.onclick = () => { clearInterval(typing); line.textContent = full }
const about = ex => $('b',ex).textContent+' · '+ex.dataset.meta
stage.addEventListener('pointerover', e => { const ex = e.target.closest('.ex'); if (ex && e.pointerType === 'mouse' && !drag) say('EXHIBIT', about(ex), true) })
stage.addEventListener('pointerout', e => { const ex = e.target.closest('.ex'); if (ex && e.pointerType === 'mouse' && !ex.contains(e.relatedTarget)) say('GUIDE', walls[cur].dataset.say, true) })
stage.addEventListener('focusin', e => { const ex = e.target.closest('.ex,.door'); if (!ex) return; const i = walls.indexOf(ex.closest('.wall')); if (i !== cur) go(i); if (ex.matches('.ex')) say('EXHIBIT', about(ex), true); pin() })
if ('ResizeObserver' in window) new ResizeObserver(() => root.style.setProperty('--th', talk.offsetHeight + 'px')).observe(talk)

// ---------- stepping up to a piece ----------
const insert = $('#insert'), piece = $('#piece'), card = $('.card', insert), halves = $$('.half', insert)
let from = null
function place(ex) {
  const { vw, vh, pt } = G, ar = +ex.dataset.ar, side = pt ? 14 : Math.min(190, vw * .13), topPad = vh < 520 ? 12 : pt ? 64 : 56
  if(vh < 540 && vw >= vh * 1.24){
    const gutter = Math.max(16, vw*.055), limit=vw*.54-gutter
    const h=Math.min(vh-54,limit/ar), w=h*ar
    const r={x:gutter+(limit-w)/2,y:(vh-h)/2,w,h}
    Object.assign(piece.style,{left:r.x+'px',top:r.y+'px',width:w+'px',height:h+'px'})
    card.classList.add('col')
    card.style.cssText='left:57%;width:'+(vw*.43-gutter)+'px;top:50px;max-height:'+(vh-68)+'px;overflow:auto'
    return r
  }
  const cw = Math.min(vw - (pt ? 28 : 48), Math.max(Math.min((vh - 260) * ar, vw - side * 2), 560))
  card.classList.toggle('col', cw < 700)
  card.style.cssText = `width:${cw}px;left:${(vw - cw) / 2}px;top:0;visibility:hidden`
  const gap = pt ? 20 : 22
  const bottom=Math.max(16, vh - document.documentElement.clientHeight + 16, pt ? 38 : 16)
  const ch = card.offsetHeight + gap + bottom
  let w = vw - side * 2, h = w / ar; const maxH = Math.max(120, vh - ch - topPad)
  if (h > maxH) { h = maxH; w = h * ar }
  const r = { x: (vw - w) / 2, y: topPad + Math.max(0, (maxH - h) / 2 * (pt ? 1 : .6)), w, h }
  piece.style.left = r.x + 'px'; piece.style.top = r.y + 'px'; piece.style.width = r.w + 'px'; piece.style.height = r.h + 'px'
  const hh = pt ? Math.min(r.h * .9, 210) : Math.min(r.h * 1.06, vh * .8), hw = hh * 380 / 900
  halves[0].style.cssText = `height:${hh}px;width:${hw}px;left:${pt ? r.x - 6 : r.x - hw * .78}px;top:${pt ? r.y - hh * .32 : r.y + r.h / 2 - hh / 2}px`
  halves[1].style.cssText = `height:${hh}px;width:${hw}px;left:${pt ? r.x + r.w - hw + 6 : r.x + r.w - hw * .22}px;top:${pt ? r.y + r.h - hh * .68 : r.y + r.h / 2 - hh / 2}px`
  card.style.cssText = `width:${cw}px;left:${(vw - cw) / 2}px;top:${r.y + r.h + gap}px`
  return r
}
function openPiece(ex, quiet) {
  if (overlay) return
  const b = $('.frame', ex).getBoundingClientRect(), title = $('b', ex).textContent, yt = ex.dataset.yt
  from = ex; overlay = insert; insert.hidden = false; card.scrollTop=0; earnStamp(ex)
  piece.innerHTML = ''
  if (yt && location.protocol !== 'file:') {
    const f = document.createElement('iframe'); f.title = title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true
    f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1`; piece.append(f)
  } else if (ex.dataset.video) { const v = document.createElement('video'); v.src = ex.dataset.video; v.poster = $('video', ex).poster; v.controls = v.loop = v.playsInline = true; v.muted = !('sound' in ex.dataset); v.setAttribute('aria-label', title); piece.append(v)
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}) })
  } else if (ex.dataset.loop) { const v = document.createElement('video'); v.src = ex.dataset.loop; v.muted = v.loop = v.playsInline = v.autoplay = true; v.setAttribute('aria-label', title); piece.append(v) }
  else { const im = new Image(), on = $('img', ex); im.src = on.currentSrc || on.src || on.dataset.src; im.alt = title; piece.append(im); if (ex.dataset.full) { const hi = new Image(); hi.onload = () => { im.src = hi.src }; hi.src = ex.dataset.full } }
  $('#ctitle').textContent = title; $('#cmeta').textContent = ex.dataset.meta; $('#csay').textContent = ex.dataset.say
  const goA = $('#cgo'), href = yt ? `https://www.youtube.com/watch?v=${yt}` : ex.dataset.href
  goA.textContent = href ? (yt ? t('Na YouTube','Watch on YouTube') : ex.dataset.go) + ' ↗' : ''; href ? goA.href = href : goA.removeAttribute('href')
  const r = place(ex)
  piece.style.transition = 'none'; piece.style.transform = calm ? '' : `translate(${b.left - r.x}px,${b.top - r.y}px) scale(${b.width / r.w},${b.height / r.h})`; piece.getBoundingClientRect()
  piece.style.transition = 'transform .28s var(--ease)'; piece.style.transform = ''
  requestAnimationFrame(() => { if(overlay===insert) insert.classList.add('open') })
  settle(); par.tx = par.ty = 0
  if (!quiet) history.pushState({ over: 1 }, '', '#' + ex.id)
  $('[data-close]:not(.dim)', insert).focus({ preventScroll: true })
}
function openExits(quiet) {
  if (overlay) return
  const exits = $('#exits')
  overlay = exits
  exits.hidden = false
  requestAnimationFrame(() => { if (overlay === exits) exits.classList.add('open') })
  settle()
  if (!quiet) history.pushState({ over: 1 }, '', '#exit')
  $('.sheet', exits).scrollTop = 0
  $('.sheet a', exits).focus({ preventScroll: true })
}
function close(viaHistory) {
  if (!overlay) return
  if (!viaHistory && history.state && history.state.over) return history.back() // popstate finishes the job
  const o = overlay; overlay = null; o.classList.remove('open')
  if (o === insert && from && !calm) { const r = piece.getBoundingClientRect(), b = $('.frame', from).getBoundingClientRect()
    piece.style.transition = 'transform .15s var(--ease)'; piece.style.transform = `translate(${b.left - r.left}px,${b.top - r.top}px) scale(${b.width / r.width},${b.height / r.height})` }
  setTimeout(() => { if (overlay !== o) { o.hidden = true; if (o === insert) piece.innerHTML = '' } }, 170)
  settle(); say('GUIDE', walls[cur].dataset.say, true)
  if(o === atlas)mapKey.focus({preventScroll:true})
  if(o === $('#exits'))$('.top [data-exit]').focus({preventScroll:true})
  if (from) { from.focus({ preventScroll: true }); from = null }
  if (!viaHistory) history.replaceState(null, '', cur ? '#' + walls[cur].id : location.pathname + location.search)
}
document.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (e.target.closest('[data-close]')) return close()
  if (e.target.closest('[data-exit]')) return openExits()
  const ex = e.target.closest('.ex'); if (ex && !overlay) { e.preventDefault(); openPiece(ex) }
  if (e.target.closest('.brand')) { e.preventDefault(); close(); go(cur + near(0)) }
})
addEventListener('popstate', () => { if (overlay) close(true); route() })

// ---------- keys: one key, one action ----------
let typed = ''
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key.toLowerCase() === 'm') return map()
  if (e.key === 'Escape') return close()
  if (overlay) { if (e.key === 'Tab') trap(e); return }
  if (e.key === 'ArrowRight' || e.key==='d') step(1)
  else if (e.key === 'ArrowLeft' || e.key==='a') step(-1)
  else if (e.key==='e') openPiece($('.ex',walls[cur]))
  if (e.key.length === 1) { typed = (typed + e.key).slice(-4); if (typed === '9+10') { typed = ''; go(cur + near(1)); openPiece($('#turning-21')) } }
})
function trap(e) { const f = $$('a[href],button,iframe', overlay).filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } }

function route() {
  let id = ''; try { id = decodeURIComponent(location.hash.slice(1)) } catch {}
  if (id === 'exit') return openExits(true)
  const el = id ? document.getElementById(id) : walls[0], w = el && el.closest('.wall'); if (!w) return pin()
  const i = walls.indexOf(w)
  if (i !== cur) { cur = i; ang = i * STEP; tween = null; hydrate(i); settle(); say('GUIDE', w.dataset.say, true); draw() }
  if (el.classList.contains('ex') && !overlay) setTimeout(() => openPiece(el, true), 60)
  pin()
}
addEventListener('resize', () => { if (document.fullscreenElement) return; layout(); if (overlay === insert && from) place(from) })
document.addEventListener('visibilitychange', () => { if (document.hidden) $$('video').forEach(v => v.pause()); else { settle(); const v = $('video', piece); if (v) v.play().catch(() => {}) } })
layout(); hydrate(0); settle(); say('GUIDE', walls[0].dataset.say); route()
})()
