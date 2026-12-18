// Background playback always starts muted.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
let motionOff=motionPreference.matches
try {motionOff ||= localStorage.getItem('folio-still')==='1'} catch {}
const root=document.documentElement
const cinema=document.getElementById('cinema')
const toggle=document.getElementById('motion')
const entry=document.getElementById('entrance')
function syncMotion(){
 const paused=motionOff||document.hidden||document.querySelector('dialog').open
 root.classList.toggle('paused',paused)
 root.classList.toggle('still-mode',motionOff)
 toggle.title=motionOff?'Play motion':'Pause motion'
 toggle.setAttribute('aria-label',toggle.title)
 for(const movie of document.querySelectorAll('video.loop')){
   if(paused)movie.pause()
   else{
     if(!movie.hasAttribute('src'))movie.src=movie.dataset.src
     movie.play().catch(()=>{})
   }
 }
}
function setMode(off){
 motionOff=off
 try { localStorage.setItem('folio-still',off?'1':'0') } catch {}
 syncMotion()
}
toggle.onclick=()=>setMode(!motionOff)
motionPreference.onchange=e=>setMode(e.matches)
document.addEventListener('visibilitychange',syncMotion)
function loopAt(parent,name){
 const clip=document.createElement('video')
 clip.className='loop'
 clip.muted=clip.defaultMuted=clip.loop=clip.playsInline=true
 clip.setAttribute('aria-hidden','true')
 clip.dataset.src='media/'+name+'.mp4'
 clip.onplaying=()=>clip.classList.add('running')
 parent.append(clip)
 return clip
}
function projectMotion(item,group,strip){
 const art=document.getElementById('art')
 const active=strip.querySelector('[aria-pressed=true]')
 const film=item===hall
 document.body.classList.toggle('pulse',item===stutter)
 cinema.classList.remove('jumped')
 for(const v of cinema.querySelectorAll('video')){
   v.pause();v.removeAttribute('src');v.load()
 }
 cinema.replaceChildren()
 cinema.style.backgroundImage=""
 if(item.clip){
   cinema.style.backgroundImage=item.format?"url(media/"+item.pic+".webp)":""
   const loop=loopAt(cinema,film?'work/entrance':item.clip)
   if(film)loop.classList.remove('loop')
   else loop.dataset.src+='#t='+(item.start??0)
   loop.ontimeupdate=()=>{
    if(loop.isConnected&&loop.duration)active.style.setProperty('--elapsed',loop.currentTime/loop.duration)
   }
   loop.onplaying=()=>{
    if(!loop.isConnected)return
    loop.classList.add('running')

   }
 }
 const tile=strip.querySelector('img[src="media/stutter.webp"]')?.parentNode
 if(tile&&!tile.querySelector('video'))loopAt(tile,'pulse-sm')
 if(!motionOff){
  art.getAnimations().forEach(a=>a.cancel())
  art.animate([{opacity:0,translate:'5vw 0',rotate:'3deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:570,easing:'cubic-bezier(.16,1,.3,1)'})
 }
 syncMotion()
}
entry.onclick=()=>document.querySelector('#actions button').click()
let pointerFrame=0
document.addEventListener('pointermove',e=>{
 if(motionOff||e.pointerType!=='mouse'||pointerFrame)return
 pointerFrame=requestAnimationFrame(()=>{
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
  root.style.setProperty('--dx',x.toFixed(3))
  root.style.setProperty('--dy',y.toFixed(3))
  pointerFrame=0
 })
})
