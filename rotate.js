// A horizontal turntable from the studio render. Never load a model in the client.
function rotateProduct(host,t,icon,options={}){
 const {folder='media/peak-spin/',name='Swiss Peak'}=options
 const count=48,wrap=n=>(n%count+count)%count
 const path=(n,hd=false)=>folder+(hd?'hd':'s')+'/'+String(wrap(n)).padStart(2,'0')+'.webp'
 const hint=matchMedia('(pointer:coarse)').matches
  ?t('Otáčejte tažením. Přiblížíte dvěma prsty.','Drag to rotate. Pinch to zoom.')
  :t('Tažením otáčíte, kolečkem přiblížíte.','Drag to rotate. Scroll to zoom.')
 host.innerHTML='<div class="turntable"><div class="surface" tabindex="0" role="slider" aria-label="360°" aria-valuemin="0" aria-valuemax="47"><img alt="" draggable="false"></div><div class="tools"><div class="quality"></div><span role="status">'+hint+'</span><div class="adjust"></div></div></div>'
 const table=host.firstChild, surface=table.firstChild, img=surface.firstChild, status=table.querySelector('span')
 surface.setAttribute('aria-label',name+' 360°')
 const quality=table.querySelector('.quality'),adjust=table.querySelector('.adjust')
 const first=wrap(options.frame||0)
 let frame=first,zoom=1,x=0,y=0,hd=false,timeout,request=0,disposed=false
 const pointers=new Map()
 const button=(container,text,name,fn)=>{
   const b=document.createElement('button')
   b.innerHTML=text
   b.title=name
   b.setAttribute('aria-label',name)
   b.onclick=fn
   container.append(b)
   return b
 }
 const standard=button(quality,t('Běžná','Standard'),t('Běžná kvalita','Standard quality'),()=>setHD(false))
 const high=button(quality,'HD',t('Vyšší kvalita','Higher quality'),()=>setHD(true))
 button(adjust,icon('M15 5l-7 7 7 7'),t('Otočit doleva','Rotate left'),()=>rotate(-1))
 const minus=button(adjust,icon('M5 12h14'),t('Oddálit','Zoom out'),()=>scale(zoom/1.3))
 button(adjust,icon('M4 10a8 8 0 1 1 2 8M4 4v6h6'),t('Výchozí pohled','Reset view'),reset)
 const plus=button(adjust,icon('M5 12h14M12 5v14'),t('Přiblížit','Zoom in'),()=>scale(zoom*1.3))
 button(adjust,icon('M9 5l7 7-7 7'),t('Otočit doprava','Rotate right'),()=>rotate(1))
 function setHD(v){
  hd=v
  standard.setAttribute('aria-pressed',!hd)
  high.setAttribute('aria-pressed',hd)
  refresh()
 }
 // Keep the last complete frame visible while a new angle is loading.
 function refresh(){
  const ticket=++request
  clearTimeout(timeout)
  surface.setAttribute('aria-valuenow',frame)
  surface.setAttribute('aria-valuetext',frame*360/count+'°')
  const s=path(frame)
  status.textContent=hint
  function load(detail){
   if(disposed||request!==ticket)return
   const image=new Image()
   image.src=path(frame,detail)
   return image.decode().then(()=>{
    if(disposed||request!==ticket)return
    img.src=image.src
    if(detail)status.textContent=hint
   }).catch(()=>{
    if(request===ticket)status.textContent=detail?t('HD není dostupné.','HD unavailable.'):t('Úhel se nepodařilo načíst.','Couldn’t load this angle.')
   })
  }
  const ready=img.getAttribute('src')===s?Promise.resolve():load(false)
  if(hd)timeout=setTimeout(async()=>{
    await ready
    if(disposed||ticket!==request)return
    status.textContent=t('Načítám HD…','Loading HD…')
    load(true)
  },120)
 }
 function rotate(n){frame=wrap(frame+n);refresh()}
 function scale(value,px=0,py=0){
  const next=Math.max(1,Math.min(options.limit||3,value))
  const clamp=(n,max)=>Math.max(-max,Math.min(max,n))
  const width=Math.min(surface.clientWidth,surface.clientHeight*(options.aspect||4/3))
  x=clamp(px+(x-px)*next/zoom,width*(next-1)/2)
  y=clamp(py+(y-py)*next/zoom,width*(next-1)/(2*(options.aspect||4/3)))
  zoom=next
  img.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')'
  minus.disabled=zoom<=1
  plus.disabled=zoom>=(options.limit||3)
 }
 function reset(){frame=0;scale(1);refresh()}
 surface.onkeydown=e=>{
  const action={ArrowLeft:()=>rotate(-1),ArrowRight:()=>rotate(1),Home:reset,End:()=>{frame=count-1;refresh()},'+':()=>plus.click(),'=':()=>plus.click(),'-':()=>minus.click()}[e.key]
  if(action){e.preventDefault();action()}
 }
 surface.onwheel=e=>{
  e.preventDefault()
  const r=surface.getBoundingClientRect()
  scale(zoom*Math.exp(-Math.max(-100,Math.min(100,e.deltaY))*.003),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
 }
 let remainder=0
 const distance=()=>{const [a,b]=pointers.values();return Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
 surface.onpointerdown=e=>{
  surface.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,e)
  remainder=0
 }
 surface.onlostpointercapture=surface.onpointercancel=surface.onpointerup=e=>pointers.delete(e.pointerId)
 surface.onpointermove=e=>{
  const last=pointers.get(e.pointerId)
  if(!last)return
  const gap=pointers.size===2?distance():0
  pointers.set(e.pointerId,e)
  if(gap){scale(zoom*distance()/gap);return}
  if(e.shiftKey&&zoom>1){x+=e.clientX-last.clientX;y+=e.clientY-last.clientY;scale(zoom);return}
  remainder+=(e.clientX-last.clientX)*count/Math.min(surface.clientWidth,760)
  const steps=Math.trunc(remainder)
  if(steps){remainder-=steps;rotate(steps)}
 }
 setHD(false)
 scale(1)
 // Warm the lightweight sequence only after opening this view. HD is per angle.
 let next=1
 async function warm(){
  while(!disposed&&next<count){
   const n=next++,image=new Image()
   image.fetchPriority='low'
   image.src=path(first+(n%2?-(n+1)/2:n/2))
   try{await image.decode()}catch{}
  }
 }
 if(!navigator.connection?.saveData){warm();warm();warm()}
 return ()=>{disposed=true;clearTimeout(timeout);pointers.clear()}
}
