const clockTime=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function jumpCut(){
 const v=cinema.querySelector('video')
 if(!v)return
 const film=current
 v.classList.add('loop')
 cinema.classList.add('jumped')
 const source='media/'+film.clip+'.mp4'
 const seek=()=>{
  if(!v.isConnected||!v.duration)return
  const t=(v.currentTime+v.duration*(.22+Math.random()*.56))%(v.duration-4)
  v.currentTime=t
  if(motionOff)v.onseeked=()=>v.classList.add('running')
  else{
   v.play().catch(()=>{})
   cinema.animate([{transform:'scale(1.13) skew(-4deg)',filter:'saturate(2)'},{transform:'none',filter:'none'}],{duration:330,easing:'ease-out'})
  }
  let from=$('#from')
  if(!from){
   from=document.createElement('button')
   from.id='from'
   $('#actions').append(from)
  }
  from.textContent='Play from '+clockTime(t)
  from.onclick=()=>playFilm(t)
 }
 if(v.dataset.src.split('#')[0]!==source||!v.hasAttribute('src')){
  v.onloadedmetadata=seek
  v.dataset.src=source
  v.src=source
 }else if(v.readyState)seek()
 else v.onloadedmetadata=seek
}
let endScreening=()=>{}
function playFilm(start=0){
 endScreening()
 const film=current
 const queue=groups[group].filter(item=>item.clip&&!item.url)
 const lineup=queue.length>1?queue:films
 const next=lineup[(lineup.indexOf(film)+1)%lineup.length]
 const box=document.createElement('div')
 box.id='theater'
 box.innerHTML=`
 <video playsinline preload="auto"></video>
 <div class="marquee"><img src="assets/mark-sm.webp" alt=""><b></b></div>
 <div class="transportBar">
  <div class="timeline"><input type="range" min="0" max="1" value="0" step=".05" aria-label="Seek video"><output></output></div>
  <div class="keys">
   <button class="toggleVideo" aria-label="Play"></button>
   <button class="volume" aria-label="Mute"></button>
   <time></time>
   <button class="upNext" aria-label="Next video">Next <svg viewBox="0 0 24 24"><path d="M5 4v16l12-8zM20 4v16"/></svg></button>
   <button class="expand" aria-label="Fullscreen"><svg viewBox="0 0 24 24"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg></button>
  </div>
 </div>
 <button class="nextFilm" hidden><img alt=""><span><small>Up next</small><strong></strong></span></button>
 <div class="issue" role="status"></div>`
 const get=s=>box.querySelector(s)
 const v=get('video'),range=get('input'),play=get('.toggleVideo'),sound=get('.volume'),offer=get('.nextFilm')
 sound.hidden=!!film.format
 get('b').textContent=film===hall?'The Hall · Printed · Work in progress':film.title
 offer.querySelector('strong').textContent=next===hall?'The Hall · Work in progress':next.title
 offer.querySelector('img').src='media/'+next.pic+'.webp'
 get('.upNext').title='Next · '+next.title
 v.setAttribute('aria-label',film.title)
 v.src='media/'+film.clip+'.mp4'
 v.poster='media/'+film.pic+'.webp'
 const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
 let timer
 function wake(){
   clearTimeout(timer)
   box.classList.remove('idle')
   if(!v.paused)timer=setTimeout(()=>{if(!v.paused)box.classList.add('idle')},2400)
 }
 function update(){
   play.innerHTML=icon(v.paused?'M6 4v16l13-8Z':'M6 4h3v16H6ZM15 4h3v16h-3Z')
   play.setAttribute('aria-label',v.paused?'Play':'Pause')
   sound.innerHTML=icon('M3 9H7L13 4V20L7 15H3Z '+(v.muted?'M17 10l5 5m0-5-5 5':'M16 8Q20 12 16 16M19 5Q25 12 19 19'))
   sound.setAttribute('aria-label',v.muted?'Unmute':'Mute')
   offer.hidden=!v.ended
   wake()
 }
 function paint(){
   const duration=v.duration||0
   range.max=duration||1
   range.value=v.currentTime
   range.style.setProperty('--pos',(v.currentTime/(duration||1)*100)+'%')
   get('time').textContent=clockTime(v.currentTime)+' / '+clockTime(duration)
   range.setAttribute('aria-valuetext',get('time').textContent)
 }
 function run(){v.play().catch(()=>{if(v.isConnected)update()})}
 function togglePlay(){if(v.paused)run();else v.pause()}
 // A modal dialog cannot itself enter the Fullscreen API.
 function expand(){
   if(document.fullscreenElement)document.exitFullscreen()
   else if(box.requestFullscreen)box.requestFullscreen().catch(()=>v.webkitEnterFullscreen?.())
   else v.webkitEnterFullscreen?.()
 }
 play.onclick=togglePlay
 sound.onclick=()=>v.muted=!v.muted
 get('.expand').onclick=expand
 box.onfullscreenchange=()=>{get('.expand').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen');wake()}
 offer.onclick=get('.upNext').onclick=()=>{
   if(groups[group].includes(next))choose(groups[group].indexOf(next))
   else switchGroup(1,films.indexOf(next))
   playFilm()
 }
 let revealOnly=false
 v.onpointerdown=e=>{revealOnly=e.pointerType==='touch'&&box.classList.contains('idle')}
 v.onclick=()=>{
   if(revealOnly){revealOnly=false;wake()}
   else togglePlay()
 }
 v.ondblclick=expand
 v.onplay=v.onpause=v.onended=v.onvolumechange=update
 v.onloadedmetadata=()=>{if(start)v.currentTime=start;paint()}
 v.ontimeupdate=paint
 v.onerror=()=>{if(v.hasAttribute('src'))get('.issue').textContent='Video unavailable. Close the player and try again.'}
 range.oninput=()=>{v.currentTime=+range.value;offer.hidden=true;wake()}
 range.onpointermove=e=>{
   const rect=range.getBoundingClientRect()
   const x=Math.min(rect.width,Math.max(0,e.clientX-rect.left))
   get('output').textContent=clockTime(x/rect.width*(v.duration||0))
   get('output').style.left=Math.min(rect.width-24,Math.max(24,x))+'px'
 }
 box.onpointermove=box.onfocusin=wake
 function keys(e){
   if(e.altKey||e.ctrlKey||e.metaKey)return
   wake()
   if(e.key===' '&&e.target.matches('button:focus-visible')&&e.target.id!=='close')return
   if(e.key===' '||e.key==='k')togglePlay()
   else if(e.key==='m')sound.click()
   else if(e.key==='f')expand()
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft')v.currentTime=Math.max(0,v.currentTime+(e.key==='ArrowRight'?5:-5))
   else return
   e.preventDefault()
 }
 dialog.addEventListener('keydown',keys)
 dialog.classList.add('showing')
 dialog.setAttribute('aria-label',film.title)
 endScreening=()=>{
  dialog.removeEventListener('keydown',keys)
  document.body.classList.remove('entering')
  dialog.classList.remove('showing','through','leaving')
  dialog.removeAttribute('aria-label')
  v.onpause=null
  v.pause();v.removeAttribute('src');v.load()
  clearTimeout(timer)
  endScreening=()=>{}
 }
 const doorway=film===hall&&!motionOff&&!cinema.classList.contains('jumped')
 if(doorway){
   document.body.classList.add('entering')
   dialog.classList.add('through')
 }
 openViewer(box)
 box.tabIndex=-1
 box.focus()
 paint();update();run()
}
