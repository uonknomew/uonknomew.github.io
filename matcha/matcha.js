(() => {
  'use strict'
  const $ = selector => document.querySelector(selector)
  const params = new URLSearchParams(location.search)
  const local = location.protocol === 'file:'
  let preference
  try { preference = localStorage.getItem('folio-language') } catch {}
  const cs = /^(cs|cz|sk)/i.test(params.get('lang') || preference || navigator.language)
  const lang = cs ? 'cs' : 'en'
  const t = (czech, english) => cs ? czech : english
  document.documentElement.lang = lang
  if (params.has('lang')) {
    try { localStorage.setItem('folio-language', lang) } catch {}
  }
  if (!cs) {
    for (const el of document.querySelectorAll('[data-en]')) el.textContent = el.dataset.en
    document.title = 'Matcha for Mac · Bárt Brabec'
    $('meta[name="description"]').content = 'Matcha is a Minecraft Java Edition modpack made for Mac. Download the playtest and see how to open it for the first time.'
  }
  const toggle = $('.language')
  toggle.lang = t('en','cs')
  toggle.href = '?lang=' + toggle.lang + location.hash
  window.addEventListener('hashchange', () => { toggle.href = '?lang=' + toggle.lang + location.hash })
  $('#appleHelp').href = 'https://support.apple.com/' + t('cs-cz','en-us') + '/102445'
  $('#contactLink').href = '../' + (local ? 'index.html' : '') + '?lang=' + lang + '#contact'
  toggle.textContent = t('EN','CS')
  toggle.setAttribute('aria-label', t('English','Česky'))
  for (const link of document.querySelectorAll('.home')) {
    link.href = '../' + (local ? 'index.html' : '') + '?lang=' + lang + '#matcha'
  }

  // A published release always points directly at a versioned archive on this site.
  const build = window.matchaRelease
  if (build && typeof build.version === 'string' && /^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(build.version)
      && Number.isSafeInteger(build.bytes) && build.bytes > 0) {
    const link = $('#downloadMac')
    const name = 'Matcha-' + build.version + '-mac.zip'
    link.href = 'downloads/' + name
    link.download = name
    link.querySelector('use').setAttribute('href', '#get')
    link.querySelector('span').textContent = t('Stáhnout pro Mac', 'Download for Mac')
    const size = (build.bytes / 1000000).toLocaleString(lang, {maximumFractionDigits:1})
    $('#availability').textContent = t('Testovací verze ', 'Playtest ') + build.version + ' · ' + size + ' MB · ZIP · macOS 14+'
  }

  const modal = $('dialog')
  if (!modal.showModal) return
  const screen = modal.querySelector('video')
  const fallback = $('.fallback')
  $('dialog button').setAttribute('aria-label', t('Zavřít','Close'))
  let active
  for (const clip of document.querySelectorAll('[data-clip]')) {
    clip.setAttribute('aria-haspopup','dialog')
    clip.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      active = clip
      $('#clipTitle').textContent = clip.querySelector('h3').textContent
      $('#clipDescription').textContent = clip.querySelector('p').textContent
      screen.poster = clip.querySelector('img').currentSrc || clip.querySelector('img').src
      fallback.href = clip.href
      fallback.hidden = true
      modal.showModal()
      screen.src = matchMedia('(max-width: 700px)').matches ? clip.href.replace(/\.mp4$/, '-small.mp4') : clip.href
      screen.play().catch(error => {
        if (error.name === 'NotSupportedError' && modal.open) fallback.hidden = false
      })
    })
  }
  screen.addEventListener('error', () => {
    if (modal.open && screen.hasAttribute('src')) fallback.hidden = false
  })
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close()
  })
  modal.addEventListener('close', () => {
    screen.pause()
    screen.removeAttribute('src')
    screen.removeAttribute('poster')
    screen.load()
    active?.focus({preventScroll:true})
  })
})()
