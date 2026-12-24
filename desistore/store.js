(() => {
'use strict'
const $ = s=>document.querySelector(s)
const svg = id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const byId = id=>catalog.find(p=>p.id===Number(id))
const photo = (p,alt=false)=>'views/'+(alt?p.alt:p.image)
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const descriptions={
 4380:['Termohrnek s brčkem','Velké ucho se dobře drží a díky nerezovému brčku nemusíte sundávat víčko. Nápoj zůstane teplý až 8 hodin nebo studený až 16 hodin.'],
 1921:['Taška na notebook','Notebook do velikosti 15″ patří do hlavní kapsy. Klíče a další drobnosti budete mít po ruce v přední kapse. Noste ji za ucha nebo přes rameno.'],
 3052:['Batoh na notebook','Do modrého batohu s polstrovanými zády se vejde i 16″ notebook. Kromě přihrádek uvnitř má také skryté kapsy na cennosti.'],
 2943:['Krabička na svačinu','Oddělené přihrádky udrží ovoce stranou od pečiva. V krabičce najdete i vidličku.'],
 2610:['Termonádoba na jídlo','Pod víčkem s tukanem zůstane oběd teplý až 6 hodin. Studený salát vydrží v nerezové nádobě až 8 hodin.'],
 2612:['Termonádoba na jídlo','Nerezová nádoba s podzimním vzorem udrží polévku teplou až 6 hodin nebo ovocný salát studený až 8 hodin.'],
 3810:['Dětská jídelní sada','K talíři a misce s jednorožcem patří také příbor a dětská lahvička na pití.'],
 1068:['Termohrnek na kávu','Na espresso nebo lungo cestou do práce. Malý hrnek má dvojitou stěnu z nerezové oceli.'],
 1427:['Batoh na notebook','Polstrovaná záda zpříjemní cestu do kanceláře. Do skrytých kapes schováte peněženku i telefon.'],
 1897:['Městský batoh','Pod skrytými zipy je místo na notebook do velikosti 15,6″. Karty můžete uložit do kapsy, která brání jejich bezkontaktnímu čtení.'],
 566:['Cestovní obal na oblečení','Uložte oblečení do obalu a stáhněte ho zipy. V kufru nebo batohu vám zbude víc místa.'],
 495:['Chladicí taška','Na výlet k vodě i na piknik pro celou partu. Dovnitř se vejde až deset lahví po litru a půl.']
}
const tips=[
 [4380,'Velká žízeň?','Velký hrnek.','Růžový termohrnek s brčkem na ledovou kávu i horký čaj.','#ffdfeb','#56162e','#f5a6c7','#ffef9c'],
 [1921,'Do práce','nalehko.','Taška s místem na notebook a vlastní kapsou na drobnosti.','#dcf2eb','#113f39','#9dd6c7','#f9f8d7'],
 [2610,'Teplý oběd','kdekoliv.','Termonádoba s tukanem udrží jídlo teplé až šest hodin.','#ffebce','#572f1b','#ffc18f','#f4ffc8']
]
const fullName=p=>p.name.startsWith(p.brand)?p.name:p.brand+' '+p.name
let current=0
function feature(i,animate=true){
 current=(i+tips.length)%tips.length
 const [id,a,b,text,paper,tone,orb,tag]=tips[current], p=byId(id), art=$('.art'), im=$('.art img')
 for(const [k,v] of Object.entries({paper,tone,orb,tag}))$('.hero').style.setProperty('--'+k,v)
 $('#maker').textContent=fullName(p)
 $('h1').innerHTML=a+'<br>'+b
 $('#intro').textContent=text
 $('.badge').textContent=p.size
 art.setAttribute('aria-label','Prohlédnout '+fullName(p))
 im.className=p.shape==='cup'?'':p.shape==='bag'?'flat':'setting'
 im.src=p.shape==='cup'?'../media/work/stream/cup1000.webp':photo(p)
 ;[...$('.dots').children].forEach((el,k)=>el.setAttribute('aria-pressed',String(k===current)))
 if(!calm&&animate){
   im.animate([{opacity:.1,transform:'rotate(8deg) translateY(28px) scale(.92)'},{opacity:1,transform:getComputedStyle(im).transform}],{duration:540,easing:'cubic-bezier(.16,.84,.29,1)'})
   $('.copy').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:300})
 }
}
tips.forEach(([id],i)=>{
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',fullName(byId(id)))
 btn.onclick=()=>feature(i)
 $('.dots').append(btn)
})
$('.next').onclick=()=>feature(current+1)
$('.prev').onclick=()=>feature(current-1)
let start=null,swiped=false
$('.art').onpointerdown=e=>{start=e.clientX;swiped=false}
$('.art').onpointerup=e=>{
 if(start!=null&&Math.abs(start-e.clientX)>45){swiped=true;feature(current+Math.sign(start-e.clientX))}
 start=null
}
$('.art').onclick=e=>{if(!swiped||!e.detail)open(byId(tips[current][0]))}
$('#openHero').onclick=()=>open(byId(tips[current][0]))
const incoming=new URLSearchParams(location.search)
const spotlight=Number(incoming.get('tip') || incoming.get('item'))
feature(Math.max(0,tips.findIndex(([id])=>id===spotlight)),false)
const savedKey='desistore-srdce-1'
const saved=new Set()
try{JSON.parse(localStorage.getItem(savedKey)||'[]').filter(byId).forEach(id=>saved.add(id))}catch{}
const groups=['Vše','Na cesty','Do práce','Na oběd']
let group=0,likes=false,selected
const query=$('#query'), list=$('#items'), dialog=$('#detail'), picture=$('#picture'), img=$('#picture img'), view=$('#view')
function mark(b,p){
 const yes=saved.has(p.id)
 b.setAttribute('aria-pressed',String(yes))
 b.setAttribute('aria-label',(yes?'Odebrat z oblíbených, ':'Přidat do oblíbených, ')+fullName(p))
}
function sync(){
 $('#saved b').hidden=!saved.size;$('#saved b').textContent=saved.size
 $('#saved').setAttribute('aria-pressed',String(likes))
 $('#saved').setAttribute('aria-label','Oblíbené, '+saved.size)
 for(const b of list.querySelectorAll('.save'))mark(b,byId(b.dataset.id))
 if(selected)mark($('#detail .save'),selected)
}
function heart(p){
 if(saved.has(p.id))saved.delete(p.id);else saved.add(p.id)
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
 if(likes)render();else sync()
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function render(){
 const q=norm(query.value)
 const results=catalog.filter(p=>{
   const hay=norm([p.name,p.brand,p.category,p.size,p.description,...descriptions[p.id]].join(' '))
   return (!likes||saved.has(p.id))&&(!group||p.category===groups[group])&&q.split(/\s+/).every(w=>hay.includes(w))
 })
 $('#heading').textContent=likes?'Oblíbené':q?'Výsledky hledání':group?groups[group]:'Výběr na každý den'
 $('#count').textContent='Počet výrobků '+results.length
 ;[...$('.filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
 $('.empty').hidden=!!results.length
 $('.empty p').textContent=likes&&!saved.size?'Klepněte na srdíčko u výrobku a najdete ho tady.':'Nic jsme nenašli. Zkuste třeba „hrnek“ nebo „batoh“.'
 list.innerHTML=results.map(p=>'<article style="--tint:'+p.paper+'"><button class="product" data-id="'+p.id+'"><span class="photo"><img alt="" loading="lazy" class="'+(p.shape==='cup'?'':p.category==='Na oběd'?'setting':'flat')+'" src="'+photo(p)+'"></span><small>'+p.brand+'<span>'+p.size+'</span></small><strong>'+p.name+'</strong><em>'+descriptions[p.id][0]+'</em></button><button class="round save" data-id="'+p.id+'">'+svg('heart')+'</button></article>').join('')
 sync()
}
function browse(){ $('#vyber').scrollIntoView({behavior:calm?'instant':'smooth'}) }
function choose(i,only=false){
 likes=only;group=i;query.value='';$('.hero').hidden=likes;render()
}
groups.forEach((g,i)=>{
 const b=document.createElement('button')
 b.textContent=g
 b.onclick=()=>{group=i;if(!i&&!likes){query.value='';$('.hero').hidden=false}render();browse()}
 $('.filters').append(b)
})
document.querySelectorAll('nav a').forEach((a,i)=>a.onclick=e=>{e.preventDefault();choose(i+1);browse()})
$('#saved').onclick=()=>{choose(0,!likes);if(!likes)browse()}
$('#reset').onclick=()=>{choose(0);browse()}
query.oninput=()=>{group=0;likes=false;$('.hero').hidden=!!query.value.trim();render()}
$('form').onsubmit=e=>{e.preventDefault();query.blur();browse()}
list.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const p=byId(b.dataset.id)
 if(b.classList.contains('save'))heart(p);else open(p)
}
$('#detail .save').onclick=()=>heart(selected)
render()

// Both views use rendered angles. The original models stay off the public site.
let alt=false,dispose
const rotation=$('#rotation')
function stop(){
 dispose?.();dispose=null
 rotation.hidden=true;rotation.replaceChildren();picture.hidden=false
 picture.classList.remove('zoomed')
}
function photoView(){
 img.src=selected.shape==='cup'?'../media/work/stream/cup1000.webp':photo(selected,alt)
 picture.className=selected.shape==='cup'||selected.category==='Na oběd'?'':'flat'
 picture.setAttribute('aria-label','Zvětšit fotografii')
 view.hidden=!(selected.shape||selected.alt)
 view.innerHTML=selected.alt?(alt?'První fotka':'Další fotka'):svg('turn')+'Otočit o 360°'
 $('#notice').textContent='Cenu i možnost nákupu najdete na DESISTORE.'
}
function showRotation(){
 view.hidden=false
 const cup=selected.shape==='cup'
 rotation.className=cup?'cup':'bag'
 picture.hidden=true;rotation.hidden=false
 dispose=rotateProduct(rotation,cs=>cs,path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>',{
   name:fullName(selected),folder:cup?'views/stream/':'../media/peak-spin/',pixels:cup?[1152,1536]:undefined,aspect:cup?.75:4/3,limit:cup?1.8:2
 })
 view.textContent='Fotografie'
 $('#notice').textContent='Tažením produkt otočíte. Po zastavení se obrázek doostří.'
}
view.onclick=()=>{
 if(selected.alt){alt=!alt;photoView();return}
 if(dispose){stop();photoView();return}
 showRotation()
 rotation.querySelector('.surface').focus({preventScroll:true})
}
picture.onclick=()=>picture.setAttribute('aria-label',picture.classList.toggle('zoomed')?'Zmenšit fotografii':'Zvětšit fotografii')
function open(p,historyMode='push'){
 stop();selected=p;alt=false
 $('.visual').style.setProperty('--tint',p.paper)
 $('#label').textContent=descriptions[p.id][0]+' · '+p.size
 $('#name').textContent=fullName(p)
 $('#desc').textContent=descriptions[p.id][1]
 $('#shop').href=p.href;img.alt=fullName(p)
 if(p.shape)showRotation()
 else photoView()
 mark($('#detail .save'),p)
 const related=byId(p.next)
 $('#also').innerHTML='<img alt="" src="'+photo(related)+'"><span><small>Mohlo by se vám líbit</small>'+fullName(related)+'</span>'+svg('arrow')
 $('#also').onclick=()=>open(related,'replace')
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;$('#close').focus({preventScroll:true})
 const u=new URL(location.href);u.searchParams.set('item',p.id)
 if(historyMode==='push')history.pushState({detail:true},'',u)
 if(historyMode==='replace')history.replaceState(history.state,'',u)
}
function dismiss(){
 if(history.state?.detail){history.back();return}
 const u=new URL(location.href);u.searchParams.delete('item');history.replaceState(null,'',u);dialog.close();stop()
}
$('#close').onclick=dismiss
dialog.oncancel=e=>{e.preventDefault();dismiss()}
dialog.onclick=e=>{if(e.target===dialog)dismiss()}
function visit(){
 const p=byId(new URL(location.href).searchParams.get('item'))
 if(p)open(p,'none')
 else if(dialog.open){dialog.close();stop()}
}
window.onpopstate=visit
visit()
})()
