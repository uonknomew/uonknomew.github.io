// The heading keeps a single accessible name while its visual signature changes.
;(() => {
  const title = $('#signature'), given = $('#given'), family = $('#family'), mark = $('#mark')
  const intro = $('#intro'), toggle = $('#motionToggle')
  const short = 'Bárt', full = t('Bartoloměj', 'Bartholomew')
  const brand = $('.brand'), wordmark = brand.querySelector('.brandName'), small = wordmark.firstElementChild
  const surname = family.textContent
  wordmark.dataset.long = full+' '+surname
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const key = 'folio-signature'
  let paused = !!quiet, visible = false, timer, active = short, visits = 0, style = 0
  let airborne = []
  // Chance of the nickname, every time the name changes. Otherwise the two names take turns.
  const rare = .01
  try { paused ||= localStorage.getItem(key) === 'still' } catch {}
  label(mark, t('Změnit jméno', 'Change name'))
  // Measure the actual typeface. Czech and English have different widths, as do the two handles.
  const ruler = document.createElement('span')
  ruler.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;line-height:1;letter-spacing:-.043em;pointer-events:none'
  ruler.setAttribute('aria-hidden','true')
  title.append(ruler)
  title.classList.add('live')
  const place = (el, x, y, size) => {
    el.style.setProperty('--x', x+'px')
    el.style.setProperty('--y', y+'px')
    el.style.setProperty('--size', size+'px')
  }
  // Blur runs as its own, shorter animation. A filtered letter is drawn soft, and
  // dropping the filter on the last frame made it snap sharp.
  const soften=(el,from,timing)=>airborne.push(el.animate([{filter:from},{filter:'blur(0px)'}],{...timing,duration:timing.duration*.6}))
  function units(el){
    ruler.replaceChildren(...Array.from(el.children).filter(n=>n.tagName==='I').map(n=>n.cloneNode(true)))
    if(!ruler.children.length) ruler.textContent = el.textContent
    for(const i of ruler.children)i.style.cssText='display:inline-block;font-style:normal'
    return ruler.getBoundingClientRect().width/100
  }
  function fit(moving=false){
    const W = title.clientWidth, H = title.clientHeight
    const base = parseFloat(getComputedStyle(title).fontSize)
    const stacked = H > base*1.5, alias = title.classList.contains('alias')
    const a=units(given), b=units(family)
    const before = [mark,family].map(el=>el.getBoundingClientRect())
    if(stacked){
      const size=Math.min(H/2, W/b)
      const firstSize=Math.min(size, (W-size*1.02)/a)
      if(alias){
        const big=Math.min(W*.95/a,size*.95)
        place(given,(W-big*a)/2,H*.71-big/2,big)
        place(mark,(W-size*.74)/2,H*.024,size*.74)
      }else{
        place(given,0,H*.25-firstSize/2,firstSize)
        place(mark,W-size*.94,H*.25-size*.45,size*.9)
      }
      place(family,0,H*.75-size/2,size)
    }else{
      const size=Math.min(W/(a+(alias?0:b)+1.44),H)
      const pad=(W-size*(a+(alias?0:b)+1))/(alias?3:2)
      const y=(H-size)/2
      place(given,alias?pad:0,y,size)
      place(mark,a*size+pad*(alias?2:1),y,size)
      place(family,W-b*size,y,size)
    }
    if(moving && !reduced.matches){
      for(const [i,el] of [mark,family].entries()){
        const end=el.getBoundingClientRect(), start=before[i]
        if(!end.width||!start.width||alias&&i)continue
        const dx=start.left-end.left+(start.width-end.width)/2
        const dy=start.top-end.top+(start.height-end.height)/2
        const flight={duration:680,easing:'cubic-bezier(.18,.8,.21,1)'}
        airborne.push(el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+start.width/end.width+')'}, {transform:'none'}],flight))
        soften(el,'blur(5px)',flight)
      }
    }
  }
  function show(next, secret='', animate=true){
    active=next
    for(const animation of airborne)animation.cancel()
    airborne=[]
    const alias=next==='uonknomew'
    title.classList.toggle('alias',alias)
    title.classList.toggle('frozen',paused)
    intro.dataset.secret=alias?next:secret
    const glyphs=Array.from(next,letter=>{
      const el=document.createElement('i')
      el.textContent=letter
      return el
    })
    given.replaceChildren(...glyphs)
    wordmark.dataset.secret=intro.dataset.secret
    small.textContent=alias?next:next+' '+surname
    const moving=animate&&!reduced.matches
    fit(moving && visible)
    if(moving){
      const effects=[
        'translateY(.32em) rotate(5deg)',
        'perspective(420px) rotateX(-84deg)',
        'translateX(.24em) scale(.91)',
        'translateY(-.22em) scale(1.05)'
      ]
      const variant=style++%effects.length
      // The compact wordmark stays within its slot, even in a two-line phone header.
      const compact=['translateY(.26em)','rotateX(-72deg)','scale(.92)','translateY(-.22em)']
      const settle={duration:430,easing:'cubic-bezier(.16,.76,.19,1)'}
      airborne.push(small.animate([{opacity:.15,transform:compact[variant]},{opacity:1,transform:'none'}],settle))
      soften(small,'blur(.12em)',settle)
      if(!visible){schedule();return}
      glyphs.forEach((g,i)=>{
        const offset=variant===1?Math.abs(glyphs.length/2-i):variant===2?glyphs.length-i:i
        const entry={delay:offset*32,duration:555,fill:'backwards',easing:'cubic-bezier(.16,.76,.19,1)'}
        const rest=getComputedStyle(g).transform
        airborne.push(g.animate([
          {opacity:0,transform:effects[variant]},
          {opacity:1,transform:rest}
        ],entry))
        soften(g,'blur(.085em)',{...entry,easing:'cubic-bezier(.16,.76,.19,1)'})
      })
      if(alias)airborne.push(mark.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:1100,easing:'cubic-bezier(.2,.8,.18,1)'}))
    }
    schedule()
  }
  function advance(){
    // The first change of a visit is always the other name.
    if(visits++ && active!=='uonknomew' && Math.random()<rare)return show('uonknomew')
    show(active===short || active==='uonknomew' && Math.random()<.5 ? full : short)
  }
  function schedule(){
    clearTimeout(timer)
    if(document.hidden || paused || $('dialog[open]'))return
    timer=setTimeout(advance,4800)
  }
  function controls(){
    title.classList.toggle('frozen',paused)
    toggle.innerHTML=paused?play:pause
    label(toggle,paused?t('Rozpohybovat jméno','Animate name'):t('Pozastavit jméno','Pause name'))
    wordmark.classList.toggle('frozen',paused)
    schedule()
  }
  toggle.onclick=()=>{
    paused=!paused
    try{localStorage.setItem(key,paused?'still':'loop')}catch{}
    controls()
    if(!paused)advance()
  }
  mark.onclick=()=>show(active===short?full:short)
  // The small header mark is also reachable while the big one moves.
  brand.addEventListener('click',e=>{
    if(!visible || scrollY>4 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return
    e.preventDefault()
    mark.onclick()
  })
  // One keyboard secret. Never listen in forms or dialogs.
  let typed=''
  addEventListener('keydown',e=>{
    if(!visible||$('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.key.length!==1||e.target.closest('input,textarea,select,[contenteditable],dialog'))return
    typed=(typed+e.key.toLowerCase()).slice(-9)
    if(typed.endsWith('stutter')){
      show(short,'stutter')
      typed=''
    }
  })
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    schedule()
  }).observe(title)
  new ResizeObserver(()=>fit()).observe(title)
  document.fonts.ready.then(()=>fit())
  document.addEventListener('visibilitychange',schedule)
  document.addEventListener('viewerchange',schedule)
  reduced.addEventListener('change',()=>{if(reduced.matches){paused=true;controls()}})
  show(short,'',false)
  controls()
})()
