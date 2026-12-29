// Short, pre-levelled samples keep the same quiet mix on phones with fixed media volume.
;(() => {
  const button = document.querySelector('.clickSound')
  if (!button) return
  const cs = document.documentElement.lang === 'cs'
  const base = new URL('assets/ui/', document.currentScript.src)
  const key = 'folio-clicks'
  let on = true
  const sounds = {}
  function draw() {
    button.setAttribute('aria-pressed', String(on))
    button.title = cs ? (on ? 'Vypnout zvuky tlačítek' : 'Zapnout zvuky tlačítek')
                      : (on ? 'Mute button sounds' : 'Enable button sounds')
    button.setAttribute('aria-label', cs ? 'Zvuky tlačítek' : 'Button sounds')
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="' +
      (on ? 'M15.5 9q2.5 3 0 6M18.5 6q5 6 0 12' : 'M16 10l5 5m0-5-5 5') + '"/></svg><span>' + (cs ? (on ? 'Zvuky zapnuté' : 'Zvuky vypnuté') : (on ? 'Sounds on' : 'Sounds off')) + '</span>'
  }
  function restore() {
    try { on = localStorage.getItem(key) !== 'off' } catch {}
    draw()
  }
  restore()
  addEventListener('pageshow', restore)
  addEventListener('storage', e => { if (e.key === key) restore() })
  function play(name) {
    if (!on || document.hidden) return
    const sample = sounds[name] ||= new Audio(new URL(name + '.wav', base).href)
    sample.currentTime = 0
    sample.play().catch(() => {})
  }
  button.addEventListener('click', () => {
    on = !on
    try { localStorage.setItem(key, on ? 'on' : 'off') } catch {}
    draw()
    if (!on) Object.values(sounds).forEach(s => s.pause())
    else play('tap')
  })
  document.addEventListener('click', event => {
    const target = event.target.closest('button, a[href^="#"]')
    if (!target || target === button || target.matches(':disabled, [aria-disabled=true], #acts *, #close, .gameScreen')) return
    if (document.querySelector('dialog[open] video:not([muted])')) return
    play(target.closest('#transport, .options') ? 'pick' : 'tap')
  }, true)
})()
