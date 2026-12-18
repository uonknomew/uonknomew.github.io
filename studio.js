const $=q=>document.querySelector(q), url=new URL(location.href)
const explicit=url.searchParams.get('lang')
let pref
try{pref=localStorage.getItem('folio-language')}catch{}
const cs=/^(cs|cz|sk)/i.test(explicit||pref||navigator.language)
const t=(a,b)=>cs?a:b
document.documentElement.lang=t('cs','en')
if(explicit)try{localStorage.setItem('folio-language',cs?'cs':'en')}catch{}
url.searchParams.set('lang',t('en','cs'))
$('#language').href=url.href
$('#language').textContent=t('EN','CZ')
$('#language').ariaLabel=t('English','Česky')
$('#workLink').textContent=t('Projekty','Work')
$('#contactLink').textContent=t('Kontakt ↓','Contact ↓')
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
const arrow=icon('M4 12h16m-7-7 7 7-7 7')
const play=icon('M7 4v16l13-8Z')
const pause=icon('M8 5v14M16 5v14')
$('.slate h2').textContent=t('Práce pro značky','Client work')
$('#pitch').innerHTML=t('Přes den animuji produkty pro e-shopy.<br>V noci stavím <a href="#video">hororové muzeum</a> v Blenderu.','By day I animate products for online stores.<br>At night I build a <a href="#video">horror museum</a> in Blender.')
$('.clock').firstChild.data=t('Praha ','Prague ')
const prague=new Intl.DateTimeFormat('cs-CZ',{timeZone:'Europe/Prague',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){ $('.clock time').textContent=prague.format(new Date()) }
tick()
setInterval(tick,1000)
const nameplate=$('h1')
function fit(){
 const [first,last]=nameplate.querySelectorAll('span')
 const em=parseFloat(getComputedStyle(nameplate).fontSize)
 const units=(first.getBoundingClientRect().width+last.getBoundingClientRect().width)/em+1.02
 nameplate.style.fontSize=nameplate.clientWidth/units+'px'
}
fit()
document.fonts.ready.then(fit)
window.addEventListener('resize',fit)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const mark=nameplate.querySelector('img')
 nameplate.onpointermove=e=>{
   const r=nameplate.getBoundingClientRect()
   mark.style.transform='perspective(700px) rotateY('+((e.clientX-r.left)/r.width-.5)*65+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*35+'deg)'
 }
 nameplate.onpointerleave=()=>mark.style.transform=''
}
$('#videoTitle').textContent=t('Vlastní tvorba','Personal films')
$('#contact h2').textContent=t('Napište mi.','Drop me a line.')
$('#contact p').textContent=t('Stačí pár vět o projektu a termín.','A few words about the project and your deadline are enough.')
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
const loops=[]
function sync(){
 for(const state of loops){
  const {video,visible,paused,src}=state
  if(!visible||paused||modal.open||document.hidden){video.pause();continue}
  if(!video.hasAttribute('src'))video.src=src+'.mp4'
  video.play().catch(()=>{})
 }
}
document.addEventListener('visibilitychange',sync)
function loop(video,control,key,title){
 const state={video,paused:quiet}
 loops.push(state)
 function update(){
  state.src=publicWork[key]+(hasPortrait(key)&&mobile.matches?'-mobile':'')
  video.removeAttribute('src')
  video.poster=state.src+'.webp'
  video.load()
  sync()
 }
 function paint(){
  control.innerHTML=video.paused?play:pause
  label(control,(video.paused?t('Přehrát','Play'):t('Pozastavit','Pause'))+' '+title)
 }
 control.onclick=()=>{state.paused=!video.paused;sync()}
 const strip=document.createElement('div')
 strip.className='timeline'
 strip.innerHTML='<input type="range" min="0" max="1000" value="0"><output>00:00.00</output>'
 const seek=strip.firstChild
 label(seek,t('Posunout video','Scrub video')+' · '+title)
 const frame=video.closest('.frame')
 frame.after(strip)
 strip.prepend(control)
 const pad=n=>String(n).padStart(2,'0')
 function updateTime(){
   const value=video.currentTime||0
   seek.value=Math.round(1000*value/(video.duration||1))
   seek.style.setProperty('--pos',seek.value/10+'%')
   strip.lastChild.value='00:'+pad(Math.floor(value))+'.'+pad(Math.floor(value*100)%100)
   seek.setAttribute('aria-valuetext',strip.lastChild.value)
 }
 seek.oninput=()=>{
   state.paused=true
   video.pause()
   if(!video.hasAttribute('src'))video.src=state.src+'.mp4'
   const ratio=seek.value/1000
   const move=()=>{video.currentTime=ratio*(video.duration-0.045);updateTime()}
   if(video.readyState)move()
   else video.onloadedmetadata=()=>{video.onloadedmetadata=null;move()}
 }
 video.ontimeupdate=updateTime
 video.onplay=video.onpause=paint
 video.muted=true
 paint()
 update()
 if(hasPortrait(key))mobile.addEventListener('change',update)
 new IntersectionObserver(([entry])=>{state.visible=entry.isIntersecting;sync()}).observe(video)
}
for(const project of projects){
 const [key,title,client,type,desc]=project
 const card=document.createElement('article')
 card.className=key
 const banner=isBanner(key),src=publicWork[key]
 const image='<picture>'+(hasPortrait(key)?'<source media="(max-width:700px)" srcset="'+src+'-mobile.webp">':'')+'<img loading="lazy" alt="" src="'+src+'.webp"></picture>'
 card.innerHTML='<div class="frame"><button class="media">'+(banner?'<video playsinline muted loop preload="none"></video>':image)+'</button>'+(banner?'<button class="round"></button>':'')+'</div>'
 const action=key==='peak'?t('Otočit o 360°','Rotate 360°'):['aqua','winter'].includes(key)?t('Celá kolekce','View collection'):t('Detail projektu','View project')
 const link='<button class="link">'+action+arrow+'</button>'
 card.insertAdjacentHTML('beforeend',key==='peak'?'<section><div class="eyebrow">'+client+' · '+type+'</div><h3>'+title+'</h3><p class="description">'+desc+'</p>'+link+'</section>':'<div class="caption"><div><h3>'+title+'</h3><p>'+client+' · '+type+'</p></div>'+link+'</div>')
 card.querySelector('h3').dataset.no=String(projects.indexOf(project)+1).padStart(2,'0')
 $('#work').append(card)
 if(banner)loop(card.querySelector('video'),card.querySelector('.round'),key,title)
 for(const el of card.querySelectorAll('.media,.link')){
  const spin=key==='peak'&&el.matches('.link')
  label(el,(el.matches('.link')?action:t('Detail projektu','View project'))+' · '+title)
  el.onclick=()=>openProject(project,spin?'spin':null)
 }
}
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
 if(!quiet)v.play().catch(()=>{})
}
const sizes=[['desktop',t('Počítač','Desktop')],['mobile',t('Mobil','Mobile')]]
const views={
 peak:[['hero','Studio'],['spin','360°'],['swiss',t('Kampaň','Campaign')],['front',t('Zepředu','Front')],['back',t('Zezadu','Back')],['detail','Detail']],
 winter:[['winter','Evergreen'],['cranberry','Cranberry'],['stream','Stream'],['snowlight',t('Snowlight · studie','Snowlight · Studio version')]],
 aqua:[...sizes,...['Blanca','Chichita','Pachamama','Purifica','Rosita','Viva'].map(name=>[name.toLowerCase(),name])]
}
function openProject([key,title,client,type,desc],view){
 const preview=$('.'+key+' video')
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
 })
}

const films=[
 ['puJIysBw4Qs','The Hall','8:14',t('Krátký film v Blenderu','Blender short film')],
 ['fr_r7QmG8Eo','STUTTER','1:30',t('Hudební vizualizace','Music visualizer')],
 ['Wduf4I4ZcaQ','Your Music Taste Is Objectively Wrong','2:34',t('Videoesej','Video essay')],
 ['AaTNxyxXPhg','How Gaming Ruined My Life','5:32',t('Videoesej','Video essay')],
 ['rtrBymCGBMI','RLCraft Hardcore Is Pure Chaos','5:53',t('Herní sestřih','Gaming edit')]
]
function openFilm([id,title]){
 const local=location.protocol==='file:'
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
for(const film of films){
 const [id,title,time,type]=film
 const a=document.createElement('a')
 a.href='?lang='+t('cs','en')+'&film='+id
 a.innerHTML='<div class="media videoTile"><img loading="lazy" src="media/yt-'+id+'.webp" alt=""><video muted playsinline loop preload="none"></video><span class="round">'+play+'</span></div><h3>'+title+'</h3><small>'+type+' · '+time+'</small>'
 const video=a.querySelector('video')
 video.muted=true
 video.onplaying=()=>{if(!video.paused)video.classList.add('running')}
 a.onmouseenter=a.onfocus=()=>{
  if(quiet||modal.open)return
  if(!video.src)video.src='media/yt-'+id+'.mp4'
  video.play().catch(()=>{})
 }
 a.onmouseleave=a.onblur=()=>{video.pause();video.classList.remove('running')}
 a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  a.onmouseleave()
  openFilm(film)
 }
 $('.videos').append(a)
}
const hall=$('#pitch a')
hall.href=$('.videos a').href
hall.setAttribute('aria-label',t('Hororové muzeum · The Hall','Horror museum · The Hall'))
hall.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 openFilm(films[0])
}
const shorts=[
 ['lemon','DESISTORE',t('Citronová matcha','Lemon matcha'),t('Recept končí ochutnávkou v kanceláři.','An iced matcha recipe turns into an office taste test.')],
 ['langos','Hitrádio',t('Pokuta za langoš','The food stall fine'),t('Rozhovor ze studia jsem zkrátil a zvýraznil pointu titulky.','I cut down the studio conversation and timed the captions to the punchline.')],
 ['hojicha','DESISTORE','Hojicha',t('Devět sekund od balení čaje po první doušek.','From the tea pouch to the first sip in nine seconds.')],
 ['adele','Hitrádio',t('Adele slaví narozeniny','Adele’s birthday'),t('Pro narozeninový medailonek jsem propojil záběry z koncertů s rozhovory.','I intercut live performances and interviews for a birthday profile.')],
 ['soup','DESISTORE',t('Polévka s sebou','Soup to go'),t('Animované rty doprovázejí termonádobu z kuchyně až do parku.','A pair of animated lips follows the flask from the kitchen to a park bench.')],
 ['banana','DESISTORE',t('Banánová matcha','Banana matcha'),t('Přípravu nápoje jsem poskládal z detailů od pánve po šlehač.','I cut between close-ups of the pan, the glass and the whisk to tell the recipe.')]
]
const social=document.createElement('section')
social.id='social'
social.setAttribute('aria-labelledby','shortTitle')
social.innerHTML='<div class="slate"><h2 id="shortTitle">'+t('Videa pro sociální sítě','Social video edits')+'</h2><i></i><span>9 × 16</span></div><div class="shortGrid"></div>'
$('.aguaje').after(social)
function showShort(key){
 gallery(t('Videa pro sociální sítě','Social video edits'),shorts.map(([id,,name])=>[id,name]),key,(id,display,note)=>{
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
 button.innerHTML='<span class="shortFrame"><img width="900" height="1600" loading="lazy" src="media/shorts/'+id+'.webp" alt=""><span class="round">'+play+'</span></span><small>'+client+'</small><strong>'+title+'</strong>'
 label(button,t('Přehrát ukázku','Play excerpt')+' · '+client+' · '+title)
 button.onclick=()=>showShort(id)
 $('.shortGrid').append(button)
}
const selected=projects.find(([key])=>key===url.searchParams.get('project'))
const selectedFilm=films.find(([id])=>id===url.searchParams.get('film'))
if(selected)openProject(selected,url.searchParams.get('view'))
else if(selectedFilm)openFilm(selectedFilm)
