const hero=document.querySelector('.hero')
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 hero.onpointermove=e=>{
 const b=hero.getBoundingClientRect()
 hero.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*24+'deg')
 hero.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*19+'deg')
 }
 hero.onpointerleave=()=>{hero.style.removeProperty('--ry');hero.style.removeProperty('--rx')}
}
