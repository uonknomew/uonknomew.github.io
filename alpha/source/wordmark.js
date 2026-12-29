// The big name on the first screen. It starts as the full name, so a new visitor reads
// who this is, and then takes turns with the short one. A tap swaps the two.
export function coverName() {
  const { person, nextName, still } = window.SITE
  const el = document.querySelector('#cover b')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const shown = () => document.documentElement.classList.contains('cover') && !document.hidden && !document.querySelector('dialog[open]')
  let active = person.full, visits = 0, timer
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
    if (!shown()) { if (active !== person.full) show(person.full); return schedule(400) }
    if (still()) return schedule(1000)
    show(nextName(active, visits++))
    schedule(4800)
  }
  el.textContent = person.full
  el.addEventListener('click', () => {
    show(active === person.short ? person.full : person.short)
    schedule(4800)
  })
  schedule(4800)
}
