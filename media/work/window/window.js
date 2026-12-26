(()=>{
'use strict';
const items=[[4380, "Stream", "Quokka", "1,2 l", "Na cesty", "Růžová na cestu", "Termohrnek s brčkem a velkým uchem.", "f9e1df", "812242", 0, 0, 1068, "Velký, nebo malý?", "https://www.desistore.cz/velke-termohrnky-s-brckem/4380-termohrnek-stream-s-brckem-12l-quokka-tmave-ruzovy-8412497403356.html"], [1921, "Swiss Peak", "Swiss Peak", "15″", "Do práce", "Do kanceláře", "Taška na notebook s uchy i popruhem přes rameno.", "d0ebe7", "0b4641", 0, 0, 3052, "Taška, nebo batoh?", "https://www.desistore.cz/tasky-na-notebook/1921-taska-na-notebook-15-swiss-peak-cerna-8714612105962.html"], [3052, "Bizz 16", "XD Design", "16″", "Do práce", "Město na zádech", "Modrý batoh na notebook. Prohlédněte si ho i z boku.", "dce7f8", "19345b", 18987, 18995, 566, "Přibalit na víkend", "https://www.desistore.cz/business-batohy/3052-mestsky-designovy-batoh-bizz16-xd-design-modry-8714612142141.html"], [2943, "Bento Midi", "Mepal", "900 ml", "Na oběd", "Oběd s sebou", "Svačinový box v antracitové barvě. Co se vejde dovnitř?", "fae6b8", "703729", 34553, 34550, 2610, "Box, nebo dóza?", "https://www.desistore.cz/svacinove-boxy/2943-bento-svacinovy-box-midi-900ml-mepal-antracitovy-8720294022534.html"], [2610, "Whim Tropical", "Quokka", "600 ml", "Na oběd", "Oběd v tropech", "Nerezová dóza s motivem tukana.", "ffdfc8", "6c321e", 0, 0, 2612, "Porovnat motivy", "https://www.desistore.cz/termoboxy/2610-termonadoba-na-jidlo-whim-600ml-quokka-tropical-8412497401130.html"], [2612, "Whim Autumn", "Quokka", "600 ml", "Na oběd", "Podzim na stole", "Stejný objem, jiný vzor. Prohlédněte si oba motivy.", "ede5c6", "4a4829", 0, 0, 2610, "Porovnat motivy", "https://www.desistore.cz/termoboxy/2612-termonadoba-na-jidlo-whim-600ml-quokka-autumn-8412497401109.html"], [3810, "Jednorožec", "Melii", "5 dílů", "Na oběd", "Malí strávníci", "Dětská jídelní sada s motivem jednorožce.", "ffe6ed", "7e294b", 27818, 27817, 2943, "Tip na svačinu", "https://www.desistore.cz/detske-sety-nadobi/3810-detsky-jidelni-set-jednorozec-5ks-melii-790693230104.html"], [1068, "Mini", "XD Design", "160 ml", "Na cesty", "Čas na espresso", "Malý cestovní termohrnek pod kávovar.", "f4dfc9", "5c3424", 0, 0, 4380, "Porovnat velikosti", "https://www.desistore.cz/mini-termohrnky/1068-cestovni-termohrnek-do-kavovaru-160ml-xd-design-cerny-8714612108536.html"], [1427, "Bobby Hero", "XD Design", "15,6″", "Do práce", "Notebook na záda", "Černý bezpečnostní batoh na každý den.", "dfebfb", "1e4057", 0, 0, 1897, "Porovnat batohy", "https://www.desistore.cz/batohy-pro-studenty/1427-bezpecnostni-batoh-bobby-hero-regular-156-xd-design-cerny-8714612115411.html"], [1897, "Bobby Soft", "XD Design", "15,6″", "Do práce", "Ráno i večer", "Městský batoh s prostorem na notebook.", "e5ddfd", "47306c", 0, 0, 1427, "Porovnat batohy", "https://www.desistore.cz/batohy-pro-studenty/1897-mestsky-bezpecnostni-batoh-bobby-soft-156-xd-design-cerny-8714612120507.html"], [566, "Bobby 12 l", "XD Design", "12 l", "Na cesty", "Sbaleno za chvíli", "Cestovní obal do kufru i batohu.", "f6e8cd", "664124", 0, 0, 3052, "Co k němu?", "https://www.desistore.cz/cestovni-obaly/566-cestovni-obal-do-kufru-nebo-batohu-bobby-12l-xd-design-8714612110447.html"], [495, "Swiss Peak XXL", "Swiss Peak", "40 l", "Na cesty", "Piknik pro partu", "Velká chladicí taška na cestu k vodě.", "d6efe7", "104d43", 0, 0, 2943, "Co vzít na piknik?", "https://www.desistore.cz/chladici-tasky/495-chladici-taska-xxl-40l-swiss-peak-cerna-8714612095591.html"]],I=false,anchor=I?'ib-vyloha':'ds-vyloha',banner=document.querySelector(I?'.ibx':'#index #content.page-home > #carousel.carousel__homepage');
if(!banner||document.getElementById(anchor)||!Element.prototype.attachShadow||!window.HTMLDialogElement)return;
const base=new URL('.',document.currentScript.src).href, host=document.createElement('div'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
host.id=anchor;
const root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
const svg=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>',heart=svg('M12 21 3 12C-2 5 7 0 12 7 17 0 26 5 21 12Z'),glass=svg('M16 16l6 6M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0'),cube=svg('M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10'),gift=svg('M3 9h18v4H3zM5 13v8h14v-8M12 21V9c-10 1-9-10-3-5l3 5 3-5c6-5 7 6-3 5');
const groups=['Vše',...new Set(items.map(p=>p[4]))],attr=p=>'--paper:#'+p[7]+';--text:#'+p[8],src=(p,alt=false)=>base+(alt?p[10]:typeof p[9]==='number'&&p[9]||p[0])+'.webp',img=(p,alt=false)=>'<img class="'+(p[0]===4380?'cup':'')+'" decoding="async" alt="'+p[1]+' '+p[3]+'" src="'+src(p,alt)+'">',cta=p=>'<a class="cta" href="'+p[13]+'">K produktu '+svg('M3 12h17m-7-7 7 7-7 7')+'</a>',save=p=>'<button class="save" data-save="'+p[0]+'"></button>',key=anchor+'-saved';
let saved=[],persist=true;
try{let raw=JSON.parse(localStorage.getItem(key));if(Array.isArray(raw))saved=items.filter(p=>raw.includes(p[0]))}catch{}
items.push(...items.splice(0,3));
let list=items,cur=0,current=items[0],cat=0,alt=false,mode='',turn=0,active,renderer,frame,drag,token=0,loading=false;
root.innerHTML=`<style>:host{display:block;position:relative;clear:both;scroll-margin-top:135px;color:#113e38;--ink:#113e38;--line:#164c3a2b;--face:Arial,sans-serif;font:16px/1.35 var(--face);text-align:left;letter-spacing:normal}
*{box-sizing:border-box}
section{margin:clamp(22px,3vw,54px) auto;max-width:1376px;padding:0 12px}
section.ib{--ink:#193f1c;color:var(--ink);--face:"IBD Satoshi",Arial,sans-serif;max-width:1310px}
header,.flex,.actions,.cats,.tools,footer,.step,.bottom,.row,.cta,button,.shelf,.top{display:flex;align-items:center}
header,.bottom,.top{justify-content:space-between;gap:14px}
header{margin-bottom:20px;flex-wrap:wrap}
h2,h3,p{margin:0}h2{font:650 clamp(25px,2.4vw,36px)/1.08 var(--face);letter-spacing:-.045em}
.ib h2,.ib h3{font-family:Georgia,serif;font-weight:400}
button,.cta{appearance:none;cursor:pointer;font:600 14px/1.18 var(--face);color:inherit;gap:8px;justify-content:center;min-height:44px;background:transparent;border:0;text-decoration:none;padding:0 14px;border-radius:26px;transition:background .22s,transform .28s,color .22s}
button:hover,.cta:hover{background:#113e3810}
button:active,.cta:active{transform:scale(.97)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #1568a1;outline-offset:3px}
svg{display:block;flex-shrink:0;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.cats{gap:4px;flex-wrap:wrap}.cats button[aria-pressed=true],.solid{background:var(--ink);color:white}
.tools{gap:7px}.tools button,.step button,.close{border:1px solid var(--line);min-width:44px;padding:0 11px}
input{font:16px var(--face);color:var(--ink);width:100%;border:1px solid var(--line);background:#fff;margin:0 0 16px;border-radius:14px;padding:14px}
[hidden]{display:none!important}
.feature{background:var(--paper);color:var(--text);border-radius:24px;min-height:346px;position:relative;display:grid;grid-template-columns:46% 54%;isolation:isolate;overflow:hidden;transition:background .4s}
.info{padding:42px 0 42px clamp(24px,5vw,76px);align-self:center;z-index:2}
small{display:block;font:700 12px/1.3 var(--face);letter-spacing:.11em;text-transform:uppercase}
h3{font:650 clamp(40px,4.7vw,72px)/1.05 var(--face);letter-spacing:-.052em;margin:12px 0}
.info p{font-size:clamp(15px,1.3vw,19px);max-width:37ch;text-wrap:pretty;min-height:2.7em}
.actions{flex-wrap:wrap;gap:9px;margin-top:22px}
.cta{background:var(--text);color:white;padding:0 20px;min-height:48px}
.cta:hover,.solid:hover{background:#112e25;color:white}
.save{border:1px solid currentColor}.save[aria-pressed=true] svg{fill:currentColor}
.scene{position:relative;background:var(--paper);transition:background .4s;display:grid;place-items:center;min-width:0;min-height:352px;overflow:hidden;isolation:isolate}
.art,.art:after,.art:before{display:block;position:absolute;content:"";pointer-events:none}
.art{z-index:-1;inset:0;background:radial-gradient(closest-side at center,#fff9,transparent)}
.art:before{width:76%;height:130%;left:12%;top:14%;border-radius:50% 50% 0 0;background:linear-gradient(145deg,#fff8,transparent 71%);transform:rotate(-18deg);border:1px solid #fff9}
.art:after{width:48%;height:8%;background:radial-gradient(ellipse,var(--text),transparent 68%);opacity:.2;left:26%;bottom:14%;filter:blur(8px)}
.product{width:100%;height:100%;padding:0;border-radius:0;touch-action:pan-y;position:absolute;inset:0}
.product:focus-visible{outline-offset:-5px}.product:hover{background:none}
.product img,.product canvas{position:absolute;left:12%;top:3%;height:83%;width:76%;object-fit:contain;mix-blend-mode:multiply;transition:transform .55s cubic-bezier(.16,.76,.2,1);transform:translate(var(--dx,0),var(--dy,0)) rotate(var(--turn,-5deg));filter:drop-shadow(8px 14px 11px #37151c19)}
.product canvas{mix-blend-mode:normal;transform:none;cursor:grab;height:88%;top:0;left:0;width:100%}
.product canvas:active{cursor:grabbing}
.product img.cup{mix-blend-mode:normal}
.product:hover img{--turn:1deg}
.float{position:absolute;bottom:14px;display:flex;gap:5px}
.float button,.egg{background:#ffffffed;box-shadow:0 3px 14px #2011010e;backdrop-filter:blur(6px)}
.float button:hover,.egg:hover{background:white}
.egg{position:absolute;right:9%;top:14%;border-radius:50%;width:50px;height:50px;padding:0;transform:rotate(9deg)}
.egg svg{width:25px;height:25px}.egg:hover{transform:rotate(-9deg) scale(1.09)}
.egg span{position:absolute;right:0;top:110%;padding:9px 14px;border-radius:24px;white-space:nowrap;pointer-events:none;background:white;color:var(--text);opacity:0;transform:rotate(9deg)}
.egg:is(:hover,:focus-visible) span{opacity:1}
.bottom{margin:14px 0 0}.shelf{overflow-x:auto;gap:9px;min-width:0;padding:5px 3px;scrollbar-width:thin;scrollbar-color:var(--line) transparent;overscroll-behavior-x:contain}
.shelf button{flex:none;padding:5px 14px 5px 6px;min-height:62px;border:1px solid var(--line);border-radius:16px;gap:7px;font-size:13px}
.shelf img{width:48px;height:48px;object-fit:contain;mix-blend-mode:multiply}
.shelf button[aria-current=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);background:var(--paper)}
.step{gap:6px;flex:none;font-variant-numeric:tabular-nums;font-size:13px}.step span{min-width:44px;text-align:center}
.dialog{color:inherit;width:min(760px,94vw);max-height:87dvh;overflow:auto;overscroll-behavior:contain;border:0;border-radius:23px;padding:24px;box-shadow:0 18px 70px #11221535}
.dialog::backdrop{background:#0b211ec2;backdrop-filter:blur(4px)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin-top:16px}
.tile{border-radius:18px;background:var(--paper);color:var(--text);padding:16px;display:flex;flex-direction:column;gap:12px}
.tile img{width:100%;height:clamp(125px,25vh,245px);object-fit:contain;mix-blend-mode:multiply}
.tile img.cup{mix-blend-mode:normal}.tile p{font-size:15px;margin-bottom:auto}
.tile h3{font-size:26px;margin:0}.tile .cta{font-size:14px;padding:0 6px}
.top{margin-bottom:14px}.top h2{font-size:26px}
.dialog .zoom{display:block;width:100%;height:min(64vh,640px);object-fit:contain}
.note{font-size:14px;margin:12px 0}.hint{font-size:13px;opacity:.85}
@media(min-width:861px){.info{min-height:370px;display:flex;flex-direction:column;justify-content:center}.feature{min-height:380px}}
@media(max-width:860px){.feature{grid-template-columns:1fr 1fr}.scene{min-height:300px}header{gap:10px}.cats{order:3;flex-basis:100%}.info{padding:26px 0 26px 25px}.info p{font-size:16px}.actions{gap:8px}.save{font-size:13px}.cta{font-size:14px}.egg{right:6%;top:8%}}
@media(max-width:640px){
section{padding:0 9px;margin:28px auto}.feature{display:flex;flex-direction:column;border-radius:19px}
h2{font-size:24px}.ib h2{font-size:24px}.tools{gap:4px}.tools button{padding:0 7px;font-size:13px}.tools button span{display:none}
header{gap:8px;margin-bottom:12px}.cats{gap:1px;flex-wrap:nowrap;overflow-x:auto}.cats button{padding:0 10px;flex:none;font-size:13px}
.scene{order:-1;min-height:0;height:clamp(239px,67vw,317px)}.product img{height:78%}.info{padding:12px 19px 21px;width:100%}.info p{font-size:15px;min-height:0}
h3{font-size:38px;margin:7px 0}.info small{font-size:11px}.actions{margin-top:16px;flex-wrap:nowrap}.actions button,.actions a{padding:0 13px;min-height:46px;font-size:13px}
.bottom{display:block;margin-top:9px}.step{justify-content:center;margin-top:9px;gap:12px}.shelf button{min-height:54px}.shelf img{height:40px;width:40px}
.float{bottom:6px}.float button{font-size:13px;padding:0 12px}.dialog{padding:14px}.grid{gap:7px}.tile{padding:10px;gap:8px}.tile h3{font-size:21px}.tile small{font-size:10px}.tile p,.tile .cta{font-size:13px}.tile .save{padding:0 4px}.top h2{font-size:22px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
.shelf{position:relative}.tile h3,.tile p{overflow-wrap:anywhere}.dialog{max-width:96vw}.empty p{margin-bottom:10px}@media(max-width:370px){.actions{flex-wrap:wrap}.tile .cta svg{display:none}.tile h3{font-size:18px}.cats button{padding:0 7px}.tools button{padding:0 6px}}
.product:has(img:not(.cup):not([hidden])){mix-blend-mode:multiply}.product img:not(.cup){mix-blend-mode:normal}.info .actions .save{min-width:108px}button:disabled{cursor:progress}.feature:has(.product canvas) .art:after{opacity:.13}
</style><section class="${I?'ib':''}" aria-labelledby="heading"><header><h2 id="heading">${I?'Objevte Peru':'Výloha'}</h2><div class="cats" aria-label="Kategorie">${groups.map((g,i)=>'<button data-group="'+i+'" aria-pressed="'+(i===0)+'">'+g+'</button>').join('')}</div>
<div class="tools"><button class="search" aria-label="Hledat ve výloze" aria-expanded="false">${glass}</button><button class="saved">${heart}<span>Můj výběr</span><b>0</b></button></div></header>
<input hidden type="search" maxlength="64" aria-label="Hledat ve výloze" placeholder="${I?'Zkuste třeba kakao':'Zkuste třeba batoh'}">
<div class="empty" hidden><p>Tomu žádný produkt neodpovídá.</p><button class="solid">Zobrazit vše</button></div>
<div class="feature"><div class="info"><div class="copy" aria-live="polite" aria-atomic="true"></div><div class="actions"></div></div>
<div class="scene"><div class="art"></div><button class="product"></button><div class="float"><button class="spin"></button><button class="zoom" aria-label="Zvětšit fotografii">${glass}</button></div>
<button class="egg">${gift}<span></span></button></div></div>
<div class="bottom"><div class="shelf" aria-label="Produkty"></div><div class="step"><button class="prev" aria-label="Předchozí produkt">${svg('M15 5l-7 7 7 7')}</button><span></span><button class="next" aria-label="Další produkt">${svg('M9 5l7 7-7 7')}</button></div></div>
<dialog class="dialog" aria-labelledby="title"><div class="top"><h2 id="title"></h2><button class="close" aria-label="Zavřít">${svg('M6 6l12 12M6 18 18 6')}</button></div><div class="details"></div></dialog></section>`;
banner.after(host);
const scene=$('.scene'),product=$('.product'),dialog=$('dialog'),input=$('input'),shelf=$('.shelf');
function marks(){
 $('.saved b').textContent=saved.length; $('.saved').setAttribute('aria-label','Můj výběr, počet produktů '+saved.length);
 for(let b of all('[data-save]')){
  let yes=saved.some(p=>String(p[0])===b.dataset.save);
  b.setAttribute('aria-pressed',yes);b.innerHTML=heart+(yes?(b.closest('.tile')?'Odebrat':'Uloženo'):'Uložit');
 }
}
function modal(title,rows,kind='pair',note=''){
 mode=kind;$('#title').textContent=title;
 $('.details').innerHTML=kind==='zoom'?'<img class="zoom" src="'+src(current,alt)+'" alt="'+current[1]+'">':
 (note?'<p class="note">'+note+'</p>':'')+(rows.length?'<div class="grid">'+rows.map(p=>'<article class="tile" style="'+attr(p)+'">'+img(p)+'<small>'+p[2]+' · '+p[3]+'</small><h3>'+p[1]+'</h3><p>'+p[6]+'</p>'+cta(p)+save(p)+'</article>').join('')+'</div>':'<p>Klepněte na srdíčko u produktu. Tady pak uvidíte vybrané kousky vedle sebe.</p>');
 marks();if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
}
function collection(){modal('Můj výběr',saved,'saved',saved.length?(persist?'Výběr je uložený v tomto prohlížeči.':'Výběr zůstane do zavření stránky.'):'')}
function release(o){if(!o)return;const seen=new Set();function drop(v){if(v&&!seen.has(v)){seen.add(v);v.dispose?.()}}o.scene.traverse(n=>{drop(n.geometry);for(let m of [].concat(n.material||[])){Object.values(m).filter(x=>x?.isTexture).forEach(drop);drop(m)}});drop(o.scene.environment)}
function stop(){
 token++;cancelAnimationFrame(frame);drag=null;loading=false;release(active);active=null;renderer?.renderLists.dispose();renderer?.domElement.remove();if(product.firstChild)product.firstChild.hidden=false;
}
function draw(){
 if(!active)return;
 const {model,tilt,camera,scene}=active,canvas=renderer.domElement,w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);
 model.rotation.set(tilt,turn,0,'YXZ');camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera)
}
function ctrl(){
 const text=loading?'Načítám…':active?'Zpět na fotku':current[10]?(alt?'První snímek':'Druhý snímek'):'Otočit ve 3D';
 $('.spin').hidden=!current[9];$('.spin').innerHTML=(current[10]?svg('M3 8h18l-5-5M21 16H3l5 5'):cube)+text;$('.spin').disabled=loading;
 product.setAttribute('aria-label',active?'Otočit tažením, klepnutím nebo šipkami':current[9]?text:'Zvětšit fotografii');
}
function zoom(){modal(current[1]+' · '+current[3],[],'zoom')}
async function spin(){
 if(loading)return;
 if(active){stop();ctrl();return}
 if(current[10]){alt=!alt;product.innerHTML=img(current,alt);ctrl();return}
 if(!current[9])return zoom();
 const n=++token;loading=true;ctrl();
 try{
  const lib=await import(base+'models.js');if(n!==token)return;
  if(!renderer){renderer=lib.renderSurface();renderer.setPixelRatio(Math.min(1.75,devicePixelRatio||1));renderer.domElement.addEventListener('webglcontextlost',()=>{stop();renderer=null;ctrl()})}
  const o=await lib.make(current[9],renderer,base);if(n!==token){release(o);return}
  active=o;product.append(renderer.domElement);product.firstChild.hidden=true;turn=-.22;draw();
  if(!reduce.matches){let start=performance.now();const enter=t=>{let k=Math.min(1,(t-start)/850);turn=-.22-1.3*(1-k)**3;draw();if(k<1)frame=requestAnimationFrame(enter)};frame=requestAnimationFrame(enter)}
 }catch(e){if(n!==token)return;stop();modal('3D se nepodařilo načíst',[current],'photo','Zkuste fotografii nebo otevřete detail produktu.')}
 loading=false;ctrl()
}
if(window.ResizeObserver)new ResizeObserver(draw).observe(scene);
function rotate(delta){cancelAnimationFrame(frame);turn+=delta;frame=requestAnimationFrame(draw)}
let moved=false;
product.onpointerdown=e=>{moved=false;if(active){drag=e.clientX;product.setPointerCapture(e.pointerId)}};
product.onpointermove=e=>{if(active&&drag!=null){let d=e.clientX-drag;if(Math.abs(d)>3||moved){moved=true;drag=e.clientX;rotate(d*.016)}}else if(!active&&e.pointerType==='mouse'&&!reduce.matches){let r=product.getBoundingClientRect();product.style.setProperty('--dx',(e.clientX-r.left-r.width/2)*.05+'px');product.style.setProperty('--dy',(e.clientY-r.top-r.height/2)*.055+'px')}};
product.onpointerup=product.onpointercancel=()=>{drag=null};product.onpointerleave=()=>{product.style.removeProperty('--dx');product.style.removeProperty('--dy')};product.ondragstart=()=>false;
product.onclick=e=>{if(moved&&e.detail){moved=false;return}active?rotate(Math.PI/2):spin()};
product.onkeydown=e=>{if(active&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();rotate(e.key==='ArrowRight'?.45:-.45)}};
function show(i,focus=false){
 stop();alt=false;cur=(i+list.length)%list.length;const p=current=list[cur];
 $('.feature').style.cssText=attr(p);$('.copy').innerHTML='<small>'+p[2]+' · '+p[3]+'</small><h3>'+p[1]+'</h3><p>'+p[6]+'</p>';$('.actions').innerHTML=cta(p)+save(p);
 product.innerHTML=img(p);$('.egg span').textContent=p[12];$('.egg').setAttribute('aria-label',p[12]);ctrl();marks();
 $('.step span').textContent=(cur+1)+' / '+list.length;$('.step').hidden=list.length<2;
 const a=all('.shelf button');a.forEach((b,j)=>{b.setAttribute('aria-current',j===cur);b.tabIndex=j===cur?0:-1});
 const button=a[cur];if(focus)button.focus({preventScroll:true});
 shelf.scrollTo({left:button.offsetLeft-shelf.offsetLeft+(button.offsetWidth-shelf.clientWidth)/2,behavior:reduce.matches?'auto':'smooth'});
 if(!reduce.matches&&product.animate)product.animate([{opacity:.32,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'})
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function filter(g=0){
 cat=g;stop();const q=norm(input.value.trim());
 list=items.filter(p=>(!cat||p[4]===groups[g])&&norm(p.slice(1,7).join(' ')).includes(q));
 all('.cats button').forEach((b,i)=>b.setAttribute('aria-pressed',g===i));$('.empty').hidden=!!list.length;
 $('.feature').hidden=$('.bottom').hidden=!list.length;if(!list.length)return;
 shelf.innerHTML=list.map((p,i)=>'<button data-slide="'+i+'" style="'+attr(p)+'" aria-label="'+p[1]+' '+p[3]+'">'+img(p).replace(base,base+'thumb/').replace('<img','<img loading="lazy"')+p[1]+(p[1]==='Cacao Chips'?' '+p[3]:'')+'</button>').join('');
 show(0)
}
input.oninput=()=>filter();input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();$('.search').click()}};
$('.search').onclick=()=>{input.hidden=!input.hidden;$('.search').setAttribute('aria-expanded',!input.hidden);if(input.hidden){input.value='';filter(cat);$('.search').focus()}else input.focus()};
$('.empty button').onclick=()=>{input.value='';filter();input.focus()};
$('.prev').onclick=()=>show(cur-1);$('.next').onclick=()=>show(cur+1);$('.spin').onclick=spin;$('.zoom').onclick=zoom;
$('.egg').onclick=()=>modal(current[12],[current,items.find(p=>p[0]===current[11])]);
$('.saved').onclick=collection;$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
shelf.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();show(e.key==='Home'?0:e.key==='End'?list.length-1:cur+(e.key==='ArrowRight'?1:-1),true)}};
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.slide!=null)show(+d.slide);
 if(d.group!=null){input.value='';filter(+d.group)}
 if(d.save!=null){
 const p=items.find(p=>String(p[0])===d.save);saved=saved.includes(p)?saved.filter(x=>x!==p):[...saved,p];
 try{localStorage.setItem(key,JSON.stringify(saved.map(x=>x[0])))}catch{persist=false}
 if(dialog.open&&mode==='saved'){collection();$('.close').focus()}else marks()
 }
});
if(I)banner.addEventListener('click',e=>{
 const item=e.target.closest('button.ibs-item');if(!item||dialog.open)return;
 const k=item.closest('.ibx-slide')?.dataset.key,label=item.getAttribute('aria-label')||'';
 const fruit=k==='aguaje',chips=k==='cacao'&&!/plod|kakaovník/i.test(label);
 const rows=fruit?['aguaje',9522]:chips?[13052,200]:[10054,10060];
 modal(fruit?'Z Amazonie':chips?'Dvě velikosti na cesty':'Kakao na dva způsoby',rows.map(id=>items.find(p=>p[0]===id)),'pair',fruit?'Objevte plody palmy aguaje a pryskyřici stromu copaiba.':chips?'Menší balení do kapsy, větší na společný výlet.':'Do hrnku zkuste prášek, do ranní kaše pár kakaových úlomků.')
});
filter();if(location.hash==='#'+anchor)requestAnimationFrame(()=>host.scrollIntoView())
})();
