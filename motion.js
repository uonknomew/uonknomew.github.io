const hero=document.querySelector('.hero')
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 hero.onpointermove=e=>{
 const b=hero.getBoundingClientRect()
 hero.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*24+'deg')
 hero.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*19+'deg')
 }
 hero.onpointerleave=()=>{hero.style.removeProperty('--ry');hero.style.removeProperty('--rx')}
}
const watch=document.querySelector('#watch')
watch.addEventListener('click',event=>{
 if(location.protocol!=='https:'||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 const frame=document.createElement('iframe')
 frame.title='Everything New in Matcha Flavoured 1.12.10'
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.allowFullscreen=true
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://www.youtube-nocookie.com/embed/ZiOHUfMmDpI?autoplay=1'
 watch.replaceWith(frame)
 frame.focus()
})
const copy=document.querySelector('#copy')
if(navigator.clipboard){
 copy.hidden=false
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText('https://uonknomew.github.io/#links');copy.textContent='Link copied'}
  catch{location.hash='links';copy.textContent='Copy address bar'}
  setTimeout(()=>copy.textContent='Copy links page',2400)
 }
}
