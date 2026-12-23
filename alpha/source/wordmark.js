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
  const web = '<svg aria-hidden="true" viewBox="0 0 100 94"><path d="M3 79Q10 37 2 3Q40 13 96 4M2 3L77 50M2 3L39 75M2 3L22 78M2 3L87 29M9 29Q15 25 19 34Q18 19 27 19Q22 12 32 9M9 48Q15 42 21 51Q20 36 29 47Q28 29 44 29Q40 17 53 18Q51 11 67 8M6 67Q14 61 19 69Q20 51 35 65Q37 43 62 41Q57 28 74 25Q73 9 94 5"/><g><path d="M74 25v45M68 69l4 4-5 2m4 0-3 5m12-11-4 4 5 2m-4 0 3 5"/><ellipse cx="74" cy="74" rx="2.7" ry="3.7" fill="currentColor"/></g></svg>'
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
      name.replaceChildren(...Array.from(next, (letter, i) => {
        const el = document.createElement('i')
        el.textContent = letter
        el.style.setProperty('--angle', [-7,6,-3,10,-8,5,-12,8][i] + 'deg')
        el.style.setProperty('--fall', [.04,-.01,.07,-.04,.025,.08,-.02,.12][i] + 'em')
        return el
      }))
      name.insertAdjacentHTML('beforeend', web)
    }
    animation?.cancel()
    if (!paused && name.animate) {
      animation = name.animate([
        { opacity: .15, transform: effects[style++ % effects.length] },
        { opacity: 1, transform: 'none' }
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
