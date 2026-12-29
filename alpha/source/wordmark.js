// Match the Classic header while keeping the 3D view's home link intact.
export function wordmark(t) {
  const brand = document.querySelector('header .brand')
  if (!brand || brand.querySelector('.brandName')) return
  const short = 'Bárt', full = t('Bartoloměj', 'Bartholomew')
  const slot = document.createElement('span'), name = document.createElement('span')
  slot.className = 'brandName'
  slot.dataset.long = full + ' Brabec'
  slot.setAttribute('aria-hidden', 'true')
  slot.append(name)
  name.textContent = 'Bárt Brabec'
  brand.setAttribute('aria-label', name.textContent)
  brand.replaceChildren(brand.querySelector('img'), slot)

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const key = 'folio-signature'
  const effects = ['translateY(.26em)', 'rotateX(-72deg)', 'scale(.92)', 'translateY(-.22em)']
  let active = short, visits = 0, style = 0, paused = false, timer, animation
  function schedule() {
    clearTimeout(timer)
    if (paused || document.hidden || document.querySelector('dialog[open]')) return
    timer = setTimeout(advance, active === short ? 4800 : active === full ? 3900 : 7900)
  }
  function show(next, secret = '') {
    active = next
    const alias = next === 'uonknomew' || next === 'extermit'
    slot.dataset.secret = alias ? next : secret
    name.textContent = alias ? next : next + ' Brabec'
    if (next === 'extermit') {
      name.replaceChildren(...Array.from('ExtermiT', (letter, i) => {
        const el = document.createElement('i')
        el.textContent = letter
        el.style.setProperty('--angle', [-7,6,-3,10,-8,5,-12,8][i] + 'deg')
        el.style.setProperty('--fall', [.04,-.01,.07,-.04,.025,.08,-.02,.12][i] + 'em')
        return el
      }))
    }
    animation?.cancel()
    if (!paused && name.animate) {
      animation = name.animate([
        { opacity: .15, filter:"blur(.12em)", transform: effects[style++ % effects.length] },
        { opacity: 1, filter:"blur(0px)", transform: 'none' }
      ], { duration: next === 'extermit' ? 800 : 430, easing: 'cubic-bezier(.16,.76,.19,1)' })
    }
    schedule()
  }
  function advance() {
    if (paused || document.hidden || document.querySelector('dialog[open]')) return
    if (active !== short) return show(short)
    const draw = Math.random()
    if (visits++ && draw < .012) return show('extermit')
    show(visits > 1 && draw < .105 ? 'uonknomew' : full)
  }
  function restore() {
    paused = reduced.matches
    try { paused ||= localStorage.getItem(key) === 'still' } catch {}
    if (paused) show(short)
    else schedule()
  }
  // The keyboard secrets work here too. Ignore editable fields and open films.
  let typed = ''
  addEventListener('keydown', e => {
    if (paused || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.key.length !== 1 ||
        e.target.closest?.('input,textarea,select,[contenteditable],dialog') || document.querySelector('dialog[open]')) return
    typed = (typed + e.key.toLowerCase()).slice(-9)
    for (const code of ['extermit', 'uonknomew', 'stutter']) if (typed.endsWith(code)) {
      show(code === 'stutter' ? short : code, code)
      typed = ''
    }
  })
  document.addEventListener('visibilitychange', schedule)
  document.addEventListener('close', schedule, true)
  reduced.addEventListener('change', restore)
  addEventListener('storage', e => { if (e.key === key) restore() })
  addEventListener('pageshow', restore)
  restore()
}

// The big name on the first screen changes too. It starts as the full name, so a
// new visitor reads who this is; a tap walks back through the old nicknames.
export function coverName(t) {
  const el = document.querySelector('#cover b')
  if (!el) return
  const short = 'Bárt Brabec', full = t('Bartoloměj', 'Bartholomew') + ' Brabec'
  const faces = { atrimax: 'atrimax', 'chickn bárt': 'chickn', darkcamer: 'darkcamer', 'crafťák superyoutuber': 'craftak' }
  const older = ['uonknomew', 'ExtermiT', 'atrimax', 'chickn bárt', 'darkcamer', 'crafťák superyoutuber']
  const lean = [-7,6,-3,10,-8,5,-12,8], drop = [.04,-.01,.07,-.04,.025,.08,-.02,.12]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const shown = () => document.documentElement.classList.contains('cover') && !document.hidden && !document.querySelector('dialog[open]')
  const still = () => { try { return reduced.matches || localStorage.getItem('folio-signature') === 'still' } catch { return reduced.matches } }
  let active = full, next = 0, turn = 0, timer
  const schedule = ms => { clearTimeout(timer); timer = setTimeout(advance, ms) }
  async function show(name) {
    const face = faces[name], token = ++turn
    const text = face === 'darkcamer' ? 'DARKCAMER' : name
    if (face) {
      const art = new Image()
      art.src = '../assets/names/' + face + '.webp?v=3'
      try { await Promise.all([art.decode(), document.fonts.load('1em old-' + face, text)]) } catch { return }
      if (token !== turn) return
    }
    active = name
    const ruins = name === 'ExtermiT'
    el.classList.toggle('relic', !!face)
    if (face) el.dataset.face = face
    else delete el.dataset.face
    if (ruins) el.dataset.secret = 'extermit'
    else delete el.dataset.secret
    el.setAttribute('aria-label', name)
    el.replaceChildren(...Array.from(text, (letter, i) => {
      const c = document.createElement('i')
      c.textContent = letter === ' ' ? '\u00a0' : letter
      if (letter === ' ') c.className = 'gap'
      else if (!i || text[i-1] === ' ') c.className = 'initial'
      c.style.setProperty('--n', i)
      const tilt = face ? .3 : ruins ? 1 : 0
      c.style.setProperty('--angle', lean[i%8] * tilt + 'deg')
      c.style.setProperty('--fall', drop[i%8] * tilt + 'em')
      return c
    }))
    if (!reduced.matches) [...el.children].forEach((c, i) => c.animate?.([
      { opacity: 0, translate: '0 .32em' }, { opacity: 1, translate: '0 0' }
    ], { delay: i * 28, duration: 480, fill: 'backwards', easing: 'cubic-bezier(.16,.76,.19,1)' }))
  }
  function advance() {
    if (!shown()) { if (active !== full) show(full); return schedule(400) }
    if (still()) return schedule(1000)
    // Full name, short name, full name, then the next nickname.
    const cycle = [short, full, older[Math.floor(next / 3) % older.length]]
    show(cycle[next++ % 3])
    schedule(2200)
  }
  el.addEventListener('click', () => {
    const at = older.indexOf(active)
    show(at === older.length - 1 ? full : older[at + 1])
    schedule(6000)
  })
  schedule(1800)
}
