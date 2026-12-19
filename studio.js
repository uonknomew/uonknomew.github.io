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
  display.dataset.view=value
 }
 for(const [value,text] of choices){
  const button=document.createElement('button')
  button.textContent=text
  button.value=value
  button.onclick=()=>{if(button.getAttribute('aria-pressed')!=='true')show(value)}
  options.append(button)
 }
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
 peak:[['hero','Studio'],['spin','360°'],['swiss',t('Kampaň','Campaign')],['front',t('Zepředu','Front')],['back',t('Zezadu','Back')],['detail','Detail']],
 winter:[['winter','Evergreen'],['cranberry','Cranberry'],['stream','Stream'],['snowlight',t('Snowlight · studie','Snowlight · Studio version')]],
 aqua:[...sizes,...['Blanca','Chichita','Pachamama','Purifica','Rosita','Viva'].map(name=>[name.toLowerCase(),name])]
}
function openProject([key,title,client,type,desc],view){
 const preview=document.querySelector('[data-key="'+key+'"] video')
 const initial=view||(hasPortrait(key)&&mobile.matches?'mobile':null)
 gallery(title+' · '+client,views[key]||sizes,initial,(value,display,note)=>{
  note.textContent=desc
  if(value==='spin'){
   dispose=rotateProduct(display,t,icon)
   note.textContent=t('HD načte jemnější detaily právě zvoleného úhlu. Přibližujte dvěma prsty, kolečkem nebo tlačítky.','HD loads a sharper image of the angle you choose. Pinch, scroll or use the controls to zoom.')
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
 content.prepend(overview,$('.options'))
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
 ['puJIysBw4Qs','The Hall','8:14',t('Krátký film v Blenderu','Blender short film')],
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
function connectPreview(target,path){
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
   player.play().catch(stop)
  },210)
 }
 player.onplaying=()=>{if(!player.paused)player.classList.add('running')}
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
function showShort(key){
 gallery(t('Videa pro sociální sítě','Social video edits'),shorts.filter(([id])=>document.querySelector('[data-short="'+id+'"]')?.hidden===false).map(([id,,name])=>[id,name]),key,(id,display,note)=>{
  const [,client,title,desc]=shorts.find(s=>s[0]===id)
  const v=document.createElement('video')
  v.controls=v.playsInline=v.muted=v.loop=true
  v.poster='media/shorts/'+id+'.webp'
  v.src='media/shorts/'+id+'.mp4'
  label(v,client+' · '+title)
  display.classList.add('verticalCut')
  display.append(v)
  v.play().catch(()=>{})
  note.textContent=client+' · '+desc+t(' Ukázka bez zvuku.',' Silent preview.')
 })
}
for(const [id,client,title] of shorts){
 const button=document.createElement('button')
 button.dataset.short=id
 button.innerHTML='<span class="shortFrame"><img width="900" height="1600" loading="lazy" src="media/shorts/'+id+'.webp" alt=""><video muted playsinline loop preload="none"></video><span class="round">'+play+'</span></span><small>'+client+'</small><strong>'+title+'</strong>'
 label(button,t('Přehrát ukázku','Play excerpt')+' · '+client+' · '+title)
 connectPreview(button,'media/shorts/'+id)
 button.onclick=()=>showShort(id)
 $('.shortGrid').append(button)
}

/* Chapters use the 16:9 Matcha test-world captures. Positions are measured
   on a 480 × 270 reference frame. Each cut refers to a real, complete frame. */
function matchaGuides(){
 const wide=[240,135,1]
 const shot=(name,caption,view=wide,focus=null,cuts=[])=>({name,caption,view,focus,cuts})
 return {
  combat:[
   shot('combat',t('Levá ruka','Off hand'),[143,196,1.38],[117,245,27,24]),
   shot('combat',t('Pravá ruka','Main hand'),[302,196,1.24],[147,245,27,24]),
   shot('combat-duel',t('Obě zbraně','Dual wield'),wide,null,[[.28,'combat-battle'],[.47,'combat-fight']])
  ],
  'belt-slots':[
   shot('belt-slots',t('Opasek','Belt'),[216,91,2.18],[225,55,23,63]),
   shot('belt-slots',t('Štít','Shield'),[163,91,2.28],[130,70,26,32]),
   shot('belt-slots',t('Lišta','Hotbar'),[240,194,1.65],[157,192,168,24])
  ],
  inventory:[
   shot('inventory',t('R · Recept','R · Recipe'),[134,74,1.98],[55,69,124,80]),
   shot('inventory-uses',t('U · Využití','U · Uses'),[240,136,1.21],[53,69,371,141]),
   shot('inventory-uses',t('Kovadlina','Anvil'),[242,153,2.08],[177,141,127,68])
  ],
  mining:[
   shot('mining',t('Dva nástroje','Two tools'),[211,170,1.13],[117,244,56,25]),
   shot('mining',t('Podržet pravé tlačítko','Hold right-click'),wide,null,[[.20,'mining-strike'],[.39,'mining'],[.56,'mining-strike'],[.75,'mining'],[.9,'mining-strike']]),
   shot('mining-strike',t('Zásah','Impact'),[220,146,1.68],[204,95,74,72])
  ],
  farming:[
   shot('farming',t('Třtina','Sugar cane'),[170,206,1.57],[146,245,27,24]),
   shot('farming-reeds',t('Růst do výšky','Height'),[240,68,1.33]),
   shot('farming-reeds',t('Celá řada','Full row'))
  ],
  mobs:[
   shot('mobs',t('Skupina','Group'),[232,153,1.26],null,[[.62,'mobs-pack']]),
   shot('mobs-rush',t('Z boku','Flank'),[252,154,1.4],[260,101,63,109],[[.48,'mobs-surround']]),
   shot('mobs-attack',t('Na dosah','Up close'),[214,150,1.55])
  ],
  graves:[
   shot('graves',t('Po návratu','Respawn'),wide),
   shot('graves',t('Značka','Marker'),[240,125,1.64],[197,85,86,26]),
   shot('graves-angle',t('Hrob','Grave'),[233,135,1.84],[214,114,52,61])
  ],
  travel:[
   shot('travel',t('Plachta +15 %','Sail +15%'),[310,151,1.74],[198,152,227,11]),
   shot('travel',t('Zakotvit','Anchor'),[310,158,1.81],[198,162,227,11]),
   shot('travel',t('Zvon · 8 bloků','Bell · 8 blocks'),[310,166,1.88],[198,172,227,11])
  ],
  'test-tools':[
   shot('test-tools',t('Létání','Flight'),[164,67,1.65],[84,38,154,22]),
   shot('test-tools',t('Oprava','Repair'),[306,91,1.73],[242,79,154,22]),
   shot('test-tools',t('Počasí','Weather'),[312,185,1.8],[242,184,154,22])
  ]
 }
}

function createMatchaPlayer(mods,select){
 const guides=matchaGuides()
 const host=$('.gameStage'), player=$('#gamePlayer'), screen=$('.gameScreen'), playBtn=$('#gamePlay')
 const camera=$('.gameCamera'), frames=$('.gameFrames'), mark=$('.gameFocus'), steps=$('.gameSteps')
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
 const duration=2550
 let chosen=-1,chapters,position=0,previous=-1,run=false,frame=0,last=0,visible=false,ready=false
 let pictures=new Map(),painted='',failed=false
 const current=()=>Math.min(chapters.length-1,Math.floor(position/duration))
 const finished=()=>position>=duration*chapters.length
 const canPlay=()=>run&&!finished()&&(visible||pop.open)&&!modal.open&&!document.hidden
 function controls(){
  const done=finished()
  playBtn.innerHTML=failed||done?replay:run?pause:play
  label(playBtn,failed?t('Zkusit znovu','Retry'):done?t('Přehrát znovu','Replay'):run?t('Pozastavit','Pause'):t('Přehrát ukázku','Play walkthrough'))
 }
 function sizeButton(){
  const title=mods[chosen][1]
  label(screen,(pop.open?t('Zmenšit','Collapse'):t('Zvětšit','Expand'))+' · '+title)
  $('.gameSize').innerHTML=pop.open?shrink:expand
  player.setAttribute('aria-labelledby',pop.open?'gameHeading':'modLink')
 }
 function showMessage(text){
  frames.textContent=text
  mark.hidden=true
  camera.style.transform='none'
  painted=''
 }
 function imageFor(name){
  const width=host.clientWidth*devicePixelRatio
  const small=(!pop.open&&width<=1280||navigator.connection?.saveData)&&/^(combat|mining|farming|mobs|graves)/.test(name)
  const key=name+(small?'-small':'')
  if(!pictures.has(key)){
   const img=new Image()
   img.alt=''
   img.decoding='async'
   const entry={key,img,status:'loading'}
   pictures.set(key,entry)
   const complete=status=>{
    if(pictures.get(key)!==entry)return
    entry.status=status
    if(!frame)update()
   }
   img.onload=()=>complete('ready')
   img.onerror=()=>complete('error')
   img.src='assets/mods/game/'+key+'.webp'
  }
  return pictures.get(key)
 }
 function render(){
  const i=current(),chapter=chapters[i],phase=position/duration-i
  let name=chapter.name
  for(const [at,key] of chapter.cuts)if(phase>=at)name=key
  const image=imageFor(name)
  if(image.status==='error'){
   player.setAttribute('aria-busy','false')
   failed=true
   run=false
   showMessage(t('Ukázku se nepodařilo načíst.','Couldn’t load the preview.'))
   controls()
   return false
  }
  if(image.status!=='ready')return false
  if(painted!==image.key){
   frames.replaceChildren(image.img)
   painted=image.key
   player.setAttribute('aria-busy','false')
  }
  // Prefetch only the next cut of this mod, after the visible image arrives.
  if(canPlay()){
   const upcoming=chapter.cuts.find(([at])=>at>phase)?.[1]||chapters[i+1]?.name
   if(upcoming)imageFor(upcoming)
  }
  if(previous!==i){
   previous=i
   for(const [k,b] of [...steps.children].entries()){
    b.setAttribute('aria-pressed',String(i===k))
    b.style.setProperty('--played',k<i?1:0)
   }
   const rect=chapter.focus
   mark.hidden=!rect
   if(rect){
    const [x,y,w,h]=rect
    Object.assign(mark.style,{left:x/4.8+'%',top:y/2.7+'%',width:w/4.8+'%',height:h/2.7+'%'})
   }
  }
  steps.children[i].style.setProperty('--played',phase)
  const prev=i?chapters[i-1].view:[240,135,1]
  const progress=quiet||finished()?1:Math.min(1,phase*(chapters===guides.farming?1.12:2.4))
  const ease=progress*progress*(3-2*progress)
  const [x,y,scale]=chapter.view.map((v,k)=>prev[k]+(v-prev[k])*ease)
  const offset=(v,max)=>Math.min(0,Math.max(100*(1-scale),50-100*v*scale/max))
  camera.style.transform='translate('+offset(x,480)+'%,'+offset(y,270)+'%) scale('+scale+')'
  mark.style.opacity=quiet?1:Math.min(1,phase*6,(1-phase)*10+(i===chapters.length-1?1:0))
  return true
 }
 function update(){
  if(frame)cancelAnimationFrame(frame)
  frame=last=0
  if(ready&&!failed&&render()&&canPlay())frame=requestAnimationFrame(tick)
 }
 function tick(stamp){
  frame=0
  if(!canPlay())return
  if(last)position=Math.min(chapters.length*duration,position+Math.min(100,stamp-last))
  last=stamp
  if(!render())return
  if(finished()){run=false;controls()}
  else frame=requestAnimationFrame(tick)
 }
 function jump(index){
  if(failed){pictures.clear();failed=false}
  // Pause on the action, past the camera move and before the next scene.
  const key=chapters[index].name
  const stop=key==='mining'&&index===1 ? .67 : .84
  position=(index+stop)*duration
  run=false
  previous=-1
  controls()
  update()
 }
 playBtn.onclick=()=>{
  if(failed){pictures.clear();failed=false}
  if(finished())position=0
  run=!run
  controls()
  update()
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
  update()
 }
 pop.onclose=()=>{
  host.append(player)
  pop.remove()
  sizeButton()
  screen.focus({preventScroll:true})
  update()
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
  if(visible)ready=true
  update()
 },{threshold:[0,.25]}).observe(host)
 // A paused frame can also move to a high-density screen.
 window.addEventListener('resize',()=>{if(!frame&&ready&&(visible||pop.open))update()})
 document.addEventListener('visibilitychange',update)
 document.addEventListener('viewerchange',update)
 return function loadMod(index){
  if(chosen===index&&ready&&!failed){
   position=0
   run=!quiet
   previous=-1
   controls()
   update()
   return
  }
  chosen=index
  const [id,title,note]=mods[index]
  chapters=guides[id]
  pictures.clear()
  position=0
  previous=-1
  failed=false
  run=!quiet&&document.documentElement.dataset.playback!=='click'
  player.dataset.mod=id
  player.setAttribute('aria-busy','true')
  pop.querySelector('h2').textContent='Matcha '+title
  pop.querySelector('p').textContent=note
  showMessage(t('Načítání…','Loading…'))
  steps.replaceChildren()
  chapters.forEach(({caption},i)=>{
   const b=document.createElement('button')
   b.type='button'
   b.textContent=caption
   b.onclick=()=>jump(i)
   steps.append(b)
  })
  sizeButton()
  controls()
  update()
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
 "included": [
  "aguaje",
  "peak",
  "winter",
  "aqua",
  "solstice",
  "lemon",
  "langos",
  "hojicha",
  "adele",
  "soup",
  "banana",
  "puJIysBw4Qs",
  "fr_r7QmG8Eo",
  "Wduf4I4ZcaQ",
  "AaTNxyxXPhg",
  "rtrBymCGBMI"
 ]
}
const root=document.documentElement
const included=key=>state.included.includes(key)
for(const [key,value] of Object.entries(state))if(key!=='included')root.dataset[key]=value
$('.job').textContent=state.role?t('Motion design, 3D a střih','Motion design, 3D & editing'):''
const ask={contact:t('Kontakt','Contact'),hello:t('Napište mi','Say hello'),brief:t('Začít projekt','Start a project')}[state.words]
$('#contactLink').textContent=ask
$('#contact h2').textContent=ask+'.'
$('#shortTitle').textContent=t('Videa pro značky','Social edits')
$('#videoTitle').textContent=t('Vlastní filmy','Personal films')
const showSocial=shorts.some(s=>included(s[0])),showFilms=films.some(f=>included(f[0]))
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
$('#toolsLink').textContent=t('Mody a aplikace','Mods & apps')
$('#heroWork span').textContent=t('Moje práce','See my work')
const clipSection=showSocial?'social':showFilms?'video':null
const workPhrase=t('3D animace','animate products in 3D')
const filmPhrase=t('stříhám videa','edit videos')
const gamesPhrase=t('mody do Minecraftu','Minecraft mods')
const appsPhrase=t('aplikace pro Mac','Mac apps')
const jump=(id,text)=>id?'<a href="#'+id+'">'+text+'</a>':text
$('#bio').innerHTML=t(
 'Pro značky tvořím '+jump('work',workPhrase)+' a '+jump(clipSection,filmPhrase)+'.<br>Vyvíjím i '+jump('matcha',gamesPhrase)+' a '+jump('apps',appsPhrase)+'.',
 'I '+jump('work',workPhrase)+' and '+jump(clipSection,filmPhrase)+' for brands.<br>I also build '+jump('matcha',gamesPhrase)+' and '+jump('apps',appsPhrase)+'.'
)
const sections=$('#sections'),menuButton=$('#sectionsButton')
const destinations=[
 ['work',$('#workLink').textContent],
 [showSocial&&'social',$('#shortTitle').textContent],
 [showFilms&&'video',$('#videoTitle').textContent],
 ['matcha',t('Mody do Minecraftu','Minecraft mods')],
 ['apps',t('Aplikace a nástroje','Apps & tools')]
]
for(const [id,title] of destinations){
 if(!id)continue
 const link=document.createElement('a')
 link.href='#'+id
 link.innerHTML=title+arrow
 sections.append(link)
}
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
 pictures.work='media/'+leadPoster[lead]+'.webp'
 if(showSocial)pictures.social='media/shorts/'+shorts.find(s=>included(s[0]))[0]+'.webp'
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
$('#modText').textContent=t('Devět mých modů pro Minecraft Java. Kliknutím na ikonu spustíte ukázku ze hry.','I built nine mods for Minecraft Java. Pick an icon to see one in action.')
$('#slots').setAttribute('aria-label',t('Mody pro Minecraft','Minecraft mods'))
$('#releases').innerHTML=t('Veřejná alfa na GitHubu','Public alpha on GitHub')+out
$('#modSource').innerHTML=t('Zdrojový kód','Source code')+out
const modules=[
 ['combat','Combat',t('V levé ruce mám železný meč, v pravé diamantový. Útočit můžu oběma.','An iron sword in my left hand, a diamond sword in my right. I can attack with either one.')],
 ['belt-slots','Belt Slots',t('Dalekohled, kompas a lucernu nosím na opasku. Štít má vlastní kapsu a lišta zůstává volná.','My spyglass, compass and lantern sit on the belt. The shield gets its own pocket, leaving room on the hotbar.')],
 ['inventory','Inventory',t('Najedu na předmět a stisknu R pro recept nebo U pro jeho využití. Z železa tak najdu třeba cestu ke kovadlině.','Hover over an item and press R for its recipe or U to see what it makes. That’s how I go from an iron ingot to an anvil.')],
 ['mining','Mining',t('Podržím pravé tlačítko a těžím železným krumpáčem v levé ruce. Diamantový přitom nemusím odkládat.','I hold right-click to mine with the iron pickaxe in my off hand. The diamond pickaxe stays equipped.')],
 ['farming','Farming',t('Když třtinu zasadím sám, může vyrůst až k výškovému limitu světa. Divoká třtina roste jako dřív.','Sugar cane I plant can grow all the way to the build limit. Wild cane keeps its usual height.')],
 ['mobs','Mobs',t('Zatímco jedna z pouštních zombií míří přímo na mě, další mě obcházejí ze stran.','Watch the husks at the gate. One comes straight at me while the others move in from the sides.')],
 ['graves','Graves',t('Můj doplněk pro Vanilla Tweaks Graves pomáhá po smrti najít hrob a dosáhnout na něj i pod terénem.','My add-on helps me find my Vanilla Tweaks grave after respawning and reach it even when it’s buried.')],
 ['travel','Travel',t('S plachtou pluju o 15 % rychleji. Kotva drží loď na místě a díky zvonu můžu dýchat pod vodou až osm bloků od lodi.','I sail 15% faster, drop anchor and dive. The bell lets me breathe underwater within eight blocks of the boat.')],
 ['test-tools','Test Tools',t('Při testování si můžu zapnout létání, opravit nástroj v ruce nebo vypnout déšť přímo z jedné nabídky.','In a test world I can switch on flight, repair the tool in my hand and clear the weather from one menu.')]
]
const slots=$('#slots')
const previewMod=createMatchaPlayer(modules,selectMod)
function selectMod(i){
 const [id,title,note]=modules[i]
 for(const b of slots.children)b.setAttribute('aria-pressed',String(b===slots.children[i]))
 $('#modLink').href='https://github.com/uonknomew/matcha-fabric/tree/main/matcha-'+id
 $('#modLink').innerHTML=title+out
 $('#modNote').textContent=note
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
 btn.innerHTML='<img loading="lazy" decoding="async" src="assets/mods/'+id+'.webp" width="160" height="160" alt="">'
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
$('#macLink').innerHTML=t('Mac Tweaks na GitHubu','Mac Tweaks on GitHub')+out
const tools=[
 ['Relay for Lucid',t('Do motivu Lucid pro Spotify jsem vedle obalu alba přidal frontu skladeb a ovládání přehrávače.','I adapted the Lucid theme for Spotify to keep the queue and playback controls beside the album art.'),'https://github.com/uonknomew/relay-for-lucid','M3 4h18v16H3zM14 4v16m3-12h1m-1 4h1m-1 4h1M7 9v6l4-3z'],
 ['Relay Mix',t('Rozšíření pro Spotify, které ztiší poslední takt skladby před přechodem na další.','A Spotify extension that eases down the volume over the last bar of a track before the next one starts.'),'https://github.com/uonknomew/relay-mix','M2 10v4m4-8v12m4-16v20m4-16v12m4-10v8m4-6v4'],
 ['Worklog',t('Čas strávený střihem si zapisuju podle klienta a zakázky. Aplikace běží i offline a data zůstávají v prohlížeči.','I track editing time by client and project in this offline web app. The entries stay in the browser.'),'https://uonknomew.github.io/worklog-web/','M12 6v6l4 2M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0']
]
for(const [title,desc,href,path] of tools){
 const item=document.createElement('a')
 item.href=href
 item.target='_blank'
 item.rel='noopener'
 item.innerHTML=icon(path)+'<h3>'+title+'</h3><p>'+desc+'</p>'+out
 $('.appList').append(item)
}

const brands=new Set([...list.map(p=>p[2]),...shorts.filter(s=>included(s[0])).map(s=>s[1])])
$('#clientList').hidden=!state.credit
for(const client of brands){const span=document.createElement('span');span.textContent=client;$('#clientList').append(span)}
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
 let origin,initial=0,frame=0,last=0
 function set(n){
  frame=(n%48+48)%48
  const next=new Image(),req=++last
  next.src='media/peak-spin/s/'+String(frame).padStart(2,'0')+'.webp'
  next.decode().then(()=>{if(req===last)img.src=next.src}).catch(()=>{})
  surface.setAttribute('aria-valuenow',frame)
  surface.setAttribute('aria-valuetext',frame*7.5+'°')
 }
 surface.onpointerdown=e=>{surface.setPointerCapture(e.pointerId);origin=e.clientX;initial=frame}
 surface.onpointermove=e=>{if(origin==null)return
  const n=initial+Math.round((e.clientX-origin)*48/surface.clientWidth)
  if((n%48+48)%48!==frame)set(n)
 }
 surface.onlostpointercapture=surface.onpointercancel=surface.onpointerup=()=>origin=null
 surface.onkeydown=e=>{
  const position={ArrowRight:frame+1,ArrowLeft:frame-1,Home:0,End:47}[e.key]
  if(typeof position==='number'){e.preventDefault();set(position)}
 }
 h.querySelector('.spinHint').onclick=()=>openProject(projects.find(p=>p[0]==='peak'),'spin')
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
 const labelText=state.primary==='contact'?ask:state.primary==='detail'?t('Prozkoumat','Explore details'):t('Zobrazit projekt','View project')
 let art
 if(key==='aqua')art='<div class="bouquet"></div>'
 else if(key==='peak')art='<div class="spinHero" tabindex="0" role="slider" aria-label="Swiss Peak 360°" aria-valuenow="0" aria-valuetext="0°" aria-valuemin="0" aria-valuemax="47"><img loading="'+(i?'lazy':'eager')+'" decoding="async" draggable="false" src="media/peak-spin/'+(navigator.connection?.saveData||mobile.matches?'s':'hd')+'/00.webp" alt="Swiss Peak"></div><button class="spinHint">'+icon('M4 10c-5 8 21 8 16 0M5 6l-2 4 5 1M9 15l4 2-4 2')+t('Otáčejte tažením','Drag to rotate')+'</button>'
 else art='<button class="scene" aria-label="'+title+'"><video playsinline muted loop preload="none"></video></button><button class="playback"></button>'
 host.innerHTML='<div class="headline"><'+heading+'>'+title+'</'+heading+'><p>'+copy[key]+'</p><div class="heroActions"><button class="action">'+labelText+'</button></div>'+(state.notes?'<p class="story">'+desc+'</p>':'')+'</div><div class="stageArt">'+art+'</div>'
 const action=host.querySelector('.action')
 action.onclick=()=>{
  if(state.primary==='contact')return $('#contact').scrollIntoView()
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
const short=shorts.find(([id])=>included(id)&&id===query.get('short'))
if(project)openProject(project,query.get('view'))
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
  button.dataset.service=['animation','model','editing','campaign','other'][index]
  button.textContent=text
  button.onclick=()=>button.getAttribute('aria-pressed')==='true'?choose():choose(button,text,value)
  service.append(button)
 }
 choose()
})()
