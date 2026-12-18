;(()=>{
 const toggle=$('#shelfToggle')
 function showShelf(open){
  window.dismissPreview?.()
  strip.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  toggle.querySelector('span').textContent=open?'Hide previews':'Explore work'
  if(open){
   const tile=strip.children[pos]
   strip.scrollLeft=tile.offsetLeft+(tile.clientWidth-strip.clientWidth)/2
   if(!motionOff)strip.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:260,easing:'ease-out'})
  }
 }
 toggle.onclick=()=>showShelf(strip.hidden)
 if(matchMedia("(min-width: 900px) and (min-height: 740px)").matches)showShelf(true)
 document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#actions'))$('#moreActions[aria-expanded=true]')?.click()
 })
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||dialog.open||root.classList.contains('listening')||!$('#preview').hidden)return
  const more=$('#moreActions[aria-expanded=true]')
  if(more){more.click();more.focus()}
  else if(!strip.hidden){showShelf(false);toggle.focus()}
 },true)
})()
