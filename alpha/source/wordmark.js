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
