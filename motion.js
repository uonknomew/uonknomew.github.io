const $ = s => document.querySelector(s)
function thumb(pic){
 return 'media/'+pic.replace('collection/','collection/thumb/')+'.webp'
}
const stutter=null,couch=null,album="",voidStages=[],music=[]
const channel = [
 ['Wduf4I4ZcaQ','Your Music Taste Is Objectively Wrong','Video essay · 2:34'],
 ['AaTNxyxXPhg','How Gaming Ruined My Life','Video essay · 5:32'],
 ['rtrBymCGBMI','RLCraft Hardcore Is Pure Chaos','Gaming edit · 5:53']
].map(([url,title,meta],i)=>({url,title,meta,clip:'yt-'+url,pic:'yt-'+url}))
channel[0].desc='Music is subjective. Unless we disagree.'
channel[1].desc='I used to cut together my best matches. This one’s about the hours between the highlights.'
channel[2].desc='One life. A very short list of good decisions.'
channel.unshift(
 {url:'fr_r7QmG8Eo',title:'STUTTER',meta:'Visualizer',clip:'yt-fr_r7QmG8Eo',pic:'yt-fr_r7QmG8Eo',desc:'The beat bends the image itself.'}
)
const clients=[
 ['swiss','Swiss Peak in motion','DESISTORE','The bag in motion for the DESISTORE holiday campaign.'],
 ['cranberry','Quokka Cranberry','DESISTORE','A pair of food flasks in the red holiday display.'],
 ['solstice','Christmas in the tropics','Inca Botanica','The Inca Botanica holiday campaign in motion.'],
 ['aguaje','Aguaje','Inca Botanica','I animated the leaves around the Aguaje range to frame the products without covering the labels.'],
 ['winter','Quokka','DESISTORE','I built a Christmas window display in Blender for a looping homepage banner featuring the Quokka food flask.'],
].filter(([key])=>isBanner(key)).map(([key,title,client,desc])=>({title,client,desc,pic:'work/'+key,clip:'work/'+key,format:'banner',meta:client+' · Motion design'}))
const films=[...clients,...channel]
const renders=[
 ['peak-hero','Swiss Peak','DESISTORE','I modeled this laptop bag in Blender, down to the seams and zipper teeth.',[['Studio','peak-hero'],['Front','peak-front'],['Back','peak-back'],['Detail','peak-detail']]],
].filter(([key])=>Object.values(publicWork).includes('media/collection/'+key)).map(([key,title,client,desc,views])=>({title,client,desc,views,pic:'collection/'+key,meta:client+' · Blender'}))
const commercial=[...renders,...clients]
const groups=[[...commercial,...channel],channel,[],renders,commercial]
function watch(item){
 if(item.url)location.assign('index.html?lang=en&film='+item.url)
 else playFilm()
}
function activate(i){
 const item=groups[group][i]
 choose(i,!!item.stage)
 if(item.clip)watch(item)
}
const nav = [...document.querySelectorAll('nav button')]
const audio = $('audio'), dialog = $('dialog'), strip = $('#strip')
const reduced=motionPreference
let group=0, pos=0, current, resumeMusic=false, stopRotation
function openViewer(node){
 window.dismissPreview?.()
 if(node.id==='theater'&&!audio.paused){resumeMusic=true;audio.pause()}
 $('#content').replaceChildren(node)
 dialog.showModal(); syncMotion()
}
$('#info').onclick=()=>openViewer($('#about').content.cloneNode(true))
function closeViewer(){dialog.close()}
$('#close').onclick=closeViewer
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
 document.body.className=item.stage?'music':item.clip?'video':'still'
 document.body.dataset.format=item.format||''
 $('#client').textContent=item.client||(item.stage?item.title===album?item.stage:item.meta:'')
 const src='media/'+item.pic+'.webp'
 $('#backdrop').style.backgroundImage='url('+src+')'
 stopRotation?.()
 stopRotation=null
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
   if(item.views){
     const key=Object.keys(publicWork).find(k=>publicWork[k]==='media/'+item.pic)
     const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
     stopRotation=rotateProduct($('#art'),(cs,en)=>en,icon)
     action('View project',()=>location.assign('index.html?lang=en&project='+key))
   }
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
     action(item.url?'Watch film':'▶  Play banner',()=>watch(item))
     action('Contact ↗',()=>$('#info').click())
   }
   if(!item.clip&&!item.views)action('Full render  ⤢',zoom)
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
   if(item.pic==="collection/peak-hero"){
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
 if(dialog.open||e.target.closest('input,.orbit,.turntable'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
}
let startX
$('main').ontouchstart=e=>{startX=e.target.closest('input,button,a,.orbit,.turntable')?null:e.touches[0].clientX}
$('main').ontouchend=e=>{
 if(startX==null)return
 const d=startX-e.changedTouches[0].clientX
 if(Math.abs(d)>55)step(d>0?1:-1)
}
initAlbum()
switchGroup(4)
