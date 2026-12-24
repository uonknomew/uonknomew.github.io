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
  let airborne = [], drift = 0, turn = 0
  // Older nicknames are set in older lettering: wood type, a quill, cut stone, a cave wall.
  const relics = {
    atrimax: {id: 'atrimax', text: 'atrimax', tilt: .3, sink: .35},
    'chickn bárt': {id: 'chickn', text: 'chickn bárt', tilt: .22, sink: .3},
    darkcamer: {id: 'darkcamer', text: 'DARKCAMER', tilt: .34, sink: .6},
    'crafťák superyoutuber': {id: 'craftak', text: 'crafťák superyoutuber', tilt: .55, sink: .7}
  }
  const secretName = Object.fromEntries(Object.entries(relics).map(([name, r]) => [r.id, name]))
  const loaded = new Set()
  // Chance of each name, every time "Bárt" changes. The rest is Bartoloměj. Older means rarer.
  const odds = [
    ['crafťák superyoutuber', .001], ['darkcamer', .0025], ['chickn bárt', .005], ['atrimax', .008],
    ['extermit', .012], ['uonknomew', .093]
  ]
  // Further taps on the mark walk back in time.
  const ladder = {3: 'uonknomew', 5: 'extermit', 7: 'atrimax', 9: 'chickn bárt', 11: 'darkcamer', 13: 'crafťák superyoutuber'}
  // Lean and drop of each old letter.
  const lean = [-7,6,-3,10,-8,5,-12,8], drop = [.04,-.01,.07,-.04,.025,.08,-.02,.12]
  function carve(relic){
    return Array.from(relic.text, (letter, i) => {
      const el = document.createElement('i')
      el.textContent = letter === ' ' ? '\u00a0' : letter
      if(letter === ' ') el.className = 'gap'
      else if(!i || relic.text[i-1] === ' ') el.className = 'initial'
      el.style.setProperty('--n', i)
      el.style.setProperty('--angle', lean[i%8]*relic.tilt+'deg')
      el.style.setProperty('--fall', drop[i%8]*relic.sink+'em')
      return el
    })
  }
  // Width in em. A long name may break at its space on a narrow screen.
  function span(relic, broken){
    ruler.dataset.face = relic.id
    const widths = (broken ? relic.text.split(' ') : [relic.text]).map(text => {
      ruler.replaceChildren(...carve({...relic, text}))
      return ruler.getBoundingClientRect().width/100
    })
    delete ruler.dataset.face
    return Math.max(...widths)
  }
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
    const relic = relics[active], broken = !!(relic && stacked && active.includes(' '))
    title.classList.toggle('broken', broken)
    const a=relic ? span(relic, broken) : units(given), b=units(family)
    const before = [mark,family].map(el=>el.getBoundingClientRect())
    if(stacked){
      const size=Math.min(H/2, W/b)
      const firstSize=Math.min(size, (W-size*1.02)/a)
      if(alias){
        const big=Math.min(W*.95/a,size*.95,broken?H*.27:Infinity)
        place(given,(W-big*a)/2,broken?H*.72-big:H*.71-big/2,big)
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
    const relic=relics[next], token=++turn
    if(relic && !loaded.has(relic.id)){
      clearTimeout(timer)
      const art=new Image()
      art.src='assets/names/'+relic.id+'.webp?v=3'
      Promise.all([art.decode(),document.fonts.load('1em old-'+relic.id,relic.text)]).then(()=>{loaded.add(relic.id);if(token===turn)show(next,secret,animate)}, schedule)
      return
    }
    active=next
    for(const animation of airborne)animation.cancel()
    airborne=[]
    const ruins=next==='extermit', alias=next==='uonknomew'||ruins||!!relic
    title.classList.toggle('alias',alias)
    title.classList.toggle('ghost',ruins)
    title.classList.toggle('relic',!!relic)
    const old=ruins||!!relic
    title.classList.toggle('frozen',paused)
    intro.dataset.secret=alias?(relic?relic.id:next):secret
    const glyphs=relic?carve(relic):Array.from(ruins?"ExtermiT":next,(letter,i)=>{
      const el=document.createElement('i')
      el.textContent=letter
      if(ruins){
        el.style.setProperty('--angle',[-7,6,-3,10,-8,5,-12,8][i]+'deg')
        el.style.setProperty('--fall',[.04,-.01,.07,-.04, .025,.08,-.02,.12][i]+'em')
      }
      return el
    })
    given.replaceChildren(...glyphs)
    for(const el of [given,small]){
      if(relic)el.dataset.face=relic.id
      else delete el.dataset.face
    }
    wordmark.dataset.secret=intro.dataset.secret
    // Measure the width the header reserves for the full name while the slot is empty.
    small.textContent=''
    small.style.fontSize=''
    const reserved=wordmark.clientWidth
    small.textContent=alias?next:next+' '+surname
    wordmark.classList.remove('broken')
    if(old){
      small.replaceChildren(...glyphs.map(g=>g.cloneNode(true)))
    }
    if(relic){
      // Long ones stay inside that width, on two lines if they have a space.
      const px=parseFloat(getComputedStyle(wordmark).fontSize)
      const two=next.includes(' ')&&span(relic)*px>reserved
      wordmark.classList.toggle('broken',two)
      const room=reserved/(span(relic,two)*px)
      if(room) small.style.fontSize=Math.min(two?.85:1.2,room)+'em'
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
      const settle={duration:old?800:430,easing:'cubic-bezier(.16,.76,.19,1)'}
      airborne.push(small.animate([{opacity:.15,transform:compact[variant]},{opacity:1,transform:'none'}],settle))
      soften(small,'blur(.12em)',settle)
      if(!visible){schedule();return}
      glyphs.forEach((g,i)=>{
        const offset=variant===1?Math.abs(glyphs.length/2-i):variant===2?glyphs.length-i:i
        const entry={delay:offset*32,duration:old?980:555,fill:'backwards',easing:old?'cubic-bezier(.13,.96,.32,1.24)':'cubic-bezier(.16,.76,.19,1)'}
        const rest=getComputedStyle(g).transform
        airborne.push(g.animate([
          {opacity:0,transform:old?'translateY(-.4em) rotate(-17deg)':effects[variant]},
          {opacity:1,transform:rest}
        ],entry))
        soften(g,'blur(.085em)',{...entry,easing:'cubic-bezier(.16,.76,.19,1)'})
      })
      if(alias)airborne.push(mark.animate([{rotate:'0deg'},{rotate:old?'-24deg':'360deg'}],{duration:1100,easing:'cubic-bezier(.2,.8,.18,1)'}))
    }
    schedule()
  }
  function advance(){
    if(active!==short)return show(short)
    // The first change of a visit is always the full name.
    let draw=Math.random()
    const hit=visits++ && odds.find(([,chance]) => (draw-=chance) < 0)
    show(hit ? hit[0] : full)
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
    wordmark.classList.toggle('frozen',paused)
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
    const step=ladder[taps]
    show(step || (active===short?full:short))
    if(taps===13)taps=0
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
    for(const code of ['extermit','uonknomew','stutter',...Object.keys(secretName)])if(typed.endsWith(code)){
      show(code==='stutter'?short:secretName[code]||code,code)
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
