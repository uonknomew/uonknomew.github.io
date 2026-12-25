import {browserFeed} from './browser.js'
import * as T from 'three'
import {pose,place,travel,TOTAL,SPAN,DWELL} from './tour.js'
import {phone,laptop} from './devices.js'
import {display} from './feed.js'
import {drinkware} from './drinkware.js'
import {peak} from './peak.js'
import {constellation} from './constellation.js'
import {mountDemo} from './mac-demo.js'
import {wordmark} from './wordmark.js'
import { KINDS, ITEMS } from './items.js'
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
const canvas = $('#stage'), R = (() => {
  // Without WebGL the classic page shows the same work.
  try { return new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }) }
  catch (e) { location.replace('../?klasika'); throw e }
})()
R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60)
R.autoClear = false
// a photo studio for reflections: big soft boxes in a grey room
const studio = (bg, boxes, blur) => { const s = new T.Scene(); s.background = new T.Color(...bg); for (const [x, y, z, w, h, e, c = 0xffffff] of boxes) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(e), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }
  const p = new T.PMREMGenerator(R), x = p.fromScene(s, blur).texture; p.dispose(); return x }
scene.environment = studio([.3, .305, .32], [[-7, 5, 5, 6, 8, 3.4, 0xfff6ea], [8, 3, 3, 3, 9, 2.8, 0xeef3ff], [0, 9, 0, 10, 7, 2.6], [1, 1, -9, 9, 3, 1.2], [0, -8, 0, 20, 20, .3], [-3, .5, 9, 1.2, 8, 1.5], [4.5, 0, 8, .5, 9, 1.7]], .03)
const key = new T.DirectionalLight(0xfff8ee, 2.1); key.position.set(-3.2, 5.6, 4.2); scene.add(key)
const shadow = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 60, 128, 128, 128); r.addColorStop(0, '#000b'); r.addColorStop(.5, '#0005'); r.addColorStop(1, '#0000'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const plane = new T.PlaneGeometry(4.5, 4.5), map = new T.CanvasTexture(c)
  return () => { const m = new T.Mesh(plane, new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; return m } })()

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
    mountDemo(demoPanel,t)
    const group=new T.Group()
    group.userData.app=true
    return group
  }
  if(it.kind==='model') return it.src==='peak'?peak():drinkware(it.src,pause)
  const upload=map=>R.initTexture(map)
  const feed=it.kind==='wide' ?
    browserFeed(()=>calm,paintControls,kick,ITEMS.filter(x=>x.kind==='wide'),upload,L) :
    display(paintControls,kick,upload)
  const o=it.kind==='phone'||it.kind==='card' ? await phone(feed.material,it.ar || 9/16,pause,kick) : await laptop(feed.material,it.ar,it.go || it.client,pause,kick)
  o.userData.feed=feed
  Object.defineProperty(o.userData,'video',{get:()=>feed.video})
  feed.select(it)
  return o
}

// ---------- the strip of pieces ----------
// A slot is one piece with its own shadow, background, name and camera. The
// ones around the visitor stay built, so two can share the stage on the way.
const slots=new Map(), demoPanel=$('#demo'), N=ITEMS.length
let cur=-1, dest=-1        // nearest piece, and the one the visitor asked for
let clock=0, pushed=0      // seconds into the tour, seconds still owed by a scroll
let at=0, speed=0, route=null // position on the strip; a route is a direct jump
let touring=false, held=false, waiting=false
let rx=0, ry=0, zoom=1, zt=1, panX=0, panY=0
let own=false, free=0, left  // the visitor turned the piece; how much of that remains
let drag=null, dirty=true, failed=false
const holder=$('#bg'), names=$('#name'), shade=$('#shade')
const live=i=>slots.get(i)?.obj

function slot(i){
  const known=slots.get(i)
  if(known) return known
  const it=ITEMS[i], root=new T.Group(), turn=new T.Group(), blob=shadow()
  root.add(turn,blob)
  root.visible=false
  scene.add(root)
  const bg=document.createElement('i'), name=document.createElement('span')
  bg.style.visibility=name.style.visibility='hidden'
  holder.append(bg)
  names.append(name)
  const s={i,it,root,turn,blob,bg,name,obj:null,u:0,close:it.kind==='wide',fit:1,shift:0,ready:null}
  dress(s)
  slots.set(i,s)
  return s
}
function dress(s){
  const {it}=s
  s.bg.style.setProperty('--a',it.bg[0])
  s.bg.style.setProperty('--b',it.bg[1])
  s.bg.classList.toggle('nightSky',!!it.me)
  s.name.replaceChildren(Object.assign(document.createElement('b'),{textContent:it.name[L]}))
  s.name.style.color=it.ink
  s.name.classList.toggle('wide',s.close)
  s.name.classList.toggle('none',!!it.me||it.kind==='app')
  fit(s)
}
function drop(s){
  slots.delete(s.i)
  s.gone=true
  if(s.obj?.userData.app){demoPanel.hidden=true;demoPanel.replaceChildren()}
  dispose(s.obj)
  s.obj=null
  s.root.removeFromParent()
  s.blob.material.dispose()
  s.bg.remove()
  s.name.remove()
}
// Builds one piece at a time. A piece the visitor is waiting for skips the
// polite pauses that keep the current one smooth.
let queue=Promise.resolve()
function load(i,urgent=false){
  const s=slot(i)
  if(urgent) s.urgent=true
  if(s.ready) return s.ready
  // Nothing is built while two pieces are changing places.
  const pause=async()=>{
    do if(s.urgent||s.gone) return
    else await new Promise(requestAnimationFrame)
    while(route || Math.abs(at-Math.round(at))>.01)
  }
  const work=async()=>{
    if(s.gone) return
    let o
    try {
      await pause()
      o=await build(s.it,pause)
      await o.userData.ready
      if(s.gone) throw null
      const artwork=await o.userData.artwork
      await pause()
      s.turn.add(o)
      s.obj=o
      s.quiet=true
      if(!s.gone) await R.compileAsync(s.root,cam,scene)
      const maps=new Set(artwork?[artwork]:[])
      o.traverse(child=>{
        for(const m of [].concat(child.material||[]))
          for(const map of Object.values(m)) if(map?.isTexture && map.image?.width) maps.add(map)
      })
      for(const map of maps){
        await pause()
        if(s.gone) break
        R.initTexture(map)
      }
      if(s.urgent) await o.userData.feed?.ready
      if(s.gone) return
      frame(s)
      warm(s)
      s.quiet=false
      root.dataset.ready='1'
      if(s.i===cur) paintControls()
      kick()
    } catch(e) {
      if(s.obj) s.obj=null
      dispose(o)
      if(s.gone) return
      console.error(e)
      s.failed=true
      kick()
    }
  }
  s.ready=queue=queue.then(work)
  return s.ready
}
// Hand the piece to the graphics card while the stage is still, through a
// single pixel in the corner, so its first real frame costs nothing extra.
function warm(s){
  if(s.obj.userData.app) return
  for(const x of slots.values()) x.root.visible=x===s
  s.obj.traverse(o=>{o._c=o.frustumCulled;o.frustumCulled=false})
  cam.position.set(0,0,s.cam.z)
  cam.near=.1;cam.far=60;cam.updateProjectionMatrix();cam.updateMatrixWorld()
  R.setScissorTest(true)
  R.setScissor(0,0,1,1)
  R.render(scene,cam)
  R.setScissorTest(false)
  s.root.visible=false
  s.obj.traverse(o=>{o.frustumCulled=o._c})
}
const built=i=>{const s=slots.get(i);return !!s?.obj && !s.quiet}
const roomy=!matchMedia('(pointer:coarse)').matches
function neighbours(){
  const want=roomy ? [0,1,-1,2,3] : [0,1,-1]
  const keep=new Set(want.map(k=>cur+k).filter(i=>i>=0&&i<N))
  keep.add(dest)
  if(route) for(const i of route.keys()) keep.add(i)
  for(const s of [...slots.values()]) if(!keep.has(s.i) && Math.abs(offset(s))>=1) drop(s)
  if(built(cur)) for(const k of want){const i=cur+k; if(i>=0&&i<N) load(i)}
}
// Where a piece stands, seen from the visitor.
const offset=s=>{
  if(!route) return s.i-at
  const p=route.get(s.i)
  return p===undefined ? 9 : p-at
}

const transport=$('#transport'), tour=$('#tour'), meter=$('#tour i')
let hintTimer
transport.setAttribute('aria-label', t('Prohlídka projektů', 'Project tour'))
$('#roster').setAttribute('aria-label', t('Všechny projekty', 'All projects'))
for (const [id, delta, label] of [['#prev',-1,t('Předchozí projekt','Previous project')], ['#next',1,t('Další projekt','Next project')]]) {
  const b = $(id)
  b.setAttribute('aria-label', label)
  b.title = label
  b.onclick = () => pick(dest + delta, false, delta)
}
function updateTour(on) {
  touring = on
  $('#tourIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3l15 9-15 9Z')
  $('#tour span').textContent = on ? t('Pozastavit','Pause tour') : t('Prohlídka','Play tour')
  tour.setAttribute('aria-label', on ? t('Pozastavit prohlídku','Pause tour') : t('Spustit prohlídku','Play tour'))
  tour.classList.toggle('running',on)
}
function stopTour() {
  if (!touring) return
  updateTour(false)
  if (dest >= 0) history.replaceState(null,'','#' + ITEMS[dest].id)
}
tour.onclick = () => {
  if (touring) return stopTour()
  if (clock>=TOTAL-.05) pick(0,true,1)
  history.replaceState(null,'', location.pathname + location.search)
  updateTour(true)
  kick()
}
document.addEventListener('pointerdown', e => {
  if (e.target!==canvas && !e.target.closest('#tour, .clickSound')) stopTour()
}, true)
document.addEventListener('focusin', e => {
  if (e.target !== tour && !e.target.matches('.clickSound') && e.target.matches(':focus-visible')) stopTour()
})
document.addEventListener('click', e => {
  if (e.target.closest('#acts, #hello, #roster')) stopTour()
}, true)
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', e => { calm = e.matches; if (calm) stopTour(); kick() })
function hint(text,ms=3400) {
  clearTimeout(hintTimer)
  $('#hint span').textContent=text
  $('#hint').classList.add('on')
  hintTimer = setTimeout(() => $('#hint').classList.remove('on'), ms)
}
const hinted=new Set()

const tiles = ITEMS.map((it,i) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.setAttribute('aria-label', it.name[L] + ', ' + it.client)
  b.dataset.name = it.name[L] + (it.me ? '' : ' · ' + KINDS[it.g][L])
  if (it.kind === 'model') b.className = 'cut'
  b.style.backgroundImage = `url(tiles/${it.id}.webp)`
  b.onclick = () => pick(i)
  $('#roster').append(b)
  if(!calm) b.animate([{translate:'0px 8px',opacity:0},{translate:'0px 0px',opacity:1}],{duration:420,delay:i*14,fill:'backwards',easing:'cubic-bezier(.18,.75,.19,1)'})
  return b
})
function fit(s) {
  const el=s.name, text=el.firstChild
  el.style.fontSize='100px'
  const w=text.offsetWidth||1, pt=portrait()
  el.style.fontSize=Math.min(100*innerWidth*(pt?.86:.74)/w, innerHeight*(pt?.22:.39))+'px'
}

// Inspect a real point on the object. Use the same projection as the viewer,
// so the detail remains under the centre of the stage in portrait too.
const details={
  peak:[.24,.35,2.52,-.76,.12,.19],
  whim:[.50,-.09,2.05,.62,.22,.21],
  steel:[.37,.19,2.54,-.43,.68,.14],
  phone:[.17,Math.PI-.29,3.35,.19,.68,-.081]
}

let inspection,glide
function resetDetail(){
  inspection=glide=null
  root.classList.remove('inspecting')
  $('#acts .inspect')?.setAttribute('aria-pressed','false')
}
function inspect(){
  const s=slots.get(cur)
  if(!s?.obj || s.obj.userData.spin || route)return
  const {it}=s, detail=details[it.kind==='phone'?'phone':it.src]
  if(!detail)return
  $('#hint').classList.remove('on')
  stopTour()
  take()
  const [x,y,z,u,v,w]=detail, far=s.cam.z
  const p=new T.Vector3(u,v,w).applyEuler(new T.Euler(x,y,0,'XYZ'))
  const scale=innerHeight*z/(2*Math.tan(cam.fov*Math.PI/360)*(far-p.z))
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
let loadingTimer
function busy(on){
  clearTimeout(loadingTimer)
  notice.hidden=true
  canvas.setAttribute('aria-busy',String(on))
  if(on) loadingTimer=setTimeout(()=>{
    notice.textContent=t('Načítám náhled…','Loading preview…')
    notice.hidden=false
  },320)
}

// ---------- moving along the strip ----------
// The visitor takes hold of the piece in front. The clock gives it back.
function take(){
  if(own) return
  own=true
  free=0
}
function giveBack(){
  if(!own) return
  own=false
  resetDetail()
  free=1
  left=[rx-Math.PI*2*Math.round(rx/(Math.PI*2)),ry-Math.PI*2*Math.round(ry/(Math.PI*2)),zoom,panX,panY]
  const s=slots.get(cur)
  if(s){s.close=s.it.kind==='wide';s.name.classList.toggle('wide',s.close)}
}
// Jump straight to a piece. It takes the place next to the current one, so
// a far jump travels no further than a single step.
function pick(i,quiet,direction=0){
  if(!quiet) stopTour()
  i=wrap(i,N)
  if(i===dest && !slots.get(i)?.failed) return
  if($('#film').open) $('#film').close()
  if(slots.get(i)?.failed) drop(slots.get(i))
  pushed=0
  failed=false
  if(!quiet) $('#hint').classList.remove('on')
  const from=dest, dir=direction||(i>from?1:-1)
  if(!route){
    route=new Map()
    for(const s of slots.values()) if(Math.abs(s.i-at)<1) route.set(s.i,s.i)
    if(!route.has(from)) route.set(from,from)
  }
  if(!route.has(i)){
    let p=route.get(from)+dir
    for(let taken;;p+=dir){
      taken=[...route].find(([,q])=>q===p)
      if(!taken) break
      if(Math.abs(p-at)>=1){route.delete(taken[0]);break}
    }
    route.set(i,p)
  }
  dest=i
  const s=slot(i)
  s.u=0
  load(i,true)
  mark()
  if(!quiet) history.replaceState(null,'','#'+ITEMS[i].id)
  kick()
}
function mark(){
  tiles.forEach((b,k)=>b.setAttribute('aria-pressed',k===dest))
  $('#lang').href='?lang='+t('en','cs')+'#'+ITEMS[dest].id
}
// Another tab on the same laptop: the page changes, the laptop stays.
function swap(i){
  const s=slots.get(cur)
  if(route || !s?.obj || i===cur) return pick(i)
  stopTour()
  const other=slots.get(i)
  if(other) drop(other)
  const direction=i>cur?1:-1
  slots.delete(cur)
  s.i=i;s.it=ITEMS[i];s.u=0
  slots.set(i,s)
  dress(s)
  s.obj.userData.feed.select(s.it,direction)
  cur=dest=i
  clock=i*SPAN;at=i;pushed=0
  frame(s)
  mark()
  describe()
  history.replaceState(null,'','#'+s.it.id)
  for(const x of [...slots.values()]) if(x!==s && Math.abs(x.i-i)>3) drop(x)
  neighbours()
  kick()
}
// The nearest piece changed: its texts, buttons and controls take over.
function arrive(i){
  if(i===cur) return
  const before=slots.get(cur), s=slot(i)
  if(before) before.view=[rx,ry,zoom,panX,panY]
  if(before && own){own=false;resetDetail()}
  cur=i
  if(!route && dest!==i){dest=i;mark();if(!touring) later()}
  free=0
  const p=pose(s.it,s.u)
  ;[rx,ry,zoom,panX,panY]=[p.tilt,p.yaw,p.zoom*s.fit,0,0]
  zt=zoom
  s.close=s.it.kind==='wide'
  s.name.classList.toggle('wide',s.close)
  drag=null
  canvas.classList.remove('drag')
  describe()
  neighbours()
}
// Safari allows only so many address changes in a row.
let addressTimer
function later(){
  clearTimeout(addressTimer)
  addressTimer=setTimeout(()=>{if(!touring&&dest>=0)history.replaceState(null,'','#'+ITEMS[dest].id)},260)
}

let studioView=false
function describe(){
  const s=slots.get(cur), {it}=s
  studioView=!!s.studio
  document.querySelector('meta[name=theme-color]').content=it.bg[1]
  names.setAttribute('aria-label',it.name[L])
  root.classList.toggle('shorts',it.kind==='phone')
  $('#client').textContent=it.me ? 'Bárt Brabec' : it.name[L]+' · '+it.client
  $('#line').textContent=it.line[L]
  const a=$('#acts')
  a.replaceChildren()
  const add=(tag,text,cls,on)=>{const b=document.createElement(tag);b.textContent=text;if(cls)b.className=cls;on(b);a.append(b);return b}
  if(!studioView && (details[it.src] || it.kind==='phone'))add('button','','inspect',b=>{
    b.setAttribute('aria-pressed','false')
    b.title=t('Prohlédnout detail','Inspect detail')
    b.setAttribute('aria-label',b.title)
    b.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><circle cx="10" cy="10" r="7.5"/><path d="M15.5 15.5 21 21M7 10h6"/><path d="M10 7v6"/></svg>'
    b.onclick=inspect
  })
  if(it.kind==='phone' || it.kind==='card'){
    add('button',t('Přehrát','Watch'),'watch',b=>b.onclick=watch)
    if(it.sound) add('button','','quiet audio',b=>b.onclick=()=>{
      const v=live(cur)?.userData.video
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
    $('#line').textContent=studioView ? t('Tažením do stran si prohlédněte švy a látku.','Drag sideways to see the stitching and fabric.') :
      t('Otočte si tašku nebo se podívejte na původní snímky z Blenderu.','Rotate the bag or see my original Blender renders.')
    add('button',studioView ? t('Zpět do 3D','Free rotation') : 'Studio 360°','studioView',b=>b.onclick=toggleStudio)
  }
  if (it.me && !calm) add('button', t('Znovu','Replay'), 'quiet', b=>b.onclick=()=>{live(cur)?.userData.replay?.(); kick()})
  if (it.kind==='wide') add('button',t('Zvětšit','Expand'),'expand',b=>b.onclick=expandBanner)
  if (it.yt) add('button', t('Pustit celé video', 'Watch the whole video'), '', b => b.onclick = () => film(it))
  if (it.href && it.src!=='peak') add('a', it.go + ' ↗', it.sound || it.kind==='wide' ? 'quiet' : '', b => { b.href = it.href; b.target = '_blank'; b.rel = 'noopener' })
  if (it.me) add('button', t('Napište mi', 'Say hello'), '', b => b.onclick = e => { e.stopPropagation(); card(true) })
  paintControls()
}
// The bag's original Blender frames, in the same place as the model.
async function toggleStudio(){
  const s=slots.get(cur)
  if(!s?.obj || s.busy) return
  stopTour()
  resetDetail()
  s.busy=true
  busy(true)
  const studio=!s.studio
  try {
    const o=await (studio ? spinner(s.it).then(o=>{o.position.y=-o.userData.h/2;return o}) : build(s.it))
    if(s.gone) return dispose(o)
    dispose(s.obj)
    s.turn.add(s.obj=o)
    s.studio=studio
    frame(s)
    if(s.i===cur){
      take()
      const p=pose(s.it,0)
      ;[rx,ry,zoom,panX,panY]=[p.tilt,studio?0:p.yaw,1,0,0]
      zt=1
      describe()
      if(studio && !hinted.has('studio')){hinted.add('studio');hint(t('Tažením do stran otočíte','Drag sideways to turn'))}
      if(!calm) canvas.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'})
    }
  } catch(e) {console.error(e)}
  s.busy=false
  busy(false)
  kick()
}
function fallback(s) {
  busy(false)
  failed=true
  stopTour()
  const retry=document.createElement('button')
  retry.textContent=t('Zkusit načíst znovu','Retry preview')
  retry.onclick=()=>{
    const i=s.i
    drop(s)
    notice.hidden=true
    failed=false
    if(i===cur){slot(i);load(i,true)}
    kick()
  }
  notice.replaceChildren(retry)
  notice.hidden=false
}

function paintControls(){
  const v=live(cur)?.userData.video, b=$('#acts .audio')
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
    if(!v.muted && v===live(cur)?.userData.video && !$('#film').open) {
      v.muted=true
      v.play().catch(()=>{})
    }
  })
}

// The projection centre moves with the usable space. The device never scales
// with the height of the title or the number of lines in a clip's description.
let room
function measure(){
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2,Math.sqrt(5600000/(w*h)))
  if(canvas.width!==Math.floor(w*d) || canvas.height!==Math.floor(h*d)){
    R.setPixelRatio(d)
    R.setSize(w,h,false)
  }
  const bar=transport.getBoundingClientRect().top, info=$('#info').getBoundingClientRect()
  // On phones the caption has a fixed place, so every piece gets the same room.
  room={w,h,name:names.offsetTop,bar,info:info.bottom-Math.max(info.height,compact()?104:0),compact:compact(),portrait:portrait()}
}
function frame(s){
  const data=s.obj?.userData
  if(!data) return
  if(!room) measure()
  const {w,h}=room, {h:height=2,w:width=2,device}=data, {it}=s
  const top=room.name + (data.app || it.me ? 10 :
    device==='phone' ? Math.min(h*.047,w*.084) : Math.min(.105*h,.11*w))
  const bottom=Math.min(room.bar,room.compact || data.app ? room.info : h)-10
  const available=Math.max(110,bottom-top), mid=(top+bottom)/2
  if(data.app){
    const dh=Math.min(510,available-24), dw=Math.min(830,w*.9,Math.max(300,dh*1.95))
    demoPanel.style.height=dh+'px'
    demoPanel.style.width=dw+'px'
    demoPanel.style.top=(mid-dh/2-7)+'px'
    s.size=dw/w
    return
  }
  const px=Math.min(available/(height+(device==='phone'?.035:device==='mac'?.73:it.src==='whim'?.51:it.src==='steel'?.32:.19)), w*(room.portrait?.92:.69)/(width+.16))
  const z=h/(2*px*Math.tan(cam.fov*Math.PI/360))
  s.cam={z,px,baseY:h/2-mid}
  s.fit=1
  s.shift=0
  if(it.kind==='wide'){
    // Size the actual print plane, allowing for the position of the hinge.
    // Head-on the lid sits .57 behind the origin and its centre .19 above.
    const screenWidth=px*3.05*z/(z+.57)
    const span=Math.min(w*(room.portrait?.74:room.compact?.83:.80),available*1.73)
    s.fit=Math.max(1,span/screenWidth)
    // Keep the entire top bezel just under the header. Blend back to
    // the centre of the model when the visitor pulls out to rotate.
    if(s.fit>1)s.shift=Math.max(0,.419*span+room.name+7-mid)/(s.fit-1)
  }
  s.size=Math.min(1,(it.me?2:width)*px*s.fit/w)
  s.blob.position.y=-height*.5-.025
  s.blob.scale.set(width*.32, width*.18,1)
  if(s.i===cur && !own){zoom=zt=pose(it,s.u).zoom*s.fit}
  dirty=true
}

// ---------- drawing ----------
let raf=0,last=0
function kick(force=true){ if(force)dirty=true; if(!raf)raf=requestAnimationFrame(loop) }
// Runs the clock, or the jump, and returns whether anything moved.
function advance(dt){
  const before=at, time=clock
  if(route){
    const goal=built(dest) ? route.get(dest) : Math.round(at)
    waiting=!built(dest)
    if(calm && !waiting){at=goal;speed=0}
    else {
      // Critically damped: quick off the mark, a soft landing, no bounce.
      const k=6.4, gap=at-goal, push=speed+k*gap, e=Math.exp(-k*dt)
      at=goal+(gap+push*dt)*e
      speed=(speed-k*push*dt)*e
    }
    if(!waiting && Math.abs(at-goal)<.0006 && Math.abs(speed)<.004){
      route=null
      speed=0
      at=dest
      clock=dest*SPAN
      settled()
    }
    return at!==before || waiting
  }
  const scroll=pushed*(1-Math.exp(-9*dt))
  pushed-=scroll
  if(Math.abs(pushed)<.004) pushed=0
  let next=clock+scroll
  // Playing carries on after a scroll. Rewinding is not fought by the tour.
  if(touring && !held && pushed>=0) next+=dt
  const stand=place(clock)
  if(!touring && !held && !pushed && stand.at!==stand.i){
    // Never rest between two pieces.
    const forward=stand.at-stand.i>.5
    next+=(forward?1:-1)*dt*1.25
    if(!forward) next=Math.max(next,stand.i*SPAN+DWELL)
    else next=Math.min(next,(stand.i+1)*SPAN)
  }
  next=Math.min(TOTAL,Math.max(0,next))
  // Wait at the edge of a piece until the next one is ready to come on.
  const lo=stand.i*SPAN, edge=lo+DWELL
  waiting=false
  if(next>edge && stand.i<N-1 && !built(stand.i+1)){
    if(clock<=edge){next=edge;waiting=true;load(stand.i+1,true)}
  }
  if(next<lo && stand.i>0 && !built(stand.i-1)){next=lo;waiting=true;load(stand.i-1,true)}
  if(waiting) pushed=0
  clock=next
  if(clock>=TOTAL && touring) stopTour()
  const now=place(clock)
  at=calm ? Math.round(now.at) : now.at
  const a=slots.get(now.i), b=slots.get(now.i+1), c=slots.get(now.i-1)
  if(a)a.u=calm?0:now.u
  if(b)b.u=0
  if(c)c.u=calm?0:1
  if(clock!==time) giveBack()
  return clock!==time || at!==before || waiting || touring || !!pushed
}
function settled(){
  const s=slots.get(dest)
  if(s)s.u=0
  neighbours()
}
function visible(){
  const list=[]
  for(const s of slots.values()){
    const d=offset(s), on=Math.abs(d)<.995
    if(on) list.push([s,d])
    else if(s.on) leave(s)
    if(on && !s.on) enter(s)
  }
  return list.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
}
function enter(s){
  s.on=true
  s.bg.style.visibility=s.name.style.visibility='visible'
}
function leave(s){
  s.on=false
  s.view=null
  s.root.visible=false
  s.bg.style.visibility=s.name.style.visibility='hidden'
  const data=s.obj?.userData
  data?.feed?.stop()
  s.playing=false
  if(data?.app) demoPanel.hidden=true
  data?.replay?.()
  if(s.studio) drop(s)
}
function paint(list){
  const {w}=room
  let dark=0
  list.forEach(([s,d],k)=>{
    const near=1-Math.abs(d), soft=near*near*(3-2*near)
    s.bg.style.zIndex=k
    s.bg.style.opacity=k?soft:1
    s.name.style.transform=`translate3d(${(d*.92*w).toFixed(1)}px,0,0)`
    s.name.style.opacity=Math.min(1,near*1.5)
    if(s.close) dark+=soft
  })
  shade.style.opacity=Math.min(1,dark)
  const d=list.length?Math.abs(list[list.length-1][1]):0, info=Math.max(0,1-d*2.6)
  $('#info').style.opacity=info
  $('#info').style.visibility=info?'visible':'hidden'
}
function draw(s,d,now,dt){
  const data=s.obj?.userData
  if(!data || !built(s.i)) return
  const go=travel(d,s.size), front=s.i===cur
  if(data.app){
    demoPanel.hidden=false
    demoPanel.style.transform=d ? `translateX(calc(-50% + ${(go.x*room.w).toFixed(1)}px)) perspective(1500px) rotateY(${(go.turn).toFixed(4)}rad) scale(${(1/go.away).toFixed(4)})` : 'translateX(-50%)'
    demoPanel.inert=!!d
    return
  }
  const still=pose(s.it,s.u)
  const [tilt,yaw,scale,px,py]=front ? [rx,ry,zoom,panX,panY] : s.view||[still.tilt,still.yaw,still.zoom*s.fit,0,0]
  const {z,px:unit,baseY}=s.cam, sp=data.spin
  if(sp) sp.turn(yaw,front&&!drag&&!d)
  s.root.position.set(go.x*room.w*go.away/(unit*scale),0,-(go.away-1)*z)
  s.turn.rotation.set(sp?0:tilt,sp?0:yaw+go.turn,0,'XYZ')
  const lift=data.device==='mac' && !s.close ? .056*innerHeight*T.MathUtils.smoothstep(tilt,.35,1.3) : 0
  // Reserve the depth buffer for the model. At distant portrait framing the
  // laptop UI and glass are separated by just hundredths of a millimetre.
  cam.position.set(0,0,z)
  cam.near=s.it.me ? .1 : Math.max(.1,z*go.away-3)
  cam.far=s.it.me ? 60 : z*go.away+4
  cam.zoom=scale
  cam.setViewOffset(room.w,room.h,px,baseY-s.shift*Math.max(0,scale-1)+lift+py,room.w,room.h)
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
  s.blob.visible=!sp && !s.it.me && !(front&&inspection) && Math.abs(tilt)<.55
  s.blob.material.opacity=(.39-.39*T.MathUtils.smoothstep(Math.abs(tilt),.08,.55))*(1-Math.abs(d))
  data.show?.(1-T.MathUtils.smoothstep(Math.abs(d),.25,.95))
  data.pose?.(tilt,s.turn.rotation.y)
  if(Math.abs(d)<.62) data.update?.(now,calm)
  for(const x of slots.values()) x.root.visible=x===s
  R.clearDepth()
  R.render(scene,cam)
}
function loop(now){
  raf=0
  const dt=Math.max(.001,Math.min(.05,(now-last)/1000))
  last=now
  if(document.hidden) return
  const moving=advance(dt)
  if(glide) moveDetail(now)
  const list=visible(), front=list[list.length-1]?.[0]
  if(front && front.i!==cur) arrive(front.i)
  const s=slots.get(cur), data=s?.obj?.userData
  if(s && !own){
    const p=pose(s.it,s.u), goal=[p.tilt,p.yaw,p.zoom*s.fit,0,0]
    if(free){free*=Math.exp(-5.5*dt);if(free<.002)free=0}
    ;[rx,ry,zoom,panX,panY]=free ? goal.map((v,k)=>v+(left[k]-v)*free) : goal
    zt=zoom
  } else if(s && !glide){
    if(data?.spin && !drag)ry=Math.round(ry/data.spin.step)*data.spin.step
    zoom+=(zt-zoom)*(calm?1:1-Math.exp(-13*dt))
    if(Math.abs(zoom-zt)<.0001)zoom=zt
    else dirty=true
  }
  if(waiting || !built(cur)){ if(!loadingOn){loadingOn=true;busy(true)} }
  else if(loadingOn){loadingOn=false;busy(false)}
  const broken=slots.get(built(dest)||!route?cur:dest)
  if(broken?.failed && !failed) fallback(broken)
  let sliding=false
  for(const [x,d] of list){
    const feed=x.obj?.userData.feed
    if(!feed || !built(x.i)) continue
    if(!x.playing && Math.abs(d)<.72){x.playing=true;feed.start()}
    if(feed.video) feed.video.volume=Math.max(0,1-Math.abs(d)*1.4)
    if(feed.update(now)) sliding=true
  }
  const drawing=moving || dirty || sliding || data?.update || free || glide
  // Browser movies run at their own cadence. Only redraw when there is a
  // decoded frame, an actual move, or a new interaction.
  if(drawing && room){
    paint(list)
    R.clear()
    for(const [x,d] of list) draw(x,d,now,dt)
    meter.style.transform='scaleX('+(s?.u||0)+')'
  }
  const again=moving || dirty || sliding || data?.update || free || glide || zoom!==zt || loadingOn
  dirty=false
  if(again) kick(false)
}
let loadingOn=false

// ---------- input ----------
// Scrolling moves the tour, over any piece and any part of the page. Pinching
// (which browsers send as ctrl + wheel) and the keyboard still zoom.
const REACH=.0125
function scrollTour(seconds){
  if(route) return
  if(Math.sign(seconds)!==Math.sign(pushed)) pushed=0
  pushed=Math.max(-SPAN*2.5,Math.min(SPAN*2.5,pushed+seconds))
  $('#hint').classList.remove('on')
  kick()
}
addEventListener('wheel',e=>{
  if($('dialog[open]')) return
  e.preventDefault()
  const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1
  if(e.ctrlKey){
    if(!turnable()) return
    stopTour()
    take()
    leaveCloseUp()
    zt=clampZ(zt*Math.exp(-e.deltaY*unit*.012))
    return kick()
  }
  const px=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*unit
  if(px) scrollTour(px*REACH)
},{passive:false})

const ray=new T.Raycaster()
function onScreen(e) {
  const mesh=live(cur)?.userData.face
  if(!mesh) return false
  ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},cam)
  return ray.intersectObject(mesh,false)[0]?.uv || false
}
const turnable=()=>built(cur) && !ITEMS[cur].me && !live(cur).userData.app
// On rotation, pull back to show the keyboard and lid. Keep manual zoom
// independent so a pinch or a resize doesn't undo the visitor's choice.
function leaveCloseUp(pullBack=false){
  const s=slots.get(cur)
  if(!s?.close)return
  s.close=false
  s.name.classList.remove('wide')
  if(pullBack)zt=1
}
const pts=new Map()
let pinch=0
const clampZ=z=>Math.max(.7,Math.min(3.4,z))
canvas.addEventListener('pointerdown', e=>{
  if(e.button)return
  card(false)
  $('#hint').classList.remove('on')
  if(!built(cur)) return
  if(glide && inspection)glide=null
  canvas.setPointerCapture(e.pointerId)
  pts.set(e.pointerId,e)
  held=true
  pushed=0
  drag={x:e.clientX,y:e.clientY,a:rx,b:ry,screen:!route&&onScreen(e),last:e.clientY,time:e.timeStamp,speed:0,mode:'tap',id:cur,touch:e.pointerType==='touch'}
  if(pts.size>1 && turnable()) {
    const [a,b]=pts.values()
    stopTour()
    take()
    leaveCloseUp()
    pinch=Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))/zt
    drag.mode='pinch'
  }
})
canvas.addEventListener('pointermove',e=>{
  live(cur)?.userData.aim?.(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1)
  if(!drag||!pts.has(e.pointerId)) return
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
  if(drag.mode==='tap' && Math.hypot(dx,dy)>(drag.touch?7:3)){
    // A finger moving up or down scrolls, like everywhere else on a phone.
    // Sideways takes hold of the piece and then turns it in any direction.
    if(drag.touch && Math.abs(dy)>Math.abs(dx)*1.1) drag.mode='scroll'
    else if(turnable() && !route){drag.mode='rotate';stopTour();take();drag.a=rx;drag.b=ry}
    else drag.mode='none'
    drag.x=e.clientX;drag.y=e.clientY
    canvas.classList.toggle('drag',drag.mode==='rotate')
    return
  }
  if(drag.mode==='scroll'){
    const step=drag.last-e.clientY, dt=Math.max(1,e.timeStamp-drag.time)
    drag.speed+=(step/dt-drag.speed)*(1-Math.exp(-dt/28))
    drag.last=e.clientY
    drag.time=e.timeStamp
    scrollTour(step*REACH*2.1)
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
  if(pts.size) return
  held=false
  const d=drag
  drag=null
  canvas.classList.remove('drag')
  kick()
  if(!d || e.type!=='pointerup') return
  if(d.mode==='scroll'){
    const v=d.speed*Math.exp(-Math.max(0,e.timeStamp-d.time-14)/42)
    scrollTour(v*REACH*2.1*260)
  }
  if(d.mode==='tap'&&d.screen&&d.id===cur) {
    const it=ITEMS[cur]
    if(it.kind==='wide'){
      const tab=live(cur).userData.feed.tab(d.screen)
      if(tab) swap(ITEMS.indexOf(tab))
      else expandBanner()
    }
    else if(it.yt) film(it)
    else if(live(cur)?.userData.device==='phone')watch()
  }
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release)
canvas.addEventListener('dblclick',e=>{
  if(!turnable() || route)return
  if(onScreen(e))return
  stopTour()
  take()
  leaveCloseUp()
  zt=zt>1.2?1:2.2
  kick()
})
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||$('dialog[open]'))return
  if(e.key==='Escape'){ if(inspection){inspect();return} stopTour();card(false);return }
  if(e.target===canvas&&turnable()&&!route&&['ArrowDown','ArrowUp','+','=','-','Home'].includes(e.key)) {
    e.preventDefault()
    stopTour()
    take()
    leaveCloseUp(e.key.startsWith('Arrow'))
    const step=e.key==='ArrowDown'?1:-1, spin=live(cur).userData.spin
    if(e.key==='Home'){resetDetail();panX=panY=0;zt=1;rx=ry=0}
    else if(e.key.startsWith('Arrow')){
      if(spin||e.shiftKey)ry+=step*(spin?.step||Math.PI/12)
      else rx+=step*Math.PI/12
    } else zt=clampZ(zt*(e.key==='-'?1/1.2:1.2))
    kick()
    return
  }
  if(e.key==='ArrowRight')pick(dest+1,false,1)
  else if(e.key==='ArrowLeft')pick(dest-1,false,-1)
  else return
  tiles[dest].focus({preventScroll:true})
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
  live(cur)?.userData.video?.pause()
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
  const v=live(cur)?.userData.video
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
  live(cur)?.userData.video?.pause()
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
  if(!document.hidden)play(live(cur)?.userData.video)
  kick()
}

function relayout(){
  measure()
  for(const s of slots.values()){fit(s);frame(s)}
  kick()
}
addEventListener('resize',relayout)
function syncPlayback(){
  last=performance.now()
  const v=live(cur)?.userData.video
  if(document.hidden || $('#folioShare[open]'))v?.pause()
  else if(!dialog.open){play(v);kick()}
}
document.addEventListener('visibilitychange',syncPlayback)
document.addEventListener('viewerchange',syncPlayback)
addEventListener('hashchange',()=>{const i=ITEMS.findIndex(x=>'#'+x.id===location.hash);if(i>=0)pick(i)})

const start=Math.max(0,ITEMS.findIndex(x=>'#'+x.id===location.hash))
updateTour(!calm&&!location.hash)
clock=start*SPAN
at=start
dest=start
arrive(start)
mark()
measure()
load(start,true).then(()=>{
  // The first piece swings in from the side like all the others.
  if(!calm && built(start) && cur===start && !route && clock===start*SPAN){
    route=new Map([[start,start]])
    at=start-.62
  }
  neighbours()
  hint(roomy ? t('Kolečkem prohlídku zrychlíte nebo vrátíte','Scroll to speed up the tour or rewind it') :
    t('Tahem nahoru a dolů prohlídku posouváte','Swipe up or down to move through the tour'),5200)
  kick()
})
document.fonts.ready.then(relayout)
window.__stage={pick,ITEMS,R,scene,cam,
  share(){stopTour();return {id:ITEMS[dest].id,title:ITEMS[dest].name[L]}},
  get obj(){return live(cur)},get angle(){return ry},set(y,x=0){take();ry=y;rx=x;kick()},
  get state(){return {clock,at,cur,dest,touring,pushed,route:!!route,u:slots.get(cur)?.u,built:[...slots.keys()].filter(built)}},
  seek(s,hold=false){clock=s;pushed=0;route=null;held=hold;kick()}
}
