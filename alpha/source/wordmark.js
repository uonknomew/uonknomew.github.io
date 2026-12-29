// The two names take turns, half the time each. Once in a hundred changes the nickname
// shows up instead. The first change of a visit is always the other name.
const rare = .01
function follow(active, short, full, visits) {
  if (visits && active !== 'uonknomew' && Math.random() < rare) return 'uonknomew'
  return active === short || active === 'uonknomew' && Math.random() < .5 ? full : short
}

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
    timer = setTimeout(advance, 4800)
  }
  function show(next, secret = '') {
    active = next
    const alias = next === 'uonknomew'
    slot.dataset.secret = alias ? next : secret
    name.textContent = alias ? next : next + ' Brabec'
    animation?.cancel()
    if (!paused && name.animate) {
      animation = name.animate([
        { opacity: .15, filter:"blur(.12em)", transform: effects[style++ % effects.length] },
        { opacity: 1, filter:"blur(0px)", transform: 'none' }
      ], { duration: 430, easing: 'cubic-bezier(.16,.76,.19,1)' })
    }
    schedule()
  }
  function advance() {
    if (paused || document.hidden || document.querySelector('dialog[open]')) return
    show(follow(active, short, full, visits++))
  }
  function restore() {
    paused = reduced.matches
    try { paused ||= localStorage.getItem(key) === 'still' } catch {}
    if (paused) show(short)
    else schedule()
  }
  // The keyboard secret works here too. Ignore editable fields and open films.
  let typed = ''
  addEventListener('keydown', e => {
    if (paused || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.key.length !== 1 ||
        e.target.closest?.('input,textarea,select,[contenteditable],dialog') || document.querySelector('dialog[open]')) return
    typed = (typed + e.key.toLowerCase()).slice(-9)
    if (typed.endsWith('stutter')) {
      show(short, 'stutter')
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

// The big name on the first screen changes the same way. It starts as the full name,
// so a new visitor reads who this is; a tap swaps the two names.
export function coverName(t) {
  const el = document.querySelector('#cover b')
  if (!el) return
  const short = 'Bárt Brabec', full = t('Bartoloměj', 'Bartholomew') + ' Brabec'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const shown = () => document.documentElement.classList.contains('cover') && !document.hidden && !document.querySelector('dialog[open]')
  const still = () => { try { return reduced.matches || localStorage.getItem('folio-signature') === 'still' } catch { return reduced.matches } }
  let active = full, visits = 0, timer
  const schedule = ms => { clearTimeout(timer); timer = setTimeout(advance, ms) }
  function show(name) {
    active = name
    el.setAttribute('aria-label', name)
    el.replaceChildren(...Array.from(name, letter => {
      const c = document.createElement('i')
      c.textContent = letter === ' ' ? '\u00a0' : letter
      return c
    }))
    if (!reduced.matches) [...el.children].forEach((c, i) => c.animate?.([
      { opacity: 0, translate: '0 .32em' }, { opacity: 1, translate: '0 0' }
    ], { delay: i * 28, duration: 480, fill: 'backwards', easing: 'cubic-bezier(.16,.76,.19,1)' }))
  }
  function advance() {
    if (!shown()) { if (active !== full) show(full); return schedule(400) }
    if (still()) return schedule(1000)
    show(follow(active, short, full, visits++))
    schedule(4800)
  }
  el.addEventListener('click', () => {
    show(active === short ? full : short)
    schedule(4800)
  })
  schedule(4800)
}
