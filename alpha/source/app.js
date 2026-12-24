import {browserFeed} from './browser.js'
import * as T from 'three'
import {arc} from './tour.js'
import {phone,laptop} from './devices.js'
import {display} from './feed.js'
import {drinkware} from './drinkware.js'
import {peak} from './peak.js'
import {constellation} from './constellation.js'
import {mountDemo} from './mac-demo.js'
import {wordmark} from './wordmark.js'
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
wordmark(t)
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const ease = (() => { const f = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3; return x => { if (x >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; f(.16, 0, m) < x ? lo = m : hi = m } return f(0, 1, (lo + hi) / 2) } })()

// ---------- stage ----------
const canvas = $('#stage'), R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60), world = new T.Group(), turn = new T.Group(); world.add(turn); scene.add(world)
// a photo studio for reflections: big soft boxes in a grey room
const studio = (bg, boxes, blur) => { const s = new T.Scene(); s.background = new T.Color(...bg); for (const [x, y, z, w, h, e, c = 0xffffff] of boxes) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(e), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }
  const p = new T.PMREMGenerator(R), x = p.fromScene(s, blur).texture; p.dispose(); return x }
scene.environment = studio([.3, .305, .32], [[-7, 5, 5, 6, 8, 3.4, 0xfff6ea], [8, 3, 3, 3, 9, 2.8, 0xeef3ff], [0, 9, 0, 10, 7, 2.6], [1, 1, -9, 9, 3, 1.2], [0, -8, 0, 20, 20, .3], [-3, .5, 9, 1.2, 8, 1.5], [4.5, 0, 8, .5, 9, 1.7]], .03)
const key = new T.DirectionalLight(0xfff8ee, 2.1); key.position.set(-3.2, 5.6, 4.2); scene.add(key)
const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 60, 128, 128, 128); r.addColorStop(0, '#000b'); r.addColorStop(.5, '#0005'); r.addColorStop(1, '#0000'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const m = new T.Mesh(new T.PlaneGeometry(4.5, 4.5), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = -.091; return m })(); world.add(blob)

// Studio views use the original turntables. Free rotation stays on the 3D models.
const TAU = Math.PI * 2, wrap = (i, n) => ((i % n) + n) % n, shelves = {}
// Keep compressed frames near the current view. An idle product should
// never queue an entire turntable ahead of the next project or video.
function shelf(src) {
  if(shelves[src]) return shelves[src]
  const m=SPINS[src], small=new Map(), large=new Map()
  function load(i, hd=false) {
    const cache=hd?large:small
    if(!cache.has(i)){
      const path=`spin/${src}/${hd?'hd/'+(i/2):'s/'+i}.webp`
      const request=fetch(path).then(r=>{
        if(!r.ok) throw Error(path)
        return r.blob()
      }).catch(e=>{ if(cache.get(i)===request) cache.delete(i); throw e })
      cache.set(i,request)
    }
    const value=cache.get(i)
    cache.delete(i)
    cache.set(i,value)
    if(cache.size>(hd?6:32)) cache.delete(cache.keys().next().value)
    return value
  }
  return shelves[src]={m,load}
}
const bitmap = b => createImageBitmap(b, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none', imageOrientation: 'flipY' })
function spinner(it) { const S = shelf(it.src), { m } = S, g = new T.Group(), map = new T.Texture(), mat = new T.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, premultipliedAlpha: true }), face = new T.Mesh(new T.PlaneGeometry(m.w, m.h), mat)
  map.colorSpace = T.SRGBColorSpace; map.premultiplyAlpha = false; map.flipY = false; map.generateMipmaps = false; map.minFilter = map.magFilter = T.LinearFilter; face.renderOrder = 5; g.add(face)
  const up = Math.atan(.1); face.rotation.x = -up; face.position.set(m.x, m.oy + m.y * Math.cos(up), -m.y * Math.sin(up)) // same camera height as the pictures were taken from
  let shown=-1, target=0, settled=false, sharp=false, pending=false, dead=false, timer
  function display(bmp,i,hd){
    const old=map.image
    if(old && (bmp.width!==old.width || bmp.height!==old.height)) map.dispose()
    map.image=bmp
    map.needsUpdate=true
    shown=i
    sharp=hd
    kick()
    old?.close()
  }
  // Coalesce pointer events while decoding. Keep the last good frame on
  // screen if a file is missing, and let the next gesture request it again.
  async function draw(){
    if(pending || dead) return
    pending=true
    try {
      while(!dead && (shown!==target || (settled && !sharp))){
        const i=target, hd=settled && shown===i
        try {
          const bytes=await S.load(i,hd)
          if(dead || (hd && (!settled || i!==target))) continue
          const bmp=await bitmap(bytes)
          if(dead || (i!==target && (settled || target===shown))) bmp.close()
          else display(bmp,i,hd)
        } catch {
          if(i===target) break
        }
      }
    } finally {pending=false}
  }
  async function neighbors(i){
    for(const delta of [1,-1,2,-2]){
      if(dead || !settled || target!==i) return
      await S.load(wrap(i+delta,m.n)).catch(()=>{})
    }
  }
  g.userData={h:m.oh,w:m.ow,r:m.r-.1,spin:{
    step:TAU/(m.n/2),
    turn(a,still){
      const i=wrap(Math.round(a/TAU*m.n),m.n)
      const rest=still && i%2===0
      if(target===i && settled===rest) return
      target=i
      settled=rest
      clearTimeout(timer)
      draw()
      if(rest) timer=setTimeout(()=>neighbors(i),180)
    }
  },end(){
    dead=true
    clearTimeout(timer)
    map.image?.close()
    map.dispose()
    mat.dispose()
    face.geometry.dispose()
  }}
  return S.load(0).then(bitmap).then(bmp=>{ display(bmp,0,false); return g })
    .catch(e=>{ g.userData.end(); throw e })
}
const compact = () => matchMedia('(max-width:760px), (max-aspect-ratio:4/5)').matches && !matchMedia('(max-height:520px) and (orientation:landscape)').matches
const portrait = () => innerHeight > innerWidth * 1.05

function dispose(o) {
  if(!o) return
  o.removeFromParent()
  if(o.userData.end) return o.userData.end()
  o.userData.feed?.end()
  const resources=new Set()
  o.traverse(child=>{
    if(child.geometry) resources.add(child.geometry)
    for(const m of [].concat(child.material || [])){
      if(m===o.userData.feed?.material) continue
      resources.add(m)
      for(const field of Object.values(m)) if(field?.isTexture) resources.add(field)
    }
  })
  for(const a of resources) a.dispose()
}
async function build(it, pause){
  // Only prebuilt exhibits yield between assembly steps. A direct selection
  // always gets the whole frame and starts the chosen media immediately.
  if(it.me) {
    const o=constellation(calm)
    o.position.y=-1
    return o
  }
  if(it.kind==='app') {
    mountDemo($('#demo'),t)
    const group=new T.Group()
    group.userData.app=true
    return group
  }
  if(it.src==='inca' || it.studio) return spinner(it).then(o=>{o.position.y=-o.userData.h/2;return o})
  if(it.kind==='model') return it.src==='peak'?peak():drinkware(it.src,pause)
  const feed=it.kind==='wide' ?
    browserFeed(()=>calm,paintControls,kick,ITEMS.filter(x=>x.kind==='wide'),map=>R.initTexture(map),L) :
    display(()=>calm,paintControls,kick,clips,map=>R.initTexture(map))
  const o=it.kind==='phone'||it.kind==='card' ? await phone(feed.material,it.ar || 9/16,pause,kick) : await laptop(feed.material,it.ar,it.go || it.client,pause,kick)
  o.userData.feed=feed
  Object.defineProperty(o.userData,'video',{get:()=>feed.video})
  if(!pause) feed.select(it)
  return o
}

let closeUp=false, baseY=0, focusShift=0
let cur=-1, obj=null, job=0, rx=0, ry=0, zoom=1, zt=1, drag=null, inn=null
const layers = document.querySelectorAll('#bg i'); let layer = 0
// The tour visits the highlights once. Arrows always step through the full collection.
const highlights = ['swiss-peak','quokka','aguaje','polevka','prales','mac-tweaks','bart']
  .map(id => ITEMS.findIndex(it => it.id === id)).filter(i => i >= 0)
const transport = $('#transport'), tour = $('#tour'), meter = $('#tour i')
const duration = 8500
let touring = false, elapsed = 0, clock = 0, path, hintTimer, prepared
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
// Keep only the next object ready. The current product can stay on screen
// during shader compilation. Do not fetch a second movie or start it offstage.
function prepareNext(i) {
  const it=ITEMS[i]
  if(prepared || !it || it.kind==='app' || it.src==='inca' ||
      (['wide','phone'].includes(it.kind) && ITEMS[cur].kind===it.kind)) return
  const plan=prepared={i}
  plan.ready=(async()=>{
    let o
    try {
      const pause=()=>plan.claimed || plan.cancel ? null : new Promise(requestAnimationFrame)
      await pause()
      if(plan.cancel) return null
      o=await build(it,pause)
      await o.userData.ready
      const artwork=await o.userData.artwork
      await pause()
      if(!plan.cancel) await R.compileAsync(o,cam,scene)
      const maps=new Set()
      if(artwork) maps.add(artwork)
      o.traverse(child=>{
        for(const m of [].concat(child.material||[]))
          for(const map of Object.values(m)) if(map?.isTexture && map.image?.width) maps.add(map)
      })
      for(const map of maps){
        await pause()
        if(plan.cancel) break
        R.initTexture(map)
      }
      if(!plan.cancel) return o
    } catch { /* Retry through the normal loading path when selected. */ }
    dispose(o)
    return null
  })()
}
function cancelNext(){
  if(!prepared) return
  const plan=prepared
  prepared=null
  plan.cancel=true
  plan.ready.then(dispose)
}
function stopTour() {
  path=null
  elapsed=0
  cancelNext()
  if (!touring) return
  updateTour(false)
  if (cur >= 0) history.replaceState(null,'','#' + ITEMS[cur].id)
}
function tickTour(now) {
  if (!touring || !obj || document.hidden) { clock = 0; return }
  // A slow frame should extend the shot, never scrub past a chunk of it.
  if (clock) elapsed += Math.max(0, Math.min(34,now-clock))
  clock = now
  const u = Math.min(1,elapsed/duration)
  meter.style.transform = 'scaleX(' + u + ')'
  const item=ITEMS[cur]
  if (item.kind==='model' && !obj.userData.spin && !calm) {
    path ||= arc(item,rx,ry,zoom)
    const pose=path(u)
    ry=pose.yaw
    rx=pose.tilt
    zoom=zt=pose.zoom
  }
  const next=highlights[highlights.indexOf(cur)+1]
  if(u>=.56 && u<.95) prepareNext(next)
  if(u<1) return
  if(next===undefined) stopTour()
  else pick(next,true)
}
tour.onclick = () => {
  if (touring) {
    updateTour(false)
    history.replaceState(null,'','#' + ITEMS[cur].id)
    return
  }
  if (!elapsed && (cur === highlights[highlights.length-1] || ITEMS[cur].src==='inca')) pick(highlights[0], true)
  history.replaceState(null,'', location.pathname + location.search)
  resetDetail()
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
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', e => { calm = e.matches; if (calm) {stopTour();moving?.cancel();inn=null;kick()} })
function hint() {
  clearTimeout(hintTimer)
  $('#hint').classList.add('on')
  hintTimer = setTimeout(() => $('#hint').classList.remove('on'), 3000)
}

const tiles = []
for (const [g, label] of GROUPS) { const d = document.createElement('div'), s = document.createElement('small'); s.textContent = label[L]; d.append(s)
  ITEMS.forEach((it, i) => { if (it.g !== g) return; const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', it.name[L] + ', ' + it.client); b.dataset.name = it.name[L]; if (it.kind === 'model') b.className = 'cut'
    b.style.backgroundImage = `url(tiles/${it.id}.webp)`; b.onclick = () => pick(i); tiles[i] = b; d.append(b) }); $('#roster').append(d) }
function fit() { const el = $('#name'), s = el.firstChild; if (!s) return; el.style.fontSize = '100px'; const w = s.getBoundingClientRect().width / (s._k || 1), pt = portrait(); el.style.fontSize = Math.min(100 * innerWidth * (pt ? .86 : .74) / w, innerHeight * (pt ? .22 : .39)) + 'px' }
// Keep the last rendered frame on screen while the next exhibit loads.
// The compositor carries the outgoing pose, so we never need a GPU readback.
let arrival=1, moving
const demoPanel=$('#demo')
function transition(node,incoming,direction){
  moving?.cancel()
  if(calm)return
  const rest={translate:'0px 0px',opacity:1}
  const edge={translate:(direction*(incoming?5:-6))+'vw 0px',opacity:incoming ? .08 : .30}
  moving=node.animate(incoming?[edge,rest]:[rest,edge],{
    duration:incoming?425:175,
    easing:incoming?'cubic-bezier(.14,.78,.2,1)':'cubic-bezier(.48,0,.7,.52)',
    fill:incoming?'none':'forwards'
  })
}
function introduce(node,dir,delay=0){
  if(calm) return
  node.getAnimations().forEach(a=>a.cancel())
  node.animate([
    {translate:(dir*20)+'px 8px',filter:'blur(5px)',opacity:0},
    {translate:'0px 0px',filter:'blur(0px)',opacity:1}
  ],{duration:420,delay,fill:'backwards',easing:'cubic-bezier(.18,.75,.19,1)'})
}
// Inspect a real point on the object. Use the same projection as the viewer,
// so the detail remains under the centre of the stage in portrait too.
const details={
  peak:[.24,.35,2.52,-.76,.12,.19],
  whim:[.50,-.09,2.05,.62,.22,.21],
  steel:[.37,.19,2.54,-.43,.68,.14],
  phone:[.17,Math.PI-.29,3.35,.19,.68,-.081]
}
let inspection,glide,panX=0,panY=0
function resetDetail(restore=true){
  if(restore && inspection)[rx,ry,zoom]=inspection
  if(restore && (inspection||glide))zt=zoom
  inspection=glide=null
  panX=panY=0
  root.classList.remove('inspecting')
  $('#acts .inspect')?.setAttribute('aria-pressed','false')
}
function inspect(){
  if(!obj || obj.userData.spin)return
  const it=ITEMS[cur], detail=details[it.kind==='phone'?'phone':it.src]
  if(!detail)return
  $('#hint').classList.remove('on')
  stopTour()
  inn=null
  const [x,y,z,u,v,w]=detail
  const p=new T.Vector3(u,v,w).applyEuler(new T.Euler(x,y,0,'XYZ'))
  const scale=innerHeight*z/(2*Math.tan(cam.fov*Math.PI/360)*(cam.position.z-p.z))
  const [pitch,yaw,level,offX,offY]=inspection ? [...inspection,0,0] : [x,y,z,p.x*scale,-p.y*scale]
  inspection=inspection ? null : [rx,ry,zt]
  root.classList.toggle('inspecting',!!inspection)
  $('#acts .inspect').setAttribute('aria-pressed',String(!!inspection))
  const angle=ry+Math.atan2(Math.sin(yaw-ry),Math.cos(yaw-ry))
  glide={start:performance.now(),from:[rx,ry,zoom,panX,panY],to:[pitch,angle,level,offX,offY]}
  kick()
}
function moveDetail(now){
  const u=calm?1:T.MathUtils.clamp((now-glide.start)/760,0,1)
  const k=1-(1-u)**4*(1+4*u)
  const {from,to}=glide
  ;[rx,ry,zoom,panX,panY]=from.map((v,i)=>v+(to[i]-v)*k)
  zt=zoom
  dirty=true
  if(u===1)glide=null
}
const notice=document.createElement('div')
notice.id='sceneNotice'
notice.setAttribute('role','status')
notice.hidden=true
canvas.after(notice)
let loadingTimer, failed=false
function busy(on){
  clearTimeout(loadingTimer)
  notice.hidden=true
  canvas.setAttribute('aria-busy',String(on))
  if(on) loadingTimer=setTimeout(()=>{
    notice.textContent=t('Načítám náhled…','Loading preview…')
    notice.hidden=false
  },320)
}
let studioView=false
function pick(i, quiet, velocity=0, studio=false) {

  if(!quiet) stopTour()
  i=wrap(i,ITEMS.length)
  if(!failed && i===cur && studio===studioView) return
  failed=false
  resetDetail()
  studioView=studio
  const it=studio ? {...ITEMS[i],studio:true,turn:0} : ITEMS[i]
  const my=++job, old=ITEMS[cur]
  const reuse=['phone','wide'].includes(it.kind) && old?.kind===it.kind && obj?.userData.feed
  let direction=i>cur?1:-1
  if(Math.abs(i-cur)===(reuse && it.kind==='phone'?clips.length:ITEMS.length)-1) direction*=-1
  if(wheel && !wheel.done){clearTimeout(wheel.timer);wheel=null}
  if($('#film').open) $('#film').close()
  cur=i
  if(!reuse)closeUp=it.kind==='wide'
  root.classList.toggle('bannerView',closeUp)
  root.classList.toggle('space',!!it.me)
  root.classList.toggle('demoing',it.kind==='app')
  root.classList.toggle('shorts',it.kind==='phone')
  $('#hint').classList.remove('on')
  const touch=matchMedia('(pointer:coarse)').matches
  $('#hint span').textContent=it.kind==='phone'?touch?t('Další video tahem nahoru','Swipe up for the next video'):t('Další video kolečkem','Scroll on the phone for more'):
    it.src==='inca' || studio ? t('Tažením do stran otočíte','Drag sideways to turn'):
    touch?t('Tažením otočíte, dvěma prsty přiblížíte','Drag to rotate, pinch to zoom'):t('Tažením otočíte, kolečkem přiblížíte','Drag to rotate, scroll to zoom')
  if(!reuse && !it.me && it.kind!=='app' && !hinted.has(it.kind)){
    hinted.add(it.kind)
    hint()
  }
  elapsed=clock=0
  path=null
  if(prepared && prepared.i!==i) cancelNext()
  root.classList.remove('midnight')
  meter.style.transform = 'scaleX(0)'
  $('#lang').href = '?lang=' + t('en','cs') + '#' + it.id
  tiles.forEach((b, k) => b.setAttribute('aria-pressed', k === i))
  if(!old && !calm) tiles.forEach((b,k)=>introduce(b,0,Math.min(k,20)*14))
  layer ^= 1
  const bg=layers[layer]
  bg.style.background=''
  bg.style.setProperty('--a',it.bg[0])
  bg.style.setProperty('--b',it.bg[1])
  bg.classList.toggle('bannerLight',closeUp)
  bg.classList.toggle('nightSky',!!it.me)
  bg.classList.add('on')
  layers[layer ^ 1].classList.remove('on')
  root.style.setProperty('--ink', it.ink); document.querySelector('meta[name=theme-color]').content = it.bg[1]
  const s = document.createElement('span'); s.textContent = it.name[L]; $('#name').replaceChildren(s); fit()
  introduce(s,direction)
  introduce($('#info>div'),direction,45)
  introduce($('#acts'),direction,70)
  root.classList.toggle('lite', !!it.lite); $('#client').textContent = it.me ? 'Bárt Brabec' : it.name[L] + ' · ' + it.client; $('#line').textContent = it.line[L]
  const a = $('#acts'); a.replaceChildren(); const add = (tag, text, cls, on) => { const b = document.createElement(tag); b.textContent = text; if (cls) b.className = cls; on(b); a.append(b); return b }

  if(!studio && (details[it.src] || it.kind==='phone'))add('button','','inspect',b=>{
    b.setAttribute('aria-pressed','false')
    b.title=t('Prohlédnout detail','Inspect detail')
    b.setAttribute('aria-label',b.title)
    b.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><circle cx="10" cy="10" r="7.5"/><path d="M15.5 15.5 21 21M7 10h6"/><path d="M10 7v6"/></svg>'
    b.onclick=inspect
  })
  if(it.kind==='phone' || it.kind==='card'){
    add('button',t('Přehrát','Watch'),'watch',b=>b.onclick=watch)
    if(it.sound) add('button','','quiet audio',b=>b.onclick=()=>{
      const v=obj?.userData.video
      if(!v)return
      v.muted=!v.muted
      if(!v.muted){v.currentTime=0; play(v)}
      paintControls()
    })
  }
  if(it.src==='peak'){
    if(it.href){
      const shop=document.createElement('a')
      shop.href=it.href
      shop.target='_blank'
      shop.rel='noopener'
      shop.textContent=it.client+' ↗'
      $('#client').replaceChildren(it.name[L]+' · ',shop)
    }
    $('#line').textContent=studio ? t('Tažením do stran si prohlédněte švy a látku.','Drag sideways to see the stitching and fabric.') :
      t('Otočte si tašku nebo se podívejte na původní snímky z Blenderu.','Rotate the bag or see my original Blender renders.')
    add('button',studio ? t('Zpět do 3D','Free rotation') : 'Studio 360°','studioView',b=>b.onclick=()=>pick(i,false,0,!studio))
  }
  if (it.me && !calm) add('button', t('Znovu','Replay'), 'quiet', b=>b.onclick=()=>{obj?.userData.replay?.(); kick()})
  if (it.kind==='wide') add('button',t('Zvětšit','Expand'),'expand',b=>b.onclick=expandBanner)
  if (it.yt) add('button', t('Pustit celé video', 'Watch the whole video'), '', b => b.onclick = () => film(it))
  if (it.href && it.src!=='peak') add('a', it.go + ' ↗', it.sound || it.kind==='wide' || it.src==='peak' ? 'quiet' : '', b => { b.href = it.href; b.target = '_blank'; b.rel = 'noopener' })
  if (it.me) add('button', t('Napište mi', 'Say hello'), '', b => b.onclick = e => { e.stopPropagation(); card(true) })
  if (!quiet) history.replaceState(null, '', '#' + it.id)
  busy(!reuse)
  if(reuse) {
    reuse.select(it,direction,velocity)
    frame()
    paintControls()
    kick()
    return
  }
  const leaving=!!obj && !calm
  if(leaving) transition(demoPanel.hidden?canvas:demoPanel,false,direction)
  const exit=leaving ? new Promise(done=>setTimeout(done,175)) : null
  dispose(obj)
  inn=obj=null
  blob.visible=false
  zoom=zt=1
  rx=it.src==='whim' ? .31 : it.src==='steel' ? .21 : it.kind==='model' ? .14 : it.kind==='wide' || it.yt ? .135 : 0
  ry=it.turn || 0
  ;(async()=>{
    const plan=prepared
    prepared=null
    if(plan) plan.claimed=true
    const warmed=plan && await plan.ready
    if(my!==job) return dispose(warmed)
    const o=warmed || await build(it)
    if(my!==job) return dispose(o)
    if(warmed) o.userData.feed?.select(it)
    if(o.userData.ready) {
      try { await o.userData.ready } catch (e) { dispose(o); throw e }
    }
    if(o.userData.feed) await o.userData.feed.ready
    if(exit) await exit
    if(my!==job) return dispose(o)
    demoPanel.hidden=it.kind!=='app'
    if(demoPanel.hidden)demoPanel.replaceChildren()
    else R.clear()
    canvas.classList.toggle('framed',it.kind==='wide')
    arrival=direction
    transition(demoPanel.hidden?canvas:demoPanel,true,direction)
    obj=o
    turn.add(o)
    frame()
    busy(false)
    root.dataset.ready='1'
    if(!it.me && !calm) inn=performance.now()
    paintControls()
    kick()
  })().catch(e=>{ if(my===job){console.error(e); stopTour(); fallback(it)} })
  kick()
}
function fallback(it) {
  busy(false)
  failed=true
  const retry=document.createElement('button')
  retry.textContent=t('Zkusit načíst znovu','Retry preview')
  retry.onclick=()=>pick(cur,false,0,studioView)
  notice.replaceChildren(retry)
  notice.hidden=false
  moving?.cancel();R.clear();demoPanel.hidden=true;demoPanel.replaceChildren()
  layers[layer].style.backgroundImage='url(tiles/'+it.id+'.webp),radial-gradient(ellipse at 42% 34%,var(--a),var(--b))'
  layers[layer].style.backgroundSize='auto 40%,cover'
  layers[layer].style.backgroundPosition='center'
  layers[layer].style.backgroundRepeat='no-repeat'
}

function paintControls(){
  const v=obj?.userData.video, b=$('#acts .audio')
  if(!b) return
  const muted=v?.muted??true
  const label=muted?t('Pustit zvuk','Turn on sound'):t('Ztlumit','Mute')
  b.title=label
  b.setAttribute('aria-label',label)
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z M16 9'+
    (muted?'l6 6m0-6-6 6':'q3 3 0 6M19 6q6 6 0 12')+'"/></svg>'
}
function play(v){
  v?.play().catch(()=>{
    if(!v.muted && v===obj?.userData.video && !$('#film').open) {
      v.muted=true
      v.play().catch(()=>{})
    }
  })
}
// The projection centre moves with the usable space. The device never scales
// with the height of the title or the number of lines in a clip's description.
function frame(){
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2,Math.sqrt(5600000/(w*h)))
  if(canvas.width!==Math.floor(w*d) || canvas.height!==Math.floor(h*d)){
    R.setPixelRatio(d)
    R.setSize(w,h,false)
  }
  const data=obj?.userData
  if(!data) return
  const {h:height=2,w:width=2,device}=data
  const top=$('#name').offsetTop + (data.app || ITEMS[cur].me ? 10 :
    device==='phone' ? Math.min(h*.047,w*.084) : Math.min(.105*h,.11*w))
  const bottom=Math.min(transport.getBoundingClientRect().top,compact() || data.app ? $('#info').getBoundingClientRect().top : h)-10
  const available=Math.max(110,bottom-top), mid=(top+bottom)/2
  if(data.app){
    const demo=$('#demo')
    const dh=Math.min(510,available-24)
    demo.style.height=dh+'px'
    demo.style.width=Math.min(830,innerWidth*.9,Math.max(300,dh*1.95))+'px'
    demo.style.top=(mid-dh/2-7)+'px'
    return
  }
  const px=Math.min(available/(height+(device==='phone'?.035:device==='mac'?.73:ITEMS[cur].src==='whim'?.51:ITEMS[cur].src==='steel'?.32:.19)), w*(portrait()?.92:.69)/(width+.16))
  cam.position.set(0,0,h/(2*px*Math.tan(cam.fov*Math.PI/360)))
  baseY=h/2-mid
  focusShift=0
  if(closeUp){
    // Size the actual print plane, allowing for the position of the hinge.
    // Head-on the lid sits .57 behind the origin and its centre .19 above.
    const screenWidth=px*3.05*cam.position.z/(cam.position.z+.57)
    const span=Math.min(w*(compact()?.83:.80),available*1.73)
    zt=Math.max(1,span/screenWidth)
    // Keep the entire top bezel just under the header. Blend back to
    // the centre of the model when the visitor pulls out to rotate.
    if(zt>1)focusShift=Math.max(0,.419*span+$('#name').offsetTop+7-mid)/(zt-1)
    canvas.style.setProperty('--bottom',bottom+'px')
  }
  // Reserve the depth buffer for the model. At distant portrait framing the
  // laptop UI and glass are separated by just hundredths of a millimetre.
  cam.near=ITEMS[cur].me ? .1 : Math.max(.1,cam.position.z-3)
  cam.far=ITEMS[cur].me ? 60 : cam.position.z+4
  cam.lookAt(0,0,0)
  cam.setViewOffset(w,h,0,baseY-focusShift*Math.max(0,zoom-1),w,h)
  cam.updateMatrixWorld()
  blob.position.y=-height*.5-.025
  blob.scale.set(width*.32, width*.18,1)
}

let raf=0,last=0,dirty=true
function kick(force=true){ if(force)dirty=true; if(!raf)raf=requestAnimationFrame(loop) }
function loop(now){
  raf=0
  const dt=Math.max(.001,Math.min(.08,(now-last)/1000))
  last=now
  tickTour(now)
  if(glide) moveDetail(now)
  const data=obj?.userData
  if(!data || data.app){ if(touring && data) kick(); return }
  const u=inn&&!calm ? Math.min(1,Math.max(0,(now-inn)/610)) : 1
  const entry=1-ease(u)
  if(u===1 && inn){inn=null;dirty=true}
  const sp=data.spin
  if(sp) {
    if(!drag)ry=Math.round(ry/sp.step)*sp.step
    sp.turn(ry,!drag&&!inn)
  }
  turn.scale.setScalar(1-.12*entry)
  turn.rotation.set(sp?0:rx,sp?0:ry-entry*.28*arrival,0,'XYZ')
  zoom+=(zt-zoom)*(calm?1:1-Math.exp(-13*dt))
  if(Math.abs(zoom-zt)<.0001)zoom=zt
  // A tilted keyboard comes toward the viewer. Lift the frame slightly
  // so its lower edge clears the controls, without shrinking the banners.
  const lift=data.device==='mac' && !closeUp ? .056*innerHeight*T.MathUtils.smoothstep(rx,.35,1.3) : 0
  const offsetY=baseY-focusShift*Math.max(0,zoom-1)+lift+panY
  if(cam.zoom!==zoom || cam.view.offsetY!==offsetY || cam.view.offsetX!==panX){
    cam.view.offsetX=panX
    dirty=true
    cam.zoom=zoom
    cam.view.offsetY=offsetY
    cam.updateProjectionMatrix()
  }
  blob.visible=!sp&&!ITEMS[cur].me && !inspection && Math.abs(rx)<.55
  blob.material.opacity=(.39-.39*T.MathUtils.smoothstep(Math.abs(rx),.08,.55))*(1-entry)
  data.pose?.(rx,turn.rotation.y)
  data.update?.(now,calm)
  const sliding=data.feed?.update(now)
  // Browser movies run at their own cadence. Only redraw when there is a
  // decoded frame, an actual move, or a new interaction.
  if(!data.feed || inn || sliding || dirty || zoom!==zt) R.render(scene,cam)
  dirty=false
  if(!document.hidden && (glide || touring || inn || data.update || sliding || zoom!==zt))kick(false)
}

// A vertical gesture on the screen changes clips. The bezel, stand and space
// around them are always available for tilting the entire device.
const clips=ITEMS.filter(it=>it.kind==='phone'), hinted=new Set()
function stepClip(dir,velocity=0){
  const n=clips.indexOf(ITEMS[cur])
  if(n>=0) pick(ITEMS.indexOf(clips[wrap(n+dir,clips.length)]),false,velocity)
}
// Project both ends of the screen through the live camera. A 40 px drag
// moves the picture 40 px even when the phone is tilted or zoomed.
function screenHeight(){
  const mesh=obj.userData.face
  const y=k=>new T.Vector3(0,k*mesh.geometry.parameters.height,0)
    .applyMatrix4(mesh.matrixWorld).project(cam).y
  return Math.max(50,Math.abs(y(.5)-y(-.5))*innerHeight/2)
}
function releaseClip(amount,speed){
  const destination=amount+speed*140
  if(Math.abs(amount)>.51 || (Math.abs(destination)>.28 && destination*amount>0))
    stepClip(Math.sign(amount),speed)
  else obj.userData.feed.settle(speed)
}
const ray=new T.Raycaster()
function onScreen(e) {
  const mesh=obj?.userData.face
  if(!mesh) return false
  ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},cam)
  return ray.intersectObject(mesh,false)[0]?.uv || false
}
// On rotation, pull back to show the keyboard and lid. Keep manual zoom
// independent so a pinch or a resize doesn't undo the visitor's choice.
function leaveCloseUp(pullBack=false){
  if(!closeUp)return
  closeUp=false
  if(pullBack)zt=1
  layers[layer].classList.remove('bannerLight')
  root.classList.remove('bannerView')
  canvas.classList.remove('framed')
}
const pts=new Map()
let pinch=0
const clampZ=z=>Math.max(.7,Math.min(3.4,z))
canvas.addEventListener('pointerdown', e=>{
  if(e.button || !obj || ITEMS[cur].me || obj.userData.app)return
  if(glide && inspection)glide=null
  if(inn){ry=turn.rotation.y;inn=null;moving?.cancel();kick()}
  canvas.setPointerCapture(e.pointerId)
  pts.set(e.pointerId,e)
  if(wheel){clearTimeout(wheel.timer);wheel=null;obj.userData.feed?.settle()}
  if(drag?.mode==='swipe' || drag?.held) obj.userData.feed.settle()
  drag={x:e.clientX,y:e.clientY,a:rx,b:ry,screen:onScreen(e),last:e.clientY,time:e.timeStamp,speed:0,mode:'tap',id:cur}
  if(pts.size===1 && drag.screen && ITEMS[cur].kind==='phone') drag.held=obj.userData.feed.hold()
  $('#hint').classList.remove('on')
  card(false)
  if(pts.size>1) {
    const [a,b]=pts.values()
    leaveCloseUp()
    pinch=Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))/zt
    drag.mode='pinch'
  }
})
canvas.addEventListener('pointermove',e=>{
  obj?.userData.aim?.(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1)
  if(!drag||!pts.has(e.pointerId)||drag.id!==cur) return
  pts.set(e.pointerId,e)
  if(drag.mode==='pinch'){
    if(pts.size===2) {
      const [a,b]=pts.values()
      zt=clampZ(Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pinch)
      kick()
    }
    return
  }
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(drag.mode==='tap' && Math.hypot(dx,dy)>3){
    drag.mode=drag.screen && ITEMS[cur].kind==='phone' && Math.abs(dy)>Math.abs(dx)*1.25?'swipe':'rotate'
    if(drag.mode==='swipe'){
      drag.height=screenHeight()
      drag.start=obj.userData.feed.offset
    }else if(drag.held) obj.userData.feed.settle()
    canvas.classList.add('drag')
  }
  if(drag.mode==='swipe'){
    const dt=Math.max(1,e.timeStamp-drag.time)
    const v=(drag.last-e.clientY)/drag.height/dt
    drag.speed+=(v-drag.speed)*(1-Math.exp(-dt/24))
    drag.last=e.clientY
    drag.time=e.timeStamp
    drag.amount=drag.start-dy/drag.height
    obj.userData.feed.scrub(drag.amount)
  }
  if(drag.mode==='rotate'){
    leaveCloseUp(true)
    const k=4.2/Math.min(innerWidth,innerHeight,900)/Math.sqrt(zoom)
    ry=drag.b+dx*k
    rx=Math.max(-Math.PI/2,Math.min(Math.PI/2,drag.a+dy*k))
    kick()
  }
})
function release(e) {
  pts.delete(e.pointerId)
  if(pts.size || !drag) return
  const d=drag
  drag=null
  canvas.classList.remove('drag')
  kick()
  if(d.id!==cur)return
  if(d.held && d.mode==='tap'){obj.userData.feed.settle();return}
  if(e.type!=='pointerup'){
    if(d.mode==='swipe') obj.userData.feed.settle()
    return
  }
  if(d.mode==='swipe'){
    const speed=Math.abs(e.clientY-d.y)<10 ? 0 : d.speed*Math.exp(-Math.max(0,e.timeStamp-d.time-14)/42)
    releaseClip(d.amount,speed)
  }
  if(d.mode==='tap'&&d.screen) {
    if(ITEMS[cur].kind==='wide'){
      const tab=obj.userData.feed.tab(d.screen)
      if(tab) pick(ITEMS.indexOf(tab))
      else expandBanner()
    }
    else if(ITEMS[cur].yt) film(ITEMS[cur])
    else if(obj?.userData.device==='phone')watch()
  }
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release)
let wheel=null
canvas.addEventListener('wheel',e=>{
  if(!obj||ITEMS[cur].me||obj.userData.app)return
  if(glide && inspection)glide=null
  e.preventDefault()
  stopTour()
  if(drag || !e.deltaY)return
  if(!e.ctrlKey && ITEMS[cur].kind==='phone' && onScreen(e)){
    const now=e.timeStamp, feed=obj.userData.feed
    const px=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
    // Keep a trackpad's momentum tail on the same page. Reversals and
    // fresh impulses can grab the screen again before settling completes.
    if(!wheel || wheel.feed!==feed || now-wheel.time>105 ||
       (wheel.done && (px*wheel.last<0 || (Math.abs(px)>24 && Math.abs(px)>Math.abs(wheel.last)*2)))){
      clearTimeout(wheel?.timer)
      wheel={feed,time:now,offset:feed.offset,height:screenHeight(),speed:0}
    }
    const w=wheel, dt=Math.max(8,now-w.time || 16)
    w.time=now
    w.last=px
    if(w.done)return
    w.offset+=px/w.height
    w.speed=.5*w.speed+.5*px/w.height/dt
    feed.scrub(w.offset)
    clearTimeout(w.timer)
    const commit=()=>{
      if(w!==wheel || feed!==obj?.userData.feed)return
      w.done=true
      releaseClip(w.offset,w.speed)
    }
    if(Math.abs(w.offset)>.48 || Math.abs(px)>=90)commit()
    else w.timer=setTimeout(commit,64)
  } else {
    leaveCloseUp()
    zt=clampZ(zt*Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022)))
    kick()
  }
},{passive:false})
canvas.addEventListener('dblclick',e=>{
  if(ITEMS[cur].me||obj?.userData.app)return
  if(onScreen(e) && (ITEMS[cur].kind==='wide'||ITEMS[cur].yt||obj?.userData.device==='phone'))return
  leaveCloseUp()
  zt=zt>1.2?1:2.2
  kick()
})
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||$('dialog[open]'))return
  if(e.key==='Escape'){ if(inspection){inspect();return} stopTour();card(false);return }
  if(e.target===canvas&&!ITEMS[cur].me&&['ArrowDown','ArrowUp','+','=','-','Home'].includes(e.key)) {
    e.preventDefault()
    stopTour()
    leaveCloseUp(e.key.startsWith('Arrow'))
    const step=e.key==='ArrowDown'?1:-1
    if(e.key==='Home'){resetDetail();zt=1;rx=ry=0}
    else if(e.key.startsWith('Arrow')){
      if(ITEMS[cur].kind==='phone')stepClip(step)
      else if(obj?.userData.spin||e.shiftKey)ry+=step*(obj?.userData.spin?.step||Math.PI/12)
      else rx+=step*Math.PI/12
    } else zt=clampZ(zt*(e.key==='-'?1/1.2:1.2))
    kick()
    return
  }
  if(e.key==='ArrowRight')pick(cur+1)
  else if(e.key==='ArrowLeft')pick(cur-1)
  else return
  tiles[cur].focus({preventScroll:true})
  e.preventDefault()
})
function card(on){$('#card').hidden=!on;$('#hello').setAttribute('aria-expanded',on)}
$('#hello').onclick=e=>{e.stopPropagation();card($('#card').hidden)}
document.addEventListener('click',e=>{if(!e.target.closest('#card'))card(false)})

const dialog=$('#film')
let watching=null
const layout=$('#layout')
function expandBanner(){
  const item=ITEMS[cur]
  if(dialog.open || item.kind!=='wide')return
  stopTour()
  obj?.userData.video?.pause()
  dialog.classList.remove('vertical')
  dialog.classList.add('banner')
  dialog.setAttribute('aria-label',item.name[L])
  const alternate=!!(item.tall || item.tallStill)
  layout.hidden=!alternate
  function show(mobile){
    const src='media/'+item.src+(mobile?'-m':'')
    const aspect=mobile ? item.tall || 2 : item.ar
    dialog.style.setProperty('--video-aspect',aspect)
    layout.textContent=mobile ? t('Na počítači','Desktop view') : t('Na telefonu','Phone view')
    layout.onclick=()=>show(!mobile)
    const media=document.createElement(item.still?'img':'video')
    if(item.still){
      media.alt=item.line[L]
      media.src=src+'.webp'
    }else{
      media.muted=media.defaultMuted=media.playsInline=media.loop=media.controls=true
      media.poster=src+'.webp'
      media.src=src+'.mp4?v=full2'
    }
    $('#film video')?.pause()
    $('#film div').replaceChildren(media)
    if(!item.still)media.play().catch(()=>{})
  }
  show(alternate && portrait())
  dialog.showModal()
}
function watch(){
  const v=obj?.userData.video
  if(!v || dialog.open)return
  stopTour()
  const it=ITEMS[cur]
  watching={v,muted:v.muted}
  dialog.classList.add('vertical')
  dialog.style.setProperty('--video-aspect',it.ar||9/16)
  dialog.setAttribute('aria-label',it.name[L])
  $('#film div').replaceChildren(v)
  v.controls=true
  v.loop=false
  v.currentTime=0
  v.muted=!it.sound
  dialog.showModal()
  v.play().catch(()=>{})
}
function film(it){
  if(dialog.open)return
  stopTour()
  obj?.userData.video?.pause()
  dialog.classList.remove('vertical')
  const f=document.createElement('iframe')
  f.title=it.line[L]
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  f.allowFullscreen=true
  f.referrerPolicy='strict-origin-when-cross-origin'
  f.src='https://www.youtube-nocookie.com/embed/'+it.yt+'?autoplay=1&rel=0&playsinline=1'
  dialog.setAttribute('aria-label',it.line[L])
  $('#film div').replaceChildren(f)
  dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{
  if(dialog.classList.contains('banner')){
    $('#film video')?.pause()
    dialog.classList.remove('banner')
    layout.hidden=true
    layout.onclick=null
  }
  $('#film div').replaceChildren()
  if(watching) {
    const {v,muted}=watching
    v.controls=false
    v.muted=muted
    v.loop=true
    watching=null
  }
  if(!document.hidden)play(obj?.userData.video)
  kick()
}
addEventListener('resize',()=>{resetDetail();fit();frame();kick()})
function syncPlayback(){
  clock=0
  if(document.hidden || $('#folioShare[open]'))obj?.userData.video?.pause()
  else if(!dialog.open){play(obj?.userData.video);kick()}
}
document.addEventListener('visibilitychange',syncPlayback)
document.addEventListener('viewerchange',syncPlayback)
addEventListener('hashchange',()=>{const i=ITEMS.findIndex(x=>'#'+x.id===location.hash);if(i>=0)pick(i)})
const start=Math.max(0,ITEMS.findIndex(x=>'#'+x.id===location.hash))
updateTour(!calm&&!location.hash)
pick(start,true)
document.fonts.ready.then(()=>{fit();frame();kick()})
window.__stage={pick,ITEMS,R,scene,cam,
  share(){stopTour();return {id:ITEMS[cur].id,title:ITEMS[cur].name[L]}},
  get obj(){return obj},get angle(){return ry},set(y,x=0){ry=y;rx=x;kick()}
}
