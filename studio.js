const $=q=>document.querySelector(q), url=new URL(location.href)
const explicit=url.searchParams.get('lang')
let pref
try{pref=localStorage.getItem('folio-language')}catch{}
const cs=/^(cs|cz|sk)/i.test(explicit||pref||navigator.language)
const t=(a,b)=>cs?a:b
document.documentElement.lang=t('cs','en')
if(explicit&&parent===window)try{localStorage.setItem('folio-language',cs?'cs':'en')}catch{}
url.searchParams.set('lang',t('en','cs'))
$('#language').href=url.href
$('#language').textContent=t('EN','CZ')
$('#language').ariaLabel=t('English','Česky')
$('#workLink').textContent=t('Projekty','Work')
$('#bannerLink').textContent=t('Bannery','Banners')
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
const arrow=icon('M4 12h16m-7-7 7 7-7 7')
const play=icon('M7 4v16l13-8Z')
const pause=icon('M8 5v14M16 5v14')
$('.direct small').textContent=t('E-mail','Email')
$('#textOnly').textContent=t('Pouze SMS, prosím nevolejte','Text only, no calls please')
const projects=[
 ['aguaje','Aguaje','Inca Botanica',t('Animovaný banner','Product animation'),t('Pro mobilní verzi jsem změnil rozložení produktů i listů, aby zůstal čitelný celý nadpis.','I rearranged the products and foliage for the portrait layout to keep the headline legible on a phone.')],
 ['peak','Swiss Peak','DESISTORE',t('Modelování produktů','Product modelling'),t('V Blenderu jsem vymodeloval tašku na notebook až po švy a zuby zipu. V detailu je vidět i struktura látky.','I modelled this laptop bag in Blender down to the seams and zipper teeth. Look closely and you can see the weave of the fabric.')],
 ['winter','Quokka','DESISTORE',t('3D animace','3D animation'),t('Pro vánoční výlohu e-shopu DESISTORE jsem v Blenderu vytvořil pětisekundovou smyčku s termonádobou Quokka.','I built a holiday window display in Blender around the Quokka food flask, then animated it as a five-second loop for DESISTORE.')],
 ['aqua','Aquas','Sacred Gallery',t('Webová grafika','Campaign design'),t('Do koruny stromu jsem zasadil šest vůní. Pro mobil jsem větve i lahvičky přeskládal, aby se vedle nich vešel nadpis i tlačítko.','I arranged six fragrances among the branches, then reworked the composition for mobile to make room for the headline and the shop link.')],
 ['solstice',t('Vánoce v rytmu přírody','Christmas in the tropics'),'Inca Botanica',t('Vánoční kampaň','Holiday campaign'),t('Vánoční scénu jsem postavil kolem zlatého měsíce. Na telefonu jsem přesunul produkty pod text a nechal světlušky poletovat mezi listy.','I lit the display around a golden crescent moon. For the phone layout, I moved the products below the headline and framed them with foliage.')]
].filter(([key])=>Object.hasOwn(publicWork,key))
const hasPortrait=key=>['aguaje','solstice','aqua'].includes(key)
const modal=$('dialog'),content=$('#content')
const mobile=matchMedia('(max-width:700px)')
const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData
const label=(el,v)=>{el.title=v;el.setAttribute('aria-label',v)}
function sync(){document.dispatchEvent(new Event('viewerchange'))}
$('#close').innerHTML=icon('M5 5l14 14M19 5 5 19')
label($('#close'),t('Zavřít','Close'))
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{
 const r=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
}
let dispose
function clearDisplay(){
 dispose?.()
 dispose=null
 $('#content video')?.pause()
 $('.display')?.replaceChildren()
}
modal.onclose=()=>{
 if(['project','film','short'].some(key=>url.searchParams.has(key))){
  const clean=new URL(location.href)
  for(const key of ['project','view','film','short']){clean.searchParams.delete(key);url.searchParams.delete(key)}
  try{history.replaceState(null,'',clean)}catch{}
  $('#language').href=url.href
 }
 clearDisplay()
 content.replaceChildren()
 sync()
}
function gallery(title,choices,initial,draw){
 $('#projectTitle').textContent=title
 content.innerHTML='<div class="display"></div><div class="options" role="group"></div><p></p>'
 const display=$('.display'),options=$('.options'),note=$('#content p')
 options.setAttribute('aria-label',t('Zobrazení','Views'))
 function show(value){
  clearDisplay()
  display.className='display'
  display.scrollTo(0,0)
  note.replaceChildren()
  for(const button of options.children)button.setAttribute('aria-pressed',button.value===value)
  draw(value,display,note)
  if(display.dataset.view && !quiet){
   display.getAnimations().forEach(a=>a.cancel())
   display.animate([
    {opacity:.25,filter:'blur(5px)',transform:'translateY(12px) scale(.99)'},
    {opacity:1,filter:'blur(0px)',transform:'none'}
   ],{duration:380,easing:'cubic-bezier(.16,.76,.19,1)'})
  }
  display.dataset.view=value
 }
 for(const [value,text] of choices){
  const button=document.createElement('button')
  button.textContent=text
  button.value=value
  button.onclick=()=>{if(button.getAttribute('aria-pressed')!=='true')show(value)}
  options.append(button)
 }
 options.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  const to=e.key==='ArrowRight'?e.target.nextElementSibling:e.target.previousElementSibling
  if(!to)return
  e.preventDefault()
  to.focus()
  to.click()
 })
 modal.showModal()
 modal.scrollTop=0
 sync()
 show(choices.some(([key])=>key===initial)?initial:choices[0][0])
}
function still(display,path,alt){
 const img=new Image()
 img.src=path+'.webp'
 img.alt=alt
 img.tabIndex=0
 img.setAttribute('role','button')
 label(img,alt+' · '+t('Změnit přiblížení','Toggle zoom'))
 img.onclick=()=>{img.setAttribute('aria-pressed',display.classList.toggle('zoom'))}
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
 display.append(img)
}
function animation(display,path,preview){
 display.innerHTML='<video playsinline controls controlslist="nodownload" muted loop poster="'+path+'.webp" src="'+path+'.mp4"></video>'
 const v=display.firstChild
 v.muted=true
 if(preview?.poster.endsWith(path+'.webp')&&preview.currentTime>0)v.currentTime=preview.currentTime
 if(!quiet||display.classList.contains('theater'))v.play().catch(()=>{})
}
const sizes=[['desktop',t('Počítač','Desktop')],['mobile',t('Mobil','Mobile')]]
const views={
 peak:[['spin','360°'],['hero','Studio'],['swiss',t('Kampaň','Campaign')],['front',t('Zepředu','Front')],['back',t('Zezadu','Back')],['detail','Detail']],
 winter:[['winter','Evergreen'],['cranberry','Cranberry'],['stream','Stream'],['snowlight',t('Snowlight · studie','Snowlight · Studio version')]],
 aqua:[...sizes,...['Blanca','Chichita','Pachamama','Purifica','Rosita','Viva'].map(name=>[name.toLowerCase(),name])]
}
function openProject([key,title,client,type,desc],view){
 const preview=document.querySelector('[data-key="'+key+'"] video')
 let angle=Number(document.querySelector('.spinHero')?.getAttribute('aria-valuenow'))||0
 const initial=view||(hasPortrait(key)&&mobile.matches?'mobile':null)
 gallery(title+' · '+client,views[key]||sizes,initial,(value,display,note)=>{
  note.textContent=desc
  if(value==='spin'){
   const stop=rotateProduct(display,t,icon,{frame:angle})
   dispose=()=>{
    angle=Number(display.querySelector('.surface').getAttribute('aria-valuenow'))
    stop()
   }
  }else if(value==='stream'){
   display.innerHTML='<div class="streamStage"><ds-gift lang="cs"></ds-gift></div>'
   note.textContent=t('Interaktivní vánoční banner pro termohrnek Stream. Pohybem kurzoru rozhýbete jednotlivé vrstvy.','I built this interactive holiday banner for the Stream tumbler. Move the pointer across the scene to shift the layers.')
  }else if(isBanner(value)){
   animation(display,publicWork[value],preview)
   if(value==='swiss')note.textContent=t('Taška Swiss Peak v pohybu na vánoční úvodní stránce DESISTORE.','The Swiss Peak bag in motion on DESISTORE’s holiday homepage.')
   if(value==='cranberry')note.textContent=t('Pro červenou variantu jsem scénu přestavěl pro dvě termonádoby.','For the cranberry version, I rebuilt the scene around a pair of flasks.')
   if(value==='snowlight')note.textContent=t('Studiová varianta kampaně se studeným světlem a padajícím sněhem.','An alternate studio cut with cool light and falling snow.')
  }else if(key==='peak'){
   still(display,'media/collection/peak-'+value,title+' · '+views.peak.find(([id])=>id===value)[1])
  }else if(key==='aqua'){
   const hero=value==='desktop'||value==='mobile'
   const name=views.aqua.find(([id])=>id===value)[1]
   still(display,hero?publicWork.aqua+(value==='mobile'?'-mobile':''):'media/aqua/'+value,'Aquas · '+name)
   if(!hero)note.textContent=t('Aqua '+name+' v produktové galerii Sacred Gallery.','Aqua '+name+' in the Sacred Gallery product gallery.')
  }else animation(display,publicWork[key]+(value==='mobile'?'-mobile':''),preview)
  if(note.textContent===desc)note.textContent=''
 })
 const overview=document.createElement('div')
 overview.className='overview'
 const brief={
  peak:t('Ukázat střih, materiál a detaily tašky Swiss Peak i bez návštěvy prodejny.','Show the shape and fabric of a Swiss Peak laptop bag to someone shopping online.'),
  aqua:t('Představit šest vůní Sacred Gallery na společném banneru pro počítač i mobil.','Introduce six fragrances on one banner for the Sacred Gallery store, on desktop and mobile.'),
  winter:t('Představit termonádobu Quokka jako vánoční dárek na e-shopu DESISTORE.','Give the Quokka food flask a place in DESISTORE’s holiday gift selection.'),
  solstice:t('Propojit vánoční kolekci Inca Botanica s tropickým původem výrobků.','Connect Inca Botanica’s holiday gifts with the tropical origins of its products.'),
  aguaje:t('Ukázat různé podoby aguaje v jediném animovaném banneru i na úzkém displeji.','Show the Aguaje range together in one animated banner, even on a narrow phone screen.')
 }
 for(const [heading,body] of [[t('Zadání','The brief'),brief[key]],[t('Moje řešení','My approach'),desc]]){
  const block=document.createElement('div')
  const h=document.createElement('h3'),p=document.createElement('p')
  h.textContent=heading;p.textContent=body;block.append(h,p);overview.append(block)
 }
 if(key==='winter'||key==='peak'){
  const demo=document.createElement('a')
  demo.className='demoLink'
  demo.href='desistore/'+(key==='peak'?'?item=1921':'?tip=2610')
  demo.innerHTML=t('Vyzkoušet můj návrh obchodu DESISTORE','Explore my DESISTORE shop concept')+arrow
  overview.lastChild.append(demo)
 }
 if(key==='peak'){
  const free=document.createElement('a')
  free.className='demoLink'
  free.href='alpha/?lang='+t('cs','en')+'#swiss-peak'
  free.innerHTML=t('Otočit tašku všemi směry ve 3D','Rotate the bag freely in 3D')+arrow
  overview.firstChild.append(free)
  content.append(overview)
 }
 else content.prepend(overview,$('.options'))
 const enquire=document.createElement('button')
 enquire.className='caseLink link'
 enquire.innerHTML=t('Mám zájem o podobný projekt','Start a similar project')+arrow
 enquire.onclick=()=>{
  modal.close()
  const suggested={peak:'model',aqua:'campaign',winter:'animation',aguaje:'animation',solstice:'campaign'}[key]
  const service=document.querySelector('[data-service="'+suggested+'"]')
  if(service.getAttribute('aria-pressed')!=='true')service.click()
  service.focus({preventScroll:true})
  $('#contact').scrollIntoView()
 }
 content.append(enquire)
}

const films=[
 ['fr_r7QmG8Eo','STUTTER','1:30',t('Hudební vizualizace','Music visualizer')],
 ['Wduf4I4ZcaQ','Your Music Taste Is Objectively Wrong','2:34',t('Videoesej','Video essay')],
 ['AaTNxyxXPhg','How Gaming Ruined My Life','5:32',t('Videoesej','Video essay')],
 ['rtrBymCGBMI','RLCraft Hardcore Is Pure Chaos','5:53',t('Herní sestřih','Gaming edit')]
]
function openFilm([id,title]){
 const local=location.protocol==="file:"||location.hostname==="127.0.0.1"||location.hostname==="localhost"
 const choices=[['clip',t('Ukázka','Preview')]]
 if(!local)choices.unshift(['full',t('Celé video','Full video')])
 gallery(title,choices,null,(v,display,note)=>{
  display.classList.add('theater')
  if(v==='full'){
   const frame=document.createElement('iframe')
   frame.title=title
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
   frame.allowFullscreen=true
   frame.referrerPolicy='strict-origin-when-cross-origin'
   frame.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&rel=0&autoplay=1'
   display.append(frame)
  }else animation(display,'media/yt-'+id)
  note.innerHTML='<a class="link" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">'+t('Přehrát na YouTube','Watch on YouTube')+' ↗</a>'
 })
}
// Preview only after a deliberate hover. Never mix a preview with an open player.
let activePreview
function connectPreview(target,path,managed=false){
 const player=target.querySelector('video')
 player.muted=true
 let timer
 function stop(){
  clearTimeout(timer)
  player.pause()
  player.classList.remove('running')
  if(activePreview===stop)activePreview=null
 }
 function start(){
  if(quiet||modal.open||document.hidden||document.documentElement.dataset.playback==='click')return
  activePreview?.()
  activePreview=stop
  timer=setTimeout(()=>{
   if(!player.src)player.src=path+'.mp4'
   player.play().catch(()=>{if(activePreview===stop)stop()})
  },managed?80:150)
 }
 player.onplaying=()=>{if(!player.paused)player.classList.add('running')}
 if(managed)return {start,stop}
 target.onmouseenter=target.onfocus=start
 target.onmouseleave=target.onblur=stop
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)activePreview?.()})
document.addEventListener('viewerchange',()=>{if(modal.open)activePreview?.()})
for(const film of films){
 const [id,title,time,type]=film
 const a=document.createElement('a')
 a.href='?lang='+t('cs','en')+'&film='+id
 a.innerHTML='<div class="media videoTile"><img loading="lazy" src="media/yt-'+id+'.webp" alt=""><video muted playsinline loop preload="none"></video><span class="round">'+play+'</span></div><h3>'+title+'</h3><small>'+type+' · '+time+'</small>'
 connectPreview(a,'media/yt-'+id)
 a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  a.onmouseleave()
  openFilm(film)
 }
 $('.videos').append(a)
}
const shorts=[
 ['lemon','DESISTORE',t('Citronová matcha','Lemon matcha'),t('Recept končí ochutnávkou v kanceláři.','An iced matcha recipe turns into an office taste test.')],
 ['langos','Hitrádio',t('Pokuta za langoš','The food stall fine'),t('Rozhovor ze studia jsem zkrátil a zvýraznil pointu titulky.','I cut down the studio conversation and timed the captions to the punchline.')],
 ['hojicha','DESISTORE','Hojicha',t('Devět sekund od balení čaje po první doušek.','From the tea pouch to the first sip in nine seconds.')],
 ['adele','Hitrádio',t('Adele slaví narozeniny','Adele’s birthday'),t('Pro narozeninový medailonek jsem propojil záběry z koncertů s rozhovory.','I intercut live performances and interviews for a birthday profile.')],
 ['soup','DESISTORE',t('Polévka s sebou','Soup to go'),t('Animované rty doprovázejí termonádobu z kuchyně až do parku.','A pair of animated lips follows the flask from the kitchen to a park bench.')],
 ['banana','DESISTORE',t('Banánová matcha','Banana matcha'),t('Přípravu nápoje jsem poskládal z detailů od pánve po šlehač.','I cut between close-ups of the pan, the glass and the whisk to tell the recipe.')]
]
function brandReel(entries,included) {
 const row=$('.shortGrid')
 const available=shorts.filter(([id])=>included(id))
 const clips=available.map(([id,client,title,desc])=>({
  id,client,title,desc,poster:'media/shorts/'+id+'.webp',preview:'media/shorts/'+id,
  movie:'alpha/media/'+id+'.mp4?v=full2'
 }))
 for(const x of entries){
  const media=x.media[0]
  clips.push({id:x.id,client:x.client,title:t(...x.title),desc:t(...x.note),concept:x.study,
   poster:'alpha/media/'+x.id+'.webp',preview:'alpha/media/'+x.id,movie:media.movie})
 }
 const order=['soup','langos','jungle','sale','adele','smile','des05','des06']
 clips.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
 const cards=[]
 let selected
 function openClip(key){
  const choices=clips.map(c=>[c.id,c.title])
  gallery(t('Videa pro značky','Brand videos'),choices,key,(id,display,note)=>{
   const clip=clips.find(c=>c.id===id)
   $('#projectTitle').textContent=clip.title
   const v=document.createElement('video')
   v.controls=v.playsInline=v.loop=true
   v.muted=['jungle','des05','des06'].includes(id)
   v.poster=clip.poster
   v.src=clip.movie
   label(v,clip.client+' · '+clip.title)
   display.classList.add('verticalCut')
   display.style.setProperty('--poster','url("'+clip.poster+'")')
   display.classList.toggle('squareCut',!!clip.concept)
   display.append(v)
   v.play().catch(()=>{if(v.error)note.textContent=t('Video nelze přehrát.','Video unavailable.')})
   note.textContent=clip.client+' · '+clip.desc
   // Keep the selected title reachable even on the narrowest screens.
   requestAnimationFrame(()=>{
    const tabs=$('.options')
    const tab=tabs?.querySelector('[aria-pressed=true]')
    if(tab)tabs.scrollLeft=tab.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-tab.offsetWidth)/2
   })
  })
 }
 const tools=document.createElement('div')
 tools.className='reelTools'
 const controls=[]
 for(const dir of [-1,1]){
  const btn=document.createElement('button')
  btn.innerHTML=icon(dir<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')
  label(btn,dir<0?t('Předchozí videa','Previous videos'):t('Další videa','More videos'))
  btn.onclick=()=>{
   if(cards.length<2)return
   const step=cards[1].offsetLeft-cards[0].offsetLeft
   row.scrollBy({left:dir*step*Math.max(1,Math.round((row.clientWidth+4)/step)),behavior:quiet?'instant':'smooth'})
  }
  tools.append(btn)
  controls.push(btn)
 }
 row.before(tools)
 const visible=new Set()
 const observer=new IntersectionObserver(changes=>{
  for(const entry of changes){
   if(entry.intersectionRatio>.55)visible.add(entry.target)
   else visible.delete(entry.target)
  }
  refresh()
 },{threshold:[0,.55,.95]})
 function refresh(){
  const next=!document.hidden&&!modal.open&&cards.find(c=>visible.has(c)&&(c.matches(':hover,:focus-visible')))||null
  const candidate=!document.hidden&&!modal.open?(next||cards.find(c=>visible.has(c))):null
  if(candidate===selected)return
  selected?.preview.stop()
  selected=candidate
  selected?.preview.start()
 }
 function measure(){
  controls[0].disabled=row.scrollLeft<2
  controls[1].disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-2
  tools.hidden=row.scrollWidth<=row.clientWidth+2
 }
 for(const clip of clips){
  const button=document.createElement('button')
  button.dataset.short=clip.id
  button.innerHTML='<span class="shortFrame"><img width="900" height="1600" loading="lazy" alt=""><video muted playsinline loop preload="none"></video><span class="round">'+play+'</span></span><small></small><strong></strong>'
  const frame=button.firstChild,image=frame.firstChild
  image.src=clip.poster
  if(clip.concept){
   frame.classList.add('study')
   frame.style.setProperty('--poster','url("'+clip.poster+'")')
  }
  button.querySelector('small').textContent=clip.client+(clip.concept?t(' · koncept',' · concept'):'')
  button.lastChild.textContent=clip.title
  label(button,t('Přehrát','Play')+' · '+clip.client+' · '+clip.title)
  button.preview=connectPreview(button,clip.preview,true)
  button.onclick=()=>openClip(clip.id)
  button.onfocus=button.onmouseenter=refresh
  button.onblur=button.onmouseleave=()=>requestAnimationFrame(refresh)
  image.onerror=()=>{
   image.onerror=null
   const player=frame.querySelector('video')
   if(!player.src){player.preload='auto';player.src=clip.movie+'#t=0.1'}
   player.addEventListener('loadeddata',()=>{player.style.opacity=1},{once:true})
  }
  cards.push(button)
  row.append(button)
  observer.observe(button)
 }
 row.addEventListener('scroll',measure,{passive:true})
 new ResizeObserver(measure).observe(row)
 for(const event of ['visibilitychange','viewerchange'])document.addEventListener(event,refresh)
 return openClip
}


// Matcha gameplay, in seconds from the beginning of each capture.
function createMatchaPlayer(mods,select){
 const moments={
  combat:[[0,t('První protivník','First target')],[3.1,t('Druhý protivník','Second target')]],
  'belt-slots':[[0,t('Lucerna','Lantern')],[2.35,t('Kompas','Compass')],[3.75,t('Dalekohled','Spyglass')],[5.15,t('Štít','Shield')]],
  inventory:[[0,t('Recept · R','Recipe · R')],[3.45,t('Využití · U','Uses · U')]],
  mining:[[0,t('Levá ruka','Offhand')],[3.25,t('Další ruda','Next block')],[5.15,t('Sběr','Collect')]],
  farming:[[0,t('Sázení','Planting')],[3.5,t('Zrychlený růst','Fast growth')],[6.9,t('Srovnání','Compare')]],
  mobs:[[0,t('Útok','Ambush')],[1.55,t('Skok','Leap')],[3.4,t('Obrana','Block')]],
  graves:[[0,t('Hrob','Grave')],[2.2,t('Vyzvednutí','Recover')],[4.75,t('Výbava','Gear')]],
  travel:[[0,t('Výbava','Upgrades')],[2,t('Nalodění','Board')],[4,t('Plavba','Sail')]],
  'test-tools':[[0,t('Půlnoc','Midnight')],[3.75,t('Ráno','Morning')]]
 }
 const host=$('.gameStage'), player=$('#gamePlayer'), screen=$('.gameScreen'), playBtn=$('#gamePlay')
 const video=screen.querySelector('video'), steps=$('.gameSteps'), status=$('.gameStatus')
 const pop=document.createElement('dialog')
 pop.id='gameDialog'
 pop.setAttribute('aria-labelledby','gameHeading')
 pop.innerHTML='<div class="gameTop"><h2 id="gameHeading"></h2><button type="button" class="backMod"></button><button type="button" class="nextMod"></button><button type="button" class="exitGame" autofocus></button></div><p id="gameDescription"></p>'
 const close=pop.querySelector('.exitGame'), back=pop.querySelector('.backMod'), next=pop.querySelector('.nextMod')
 close.innerHTML=icon('M6 6l12 12M18 6 6 18')
 label(close,t('Zavřít','Close'))
 back.innerHTML=icon('m15 5-7 7 7 7')
 next.innerHTML=icon('m9 5 7 7-7 7')
 label(back,t('Předchozí mod','Previous mod'))
 label(next,t('Další mod','Next mod'))
 const replay=icon('M4 10a8.3 8.3 0 1 1 .8 6M4 4v6h6')
 const expand=icon('M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6')
 const shrink=icon('M4 10h6V4m4 0v6h6M4 14h6v6m4 0v-6h6')
 function sizeButton(){
  const title=mods[chosen][1]
  label(screen,(pop.open?t('Zmenšit','Collapse'):t('Zvětšit','Expand'))+' · '+title)
  $('.gameSize').innerHTML=pop.open?shrink:expand
  player.setAttribute('aria-labelledby',pop.open?'gameHeading':'modLink')
 }
 let chosen=-1, chapters, base, visible=false, wanted=false, failed=false
 let pending=null, frame=0, attempt=0, timer
 const onscreen=()=>!document.hidden&&!modal.open&&(visible||pop.open)
 function progress(){
  const time=pending??video.currentTime
  chapters.forEach(([start],i)=>{
   const end=chapters[i+1]?.[0]??(video.duration||Infinity)
   const btn=steps.children[i]
   btn.style.setProperty('--played',Math.max(0,Math.min(1,(time-start)/(end-start))))
   const selected=String(time>=start&&(time<end||i===chapters.length-1))
   if(btn.getAttribute('aria-pressed')!==selected)btn.setAttribute('aria-pressed',selected)
  })
 }
 function measure(){
  cancelAnimationFrame(frame)
  progress()
  if(!video.paused&&onscreen())frame=requestAnimationFrame(measure)
 }
 function controls(){
  const done=video.ended&&!wanted
  playBtn.innerHTML=failed||done?replay:wanted?pause:play
  label(playBtn,failed?t('Zkusit znovu','Retry'):done?t('Přehrát znovu','Replay'):wanted?t('Pozastavit','Pause'):t('Přehrát ukázku','Play gameplay'))
 }
 function loading(busy){
  clearTimeout(timer)
  player.setAttribute('aria-busy',String(busy))
  status.hidden=true
  if(busy)timer=setTimeout(()=>{
   status.textContent=t('Načítám video…','Loading video…')
   status.hidden=false
  },500)
 }
 function error(){
  if(!video.error)return
  wanted=false
  failed=true
  loading(false)
  status.textContent=t('Video nelze načíst. Zkuste to znovu.','Couldn’t load the clip. Try again.')
  status.hidden=false
  controls()
 }
 function seek(){
  if(pending!==null&&video.readyState>=1){
   video.currentTime=pending
   pending=null
  }
  progress()
 }
 function sync(){
  const ticket=++attempt
  if(!onscreen()){
   video.pause()
   return
  }
  if(!video.hasAttribute('poster'))video.poster=base+'.webp'
  if(!wanted||failed){
   video.pause()
   if(!failed)loading(false)
   return
  }
  if(!video.hasAttribute('src')){
   loading(true)
   const small=mobile.matches||navigator.connection?.saveData
   const revision=['farming','travel'].includes(player.dataset.mod)?'?v=2':''
   video.src=base+(small?'-small':'')+'.mp4'+revision
  }
  seek()
  video.play().catch(e=>{
   if(ticket!==attempt||e.name==='AbortError')return
   if(video.error)return error()
   wanted=false
   loading(false)
   controls()
  })
 }
 function clearVideo(){
  ++attempt
  video.pause()
  video.removeAttribute('poster')
  if(video.hasAttribute('src')){
   video.removeAttribute('src')
   video.load()
  }
  failed=false
  loading(false)
 }
 function startAt(time){
  if(failed)clearVideo()
  pending=time
  wanted=true
  progress()
  controls()
  sync()
 }
 video.muted=true
 video.onloadedmetadata=seek
 video.onplaying=()=>{loading(false);measure()}
 video.onwaiting=()=>{if(wanted&&!failed)loading(true)}
 video.ontimeupdate=progress
 video.onpause=()=>{if(video.paused)cancelAnimationFrame(frame)}
 video.onended=()=>{
  if(!video.ended)return
  wanted=false
  loading(false)
  progress()
  controls()
 }
 video.onerror=error
 playBtn.onclick=()=>{
  if(failed||video.ended)return startAt(0)
  wanted=!wanted
  controls()
  sync()
 }
 function change(delta){select((chosen+mods.length+delta)%mods.length)}
 back.onclick=()=>change(-1)
 next.onclick=()=>change(1)
 close.onclick=()=>pop.close()
 screen.onclick=()=>{
  if(pop.open)return pop.close()
  document.body.append(pop)
  pop.querySelector('p').before(player)
  pop.showModal()
  sizeButton()
  // Expanding an unwatched poster or a finished clip starts the action.
  // Keep the frame if the visitor intentionally paused to inspect it.
  if(video.ended||!video.hasAttribute('src'))startAt(0)
  requestAnimationFrame(sync)
 }
 pop.onclose=()=>{
  host.append(player)
  pop.remove()
  sizeButton()
  screen.focus({preventScroll:true})
  requestAnimationFrame(sync)
 }
 pop.onclick=e=>{
  const r=pop.getBoundingClientRect()
  if(e.target===pop&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))pop.close()
 }
 pop.onkeydown=e=>{
  if(e.key==='Escape')e.stopPropagation()
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.25
  sync()
 },{threshold:[0,.25]}).observe(host)
 document.addEventListener('visibilitychange',sync)
 document.addEventListener('viewerchange',sync)
 return function loadMod(index){
  if(index===chosen)return startAt(0)
  const initial=chosen===-1
  clearVideo()
  chosen=index
  const [id,title,note]=mods[index]
  base='assets/mods/clips/'+id
  chapters=moments[id]
  pending=null
  wanted=!initial||(!quiet&&document.documentElement.dataset.playback!=='click')
  player.dataset.mod=id
  pop.querySelector('h2').textContent='Matcha '+title
  pop.querySelector('p').textContent=note
  steps.replaceChildren()
  chapters.forEach(([time,caption])=>{
   const b=document.createElement('button')
   b.type='button'
   b.textContent=caption
   b.onclick=()=>startAt(time)
   steps.append(b)
  })
  sizeButton()
  progress()
  controls()
  sync()
 }
}

;(()=>{
const query=new URLSearchParams(location.search)
const state={
 "primary": "open",
 "opening": "winter",
 "theme": "product",
 "accent": "ink",
 "type": "sans",
 "edge": "soft",
 "layout": "wide",
 "order": "social",
 "playback": "auto",
 "reveal": "rise",
 "touch": true,
 "grow": true,
 "pin": true,
 "role": true,
 "credit": true,
 "notes": true,
 "words": "hello",
 "included": ["peak", "winter", "aqua", "solstice", "langos", "adele", "soup", "Wduf4I4ZcaQ", "AaTNxyxXPhg", "rtrBymCGBMI", "aguaje", "jungle", "sale", "smile", "des06", "des05", "mac"]
}
const chosen=new Set(state.included)
const enabled=id=>!chosen||chosen.has(id)

const extra=collection.filter(x=>chosen?.has(x.id))
const applications=['mac','lucid','mix']
const hasApps=applications.some(enabled),hasMods=enabled('matcha')
$('#apps').hidden=!hasApps
$('#matcha').hidden=!hasMods
$('.mac').hidden=!enabled('mac')
$('#toolsLink').hidden=!hasMods&&!hasApps
$('#toolsLink').href=hasMods?'#matcha':'#apps'
function inspectWork(x){
 const labels=x.media.map((m,i)=>[String(i),(i+1)+' · '+m.w+' × '+m.h])
 gallery(t(...x.title),labels,'0',(value,box,note)=>{
  const m=x.media[+value]
  const el=document.createElement(m.movie?'video':'img')
  box.classList.add('proof')
  if(m.h>m.w*2.7)box.classList.add('scrollProof')
  if(m.movie){
   el.controls=true;el.playsInline=true;el.poster=m.img;el.src=m.movie
  }else{el.src=m.img;el.alt=t(...x.title)}
  box.append(el)
  note.textContent=t(...x.note)
  $('.options').hidden=labels.length===1
 })
}
const reels=extra.filter(x=>['edit','motion'].includes(x.group))
const archive=document.createElement('div')
archive.id='archive'
archive.className='wrap'
$('#clientList').before(archive)
for(const [kind,name] of [['design',t('Kampaně a web','Campaigns & web')],['archive',t('Politická videa','Political video edits')]]){
 const entries=extra.filter(x=>x.group===kind)
 if(!entries.length)continue
 const block=document.createElement('section'),heading=document.createElement('h2'),grid=document.createElement('div')
 heading.textContent=name
 grid.className='caseGrid '+kind
 for(const x of entries){
  const m=x.media[0],button=document.createElement('button')
  button.className=m.w>m.h*1.35?'wideCase':''
  button.innerHTML='<span class="casePicture"><img loading="lazy" alt="" src="'+m.img+'"><b>'+(m.movie?'▶':'＋')+'</b></span><small>'+x.client+(x.study?t(' · koncept',' · concept'):'')+'</small><strong>'+t(...x.title)+'</strong>'
  if(m.w/m.h>2.3){
   const frame=button.firstChild,other=x.media.find(v=>v.h>v.w)
   if(other){
    frame.classList.add('duo')
    const alt=document.createElement('img');alt.src=other.img;alt.alt='';alt.loading='lazy'
    frame.append(alt)
   }else frame.classList.add('panorama')
  }
  button.onclick=()=>inspectWork(x)
  grid.append(button)
 }
 block.append(heading,grid);archive.append(block)
}
archive.hidden=!archive.childElementCount

const root=document.documentElement
const included=key=>state.included.includes(key)
for(const [key,value] of Object.entries(state))if(key!=='included')root.dataset[key]=value
$('.job').textContent=state.role?t('Animace, 3D a střih videa','Animation, 3D & video editing'):''
const ask={contact:t('Kontakt','Contact'),hello:t('Napište mi','Say hello'),brief:t('Začít projekt','Start a project')}[state.words]
$('#contactLink').textContent=ask
$('#alphaLink').href='alpha/?lang='+t('cs','en')
$('#contact h2').textContent=ask+'.'
$('#shortTitle').textContent=t('Videa pro značky','Brand videos')
$('#videoTitle').textContent=t('Vlastní filmy','Personal films')
const showShort=brandReel(reels,included)
const showSocial=reels.length>0||shorts.some(s=>included(s[0])),showFilms=films.some(f=>included(f[0]))
$('#social').hidden=!showSocial
$('#video').hidden=!showFilms
$('#videoLink').hidden=!showSocial&&!showFilms
$('#videoLink').href=showSocial&&(!showFilms||state.order==='social')?'#social':'#video'
if(state.order==='video')$('#social').before($('#video'))
for(const el of document.querySelectorAll('[data-short]'))el.hidden=!included(el.dataset.short)
for(const [i,a] of [...document.querySelectorAll('.videos a')].entries()){
 a.hidden=!included(films[i][0])
}
const lead=state.opening,list=projects.filter(([key])=>included(key)).sort((a,b)=>Number(b[0]===lead)-Number(a[0]===lead))
/* The introduction links into the same selected work as the navigation. */
const header=$('header'),intro=$('#intro')
const introObserver=new IntersectionObserver(([entry])=>{
 header.classList.toggle('atIntro',entry.isIntersecting)
},{rootMargin:'-'+(header.offsetHeight+1)+'px 0px 0px'})
introObserver.observe(intro)
/* The top bar takes the colour of the section behind it. */
function followSections(){
 const line=Math.round(header.offsetHeight/2),under=new Set()
 toneObserver?.disconnect()
 toneObserver=new IntersectionObserver(entries=>{
  for(const e of entries)e.isIntersecting?under.add(e.target):under.delete(e.target)
  const tone=[...under].pop()?.dataset
  header.dataset.tone=tone?.tone||tone?.key||''
 },{rootMargin:'-'+line+'px 0px -'+Math.max(0,innerHeight-line-1)+'px 0px'})
 for(const el of document.querySelectorAll('.show[data-key],[data-tone]:not(header)'))toneObserver.observe(el)
}
let toneObserver
addEventListener('resize',followSections)
document.addEventListener('DOMContentLoaded',followSections)
$('#toolsLink').textContent=t('Mody a aplikace','Mods & apps')
$('#heroWork span').textContent=t('Moje práce','See my work')
const hasWork=list.length||extra.length
const workTarget=list.length?'work':extra.length?'archive':null
$('#work').hidden=!list.length
$('#workLink').hidden=!hasWork
$('#workLink').href='#'+(workTarget||'contact')
if(!hasMods||!hasApps)$('#toolsLink').textContent=hasApps?t('Aplikace','Apps'):t('Mody','Mods')
const clipSection=showSocial?'social':showFilms?'video':null
const jump=(id,text)=>id?'<a href="#'+id+'">'+text+'</a>':text
const first=workTarget||clipSection||(hasMods?'matcha':hasApps?'apps':'contact')
$('#bio').innerHTML=t(
 'Od dvanácti '+jump(clipSection,'stříhám videa')+'.<br>Dnes taky '+jump(workTarget,'animuji produkty ve 3D')+' a píšu '+jump(hasApps?'apps':null,'aplikace')+'.',
 'I’ve been '+jump(clipSection,'editing videos')+' since I was twelve.<br>Now I also '+jump(workTarget,'animate products in 3D')+' and build '+jump(hasApps?'apps':null,'apps')+'.'
)
const enter3D = t('Vstoupit do 3D','Explore in 3D')
$('#hero3D').href = $('#alphaLink').href
$('#hero3D span').textContent = enter3D
label($('#alphaLink'),enter3D)
$('#process').setAttribute('aria-label',t('Co dělám','What I do'))
const skills = [
 {
  key:'aguaje', title:t('Animace','Motion design'), name:'Aguaje', project:'aguaje',
  text:t('Pro Inca Botanica jsem rozhýbal listy i kolibříka. Na mobilu jsem celou scénu poskládal znovu.',
         'I animated the leaves and hummingbird for Inca Botanica, then rebuilt the scene for a phone screen.'),
  art:'media/work/aguaje', movie:true, pos:'33%',
  links:[['Inca Botanica','https://incabotanica.com/']]
 },
 {
  key:'peak', title:t('3D modelování','3D modelling'), name:'Swiss Peak', project:'peak',
  text:t('Tašku pro DESISTORE jsem v Blenderu vymodeloval až po jednotlivé stehy. Otočte si ji a přibližte zip.',
         'I modelled this bag for DESISTORE in Blender, down to the stitches. Turn it around and zoom in on the zip.'),
  art:'media/collection/peak-hero',
  links:[[enter3D,$('#alphaLink').href+'#swiss-peak'],['DESISTORE','https://www.desistore.cz/#ds-vyloha']]
 },
 {
  key:'soup', title:t('Střih videa','Video editing'), name:t('Polévka s sebou','Soup to go'),
  text:t('V tomhle videu pro DESISTORE provázejí animované rty termonádobu z kuchyně až do parku.',
         'For DESISTORE I cut a trip from kitchen to park, with a pair of animated lips following the flask.'),
  art:'media/shorts/soup', movie:true, short:true,
  links:[[t('Videa pro značky','Brand videos'),'#social'],[t('Vlastní filmy','My films'),'#video']]
 },
 {
  key:'mac', title:t('Aplikace','Apps'), name:'Mac Tweaks',
  text:t('Když jsem na Macu zkopíroval něco nového, přišel jsem o předchozí text. Tak jsem si napsal vlastní historii schránky.',
         'Every time I copied something on my Mac, I lost the last thing I’d copied. So I built a clipboard history.'),
  art:'assets/mac-tweaks',
  links:[[t('Moje nástroje','My tools'),'#apps'],[t('Napište mi','Get in touch'),'#contact']]
 }
].filter(skill=>included(skill.key))
const stage = $('.skillStage'), menu = $('.skills')
let selected, visible = false, autoMedia = !quiet
function playSample(){
 const video=stage.querySelector('video')
 if(!video)return
 if(visible && autoMedia && !modal.open && !document.hidden){
  if(!video.src)video.src=video.dataset.src
  video.play().catch(()=>{})
 }else video.pause()
}
function chooseSkill(skill){
 if(selected===skill){
  const open=skill.panel.hidden
  skill.panel.hidden=!open
  skill.button.setAttribute('aria-expanded', String(open))
  return
 }
 selected=skill
 for(const s of skills){
  const show=s===skill
  s.button.setAttribute('aria-expanded',String(show))
  s.panel.hidden=!show
 }
 const media=document.createElement('a')
 media.className='skillArt '+skill.key
 const project=list.find(([id])=>id===skill.project)
 media.href=project?'?lang='+t('cs','en')+'&project='+skill.key:skill.short?'?lang='+t('cs','en')+'&short=soup':'#apps'
 if(project||skill.short)media.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
  e.preventDefault()
  if(project)openProject(project)
  else showShort('soup')
 }
 const art=document.createElement(skill.movie?'video':'img')
 if(skill.movie){
  art.muted=art.defaultMuted=art.loop=art.playsInline=true
  art.preload='none'
  art.poster=skill.art+'.webp'
  art.dataset.src=skill.art+'.mp4'
 }else{art.src=skill.art+'.webp';art.alt=''}
 if(skill.pos)art.style.objectPosition=skill.pos+' center'
 const caption=document.createElement('span')
 caption.innerHTML=skill.name+icon('M4 12h16m-7-7 7 7-7 7')
 media.append(art,caption)
 stage.querySelector('video')?.pause()
 stage.replaceChildren(media)
 if(skill.movie){
  const toggle=document.createElement('button')
  toggle.className='sampleToggle'
  const draw=()=>{
   toggle.innerHTML=art.paused?play:pause
   label(toggle,art.paused?t('Přehrát ukázku','Play preview'):t('Pozastavit ukázku','Pause preview'))
  }
  toggle.onclick=()=>{autoMedia=art.paused;playSample()}
  art.onplay=art.onpause=draw
  draw()
  stage.append(toggle)
 }
 playSample()
}
for(const skill of skills){
 const article=document.createElement('article')
 const head=document.createElement('h2')
 const b=skill.button=document.createElement('button')
 b.innerHTML=skill.title+icon('M5 12h14M12 5v14')
 const panel=skill.panel=document.createElement('div')
 panel.id='about-'+skill.key
 b.setAttribute('aria-controls',panel.id)
 b.onclick=()=>chooseSkill(skill)
 const text=document.createElement('p')
 text.textContent=skill.text
 const links=document.createElement('div')
 links.className='proofLinks'
 for(const [title,href] of skill.links){
  const link=document.createElement('a')
  link.href=href
  link.textContent=title
  if(href.startsWith('https:')){link.target='_blank';link.rel='noopener'}
  link.insertAdjacentHTML('beforeend',icon(href[0]==='#'?'M12 3v17m-7-7 7 7 7-7':href.startsWith('https:')?'M5 19 19 5M6 5h13v13':'M4 12h16m-7-7 7 7-7 7'))
  links.append(link)
 }
 panel.append(text,links)
 head.append(b)
 article.append(head,panel)
 menu.append(article)
}
$('#heroWork').href=skills.length?'#process':'#'+first
if(skills.length){
 chooseSkill(skills[0])
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible)$('#process').classList.add('present')
  playSample()
 },{threshold:.12}).observe(stage)
 document.addEventListener('visibilitychange',playSample)
 document.addEventListener('viewerchange',playSample)
}else $('#process').hidden=true

const sections=$('#sections'),menuButton=$('#sectionsButton')
const destinations=[
 [workTarget,$('#workLink').textContent],
 ['banners',t('Bannery','Banners')],
 [showSocial&&'social',$('#shortTitle').textContent],
 [showFilms&&'video',$('#videoTitle').textContent],
 [hasMods&&'matcha',t('Mody do Minecraftu','Minecraft mods')],
 [hasApps&&'apps',t('Aplikace a nástroje','Apps & tools')]
]
for(const [id,title] of destinations){
 if(!id)continue
 const link=document.createElement('a')
 link.href='#'+id
 link.innerHTML=title+arrow
 sections.append(link)
}
const alpha=document.createElement('a')
alpha.href=$('#alphaLink').href
alpha.innerHTML=enter3D+arrow
sections.append(alpha)
function setMenu(open){
 sections.hidden=!open
 menuButton.setAttribute('aria-expanded',String(open))
 menuButton.setAttribute('aria-label',open?t('Zavřít menu','Close menu'):t('Menu','Menu'))
}
menuButton.onclick=()=>setMenu(sections.hidden)
document.addEventListener('click',e=>{
 if(!sections.hidden&&!menuButton.contains(e.target))setMenu(false)
})
document.addEventListener('focusin',e=>{
 if(!sections.hidden&&!sections.contains(e.target)&&e.target!==menuButton)setMenu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sections.hidden){
  e.preventDefault()
  e.stopPropagation()
  setMenu(false)
  menuButton.focus()
 }
})
mobile.addEventListener('change',()=>setMenu(false))
addEventListener('scroll',()=>{if(!sections.hidden)setMenu(false)},{passive:true})
addEventListener('hashchange',()=>{
 url.hash=location.hash
 $('#language').href=url.href
})
const out=icon('M5 19 19 5M6 5h13v13')
const profiles=$('.profiles')
profiles.role='group'
profiles.setAttribute('aria-label',t('Moje profily','My profiles'))
$('.outro').append(profiles.cloneNode(true))
const topLink=document.createElement('a')
topLink.href='#top'
topLink.innerHTML=t('Nahoru','Back to top')+icon('M12 21V3M5 10l7-7 7 7')
$('.outro').append(topLink)
const channel=profiles.querySelector('a').cloneNode(false)
channel.innerHTML=t('Můj YouTube','My YouTube channel')+out
channel.className='channel'
channel.removeAttribute('aria-label')
$('#videoTitle').after(channel)
if(showSocial&&showFilms){
 const more=document.createElement('a')
 more.href='#video'
 more.className='moreFilms'
 more.innerHTML=t('Vlastní filmy','Personal films')+icon(state.order==='video'?'M12 21V3M5 10l7-7 7 7':'M12 3v18m-7-7 7 7 7-7')
 $('#shortTitle').after(more)
}
if(state.touch&&!quiet){
 const emblem=$('.emblem')
 intro.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return
  const dx=e.clientX/innerWidth-.5,dy=(e.clientY-intro.getBoundingClientRect().top)/intro.offsetHeight-.5
  emblem.style.transform='perspective(850px) rotateY('+dx*29+'deg) rotateX('+dy*-24+'deg) rotate('+dx*7+'deg)'
 })
 intro.addEventListener('pointerleave',()=>emblem.style.transform='')
 const pictures={matcha:'assets/glade.webp',apps:'assets/mac-tweaks.webp'}
 const leadPoster={winter:'work/winter',peak:'peak-spin/s/00',aqua:'aqua/pachamama',aguaje:'work/aguaje-mobile',solstice:'work/solstice-mobile'}
 pictures.work='media/'+leadPoster[list[0]?.[0]||lead]+'.webp';pictures.archive=extra[0]?.media[0].img
 if(showSocial)pictures.social=$('.shortGrid img').getAttribute('src')
 if(showFilms)pictures.video='media/yt-'+films.find(f=>included(f[0]))[0]+'.webp'
 const sample=new Image()
 sample.alt=''
 sample.className='sample'
 emblem.append(sample)
 let current
 for(const a of document.querySelectorAll('#bio a')){
  const id=a.hash.slice(1)
  const show=()=>{
   if(!matchMedia('(hover:hover) and (min-width:701px)').matches)return
   current=a
   sample.src=pictures[id]
   sample.decode().then(()=>{
    if(current===a)emblem.dataset.preview=id
   }).catch(()=>{})
  }
  const hide=()=>{if(current===a){current=null;delete emblem.dataset.preview}}
  a.onmouseenter=a.onfocus=show
  a.onmouseleave=a.onblur=a.onclick=hide
 }
}

/* Published Fabric alpha. Only link to modules in this public release. */
$('#modText').textContent=t('Devět samostatných modů pro Minecraft Java. Vyberte mod a zjistěte, co jsem přidal a proč.','Nine standalone mods for Minecraft Java. Pick a mod to see what I added and why.')
$('#slots').setAttribute('aria-label',t('Mody pro Minecraft','Minecraft mods'))
$('#releases').innerHTML=t('Vyzkoušet první verzi','Try the early version')+out
$('#modSource').innerHTML=t('Jak jsem hru upravil','How I changed the game')+out
const modules=[
 ['combat','Combat',t("Přidal jsem útok levou rukou, aby druhá zbraň nebyla jen na okrasu. V ukázce střídám železný meč vlevo s diamantovým vpravo.","I added offhand attacks so a second weapon actually changes how you fight. Here I switch from an iron sword in my left hand to a diamond sword in my right.")],
 ['belt-slots','Belt Slots',t("Dal jsem lucerně, kompasu a dalekohledu vlastní místa na opasku, aby mi pomůcky na cestu nezabíraly lištu. Vlastní kapsu má i štít.","I gave the lantern, compass and spyglass belt slots so travel gear wouldn’t crowd the hotbar. The shield gets its own pocket too.")],
 ['inventory','Inventory',t("Přidal jsem recepty přímo do inventáře, abych kvůli každému předmětu nemusel odcházet ze hry na wiki. R ukáže, jak předmět vyrobit, U zase co z něj můžu vyrobit.","I put recipes in the inventory so looking one up doesn’t mean leaving the game for a wiki. R shows how to make an item; U shows what you can make with it.")],
 ['mining','Mining',t("Chtěl jsem používat oba krumpáče bez přehazování nástrojů. Pravým tlačítkem těžím krumpáčem v levé ruce a druhý mi zůstane v pravé.","I wanted to use both pickaxes without swapping tools. Right-click mines with the pickaxe in my left hand while the other stays in my main hand.")],
 ['farming','Farming',t("Chtěl jsem pěstovat vyšší cukrovou třtinu, aniž bych změnil i tu divokou. Výš dorůstá jen zasazená třtina; v ukázce jsem růst zrychlil.","I wanted to grow taller sugar cane without making wild cane taller too. Only planted cane grows higher; I sped up growth for the demo.")],
 ['mobs','Mobs',t("Chtěl jsem, aby souboj se skupinou nebyl jen řada stejných útoků. Zatímco mi malá zombie skočí do obličeje, ostatní se přibližují ze stran.","I wanted a group fight to feel different from fighting the same enemy five times. A baby zombie leaps at me while the others close in from the sides.")],
 ['graves','Graves',t("Přidal jsem pojistku pro hroby z Vanilla Tweaks, které uvíznou v terénu. Tady si vezmu výbavu zpět z hrobu v kamenném půlbloku, aniž bych ho rozbil.","I added a way to recover Vanilla Tweaks graves that end up inside terrain. Here I get my gear back from a grave in a stone slab without breaking it.")],
 ['travel','Travel',t("Chtěl jsem si loď vybavit i na delší cestu, ne jen na přejezd přes řeku. Přidal jsem plachtu pro rychlejší plavbu a hák na lucernu, abych viděl na vodu i v noci.","I wanted a boat I could outfit for a longer trip, not just cross a river in. I added a sail for speed and a lantern hook to light the water at night.")],
 ['test-tools','Test Tools',t("Při testování jsem nechtěl pořád opakovat stejné příkazy. Přidal jsem nabídku, ze které přepnu mezi půlnocí a ránem a můžu zkusit stejnou situaci znovu.","I built a test menu to stop typing the same commands between runs. I can switch between midnight and morning and try the same situation again.")]
]
const slots=$('#slots')
const previewMod=createMatchaPlayer(modules,selectMod)
function selectMod(i){
 const [id,title,note]=modules[i]
 for(const b of slots.children)b.setAttribute('aria-pressed',String(b===slots.children[i]))
 $('#modLink').href='https://github.com/uonknomew/matcha-fabric/tree/main/matcha-'+id
 $('#modLink').innerHTML=title+out
 const changed=$('#modNote').textContent
 $('#modNote').textContent=note
 if(changed && changed!==note && !quiet && state.reveal!=='still') enterSection($('.modDetail'),0,10)
 previewMod(i)
}
function chooseFromSlots(i){
 selectMod(i)
 // When the selector is still visible below the film, reveal just the clipped part.
 const stage=$('.gameStage').getBoundingClientRect()
 const top=$('header').getBoundingClientRect().bottom+8
 const bottom=window.innerHeight-8
 const dy=stage.top<top?stage.top-top:Math.min(stage.top-top,Math.max(0,stage.bottom-bottom))
 if(Math.abs(dy)>1)window.scrollBy({top:dy,behavior:quiet?'instant':'smooth'})
}
modules.forEach(([id,title],i)=>{
 const btn=document.createElement('button')
 btn.type='button'
 label(btn,title)
 btn.innerHTML='<img loading="lazy" decoding="async" src="assets/mods/'+id+'.webp?v=custom1" width="160" height="160" alt="">'
 btn.setAttribute('aria-controls','gamePlayer')
 btn.onclick=()=>chooseFromSlots(i)
 btn.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  const n=modules.length
  const next=e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowRight'?1:-1)+n)%n
  slots.children[next].focus({preventScroll:true})
  chooseFromSlots(next)
 }
 slots.append(btn)
})
selectMod(0)
$('#appsTitle').textContent=t('Aplikace a nástroje','Apps & tools')
$('#macText').textContent=t('Chtěl jsem zavírat okna pod kurzorem a mít po ruce historii schránky. Obě funkce jsem dal do jedné aplikace v řádku nabídek macOS.','I wanted to close the window under my pointer and bring back something I copied a few minutes ago. I put both shortcuts in one Mac menu bar app.')
$('#macLink').innerHTML=t('Více o Mac Tweaks','Explore Mac Tweaks')+out
const tools=[
 ['Relay for Lucid',t('Do motivu Lucid pro Spotify jsem vedle obalu alba přidal frontu skladeb a ovládání přehrávače.','I adapted the Lucid theme for Spotify to keep the queue and playback controls beside the album art.'),'https://github.com/uonknomew/relay-for-lucid','M3 4h18v16H3zM14 4v16m3-12h1m-1 4h1m-1 4h1M7 9v6l4-3z'],
 ['Relay Mix',t('Rozšíření pro Spotify, které ztiší poslední takt skladby před přechodem na další.','A Spotify extension that eases down the volume over the last bar of a track before the next one starts.'),'https://github.com/uonknomew/relay-mix','M2 10v4m4-8v12m4-16v20m4-16v12m4-10v8m4-6v4'],
]
for(const [title,desc,href,path] of tools){
 const item=document.createElement('a')
 item.href=href
 item.target='_blank'
 item.rel='noopener'
 item.innerHTML=icon(path)+'<h3>'+title+'</h3><p>'+desc+'</p>'+out
 $('.appList').append(item)
}

;[...$('.appList').children].forEach((a,i)=>a.hidden=!enabled(applications[i+1]))
$('#clientList').hidden=true
const deck=$('#work'),rail=['row','cycle'].includes(state.layout)&&list.length>1
deck.classList.toggle('rail',rail)
const scrub=state.layout==='scrub'&&!quiet
const copy={
 aqua:t('Webová grafika pro Sacred Gallery','Botanical artwork for Sacred Gallery'),
 peak:t('3D modelování pro DESISTORE','Product modelling for DESISTORE'),
 aguaje:t('Animace pro Inca Botanica','Product animation for Inca Botanica'),
 winter:t('3D animace pro DESISTORE','3D animation for DESISTORE'),
 solstice:t('Vánoční kampaň Inca Botanica','A holiday campaign for Inca Botanica')
}
const hasMotion=!quiet&&state.reveal!=='still'
// Reveal each group once, leaving a focused control immediately readable.
function enterSection(node,delay=0,distance=22){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||node.matches(':focus-within'))return
 node.animate([
  {opacity:.18,translate:'0px '+distance+'px',filter:'blur(3px)'},
  {opacity:1,translate:'0px 0px',filter:'blur(0px)'}
 ],{duration:distance===22?540:300,delay,fill:'backwards',easing:'cubic-bezier(.16,.76,.19,1)'})
}
if(hasMotion){
 const enter=new IntersectionObserver(entries=>{
  let step=0
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   enter.unobserve(entry.target)
   enterSection(entry.target,Math.min(4,step++)*45)
  }
 })
 document.querySelectorAll('#banners .head,#bannerWall figure,#shortTitle,.shortGrid>button,#videoTitle,.videos>a,.modIntro,.gameStage,#appsTitle,#apps .mac,.appList>*,#contact h2,#contact .direct,#share').forEach(n=>enter.observe(n))
}
const players=[],stages=[]
// Give each composition its own entrance, even if its heading appeared earlier.
const arrival=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.intersectionRatio<.12)continue
  const art=entry.target
  arrival.unobserve(art)
  const show=()=>art.classList.add('arrived')
  const images=Array.from(art.querySelectorAll('img'))
  if(!images.length){show();continue}
  const unpack=Promise.allSettled(images.map(img=>img.decode()))
  Promise.race([unpack,new Promise(resolve=>setTimeout(resolve,950))]).then(show)
 }
},{threshold:.12})
const nearby=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.preparePoster()
  nearby.unobserve(entry.target)
 }
},{rootMargin:'480px 0px'})
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const item=entry.target
  if(entry.intersectionRatio>=.08)item.classList.add('present')
  item.inView=entry.intersectionRatio>=.08
 }
 refresh()
},{threshold:.08})
const scrollHandlers=[]
function refresh(){
 for(const p of players){
  const {v,host,action}=p
  const allowed=host.inView&&!modal.open&&!document.hidden
  if(!allowed){v.pause();continue}
  if(!v.getAttribute('src')&&(p.scrub||p.playing)){v.src=v.dataset.src;v.muted=true}
  if(p.scrub){v.pause();p.update();continue}
  if(p.playing){if(v.paused)v.play().catch(()=>{action.innerHTML=play})}
  else v.pause()
 }
}
document.addEventListener('viewerchange',refresh)
document.addEventListener('visibilitychange',refresh)
function prepareVideo(host,key){
 const view=host.querySelector('.scene'),v=view.querySelector('video'),action=host.querySelector('.playback')
 const p={host,v,action,playing:state.playback==='auto'&&!quiet,scrub}
 function path(){
  const src=publicWork[key]+(hasPortrait(key)&&mobile.matches?'-mobile':'')
  v.dataset.src=src+'.mp4'
  if(v.hasAttribute('poster'))host.preparePoster()
  v.removeAttribute('src');v.load()
  refresh()
 }
 host.preparePoster=()=>v.poster=v.dataset.src.replace('.mp4','.webp')
 v.muted=true
 path()
 nearby.observe(host)
 mobile.addEventListener('change',path)
 function iconUpdate(){
  action.innerHTML=v.paused?play:pause
  label(action,v.paused?t('Přehrát','Play'):t('Pozastavit','Pause'))
 }
 v.onplay=v.onpause=iconUpdate
 iconUpdate()
 action.onclick=()=>{p.playing=v.paused;p.manual=true;refresh()}
 if(state.playback==='hover'&&!quiet){
  host.onpointerenter=()=>{if(!p.manual){p.playing=true;refresh()}}
  host.onpointerleave=()=>{if(!p.manual){p.playing=false;refresh()}}
 }
 if(scrub){
  action.hidden=true
  host.parentElement.classList.add('long')
  p.update=()=>{
   if(!v.duration||!host.inView)return
   const r=host.parentElement.getBoundingClientRect()
   const ratio=Math.max(0,Math.min(1,(56-r.top)/Math.max(1,r.height-host.offsetHeight)))
   if(Math.abs(ratio-v.currentTime/v.duration)>.003)v.currentTime=ratio*(v.duration-.05)
  }
  v.addEventListener('loadedmetadata',p.update);scrollHandlers.push(p.update)
 }
 players.push(p)
}
addEventListener('scroll',()=>scrollHandlers.forEach(f=>f()),{passive:true})
function turn(h){
 const surface=h.querySelector('.spinHero'),img=surface.querySelector('img')
 const expand=()=>openProject(projects.find(p=>p[0]==='peak'))
 let origin,initial=0,frame=0,dragged=false
 const player=spinFrames(img,'media/peak-spin/')
 function set(n){
  frame=(n%48+48)%48
  player.show(frame,true)
  surface.setAttribute('aria-valuenow',frame)
  surface.setAttribute('aria-valuetext',frame*7.5+'°')
 }
 surface.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  surface.setPointerCapture(e.pointerId)
  origin=e
  initial=frame
  dragged=false
 }
 surface.onpointermove=e=>{
  if(e.pointerId!==origin?.pointerId)return
  const dx=e.clientX-origin.clientX
  if(!dragged&&Math.abs(dx)<5)return
  dragged=true
  const n=initial+Math.round(dx*48/surface.clientWidth)
  if((n%48+48)%48!==frame)set(n)
 }
 surface.onlostpointercapture=surface.onpointercancel=surface.onpointerup=e=>{
  if(e.pointerId===origin?.pointerId)origin=null
 }
 surface.onclick=e=>{if(!dragged||!e.detail)expand()}
 surface.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();expand();return}
  const position={ArrowRight:frame+1,ArrowLeft:frame-1,Home:0,End:47}[e.key]
  if(typeof position==='number'){e.preventDefault();set(position)}
 }
 h.querySelector('.spinHint').onclick=expand
}
function garden(parent,project){
 const scents=['blanca','pachamama','chichita']
 const arrangement=parent.querySelector('.bouquet')
 const flowers=scents.map((name,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<img alt="" draggable="false" src="media/aqua/'+name+'.webp">'
  b.firstChild.loading=lead==='aqua'?'eager':'lazy'
  b.firstChild.fetchPriority=lead==='aqua'?'high':'auto'
  b.setAttribute('aria-label','Aqua '+name[0].toUpperCase()+name.slice(1))
  b.onclick=()=>openProject(project,name)
  arrangement.append(b)
  return b
 })
 if(state.touch&&!quiet){
  arrangement.onpointermove=e=>{
   if(e.pointerType!=='mouse')return
   const box=arrangement.getBoundingClientRect(),pos=(e.clientX-box.left)/box.width-.5
   flowers.forEach((f,i)=>f.style.setProperty('--shift',pos*(i===1?10:-12)+'px'))
  }
  arrangement.onpointerleave=()=>flowers.forEach(f=>f.style.removeProperty('--shift'))
 }
}
for(const [i,project] of list.entries()){
 const [key,title,client,type,desc]=project
 const section=document.createElement('div')
 section.className='chapter'
 const host=document.createElement('section')
 host.className='show'
 host.dataset.key=key
 host.setAttribute('aria-label',title)
 if(!hasMotion)host.classList.add('present')
 const heading='h2'
 const labelText=key==='peak'?t('Prohlédnout ve 3D','View in 3D'):state.primary==='contact'?ask:state.primary==='detail'?t('Prozkoumat','Explore details'):t('Zobrazit projekt','View project')
 let art
 if(key==='aqua')art='<div class="bouquet"></div>'
 else if(key==='peak')art='<div class="spinHero" tabindex="0" role="slider" aria-label="Swiss Peak 360°" aria-valuenow="0" aria-valuetext="0°" aria-valuemin="0" aria-valuemax="47"><img loading="'+(i?'lazy':'eager')+'" decoding="async" draggable="false" src="media/peak-spin/'+(navigator.connection?.saveData||mobile.matches?'s':'hd')+'/00.webp" alt="Swiss Peak"></div><button class="spinHint">'+icon('M4 10c-5 8 21 8 16 0M5 6l-2 4 5 1M9 15l4 2-4 2')+t('Otáčejte tažením','Drag to rotate')+'</button>'
 else art='<button class="scene" aria-label="'+title+'"><video playsinline muted loop preload="none"></video></button><button class="playback"></button>'
 host.innerHTML='<div class="headline"><'+heading+'>'+title+'</'+heading+'><p>'+copy[key]+'</p><div class="heroActions"><button class="action">'+labelText+'</button></div>'+(state.notes?'<p class="story">'+desc+'</p>':'')+'</div><div class="stageArt">'+art+'</div>'
 const action=host.querySelector('.action')
 action.onclick=()=>{
  if(key!=='peak'&&state.primary==='contact')return $('#contact').scrollIntoView()
  const detail={peak:'spin',aqua:'pachamama',winter:'winter',solstice:'mobile',aguaje:'mobile'}
  openProject(project,state.primary==='detail'?detail[key]:undefined)
 }
 if(key==='aqua')garden(host,project)
 else if(key==='peak')turn(host)
 else host.querySelector('.scene').onclick=()=>openProject(project)
 section.append(host)
 deck.append(section)
 if(host.querySelector('video'))prepareVideo(host,key)
 const stage=host.querySelector('.stageArt')
 if(hasMotion)arrival.observe(stage)
 else stage.classList.add('arrived')
 observer.observe(host)
 stages.push(host)
}
if(rail){
 let index=0,playing=state.layout==='cycle'&&!quiet,interval
 const nav=document.createElement('div')
 nav.className='slideControl'
 nav.innerHTML='<button>'+icon('M15 5l-7 7 7 7')+'</button><button>'+pause+'</button><button>'+icon('M9 5l7 7-7 7')+'</button>'
 const [backward,toggle,forward]=nav.children
 deck.after(nav)
 toggle.hidden=state.layout!=='cycle'
 label(backward,t('Předchozí','Previous project'))
 label(forward,t('Další','Next project'))
 function schedule(){
  clearInterval(interval)
  toggle.innerHTML=playing?pause:play
  label(toggle,playing?t('Pozastavit','Pause slideshow'):t('Přehrát','Play slideshow'))
  if(playing)interval=setInterval(()=>{if(!document.hidden&&!modal.open&&stages[index]?.inView&&!deck.contains(document.activeElement))go(1)},7500)
 }
 function go(step){
  index=(index+step+stages.length)%stages.length
  deck.scrollTo({left:deck.clientWidth*index,behavior:quiet?'instant':'smooth'})
 }
 backward.onclick=()=>{go(-1);schedule()}
 forward.onclick=()=>{go(1);schedule()}
 toggle.onclick=()=>{playing=!playing;schedule()}
 deck.onscroll=()=>index=Math.round(deck.scrollLeft/deck.clientWidth)
 schedule()
}
const project=list.find(([id])=>id===query.get('project'))
const film=films.find(([id])=>included(id)&&id===query.get('film'))
const short=[...shorts,...reels.map(x=>[x.id])].find(([id])=>included(id)&&id===query.get('short'))
if(extra.some(x=>x.id===query.get("project")))inspectWork(extra.find(x=>x.id===query.get("project")))
else if(project)openProject(project,query.get('view'))
else if(film)openFilm(film)
else if(short)showShort(short[0])
if(state.touch&&!quiet){
 const mark=$('.brand img')
 $('header').onpointermove=e=>{mark.style.transform='perspective(120px) rotateY('+((e.clientX/innerWidth-.5)*68)+'deg)'}
 $('header').onpointerleave=()=>mark.style.transform=''
}
})()

;(()=>{
 const direct=$('#contact .direct'),email=direct.querySelector('a').href
 const prompt=t('Co potřebujete?','What do you need?')
 $('#contact p').textContent=prompt
 const service=document.createElement('div')
 service.className='services'
 service.setAttribute('role','group')
 service.setAttribute('aria-label',prompt)
 const draft=document.createElement('div')
 draft.className='draft'
 const link=document.createElement('a')
 link.className='send'
 link.innerHTML=t('Připravit e-mail','Draft email')+arrow
 const tip=document.createElement('small')
 tip.textContent=t('E-mail před odesláním upravíte v poště.','Review and send it in your email app.')
 draft.append(link,tip)
 direct.before(service,draft)
 const categories=[
 [t('Animace produktů','Product animation'),t('animaci produktů','product animation')],
 [t('3D modelování','3D modelling'),t('3D modelování','3D modelling')],
 [t('Střih videa','Video editing'),t('střih videa','video editing')],
 [t('Grafika kampaně','Campaign design'),t('grafiku kampaně','campaign design')],
 [t('Pracovní spolupráce','Work opportunities'),t('dlouhodobou pracovní spolupráci','working together long-term')],
 [t('Jiný projekt','Something else'),t('spolupráci','a new project')]
 ]
 function choose(b,text,value){
  for(const item of service.children)item.setAttribute('aria-pressed',String(item===b))
  const subject=text||t('Nový projekt','New project')
  const body=t('Dobrý den, Bárte,\n\nmám zájem o '+(value||'spolupráci')+'. Můžeme probrat možnosti a termín?\n\nDěkuji.','Hi Bárt,\n\nI’m interested in '+(value||'working with you')+'. Could we talk about your availability and what you’d need to get started?\n\nThanks!')
  link.href=email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
 for(const [index,[text,value]] of categories.entries()){
  const button=document.createElement('button')
  button.dataset.service=['animation','model','editing','campaign','career','other'][index]
  button.textContent=text
  button.onclick=()=>button.getAttribute('aria-pressed')==='true'?choose():choose(button,text,value)
  service.append(button)
 }
 choose()
})()
