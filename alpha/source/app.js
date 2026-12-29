import {browserFeed} from './browser.js'
import * as T from 'three'
import {pose,place,TOTAL,SPAN,DWELL,START} from './tour.js'
import {handover,opening,opened} from './moves.js'
import {phone,laptop} from './devices.js'
import {display} from './feed.js'
import {drinkware} from './drinkware.js'
import {peak} from './peak.js'
import {constellation} from './constellation.js'
import {coverName} from './wordmark.js'
import { AT, ITEMS } from './items.js'
const $ = s => document.querySelector(s), root = document.documentElement
const { cs, t, words } = window.SITE
$('#cover p').innerHTML = words.about + ' <br>' + t('Tady jsou ukázky mé práce.', 'This page shows my work.')
$('#close').textContent = t('Zavřít', 'Close'); $('#stage').setAttribute('aria-label', t('3D náhled. Tažením nebo šipkami nahoru a dolů otáčíte. Klávesami plus a minus měníte velikost.', '3D view. Drag or use up and down to rotate. Use plus and minus to zoom.'))
coverName()
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const ease = (() => { const f = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3; return x => { if (x >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; f(.16, 0, m) < x ? lo = m : hi = m } return f(0, 1, (lo + hi) / 2) } })()

// ---------- stage ----------
const canvas = $('#stage'), R = (() => {
  // Without WebGL the list shows the same work.
  try { return new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }) }
  catch (e) { location.replace(window.SITE.home + 'prace/'); throw e }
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

const TAU = Math.PI * 2, wrap = (i, n) => ((i % n) + n) % n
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
    // The app's own window, as it really looks.
    const shot=new Image()
    shot.src=AT+it.file
    shot.alt=it.name
    demoPanel.replaceChildren(shot)
    const group=new T.Group()
    group.userData.app=true
    return group
  }
  if(it.kind==='model') return it.src==='peak'?peak():drinkware(it.src,pause)
  const upload=map=>R.initTexture(map)
  const feed=it.kind==='wide' ?
    browserFeed(()=>calm,()=>{},kick,ITEMS.filter(x=>x.kind==='wide'),upload) :
    display(()=>{},kick,upload)
  const o=it.kind==='phone'||it.kind==='card' ? await phone(feed.material,it.ar || 9/16,pause,kick) : await laptop(feed.material,it.ar,it.client,pause,kick)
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
let intro=null             // 0 to 1 while the very first piece opens
let at=0, speed=0, route=null // position on the strip; a route is a direct jump
let touring=false, held=false, waiting=false
let rx=0, ry=0, zoom=1, zt=1, panX=0, panY=0
let own=false, free=0, left  // the visitor turned the piece; how much of that remains
let drag=null, dirty=true, failed=false
const holder=$('#bg'), names=$('#name'), shade=$('#shade'), captions=['#info','#reach','#acts'].map($)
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
  s.name.replaceChildren(Object.assign(document.createElement('b'),{textContent:it.name}))
  s.name.style.color=it.ink
  s.name.classList.toggle('wide',s.close)
  s.name.classList.toggle('none',!!it.me)
  s.name.classList.toggle('app',it.kind==='app')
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
  // That pixel used up the picture on the canvas, so put it back at once.
  if(room && cur>=0 && built(cur)) stage(visible(),performance.now())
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
transport.setAttribute('aria-label', t('Prohlídka prací', 'Tour of the work'))
// Every change of the address stays on this page, whatever folder the script comes from.
const address = (hash='') => history.replaceState(null, '', location.pathname + location.search + hash)
for (const [id, delta, label] of [['#prev',-1,t('Předchozí práce','Previous piece')], ['#next',1,t('Další práce','Next piece')]]) {
  const b = $(id)
  b.setAttribute('aria-label', label)
  b.title = label
  b.onclick = () => pick(dest + delta, false, delta)
}
function updateTour(on) {
  touring = on
  $('#tourIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3l15 9-15 9Z')
  counter()
  tour.classList.toggle('running',on)
}
function counter() {
  const place = Math.max(dest,0)+1+' / '+N
  $('#tour span').textContent = place
  tour.title = touring ? t('Pozastavit prohlídku','Pause the tour') : t('Spustit prohlídku','Play the tour')
  tour.setAttribute('aria-label', tour.title+', '+place)
}
function stopTour() {
  if (!touring) return
  updateTour(false)
  if (dest >= 0) address('#' + ITEMS[dest].id)
}
tour.onclick = () => {
  if (touring) return stopTour()
  if (clock>=TOTAL-.05) pick(0,true,1)
  address()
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
  if (e.target.closest('#acts, #hello')) stopTour()
}, true)
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', e => { calm = e.matches; if (calm) stopTour(); kick() })
function hint(text,ms=3400) {
  clearTimeout(hintTimer)
  $('#hint span').textContent=text
  $('#hint').classList.add('on')
  hintTimer = setTimeout(() => $('#hint').classList.remove('on'), ms)
}
const hinted=new Set()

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
  steel:[.37,.19,2.54,-.43,.68,.14]
}

let inspection,glide
function detailLabel(){
  const b=$('#acts .inspect')
  if(b)b.textContent=inspection ? t('Zpět','Back') : t('Ukázat detail','Show a detail')
}
function resetDetail(){
  inspection=glide=null
  root.classList.remove('inspecting')
  detailLabel()
}
function inspect(){
  const s=slots.get(cur)
  if(!s?.obj || route)return
  const {it}=s, detail=details[it.src]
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
  detailLabel()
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
      if(Math.abs(p-at)>=.98){route.delete(taken[0]);break}
    }
    route.set(i,p)
  }
  dest=i
  const s=slot(i)
  s.u=0
  // Pieces still being built for the old place would hold this one up.
  if(!built(i)) for(const x of [...slots.values()]) if(x!==s && x.i!==cur && !built(x.i) && !route.has(x.i)) drop(x)
  load(i,true)
  mark()
  if(!quiet) address('#'+ITEMS[i].id)
  kick()
}
function mark(){
  counter()
  window.SITE.place('#'+ITEMS[dest].id)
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
  clock=START[i];at=i;pushed=0
  frame(s)
  mark()
  describe()
  address('#'+s.it.id)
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
  addressTimer=setTimeout(()=>{if(!touring&&dest>=0)address('#'+ITEMS[dest].id)},260)
}

// What the piece is and what I did on it, and the one thing to do with it.
function describe(){
  const s=slots.get(cur), {it}=s
  document.querySelector('meta[name=theme-color]').content=it.bg[1]
  names.setAttribute('aria-label',it.name)
  // The first piece is the cover: it says who this is before showing anything else.
  root.classList.toggle('cover',cur===0)
  // The last one is the contact.
  root.classList.toggle('last',!!it.me)
  // A window as big as the screen leaves no room for its name behind it.
  $('#client').textContent=it.kind==='app' && !portrait() ? it.name+', '+it.what[0].toLowerCase()+it.what.slice(1) : it.what
  $('#line').textContent=it.did
  const [label,cls,go]=it.me ? [words.all,'',window.SITE.home+'prace/'] :
    it.kind==='app' ? [t('Na GitHubu','On GitHub'),'',it.href] :
    it.kind==='model' ? ['','inspect',inspect] :
    it.kind==='wide' ? [t('Zvětšit','Enlarge'),'expand',expandBanner] :
    [t('Přehrát','Play'),'watch',it.yt ? ()=>film(it) : watch]
  const b=document.createElement(typeof go==='string'?'a':'button')
  b.textContent=label
  b.className=cls
  if(typeof go==='string'){b.href=go;if(!go.startsWith(window.SITE.home)){b.target='_blank';b.rel='noopener'}}
  else b.onclick=go
  $('#acts').replaceChildren(b)
  detailLabel()
  if(it.kind==='model' && !hinted.has('turn')){hinted.add('turn');hint(t('Tažením otočíte','Drag to turn it'),4600)}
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
  const was=root.classList.contains('last')
  root.classList.add('last')
  const contact=$('#info').getBoundingClientRect().top
  root.classList.toggle('last',was)
  room={w,h,name:names.offsetTop,bar,info:info.bottom-Math.max(info.height,compact()?84:0),contact,compact:compact(),portrait:portrait(),cover:$('#cover').offsetTop+$('#cover').offsetHeight+10}
}
function frame(s){
  const data=s.obj?.userData
  if(!data) return
  if(!room) measure()
  const {w,h}=room, {h:height=2,w:width=2,device}=data, {it}=s
  const top=(s.i===0 ? room.cover : room.name) + (data.app || it.me ? 10 :
    // On a small screen most of the name stays readable above the phone.
    device==='phone' ? (room.compact ? Math.min(h*.074,w*.145) : Math.min(h*.047,w*.084)) : Math.min(.105*h,.11*w))
  const bottom=(it.me ? room.contact : Math.min(room.bar,room.compact || data.app ? room.info : h))-10
  const available=Math.max(110,bottom-top), mid=(top+bottom)/2
  if(data.app){
    const dw=Math.min(w*.9,Math.min(640,available-24)*it.ar), dh=dw/it.ar
    demoPanel.style.height=dh+'px'
    demoPanel.style.width=dw+'px'
    demoPanel.style.top=(mid-dh/2)+'px'
    s.wide=dw/w
    s.box={w:dw,x:w/2,y:mid}
    return
  }
  let px=Math.min(available/(height+(device==='phone'?.035:device==='mac'?.73:it.src==='whim'?.51:it.src==='steel'?.32:.19)), w*(room.portrait?.92:.69)/(width+.16))
  // A phone on its stand fills the room on a small screen, so the closest the
  // camera ever comes has to fit above the caption too.
  if(room.compact && device==='phone') px/=Math.max(...[0,.25,.5,.75,1].map(u=>pose(it,u).zoom))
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
  s.wide=(it.me?2:width)*px/w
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
  if(intro!==null){
    intro+=dt/(route||pushed ? .5 : 1.7)
    if(intro>=1) intro=null
    return true
  }
  if(route){
    const goal=built(dest) ? route.get(dest) : Math.round(at)
    waiting=!built(dest)
    if(calm && !waiting){at=goal;speed=0}
    else {
      // Critically damped: quick off the mark, a soft landing, no bounce.
      const k=4.6, gap=at-goal, push=speed+k*gap, e=Math.exp(-k*dt)
      at=goal+(gap+push*dt)*e
      speed=(speed-k*push*dt)*e
    }
    if(!waiting && Math.abs(at-goal)<.008 && Math.abs(speed)<.05){
      route=null
      speed=0
      at=dest
      clock=START[dest]
      settled()
    }
    return at!==before || waiting
  }
  const scroll=pushed*(1-Math.exp(-9*dt))
  pushed-=scroll
  if(Math.abs(pushed)<.004) pushed=0
  let next=clock+scroll
  // Playing carries on after a scroll. Rewinding is not fought by the tour.
  if(touring && !held && pushed>=0) next+=dt*(clock<DWELL?.5:1)   // the cover stays twice as long
  const stand=place(clock)
  if(!touring && !held && !pushed && stand.at!==stand.i){
    // Never rest between two pieces.
    const forward=stand.at-stand.i>.5
    next+=(forward?1:-1)*dt*1.25
    if(!forward) next=Math.max(next,START[stand.i]+DWELL)
    else next=Math.min(next,START[stand.i+1])
  }
  next=Math.min(TOTAL,Math.max(0,next))
  // Wait at the edge of a piece until the next one is ready to come on.
  const lo=START[stand.i], edge=lo+DWELL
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
}
// Decides what everyone on the stage does right now: the pair changing places,
// or a single piece with nothing to do.
const REST={x:0,y:0,away:1,rx:0,ry:0,rz:0,pivot:0,lift:0,pull:0,lid:0,fold:0,off:0,roll:0,gap:0,spin:null,open:0,tile:0,hide:false}
const FULL={x:0,y:0,o:1,s:1,sx:1,sy:1,r:0,clip:''}
function direct(list){
  const act={f:0,move:null,order:list.map(x=>x[0])}
  for(const [s] of list){s.move=REST;s.word=FULL}
  if(list.length===2){
    const [a,b]=list.slice().sort((p,q)=>p[1]-q[1]), f=Math.min(1,Math.max(0,-a[1]))
    const pair=[a[0],b[0]], me=pair.some(s=>s.it.me)
    const c={ratio:room.w/room.h,a:{w:a[0].wide||.5,fit:a[0].fit},b:{w:b[0].wide||.5,fit:b[0].fit}}
    const move=handover(a[0].i,b[0].i,IDS,me)
    a[0].move={...REST,...move.a(f,c)}
    b[0].move={...REST,...move.b(f,c)}
    a[0].word={...FULL,...move.na(f,c)}
    b[0].word={...FULL,...move.nb(f,c)}
    if(move.top) act.order=move.top==='a' ? pair.reverse() : pair
    Object.assign(act,{f,move,a:a[0],b:b[0],line:move.wipe?.(f,c)})
  } else if(list.length && intro!==null){
    const [s]=list[0], data=s.obj?.userData||{}
    s.move={...REST,...opening[data.device||(data.app?'app':s.it.me?'none':'model')](intro)}
    s.word={...FULL,...opened(intro)}
  }
  return act
}
const IDS=ITEMS.map(x=>x.id)
let stageAct
const css=(el,k,v)=>{ if(el['_'+k]!==v){el['_'+k]=v;el.style[k]=v} }

// Blocks for the step into Minecraft: they appear from the ground up.
let grid
function blocks(){
  const {w,h}=room, size=Math.ceil(Math.max(w,h)/17), cols=Math.ceil(w/size), rows=Math.ceil(h/size)
  if(grid?.w===w && grid.h===h) return grid
  grid?.map.dispose()
  const order=new Float32Array(cols*rows).map((_,i)=>{
    const x=i%cols, y=Math.floor(i/cols), dice=Math.sin(x*127.1+y*311.7)*43758.5453
    return .05+.57*y/Math.max(1,rows-1)+.31*(dice-Math.floor(dice))
  })
  const map=new T.DataTexture(order,cols,rows,T.RedFormat,T.FloatType)
  map.needsUpdate=true
  return grid={w,h,size,cols,rows,order,map}
}
// The same blocks as a clip path, in page pixels.
function wall(f,top,rest){
  const {size,cols,rows,order,h,w}=blocks()
  let d=rest ? `M-9 ${-top-9}H${w+9}V${h+9}H-9Z` : ''
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)
    if(order[y*cols+x]<f) d+=`M${x*size} ${h-(y+1)*size-top}h${size}v${size}h${-size}z`
  return `path(evenodd,"${d||'M0 0'}")`
}
const mask=(()=>{
  const u={f:{value:0},side:{value:0},size:{value:1},order:{value:null}}
  const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:u,colorWrite:false,depthFunc:T.AlwaysDepth,
    vertexShader:'void main(){gl_Position=vec4(position.xy,-1.,1.);}',
    fragmentShader:`uniform float f,side,size;uniform sampler2D order;
      void main(){
        bool in_=texelFetch(order,ivec2(gl_FragCoord.xy/size),0).r<f;
        if(in_==(side>.5))discard;
        gl_FragColor=vec4(0.);
      }`}))
  mesh.frustumCulled=false
  const only=new T.Scene();only.add(mesh)
  return (f,second)=>{
    const g=blocks()
    u.f.value=f;u.side.value=second?1:0;u.order.value=g.map;u.size.value=g.size*R.getPixelRatio()
    R.render(only,cam)
  }
})()

function paint(list,act){
  const {w,h}=room, {move,f,a,b,line}=act, soft=f*f*(3-2*f)
  let dark=0
  for(const [s,d] of list){
    const second=s===b, near=1-Math.abs(d)
    let clip='none', shift='none', o=1, word=s.word.clip||'none'
    if(move?.bg==='pan') shift=`translate3d(0,${((second?1-f*f*f*(f*(f*6-15)+10):-f*f*f*(f*(f*6-15)+10))*100).toFixed(2)}%,0)`
    else if(move?.bg==='wipe'){
      const x=Math.max(0,Math.min(1,line))*100
      if(second) clip=`inset(0 0 0 ${x.toFixed(2)}%)`
      word=second ? `inset(-30% 0 -30% ${x.toFixed(2)}%)` : `inset(-30% ${(100-x).toFixed(2)}% -30% 0)`
    } else if(move?.bg==='blocks'){
      if(second) clip=wall(f,0)
      word=wall(f,names.offsetTop,!second)
    } else if(second) o=Math.min(1,Math.max(0,(soft-.06)/.88))
    css(s.bg,'zIndex',second?1:0)
    css(s.bg,'opacity',o)
    css(s.bg,'transform',shift)
    css(s.bg,'clipPath',clip)
    const n=s.word
    css(s.name,'transform',n===FULL?'none':`translate3d(${(n.x*w).toFixed(1)}px,${(n.y*h).toFixed(1)}px,0) rotate(${n.r.toFixed(4)}rad) scale(${(n.s*n.sx).toFixed(4)},${(n.s*n.sy).toFixed(4)})`)
    css(s.name,'opacity',n.o)
    css(s.name,'clipPath',word)
    if(s.close) dark+=near*near*(3-2*near)
  }
  shade.style.opacity=Math.min(1,dark)*(intro===null?1:intro)
  const d=list.length?Math.abs(list[list.length-1][1]):0, info=intro===null ? Math.max(0,1-d*2.6) : Math.max(0,intro*2-1)
  for(const el of captions){el.style.opacity=info;el.style.visibility=info?'visible':'hidden'}
}
// How a piece is seen before its part in a hand-over is added.
function look(s){
  const p=pose(s.it,s.u)
  const [tilt,yaw,scale,px,py]=s.i===cur ? [rx,ry,zoom,panX,panY] : s.view||[p.tilt,p.yaw,p.zoom*s.fit,0,0]
  return {tilt,yaw,scale,px,py,shift:s.shift,p}
}
const corner=new T.Vector3()
function draw(s,now){
  const data=s.obj?.userData
  if(!data || !built(s.i)) return
  const d=offset(s), front=s.i===cur, m=s.move, {move,f,a,b,line}=stageAct
  if(data.app){
    demoPanel.hidden=!!m.hide
    demoPanel.inert=!!d||intro!==null
    let to=m===REST ? 'translateX(-50%)' : ''
    if(m.tile){
      // Put away at the bottom of the screen, like a window on a Mac.
      const g=m.tile, r=transport.getBoundingClientRect()
      to=`translate(calc(-50% + ${((r.x+r.width/2-s.box.x)*g).toFixed(1)}px),${((r.y+r.height/2-s.box.y)*g*g).toFixed(1)}px) scale(${(1+(56/s.box.w-1)*g).toFixed(4)})`
    } else if(!to) to=`translate(calc(-50% + ${(m.x*room.w).toFixed(1)}px),${(-m.y*room.h).toFixed(1)}px) perspective(1500px) rotateZ(${(-m.rz).toFixed(4)}rad) rotateX(${(-m.rx-1.5*m.open).toFixed(4)}rad) rotateY(${m.ry.toFixed(4)}rad) scale(${(1/m.away).toFixed(4)})`
    demoPanel.style.transformOrigin=m.open?'50% 100%':''
    demoPanel.style.transform=to
    demoPanel.style.opacity=m.tile>.86?((1-m.tile)/.14).toFixed(3):''
    return
  }
  if(m.hide){s.root.visible=false;return}
  let v=look(s)
  if(move?.same && a.obj && b.obj && !b.quiet && !a.quiet){
    // One device, two pictures: both are seen from the same spot.
    const k=move.same(f), p=look(a), q=look(b)
    for(const key of ['tilt','yaw','scale','px','py']) v[key]=p[key]+(q[key]-p[key])*k
    v.shift=p.shift||q.shift
    v.roll=p.p.roll*(1-k)+q.p.roll*k
  }
  let {tilt,yaw,scale,px,py}=v
  if(m.pull) scale+=(Math.min(1,scale)-scale)*m.pull
  // What the visitor turned stays as it was. Everything eases back together.
  if(!(front&&own)){
    const back=front&&free&&s.extra ? free : 0, was=s.extra
    const roll=v.roll??v.p.roll, spin=v.p.spin||[0,0]
    s.extra=back ? {roll:roll+(was.roll-roll)*Math.min(1,back),spin:spin.map((x,i)=>x+(was.spin[i]-x)*back)} : {roll,spin}
  }
  const {z,px:unit,baseY}=s.cam, sp=data.spin, k=unit*scale/m.away
  data.rig?.({...m,roll:m.roll+s.extra.roll,spin:s.extra.spin.map((x,i)=>x+(m.spin?.[i]||0))}, room[data.device==='phone'?'h':'w']/k)
  if(sp) sp.turn(yaw,front&&!drag&&!d)
  s.root.position.set(m.x*room.w/k,m.y*room.h/k,-(m.away-1)*z)
  s.turn.rotation.set(sp?0:tilt+m.rx,sp?0:yaw+m.ry,m.rz,'ZXY')
  // Turn around the handle or the foot instead of the middle.
  const py0=m.pivot*(data.h||2)/2
  s.turn.position.set(0,py0,0)
  if(py0) s.turn.position.sub(corner.set(0,py0,0).applyEuler(s.turn.rotation))
  s.turn.position.y+=m.lift*room.h/k
  const lift=data.device==='mac' && !s.close ? .056*innerHeight*T.MathUtils.smoothstep(tilt,.35,1.3) : 0
  // Reserve the depth buffer for the model. At distant portrait framing the
  // laptop UI and glass are separated by just hundredths of a millimetre.
  const deep=m.x||m.y||m.rx ? 2 : 0
  cam.position.set(0,0,z)
  cam.near=s.it.me ? .1 : Math.max(.1,z*m.away-3-deep)
  cam.far=s.it.me ? 60 : z*m.away+4+deep
  cam.zoom=scale
  cam.setViewOffset(room.w,room.h,px,baseY-v.shift*Math.max(0,scale-1)+lift+py,room.w,room.h)
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
  const slant=Math.abs(tilt+m.rx)
  s.blob.visible=!sp && !s.it.me && !(front&&inspection) && slant<.55 && !m.fold
  s.blob.material.opacity=(.39-.39*T.MathUtils.smoothstep(slant,.08,.55))*T.MathUtils.clamp(1.7-.7*m.away,0,1)*Math.max(0,1-1.6*Math.abs(m.lift)-1.6*Math.abs(m.off)-3*Math.abs(m.pivot?0:m.rz)-4*Math.abs(m.gap))
  data.show?.(1-T.MathUtils.smoothstep(Math.abs(d),.25,.95))
  // In a hand-over the stand turns together with its phone.
  if(move && Math.cos(yaw)>.8) data.pose?.(0,0)
  else data.pose?.(tilt+m.rx,yaw+m.ry)
  if(Math.abs(d)<.62) data.update?.(now,calm)
  for(const x of slots.values()) x.root.visible=x===s
  R.clearDepth()
  const second=s===b, face=data.face, feed=data.feed
  let cut=false
  if(move?.swipe && feed?.slide){
    const g=move.slide(f), {width,height}=face.geometry.parameters
    s.root.updateMatrixWorld(true)
    if(move.swipe==='x'){
      feed.slide(second?g-1:g,0)
      face.localToWorld(corner.set((.5-g)*width,0,0)).project(cam)
      if(second){cut=true;const x=Math.max(0,(corner.x+1)/2*room.w);R.setScissor(x,0,Math.max(0,room.w-x),room.h)}
    } else {
      const tall=139.8
      feed.slide(0,(second?1-g:-g)*tall/height)
      face.localToWorld(corner.set(0,(g-.5)*tall,0)).project(cam)
      if(second){cut=true;R.setScissor(0,0,room.w,Math.max(0,(corner.y+1)/2*room.h))}
    }
  } else feed?.slide?.(0,0)
  if(move?.wipe && second){
    const x=Math.max(0,Math.min(1,line))*room.w
    if(x>=room.w) return
    cut=true
    R.setScissor(x,0,room.w-x,room.h)
  }
  if(move?.blocks) mask(f,second)
  R.setScissorTest(cut)
  R.render(scene,cam)
  R.setScissorTest(false)
}
function stage(list,now){
  const act=stageAct=direct(list)
  paint(list,act)
  R.clear()
  for(const x of act.order) draw(x,now)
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
    stage(list,now)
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
  window.SITE.card(false)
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
  if(e.key==='Escape'){ if(inspection){inspect();return} stopTour();return }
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
  e.preventDefault()
})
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
  dialog.setAttribute('aria-label',item.name)
  const alternate=!!(item.tall || item.tallStill)
  layout.hidden=!alternate
  function show(mobile){
    const src=AT+'media/'+item.src+(mobile?'-m':'')
    const aspect=mobile ? item.tall || 2 : item.ar
    dialog.style.setProperty('--video-aspect',aspect)
    layout.textContent=mobile ? t('Na počítači','Desktop view') : t('Na telefonu','Phone view')
    layout.onclick=()=>show(!mobile)
    const media=document.createElement(item.still?'img':'video')
    if(item.still){
      media.alt=item.did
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
  dialog.setAttribute('aria-label',it.name)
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
  f.title=it.did
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  f.allowFullscreen=true
  f.referrerPolicy='strict-origin-when-cross-origin'
  f.src='https://www.youtube-nocookie.com/embed/'+it.yt+'?autoplay=1&rel=0&playsinline=1'
  dialog.setAttribute('aria-label',it.name)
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

// The name in the corner starts the tour again.
$('#siteBar .brand').addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return
  e.preventDefault()
  address()
  pick(0,true,-1)
  if(!calm)updateTour(true)
  kick()
})

const start=Math.max(0,ITEMS.findIndex(x=>'#'+x.id===location.hash))
updateTour(!calm&&!location.hash)
clock=START[start]
at=start
dest=start
arrive(start)
mark()
measure()
load(start,true).then(()=>{
  // The first piece opens the show on its own.
  if(!calm && built(start) && cur===start && !route && clock===START[start]) intro=0
  neighbours()
  hint(roomy ? t('Posouváním prohlídku zrychlíte nebo vrátíte','Scroll to speed up the tour or rewind it') :
    t('Prohlídku posunete tahem nahoru nebo dolů','Swipe up or down to move through the tour'),5200)
  kick()
})
document.fonts.ready.then(relayout)
window.__stage={pick,ITEMS,R,scene,cam,
  share(){stopTour();return {id:ITEMS[dest].id,title:ITEMS[dest].name}},
  get obj(){return live(cur)},get angle(){return ry},set(y,x=0){take();ry=y;rx=x;kick()},
  get state(){return {clock,at,cur,dest,touring,pushed,route:!!route,u:slots.get(cur)?.u,built:[...slots.keys()].filter(built)}},
  START,DWELL,seek(s,hold=false){intro=null;clock=s;pushed=0;route=null;held=hold;kick()}
}
