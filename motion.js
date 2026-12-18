const $ = s => document.querySelector(s)
function thumb(pic){
 return 'media/'+pic.replace('collection/','collection/thumb/')+'.webp'
}
const hall=null,stutter=null,couch=null,album="",voidStages=[],music=[]
const channel = [
 ['Wduf4I4ZcaQ','Your Music Taste Is Objectively Wrong','Video essay · 2:34'],
 ['AaTNxyxXPhg','How Gaming Ruined My Life','Video essay · 5:32'],
 ['rtrBymCGBMI','RLCraft Hardcore Is Pure Chaos','Gaming edit · 5:53']
].map(([url,title,meta],i)=>({url,title,meta,clip:'yt-'+url,pic:'yt-'+url}))
channel[0].desc='Music is subjective. Unless we disagree.'
channel[1].desc='I used to cut together my best matches. This one’s about the hours between the highlights.'
channel[2].desc='One life. A very short list of good decisions.'
const clients=[
 ['aguaje','Aguaje','Inca Botanica','I animated the leaves around the Aguaje range to frame the products without covering the labels.'],
 ['winter','Quokka','DESISTORE','I built a Christmas window display in Blender for a looping homepage banner featuring the Quokka food flask.'],
 ['cacao','Cacao Chips','Inca Botanica','A mobile banner for Cacao Chips. I layered the artwork like paper cutouts to give the scene depth on a narrow screen.']
].map(([key,title,client,desc])=>({title,client,desc,pic:'work/'+key,clip:'work/'+key,format:key==='cacao'?'portrait':'banner',meta:client+' · Motion design'}))
const films=[...clients,...channel]
const renders=[
 ['peak-hero','Swiss Peak','DESISTORE','I modeled this laptop bag down to the seams. Come closer for the weave of the fabric and the zipper teeth.',[['Studio','peak-hero'],['Front','peak-front'],['Back','peak-back'],['Detail','peak-detail']]],
 ['mikulas','Mikuláš','Inca Botanica','A Blender lighting study for a holiday banner. I set the products between fir branches and lit the shelf with a candle and hanging bulbs.',[['Scene','mikulas']]]
].map(([key,title,client,desc,views])=>({title,client,desc,views,pic:'collection/'+key,meta:client+' · Blender'}))
const commercial=[...clients,...renders]
const groups=[[...commercial,...channel],channel,[],renders,commercial]
function watch(item){
 if(item.url)window.open('https://www.youtube.com/watch?v='+item.url,'_blank','noopener')
 else playFilm()
}
function activate(i){
 const item=groups[group][i]
 choose(i,!!item.stage)
 if(item.clip)watch(item)
}
let viewerReady
function loadViewer(){
 return viewerReady??=new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  tag.onload=resolve
  tag.onerror=()=>{viewerReady=null;reject(new Error('Viewer unavailable'))}
  tag.src='viewer.js'
  document.head.append(tag)
 })
}
async function explore(item,host){
 const inline=$('#art .orbit')
 if(!host&&inline){
  inline.returnTo=$('#art')
  openViewer(inline)
  inline.querySelector('canvas')?.focus()
  return
 }
 const panel=document.createElement('div')
 panel.className='orbit'
 panel.setAttribute('role','group')
 panel.setAttribute('aria-label',item.title+' in 3D')
 const src='media/'+item.pic+'.webp'
 panel.innerHTML='<img alt=""><span role="status">Loading 3D…</span>'
 panel.firstChild.src=src;panel.firstChild.alt=item.title+' render'
 if(host)host.append(panel)
 else openViewer(panel)
 const key=item===hall?'hall':item===couch?'couch':item===renders[0]?'peak':'mikulas'
 try{
  await loadViewer()
  if(panel.isConnected)showObject(panel,key,item.title,src)
 }catch{panel.lastChild.textContent='3D unavailable · Still render'}
}
const nav = [...document.querySelectorAll('nav button')]
const audio = $('audio'), dialog = $('dialog'), strip = $('#strip')
const reduced=motionPreference
let group=0, pos=0, current, resumeMusic=false
function openViewer(node){
 window.dismissPreview?.()
 if(node.id==='theater'&&!audio.paused){resumeMusic=true;audio.pause()}
 $('#content').replaceChildren(node)
 dialog.showModal(); syncMotion()
}
$('#info').onclick=()=>openViewer($('#about').content.cloneNode(true))
function closeViewer(){
 if(!dialog.classList.contains('through'))return dialog.close()
 if(dialog.classList.contains('leaving'))return
 dialog.classList.add('leaving')
 $('#theater video')?.pause()
 setTimeout(()=>{if(dialog.classList.contains('leaving'))dialog.close()},260)
}
$('#close').onclick=closeViewer
dialog.oncancel=e=>{if(dialog.classList.contains('through')){e.preventDefault();closeViewer()}}
dialog.onclick=e=>{if(e.target===dialog)closeViewer()}
dialog.onclose=()=>{
 if(dialog.open)return
 const model=$('#content .orbit')
 if(model?.returnTo){model.returnTo.append(model);model.returnTo=null}
 else model?.dispose?.()
 endScreening()
 dialog.classList.remove('listing')
 $('#content').replaceChildren()
 syncMotion()
 if(resumeMusic){resumeMusic=false;listen()}
}
function zoom(){
 const image = new Image()
 image.src='media/'+current.pic+'.webp'
 image.alt=current.stage||current.title
 openViewer(image)
}
function action(text,fn){
 const el=document.createElement('button')
 el.textContent=text
 el.onclick=fn
 $('#actions').append(el)
}
function choose(index,auto=false,song){
 window.dismissPreview?.()
 const list=groups[group]
 pos=(index+list.length)%list.length
 current=list[pos]
 const item=current
 if(!item.stage)exitAlbum()
 document.body.className=item.stage?'music':item===hall?'hall':item.clip?'video':'still'
 document.body.dataset.format=item.format||''
 $('#client').textContent=item.client||(item.stage?item.title===album?item.stage:item.meta:'')
 const src='media/'+item.pic+'.webp'
 $('#backdrop').style.backgroundImage='url('+src+')'
 $('#art .orbit')?.dispose?.()
 $('#art').replaceChildren()
 document.body.dataset.work=item.pic
 $('h1').textContent=item.title
 $('#intro').textContent=item.desc||''
 $('#actions').replaceChildren()
 $('#player').hidden=!item.stage
 if(item.stage){
   $('#art').innerHTML='<div class="disc"><div></div></div><button aria-label="View cover artwork"><img alt=""></button>'
   $('#art img').src=src
   $('#art button').onclick=zoom
   $('.disc div').style.backgroundImage='url('+src+')'
   showStage(item,song,auto)
 }else{
   if(item.views)explore(item,$('#art'))
   if(item===couch){
     $('#art').innerHTML='<div id="compare"><img src="media/couch.webp" alt="Blender render"><img id="photo" src="media/reference.webp" alt="Reference photo with both faces blurred"><div id="divider"></div><input type="range" min="0" max="100" value="50" aria-label="Reveal original photo"><small>Photo</small><small>Blender</small></div>'
     $('#compare input').oninput=e=>{
       const value=e.target.value
       e.target.setAttribute('value',value)
       $('#compare').style.setProperty('--split',value+'%')
       $('#actions button').textContent=value==='100'?'Show render':'Show photo'
     }
   }
   if(item===couch)action('Show photo',()=>{const r=$('#compare input'); r.value=r.value==='100'?0:100;r.dispatchEvent(new Event('input'));$('#actions button').textContent=r.value==='100'?'Show render':'Show photo'})
   if(item.clip){
     action(item.url?'Watch on YouTube ↗':'▶  Play banner',()=>watch(item))
     action('Contact ↗',()=>$('#info').click())
   }
   if(item.views||item===hall||item===couch)action(item===hall?'Listening Room in 3D':item.views?'Expand 3D view':'Explore in 3D',()=>explore(item))
   if(item===hall){
     const room=$('#actions button:nth-child(3)')
     room.title=room.textContent
     room.setAttribute('aria-label',room.title)
     room.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2L22 7V17L12 22L2 17V7Z M2 7L12 12L22 7 M12 12V22 M7 4.5L17 9.5"/></svg><span>Listening Room in </span>3D'
     const jump=$('#actions button:nth-child(2)')
     jump.title='Jump cut'
     jump.setAttribute('aria-label',jump.title)
     jump.lastChild.replaceWith(Object.assign(document.createElement('span'),{textContent:jump.title}))
   }
   if(!item.clip)action('Full render  ⤢',zoom)
 }
 if($('#actions').children.length>1){
   const more=document.createElement('button')
   more.id='moreActions'
   more.setAttribute('aria-label','More project actions')
   more.setAttribute('aria-expanded','false')
   more.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.2M12 12h.2M19 12h.2" style="stroke-width:3.3"/></svg>'
   const options=document.createElement('div')
   options.id='projectOptions'
   options.hidden=true
   more.setAttribute('aria-controls',options.id)
   const actions=$('#actions')
   for(const button of [...actions.children].slice(1))options.append(button)
   actions.append(more,options)
   more.onclick=()=>{
     options.hidden=!options.hidden
     more.setAttribute('aria-expanded',String(!options.hidden))
   }
   options.onclick=()=>{if(!options.hidden)more.click()}
 }
 for(const [i,el] of [...strip.children].entries())el.setAttribute('aria-pressed',i===pos)
 const active=strip.children[pos]
 active.style.removeProperty('--elapsed')
 strip.scrollTo({left:active.offsetLeft+active.offsetWidth/2-strip.clientWidth/2,behavior:reduced.matches?'instant':'smooth'})
 playback()
 progress()
 projectMotion(item,group,strip)
 if(!motionOff){
  $('#copy').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})
  $('#backdrop').animate([{opacity:.4},{opacity:1}],{duration:500})
 }
}
function switchGroup(g,start,track,auto=false){
 if(start==null)start=g===2&&inRotation?music.findIndex(m=>m.pic===song.pic):0
 group=g
 document.body.dataset.collection=["selected","video","music","blender","clients"][g]
 strip.scrollLeft=0
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',[4,1,0,3][i]===group))
 $('#workFilter').hidden=true
 $('#workFilter').textContent=group===4?'Back to videos':'View client work'
 strip.replaceChildren()
 groups[g].forEach((item,i)=>{
   const b=document.createElement('button')
   b.setAttribute("aria-label",item.stage||item.title)
   if(item.stage)b.classList.add("coverTile")
   const im=new Image()
   im.src=thumb(item.pic)
   if(item.stage)b.style.setProperty('--sleeve','url("'+im.src+'")')
   if(item===renders[0]){
    b.classList.add('peakCard')
    b.insertAdjacentHTML('beforeend','<span aria-hidden="true">Swiss<br>Peak</span>')
   }
   im.alt=''
   b.append(im)
   b.onclick=()=>activate(i)
   strip.append(b)
 })
 choose(start,auto,track)
}
function step(n){choose(pos+n,group===2&&!audio.paused)}
$('#workFilter').onclick=()=>switchGroup(group===4?1:4)
$('#brand').onclick=()=>switchGroup(4)
nav.forEach((b,i)=>b.onclick=()=>switchGroup([4,1,0,3][i]))
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
document.onkeydown=e=>{
 if(dialog.open||e.target.closest('input,.orbit'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
}
let startX
$('main').ontouchstart=e=>{startX=e.target.closest('input,button,a,.orbit')?null:e.touches[0].clientX}
$('main').ontouchend=e=>{
 if(startX==null)return
 const d=startX-e.changedTouches[0].clientX
 if(Math.abs(d)>55)step(d>0?1:-1)
}
initAlbum()
switchGroup(4)
