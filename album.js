// The stereo masters were measured in 1/30-second windows. Reading at media
// time keeps the artwork in sync after seeking, including from file://.
let song,levels,levelScript,frame,canvas,ctx,prevFrame=0
let inRotation=false
const bands=[0,0,0,0]
const palettes=[
 ['#ffb345','#f56941','#ffe8aa'],['#80cfff','#c8abed','#c2ecff'],
 ['#6cdece','#ec8748','#ffedaa'],['#fd6668','#9e5eec','#ffccd2'],
 ['#c5c963','#338c91','#efffc2'],['#799bbc','#5562a3','#daf1ff']
]
function receiveLevels(id,data){
 if(song?.id!==id)return
 levels=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
 renderTides(true)
}
function onAlbum(){
 return current?.stage && current.pic===song?.pic
}
function showStage(item,track,auto){
 // Browsing another sleeve in Selected should never replace the queue.
 if(!track&&!auto&&inRotation&&!onAlbum()&&group===0){
  document.body.classList.add('alternate')
  action('▶  Play '+item.stage,()=>choose(pos,true))
  return
 }
 const next=track||(onAlbum()?song:tracks.find(t=>t.pic===item.pic))
 if(next!==song)cue(next,auto||(!audio.paused&&group===2))
 else if(auto&&audio.paused)listen()
}
function cue(track,auto){
 song=track
 levels=null
 levelScript?.remove()
 levelScript=document.createElement('script')
 levelScript.src='media/album/'+song.id+'.js'
 document.head.append(levelScript)
 $('#track').textContent=song.name===current.title?'':song.name
 $('#bars').innerHTML=song.wave.map(h=>'<i style="height:'+h+'%"></i>').join('')
 $('#wave input').max=song.duration
 audio.src='media/album/'+song.id+'.m4a'
 $('#backSong').disabled=song===tracks[0]
 $('#nextSong').disabled=song===tracks.at(-1)
 updateMiniTrack()
 progress()
 playback()
 if(auto)listen()
}
function gotoSong(t,auto=true){
 if(!t)return
 const i=music.findIndex(m=>m.pic===t.pic)
 if(!onAlbum()||current===music[i]){
  cue(t,auto)
  if(onAlbum()&&document.body.classList.contains('alternate'))choose(pos)
 }
 else if(group===2)choose(i,auto,t)
 else switchGroup(2,i,t,auto)
}
function exitAlbum(){
 cancelAnimationFrame(frame)
 root.classList.remove('listening')
 $('#immerse span').textContent='Visuals'
}
function progress(){
 if(!song)return
 const t=audio.currentTime||0
 const f=t/song.duration
 const seek=$('#miniSeek')
 seek.value=t
 seek.style.setProperty('--pos',Math.min(100,f*100)+'%')
 seek.setAttribute('aria-valuetext',clockTime(t)+' of '+clockTime(song.duration))
 if(!onAlbum())return
 strip.children[pos]?.style.setProperty('--elapsed',f)
 $('#player time').textContent=t>0?'−'+clockTime(Math.ceil(Math.max(0,song.duration-t))):clockTime(song.duration)
 $('#wave input').value=t
 $('#wave input').setAttribute('aria-valuetext',clockTime(t)+' of '+clockTime(song.duration))
 Array.from($('#bars').children).forEach((bar,i)=>bar.classList.toggle('lit',i<f*112))
}
function playback(){
 if(!audio.paused)inRotation=true
 document.body.classList.toggle('playing',!!onAlbum()&&!audio.paused)
 $('#mini').hidden=!inRotation||!!onAlbum()
 $('#miniPlay path').setAttribute('d',audio.paused?'M7 4L20 12 7 20Z':'M6 4H10V20H6ZM14 4H18V20H14Z')
 $('#miniPlay').setAttribute('aria-label',audio.paused?'Play track':'Pause track')
 $('#play').textContent=audio.paused?'▶':'Ⅱ'
 $('#play').setAttribute('aria-label',audio.paused?'Play track':'Pause track')
 renderTides(true)
}
async function listen(){
 try{await audio.play()}catch(e){if(e.name!=='AbortError'&&song)$('#track').textContent='Unable to play '+song.name}
}
function showSongs(){
 const list=document.createElement('div')
 list.id='albumList'
 for(const stage of music){
  const heading=document.createElement('h3')
  heading.innerHTML='<img alt="" src="'+thumb(stage.pic)+'">'+stage.stage
  list.append(heading)
  const set=tracks.filter(t=>t.pic===stage.pic)
  for(const t of set){
   const b=document.createElement('button')
   const title=document.createElement('span')
   title.textContent=t.name
   if(set.filter(s=>s.name===t.name).length>1)title.textContent+=' ('+(set.indexOf(t)+1)+')'
   b.append(title)
   b.insertAdjacentHTML('beforeend','<time>'+clockTime(t.duration)+'</time>')
   b.dataset.id=t.id
   if(t===song)b.setAttribute('aria-current','true')
   b.onclick=()=>{dialog.close();gotoSong(t)}
   list.append(b)
  }
 }
 window.dismissPreview?.()
 dialog.classList.add('listing')
 $('#content').replaceChildren(list)
 dialog.showModal();syncMotion()
 list.querySelector('[aria-current]').scrollIntoView({block:'center'})
}
function updateMiniTrack(){
 $('#returnSong img').src=thumb(song.pic)
 $('#returnSong span').textContent=song.name
 $('#returnSong').title=song.name+' · Back to music'
 $('#miniSeek').max=song.duration
 $('#miniPrev').disabled=song===tracks[0]
 $('#miniNext').disabled=song===tracks.at(-1)
}
function initMini(){
 for(const [id,original] of [['miniPrev','backSong'],['miniNext','nextSong'],['miniQueue','songs']]){
  const button=$('#'+id)
  const source=$('#'+original)
  button.append(source.querySelector('svg').cloneNode(true))
  button.onclick=source.onclick
 }
 $('#miniPlay').onclick=$('#play').onclick
 $('#miniSeek').oninput=$('#wave input').oninput
 $('#returnSong').onclick=()=>switchGroup(2)
 $('#miniClose').onclick=()=>{
  inRotation=false
  audio.pause()
  audio.currentTime=0
  playback()
  if(current.stage)choose(pos)
 }
}
function initAlbum(){
 canvas=$('#tides');ctx=canvas.getContext('2d')
 $('#play').onclick=()=>audio.paused?listen():audio.pause()
 $('#nextSong').onclick=()=>gotoSong(tracks[tracks.indexOf(song)+1])
 $('#backSong').onclick=()=>gotoSong(tracks[tracks.indexOf(song)-1])
 $('#songs').onclick=showSongs
 $('#immerse').onclick=()=>{
  const mode=root.classList.toggle('listening')
  $('#immerse span').textContent=mode?'Back':'Visuals'
  if(mode&&audio.paused)listen()
  renderTides(true)
 }
 document.addEventListener('keydown',e=>{
  if(!song||dialog.open||(!inRotation&&!onAlbum()))return
  if(e.key==='Escape'&&root.classList.contains('listening'))$('#immerse').click()
  if(e.code==='Space'&&!e.target.closest('button,input,a')){e.preventDefault();$('#play').click()}
 })
 audio.onplay=audio.onpause=playback
 audio.ontimeupdate=progress
 audio.onseeked=()=>renderTides(true)
 $('#wave input').oninput=e=>{audio.currentTime=+e.target.value;progress()}
 initMini()
 audio.onended=()=>{
  const next=tracks[tracks.indexOf(song)+1]
  if(!next)return
  if(dialog.classList.contains('listing')){
   $('#albumList [aria-current]')?.removeAttribute('aria-current')
   $('#albumList [data-id="'+next.id+'"]')?.setAttribute('aria-current','true')
  }
  gotoSong(next)
 }
 window.addEventListener('resize',()=>renderTides(true))
 new MutationObserver(()=>renderTides(true)).observe(root,{attributes:true,attributeFilter:['class']})
}
function renderTides(reset=false){
 cancelAnimationFrame(frame)
 if(!onAlbum()||!ctx)return
 const moving=!audio.paused&&!root.classList.contains('paused')&&!document.hidden
 if(moving)frame=requestAnimationFrame(()=>renderTides())
 const now=performance.now()
 if(!reset&&now-prevFrame<26)return
 prevFrame=now
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,2,2700/w)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
 }
 const t=audio.currentTime||0
 const s=current.title===album?voidStages.indexOf(current):[3,1,0][releases.indexOf(current)]
 // Interpolate a triangular window around playback time. No frame-rate
 // dependence, no delay from an attack/release filter after a seek.
 const sample=t*30
 const at=Math.floor(sample)
 const last=levels?levels.length/4-1:0
 for(let i=0;i<4;i++){
  let total=0
  const width=i===0||i===3?8:12
  for(let offset=1-width;offset<=width;offset++){
   const index=Math.max(0,Math.min(last,at+offset))
   const weight=Math.max(0,width-Math.abs(at+offset-sample))
   total+=weight*(levels?.[index*4+i]||0)
  }
  bands[i]=total/(255*width*width)
 }
 const [bass,mid,high,amp]=bands
 const [gold,red,light]=palettes[s]
 const big=root.classList.contains('listening')
 const a=t*.145+s*2.7
 const {sin,cos,PI}=Math
 ctx.setTransform(d,0,0,d,0,0)
 ctx.clearRect(0,0,w,h)
 if(current.title===album||current.pic==="collection/unemployed")return haze(t,w,h,bass,amp,big)
 ctx.globalCompositeOperation='lighter'
 function glow(x,y,r,color,strength){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color+'00')
  ctx.globalAlpha=strength
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 glow(w*(.68+.17*sin(a)),h*.42,w*(.43+.23*bass),gold,.12+.32*amp)
 glow(w*(.2+.22*cos(a)),h*.73,w*(.45+.12*amp),red,.12+.25*mid)
 glow(w*.85,h*.08,w*.49,light,.04+.18*high)
 // Layered filaments trace the same changing contour from edge to edge.
 const center=big ? .425 : .49
 const swing=.107+.061*bass
 const yAt=(x,j)=>h*(center+swing*sin(5*x+a+j*.9)+(.09+.033*mid)*sin(9*x-a*1.6+j*2)+j*.16*cos(x*4+a*.45)+.018*high*sin(25*x+a*3+j))
 for(let i=0;i<64;i++){
  const j=(i-32)/32
  ctx.strokeStyle=i<22?red:i<46?gold:light
  ctx.globalAlpha=(.075+.19*amp)*(1-.68*Math.abs(j))
  ctx.lineWidth=i%10===0?2.3:.85
  ctx.beginPath()
  for(let m=0;m<=150;m++)ctx.lineTo(w*m/150,yAt(m/150,j))
  ctx.stroke()
 }
 ctx.fillStyle=light
 for(let i=0;i<260;i++){
  const x=(i*.618034+t*.006)%1
  const y=yAt(x,sin(i*42))+(sin(i*86.72+t*.23)*h*(.09+.38*(i%9)/9))
  const r=(.5+(i%5)*.24)*(.65+high)
  ctx.globalAlpha=.12+.52*high*(.5+.5*cos(i+t*.58))
  ctx.beginPath();ctx.arc(w*x,y,r,0,2*PI);ctx.fill()
 }
 if(big){
  const u=Math.min(h,w*1.25)
  ctx.save()
  ctx.translate(w*.5,h*.425)
  const radius=u*(.113+.028*bass)
  ctx.globalCompositeOperation='source-over'
  const hole=ctx.createRadialGradient(0,0,radius*.48,0,0,radius*2.7)
  hole.addColorStop(0,'#030207')
  hole.addColorStop(.21,'#060408fa')
  hole.addColorStop(.55,'#1b0b0c66')
  hole.addColorStop(1,'#13090b00')
  ctx.globalAlpha=1
  ctx.fillStyle=hole
  ctx.fillRect(-3*radius,-3*radius,6*radius,6*radius)
  ctx.globalCompositeOperation='lighter'
  ctx.rotate(a*.36)
  const stroke=ctx.createLinearGradient(-radius,-radius,radius,radius)
  stroke.addColorStop(0,red);stroke.addColorStop(.45,light);stroke.addColorStop(1,gold)
  ctx.strokeStyle=stroke
  for(let n=0;n<64;n++){
   const j=n/63
   const r=radius*(1+j*j*(1.15+.6*mid))
   ctx.lineWidth=.65+j*.9
   ctx.globalAlpha=(.07+.22*amp)*(1-j*.88)
   ctx.beginPath()
   for(let q=0;q<=168;q++){
    const angle=q*PI/84
    const lobe=sin(angle*(3+s)+j*7+a*2)*(.034+.053*mid)
    const ripple=sin(angle*12-j*6-a*3)*high*.019
    const size=r*(1+lobe+ripple+.054*cos(angle*2+j*9+a))
    ctx.lineTo(cos(angle)*size,sin(angle)*size)
   }
   ctx.closePath();ctx.stroke()
  }
  ctx.restore()
 }
 ctx.globalAlpha=1
}

// Let a painting emerge through two independently drifting banks of fog.
// Generate the noise once and blend it at playback time, including on seek.
let mist
const paintings=[]
function fogTexture(){
 const surface=document.createElement('canvas')
 surface.width=surface.height=768
 const c=surface.getContext('2d')
 let seed=303
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let n=5;n<768;n*=2){
  const grid=document.createElement('canvas')
  grid.width=grid.height=n
  const g=grid.getContext('2d'),im=g.createImageData(n,n)
  for(let i=0;i<im.data.length;i+=4){
   im.data.set([171,205,202,255*random()**3],i)
  }
  g.putImageData(im,0,0)
  c.globalAlpha=.74*(5/n)**.36
  c.drawImage(grid,0,0,768,768)
 }
 const feather=c.createLinearGradient(0,0,0,768)
 for(const [x,a] of [[0,0],[.24,1],[.72,1],[1,0]])feather.addColorStop(x,'rgba(0,0,0,'+a+')')
 c.globalCompositeOperation='destination-in'
 c.globalAlpha=1
 c.fillStyle=feather;c.fillRect(0,0,768,768)
 return surface
}
function haze(t,w,h,bass,amp,big){
 mist??=fogTexture()
 const stage=voidStages.indexOf(current)
 const cycle=stage<0?t*6/song.duration:stage
 const index=Math.min(5,Math.floor(cycle)),fade=stage<0?Math.max(0,(cycle-index-.68)/.32):0
 ctx.save()
 ctx.globalCompositeOperation='source-over'
 ctx.globalAlpha=1
 ctx.fillStyle='#071014'
 ctx.fillRect(0,0,w,h)
 for(const i of [index,(index+1)%6]){
  if(!paintings[i]){
   const img=paintings[i]=new Image()
   img.onload=()=>renderTides(true)
   img.src='media/'+voidStages[i].pic+'.webp'
  }
 }
 const {sin,cos}=Math
 function paint(i,opacity){
  const img=paintings[i]
  if(!img.naturalWidth)return
  const side=Math.max(w,h)*1.12
  ctx.globalAlpha=opacity
  ctx.drawImage(img,(w-side)*.5+w*.042*sin(.039*t),(h-side)*.54+h*.05*cos(.05*t),side,side)
 }
 paint(index,(big?.84:.58)*(1-fade*fade*(3-2*fade)))
 if(fade)paint((index+1)%6,fade*fade*(3-2*fade)*(big?.84:.58))
 ctx.globalCompositeOperation='screen'
 for(let i=0;i<3;i++){
  const y=h*(.26*i-.33+.08*sin(.09*t+i*3))
  ctx.globalAlpha=.29+.06*i+.08*amp
  ctx.drawImage(mist,(-.52+.46*sin(.037*t+i*2))*w,y,2*w,h*(.78+.16*i))
 }
 const rad=Math.max(h,w)*.74
 const glow=ctx.createRadialGradient(w*(.62+.17*sin(.07*t)),h*.46,0,w*.52,h*.5,rad)
 glow.addColorStop(0,'#a8c9bc');glow.addColorStop(.55,'#1c403c55');glow.addColorStop(1,'#0000')
 ctx.globalAlpha=.15+.12*bass
 ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
 ctx.restore()
}
