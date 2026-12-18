;(()=>{
const shapes={
 star:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z',
 movie:'M3 5H21V19H3Z M10 9L15 12L10 15Z',
 sound:'M3 10V14 M7.5 6V18 M12 2V22 M16.5 8V16 M21 5V19',
 cube:'M12 2L22 7V17L12 22L2 17V7Z M2 7L12 12L22 7 M12 12V22 M7 4.5L17 9.5',
 dice:'M6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18V6Q3 3 6 3 M8 8h.4 M16 8h.4 M12 12h.4 M8 16h.4 M16 16h.4',
 saved:'M5 3H19V21L12 16L5 21Z',
 play:'M6 3L21 12L6 21Z', arrow:'M5 19L19 5M6 5H19V18',
 close:'M5 5L19 19M19 5L5 19', more:'M5 9L12 16L19 9',
 eye:'M1 12Q12 -3 23 12Q12 27 1 12ZM15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0'
}
const icon=k=>'<svg class="glyph '+k+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>'
function tool(k,label,fn){
 const b=document.createElement('button')
 b.innerHTML=icon(k)
 b.title=label
 b.setAttribute('aria-label',label)
 b.onclick=fn
 return b
}
nav.forEach((b,i)=>b.insertAdjacentHTML('afterbegin',icon(['star','movie','sound','cube'][i])))
function burst(el,amount=10){
 if(motionOff)return
 const r=el.getBoundingClientRect()
 for(let n=0;n<amount;n++){
  const g=document.createElement('span')
  g.className='spark'
  g.textContent='✦✧✶+✳'[n%5]
  g.style.left=r.x+r.width/2+'px'
  g.style.top=r.y+r.height/2+'px'
  document.body.append(g)
  const angle=n*6.28/amount, dist=(.5+Math.random())*(amount>15?innerWidth*.7:62)
  g.animate([{transform:'scale(.4)'},{opacity:1,offset:.55},{opacity:0,transform:'translate('+Math.cos(angle)*dist+'px,'+Math.sin(angle)*dist+'px) rotate(200deg) scale(1.6)'}],{duration:amount>15?1300:540,easing:'ease-out'}).onfinish=()=>g.remove()
 }
}
const dice=tool('dice','Surprise me',()=>{
 if(!motionOff)$("#brand img").animate([{transform:'rotate(-45deg)'},{transform:'rotate(360deg)'}],{duration:480,easing:'ease-out'})
 dialog.close()
 burst($("#brand"))
 step(1+Math.floor(Math.random()*(groups[group].length-1)))
})
$('#info').addEventListener('click',()=>$('#content .links').append(dice))
dice.append('Surprise me')
const works=[...films,...music,...renders]
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem("folio-list")||"[]"))}catch{}
if(saved.delete('collection/vesper'))saved.add('collection/seen')
saved=new Set(works.filter(item=>saved.has(item.pic)).map(item=>item.pic))
try{localStorage.setItem("folio-list",JSON.stringify([...saved]))}catch{}
const shelf=tool('saved','My list',showList)
$('#tools').prepend(shelf)
function count(){
 shelf.classList.toggle('filled',saved.size>0)
 shelf.title='My list ('+saved.size+')'
}
count()
function bookmark(item,refresh){
 const b=tool('saved','Save to my list',()=>{
  if(saved.has(item.pic))saved.delete(item.pic)
  else{saved.add(item.pic);burst(b)}
  try{localStorage.setItem('folio-list',JSON.stringify([...saved]))}catch{}
  paint();count();refresh?.()
 })
 function paint(){
  b.setAttribute('aria-pressed',saved.has(item.pic))
  b.title=saved.has(item.pic)?'Remove from my list':'Save to my list'
  b.setAttribute('aria-label',b.title)
 }
 paint()
 return b
}
function showList(){
 const box=document.createElement('article')
 box.id='collection'
 function draw(){
  box.innerHTML='<small>Saved on this device</small><h2>My list</h2>'
  if(!saved.size)box.innerHTML+='<p>Hover or hold a cover, then hit the bookmark to keep it here.</p>'
  for(const item of works.filter(i=>saved.has(i.pic))){
   const row=document.createElement('div')
   const go=document.createElement('button')
   go.innerHTML='<img alt="" src="'+thumb(item.pic)+'">'+(item.stage||item.title)
   go.onclick=()=>{
    dialog.close()
    const g=item.stage?2:item===couch||item.views?3:item.client?4:1
    switchGroup(g,groups[g].indexOf(item))
   }
   row.append(go,bookmark(item,draw));box.append(row)
  }
 }
 draw();openViewer(box)
}
const card=document.createElement('aside')
card.id='preview'
card.hidden=true
document.body.append(card)
let anchor,wait,leave,held,suppress,returning=false
let restoreVolume,quiet=false
function dismiss(){
 restoreVolume?.();restoreVolume=null
 clearTimeout(wait);clearTimeout(leave)
 card.getAnimations().forEach(a=>a.cancel())
 anchor?.removeAttribute('aria-expanded')
 anchor=null
 card.querySelector('video')?.pause()
 card.hidden=true
 card.replaceChildren()
}
window.dismissPreview=dismiss
function soon(){
 clearTimeout(wait)
 clearTimeout(leave)
 leave=setTimeout(()=>{
  if(!anchor||motionOff)return dismiss()
  const a=anchor.getBoundingClientRect(),r=card.getBoundingClientRect()
  const exit=card.animate([{transform:'none',opacity:1},{transform:'translate('+(a.x-r.x)+'px,'+(a.y-r.y)+'px) scale('+a.width/r.width+')',opacity:0}],{duration:165,easing:'ease-in',fill:'forwards'})
  exit.onfinish=dismiss
 },100)
}
function show(tile,silent=false){
 if(!tile?.isConnected||dialog.open)return
 clearTimeout(leave)
 if(anchor===tile)return
 dismiss()
 anchor=tile
 tile.setAttribute('aria-expanded','true')
 const i=Array.from(strip.children).indexOf(tile)
 const item=groups[group][i], name=item.stage||item.title
 card.setAttribute('aria-label',name+' preview')
 card.innerHTML='<button class="screen" aria-label="Select '+name+'"><img alt="" src="'+thumb(item.pic)+'"></button><div class="quick"></div><div class="caption"><small>'+(item.title===album?tracks.filter(t=>t.pic===item.pic).length+' tracks':item.meta)+'</small><strong>'+name+'</strong></div>'
 const screen=card.firstChild,bar=screen.nextSibling
 screen.dataset.format=item.format||''
 const select=()=>choose(i,group===2&&!audio.paused)
 screen.onclick=()=>activate(i)
 if(item.stage){
  screen.classList.add('sleeve')
  screen.insertAdjacentHTML('beforeend','<div class="groove"></div><div class="signal">'+tracks.find(t=>t.pic===item.pic).wave.map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>')
 }else if(item===couch){
  screen.insertAdjacentHTML('beforeend','<img class="wipe" alt="" src="media/reference.webp">')
 }else if(item.views){
  const still=screen.firstChild
  screen.classList.add('renderPeek')
  screen.onpointermove=e=>{
   const rect=screen.getBoundingClientRect()
   const f=Math.max(0,Math.min(.999,(e.clientX-rect.x)/rect.width))
   if(item.views.length>1)still.src='media/collection/thumb/'+item.views[Math.floor(item.views.length*f)][1]+'.webp'
   else if(!motionOff)still.style.objectPosition=(f*100)+'% 50%'
  }
 }else if(item.clip&&!motionPreference.matches){
  const v=document.createElement('video')
  v.playsInline=v.loop=true
  v.muted=silent||quiet||item.format==='banner'
  v.volume=.43
  v.src='media/'+item.clip+'.mp4'
  let start=0,end=0
  v.onloadedmetadata=()=>{
   start=Math.min(item===hall?19:item.start||0,Math.max(0,v.duration-7))
   end=Math.min(start+8,v.duration)
   if(start)v.currentTime=start
  }
  const sound=tool('sound','Preview sound',()=>{
    quiet=!v.muted
    v.muted=quiet
    v.play().catch(()=>{})
    mix()
  })
  function mix(){
    if(!v.isConnected)return
    sound.setAttribute('aria-pressed',String(!v.muted))
    sound.title=v.muted?'Enable preview sound':'Mute preview'
    if(v.muted){restoreVolume?.();restoreVolume=null}
    else if(!restoreVolume){
     const old=audio.volume
     audio.volume=old*.14
     restoreVolume=()=>audio.volume=old
    }
  }
  if(item.format!=='banner')bar.append(sound)
  v.onplaying=()=>{v.classList.add('ready');mix()}
  screen.append(v)
  const meter=document.createElement('span')
  meter.className='skim'
  screen.append(meter)
  v.ontimeupdate=()=>{
   if(!end||!v.isConnected||v.seeking)return
   if(v.currentTime>=end||v.currentTime<start-.1)v.currentTime=start
   meter.style.transform='scaleX('+Math.max(0,(v.currentTime-start)/(end-start))+')'
  }
  screen.onpointermove=e=>{
   if(e.pointerType!=='mouse'||!v.duration)return
   const rect=screen.getBoundingClientRect()
   if(end&&e.clientY>rect.bottom-38)v.currentTime=start+Math.max(0,Math.min(.999,(e.clientX-rect.x)/rect.width))*(end-start)
  }
  v.play().catch(()=>{if(v.isConnected){v.muted=true;mix();v.play().catch(()=>{})}})
 }
 const play=tool(item.stage?'sound':item===couch||item.views?'eye':'play',item.stage?'Play track':item===couch?'Compare photo':item.views?'View render':'Play '+name,()=>{
  choose(i,!!item.stage)
  if(item.clip)watch(item)
  if(item.views)explore(item)

 })
 bar.prepend(play)
 bar.append(bookmark(item),tool('more','Show project',select),tool('close','Dismiss preview',escapeCard))
 card.hidden=false
 const r=tile.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight
 const x=Math.max(9,Math.min(innerWidth-w-9,r.x+(r.width-w)/2))
 const y=Math.max(6,Math.min(innerHeight-h-6,r.top-h+3))
 card.style.left=x+'px'
 card.style.top=y+'px'
 card.style.transformOrigin='0 0'
 if(!motionOff)card.animate([{transform:'translate('+(r.x-x)+'px,'+(r.y-y)+'px) scale('+r.width/w+','+r.height/h+')',opacity:.25},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.16,1,.3,1)'})
}
function escapeCard(){
 const target=anchor
 dismiss()
 returning=true
 target?.focus({preventScroll:true})
 returning=false
}
function stay(){clearTimeout(leave);card.getAnimations().filter(a=>a.effect.getTiming().fill==='forwards').forEach(a=>a.cancel())}
card.onpointerenter=stay
card.onpointerleave=e=>{if(e.pointerType==='mouse'&&e.relatedTarget!==anchor)soon()}
let blockHover=0
dialog.addEventListener('close',()=>{
 blockHover=performance.now()+550
 dismiss()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)dismiss()})
strip.addEventListener("pointermove",e=>{if(e.movementX||e.movementY)blockHover=0})
strip.addEventListener('click',()=>blockHover=performance.now()+500,true)
strip.onpointerover=e=>{
 const b=e.target.closest('button')
 if(e.pointerType!=="mouse"||!b||b.contains(e.relatedTarget))return
 if(b===anchor){stay();return}
 dismiss()
 wait=setTimeout(()=>{if(performance.now()>=blockHover)show(b)},190)
}
strip.onpointerout=e=>{
 const b=e.target.closest('button')
 if(e.pointerType==='mouse'&&b&&!b.contains(e.relatedTarget)&&!card.contains(e.relatedTarget))soon()
}
strip.onfocusin=e=>{if(!returning&&performance.now()>=blockHover&&e.target.matches(':focus-visible'))show(e.target,true)}
document.addEventListener('focusin',e=>{if(anchor&&e.target!==anchor&&!card.contains(e.target))dismiss()})
document.addEventListener('pointerdown',e=>{
 suppress=null
 if(!card.contains(e.target))dismiss()
 const b=e.target.closest('#strip button')
 if(b&&e.pointerType==='touch')held=setTimeout(()=>{show(b);suppress=b},420)
},true)
for(const event of ['pointerup','pointercancel','pointermove'])document.addEventListener(event,e=>{if(e.pointerType==='touch')clearTimeout(held)})
strip.oncontextmenu=e=>e.preventDefault()
strip.addEventListener('click',e=>{if(suppress?.contains(e.target)){e.stopImmediatePropagation();suppress=null}},true)
strip.onscroll=()=>{clearTimeout(wait);if(anchor&&!anchor.matches(':focus-visible'))dismiss()}
window.addEventListener('resize',dismiss)
window.addEventListener('scroll',dismiss)
document.addEventListener('visibilitychange',dismiss)
toggle.addEventListener('click',dismiss)
motionPreference.addEventListener('change',dismiss)
let secret='',taps=0,timer
$('#brand').addEventListener('click',()=>{
 clearTimeout(timer)
 timer=setTimeout(()=>taps=0,1200)
 if(++taps===3){
  taps=0;burst($('#brand'),80)
  switchGroup(1,1)
  if(!motionOff)$('main').animate([{filter:'invert(1)',translate:'-3vw'},{filter:'hue-rotate(160deg)',translate:'4vw'},{filter:'none',translate:'0'}],{duration:500})
 }
})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return
 if(e.key==='Escape'&&anchor)escapeCard()
 if(e.key==='ArrowUp'&&e.target.closest('#strip button')){
  e.preventDefault();show(e.target,true);card.querySelector('.quick button').focus()
 }
 if(e.key==='?')$('#info').click()
 if(e.key.length===1)secret=(secret+e.key.toLowerCase()).slice(-4)
 if(secret==='void'){
  secret=''
  root.classList.toggle('void')
  burst($('#brand'),70)
  if(root.classList.contains('void'))switchGroup(4)
 }
})
})()
