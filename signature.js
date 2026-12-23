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
  let airborne = [], drift = 0
  try { paused ||= localStorage.getItem(key) === 'still' } catch {}
  label(mark, t('Změnit jméno', 'Change name'))
  const web = '<svg aria-hidden="true" viewBox="0 0 100 94"><path d="M3 79Q10 37 2 3Q40 13 96 4M2 3L77 50M2 3L39 75M2 3L22 78M2 3L87 29M9 29Q15 25 19 34Q18 19 27 19Q22 12 32 9M9 48Q15 42 21 51Q20 36 29 47Q28 29 44 29Q40 17 53 18Q51 11 67 8M6 67Q14 61 19 69Q20 51 35 65Q37 43 62 41Q57 28 74 25Q73 9 94 5"/><g><path d="M74 25v45M68 69l4 4-5 2m4 0-3 5m12-11-4 4 5 2m-4 0 3 5"/><ellipse cx="74" cy="74" rx="2.7" ry="3.7" fill="currentColor"/></g></svg>'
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
  function units(el){
    ruler.style.letterSpacing=active==='extermit'&&el===given?'.022em':'-.043em'
    ruler.replaceChildren(...Array.from(el.children).filter(n=>n.tagName==='I').map(n=>n.cloneNode(true)))
    if(!ruler.children.length) ruler.textContent = el.textContent
    if(active==='extermit' && el===given){
      for(const i of ruler.children)i.style.cssText='display:inline-block;font:800 1em Georgia,serif'
    }else{
      for(const i of ruler.children)i.style.cssText='display:inline-block;font-style:normal'
    }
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
        airborne.push(el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+start.width/end.width+')'}, {transform:'none'}],{duration:680,easing:'cubic-bezier(.18,.8,.21,1)'}))
      }
    }
  }
  function show(next, secret='', animate=true){
    active=next
    for(const animation of airborne)animation.cancel()
    airborne=[]
    const alias=next==='uonknomew'||next==='extermit', ruins=next==='extermit'
    title.classList.toggle('alias',alias)
    title.classList.toggle('ghost',ruins)
    title.classList.toggle('frozen',paused)
    intro.dataset.secret=alias?next:secret
    const glyphs=Array.from(next,(letter,i)=>{
      const el=document.createElement('i')
      el.textContent=letter
      if(ruins){
        el.style.setProperty('--angle',[-7,6,-3,10,-8,5,-12,8][i]+'deg')
        el.style.setProperty('--fall',[.04,-.01,.07,-.04, .025,.08,-.02,.12][i]+'em')
      }
      return el
    })
    given.replaceChildren(...glyphs)
    if(ruins)for(const edge of ['Left','Right'])given.insertAdjacentHTML('beforeend',web.replace('<svg ','<svg class="web web'+edge+'" '))
    wordmark.dataset.secret=intro.dataset.secret
    small.textContent=alias?next:next+' '+surname
    if(ruins){
      small.replaceChildren(...glyphs.map(g=>g.cloneNode(true)))
      small.insertAdjacentHTML('beforeend',web)
    }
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
      airborne.push(small.animate([
        {opacity:.15,transform:compact[variant]},
        {opacity:1,transform:'none'}
      ],{duration:ruins?800:430,easing:'cubic-bezier(.16,.76,.19,1)'}))
      if(!visible){schedule();return}
      glyphs.forEach((g,i)=>{
        const offset=variant===1?Math.abs(glyphs.length/2-i):variant===2?glyphs.length-i:i
        airborne.push(g.animate([
          {opacity:0,transform:ruins?'translateY(-.4em) rotate(-17deg)':effects[variant]},
          {opacity:1,transform:getComputedStyle(g).transform}
        ],{delay:offset*32,duration:ruins?980:555,fill:'backwards',easing:ruins?'cubic-bezier(.13,.96,.32,1.24)':'cubic-bezier(.16,.76,.19,1)'}))
      })
      if(alias)airborne.push(mark.animate([{rotate:'0deg'},{rotate:ruins?'-24deg':'360deg'}],{duration:1100,easing:'cubic-bezier(.2,.8,.18,1)'}))
    }
    schedule()
  }
  function advance(){
    const draw=Math.random()
    if(active!==short)show(short)
    else if(visits++ && draw<.012)show('extermit')
    else if(visits>1 && draw<.105)show('uonknomew')
    else show(full)
  }
  function schedule(){
    clearTimeout(timer)
    if(document.hidden || paused || $('dialog[open]'))return
    timer=setTimeout(advance,title.classList.contains('alias')?7900:active===short?4800:3900)
  }
  function controls(){
    title.classList.toggle('frozen',paused)
    toggle.innerHTML=paused?play:pause
    label(toggle,paused?t('Rozpohybovat jméno','Animate name'):t('Pozastavit jméno','Pause name'))
    for(const a of title.getAnimations({subtree:true})){
      if(paused && a.effect.target.closest('.web'))a.pause()
      else if(!paused && a.playState==='paused')a.play()
    }
    schedule()
  }
  toggle.onclick=()=>{
    paused=!paused
    try{localStorage.setItem(key,paused?'still':'loop')}catch{}
    controls()
    if(!paused)advance()
  }
  let taps=0, reset
  mark.onclick=()=>{
    clearTimeout(reset)
    taps++
    if(taps===3)show('uonknomew')
    else if(taps===5){show('extermit');taps=0}
    else show(active===short?full:short)
    reset=setTimeout(()=>{taps=0},2700)
  }
  // The small header mark is also reachable while the big one moves.
  brand.addEventListener('click',e=>{
    if(!visible || scrollY>4 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return
    e.preventDefault()
    mark.onclick()
  })
  // Old channel names work as secret codes, too. Never listen in forms or dialogs.
  let typed=''
  addEventListener('keydown',e=>{
    if(!visible||$('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.key.length!==1||e.target.closest('input,textarea,select,[contenteditable],dialog'))return
    typed=(typed+e.key.toLowerCase()).slice(-9)
    for(const code of ['extermit','uonknomew','stutter'])if(typed.endsWith(code)){
      show(code==='stutter'?short:code,code)
      typed=''
    }
  })
  // Play a few real angles once on entry, and reverse them when the pointer leaves.
  const door=$('#hero3D'), bag=door.querySelector('img')
  const angles=[bag], animateBag=async angle=>{
    const token=++drift
    if(paused||reduced.matches||!visible)return
    if(angle && !angles[1]){
      const group=[1,2,3,4,5,6,7,8].map(i=>{
        const img=new Image()
        img.fetchPriority='low'
        img.src='alpha/spin/peak/s/'+i+'.webp'
        angles.push(img)
        return img.decode()
      })
      await Promise.allSettled(group)
    }
    if(drift!==token||!visible||paused)return
    const start=performance.now(),from=+(bag.dataset.frame||0)
    function spin(now){
      if(drift!==token||!visible||paused||document.hidden)return
      const u=Math.min(1,(now-start)/650)
      const n=Math.round(from+(angle-from)*(.5-.5*Math.cos(Math.PI*u)))
      if(n!==Number(bag.dataset.frame||0)&&angles[n]?.naturalWidth){bag.src='alpha/spin/peak/s/'+n+'.webp';bag.dataset.frame=n}
      if(u<1)requestAnimationFrame(spin)
    }
    requestAnimationFrame(spin)
  }
  door.onpointerenter=door.onfocus=()=>animateBag(8)
  door.onpointerleave=door.onblur=()=>animateBag(0)
  // The return arrow picks up the Stutter effect after a complete visit.
  const back=$('.outro a[href="#top"]'), tabs=Array.from(document.querySelectorAll('.skills h2 button'))
  const visited=new Set()
  let encore=false
  if(back && tabs.length>1){
    const remember=tab=>{
      if(!tab)return
      visited.add(tab)
      if(visited.size===tabs.length){
        back.classList.add('encore')
        sampleObserver.disconnect()
      }
    }
    const sampleObserver=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting)remember(tabs.find(b=>b.getAttribute('aria-expanded')==='true'))
    },{threshold:.25})
    sampleObserver.observe($('.skillStage'))
    for(const tab of tabs)tab.addEventListener('click',()=>{
      if(tab.getAttribute('aria-expanded')==='true')remember(tab)
    })
    back.addEventListener('click', e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!back.classList.contains('encore'))return
      encore=true
      back.classList.remove('encore')
      visited.clear()
    })
  }
  let first=true
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(visible && encore){
      encore=false
      show(short,'stutter',!paused)
    }
    if(visible && first && !paused){
      first=false
      setTimeout(()=>{if(!door.matches(':hover,:focus')&&!$('dialog[open]'))animateBag(6)},1100)
      setTimeout(()=>{if(!door.matches(':hover,:focus'))animateBag(0)},2700)
    }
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
