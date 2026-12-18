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
$('#contactLink').textContent=t('Kontakt','Contact')
$('#work h2').textContent=t('Práce pro značky','Commercial work')
$('#video h2').textContent=t('Střih videa','Video editing')
$('#contact p').textContent=t('Od prvního návrhu po animaci. Pro e-shopy tvořím bannery a 3D vizualizace, pro tvůrce stříhám videa. Napište mi na Fiverru nebo Instagramu.','I design storefront banners, animate products in 3D and edit videos for creators. Reach me on Fiverr or Instagram.')
const projects=[
 ['aguaje','Aguaje','Inca Botanica',t('Animovaný banner','Animated banner'),t('Listy rámují celou řadu Aguaje. Pro mobil jsem produkty přeskupil, aby vedle nich zůstal čitelný i nadpis.','Leaves frame the Aguaje range. I rearranged the products on mobile to give the headline room.')],
 ['winter','Quokka','DESISTORE',t('3D animace','3D animation'),t('Vánoční výloha pro e-shop. V Blenderu jsem vytvořil tři barevné varianty krátké smyčky s termonádobou Quokka.','A holiday window display for an online store. I created three colour variations of this seamless Quokka loop in Blender.')],
 ['cacao','Cacao Chips','Inca Botanica',t('Mobilní banner','Mobile banner'),t('Jednotlivé vrstvy se pohybují jako kulisy v papírovém divadle. Animaci jsem navrhl přímo pro obrazovku telefonu.','Layers slide into place like scenery in a paper theatre. I designed the animation for a phone screen.')],
 ['peak','Swiss Peak','DESISTORE',t('Interaktivní 3D model','Interactive 3D model'),t('Tašku na notebook jsem vymodeloval až po švy a zipy. Otočte si ji a přibližte tkaninu.','I modelled the laptop bag down to the seams and zipper teeth. Turn it around and zoom in to see the weave.')],
 ['mikulas','Mikuláš','Inca Botanica',t('Světlo ve 3D','3D lighting'),t('Ve scéně pro mikulášský banner jsem zkombinoval teplé světlo svíčky a žárovek s tmavým jehličím.','Warm candlelight and hanging bulbs illuminate a holiday product display against dark fir branches.')]
]
const pic=i=>i<3?'media/work/'+projects[i][0]:'media/collection/'+(i===3?'peak-hero':'mikulas')
const pausedByDefault=matchMedia('(prefers-reduced-motion: reduce)').matches
let active=0,paused=pausedByDefault
const label=(el,v)=>{el.title=v;el.ariaLabel=v}
function playback(){
 const v=$('#stage video')
 if(paused)v.pause();else v.play().catch(()=>{if(v.isConnected&&v.paused){paused=true;playback()}})
 $('#pause').textContent=paused?'▶':'Ⅱ'
 label($('#pause'),paused?t('Přehrát','Play'):t('Pozastavit','Pause'))
}
function feature(i){
 active=i
 const [key,title,client,type,desc]=projects[i]
 $('#label').textContent=client+'  ·  '+type
 $('h1').textContent=title
 $('#description').textContent=desc
 $('#glow').style.backgroundImage='url('+pic(i)+'.webp)'
 $('#stage').innerHTML='<video muted playsinline loop poster="'+pic(i)+'.webp" src="'+pic(i)+'.mp4"></video>'
 $('#stage video').muted=true
 label($('#stage'),t('Zvětšit','Expand')+' '+title)
 document.querySelectorAll('.steps button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 playback()
}
const modal=$('dialog'),content=$('#content')
label($('#close'),t('Zavřít','Close'))
label($('#expand'),t('Zvětšit','Expand'))
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{content.firstChild?.dispose?.();content.replaceChildren();playback()}
async function openProject(i){
 const [key,title,client,type,desc]=projects[i],src=pic(i)+'.webp'
 $('#stage video').pause()
 content.innerHTML=(i<3?'<video playsinline controls autoplay loop muted poster="'+src+'" src="'+pic(i)+'.mp4"></video>':'<div class="orbit"><img alt="'+title+'" src="'+src+'"><span>'+t('Načítám model…','Loading 3D…')+'</span></div>')+'<h3>'+title+' · '+client+'</h3><p>'+desc+'</p>'
 modal.showModal()
 if(i<3)return
 const panel=content.firstChild
 try{
 if(!window.showObject)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='viewer.js';s.onload=ok;s.onerror=fail;document.head.append(s)})
 if(!panel.isConnected)return
 await window.showObject(panel,key,title,src)
 if(cs&&panel.isConnected){
 panel.querySelector('span').textContent=panel.querySelector('canvas')?'Tažením otáčíte, dvěma prsty nebo kolečkem přibližujete.':'3D není dostupné. Zobrazuji náhled.'
 panel.querySelectorAll('button').forEach((b,j)=>label(b,['Oddálit','Výchozí pohled','Přiblížit'][j]))
 }
 }catch{panel.querySelector('span').textContent=t('3D není dostupné.','3D unavailable.')}
}
$('#stage').onclick=$('#expand').onclick=()=>openProject(active)
$('#pause').onclick=()=>{paused=!paused;playback()}
projects.forEach(([key,title,client,type],i)=>{
 if(i<2){
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>feature(i);$('.steps').append(b)
 }
 const card=document.createElement('button')
 card.className=key
 card.innerHTML='<div class="photo"><img loading="lazy" src="'+pic(i)+'.webp" alt=""><span>'+(i<3?'▶':'3D')+'</span></div><h3>'+title+'</h3><small>'+client+' · '+type+'</small>'
 card.onclick=()=>openProject(i);$('.gallery').append(card)
})
feature(0)
for(const [id,title] of [['Wduf4I4ZcaQ','Your Music Taste Is Objectively Wrong'],['AaTNxyxXPhg','How Gaming Ruined My Life'],['rtrBymCGBMI','RLCraft Hardcore Is Pure Chaos']]){
 const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+id
 a.innerHTML='<div class="photo"><img loading="lazy" src="media/yt-'+id+'.webp" alt=""></div><h3>'+title+' ↗</h3>'
 $('.videos').append(a)
}
