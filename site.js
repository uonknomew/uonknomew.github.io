/* One source for everything the pages share: the top bar, the contact, and the name
   and caption of every work. Change it here and it changes on every page. */
;(() => {
  const root = document.documentElement, home = new URL('.', document.currentScript.src).href
  const q = new URLSearchParams(location.search)
  let saved
  try { saved = localStorage.getItem('folio-language') } catch {}
  const cs = /^(cs|cz|sk)/i.test(q.get('lang') || saved || navigator.language), L = cs ? 0 : 1
  const t = (a, b) => cs ? a : b
  if (q.get('lang')) try { localStorage.setItem('folio-language', cs ? 'cs' : 'en') } catch {}
  root.lang = t('cs', 'en')

  const words = {
    hello: t('Napište mi', 'Say hello'),
    all: t('Všechny práce', 'All work'),
    tour: t('3D prohlídka', '3D tour'),
    about: t('Dělám reklamy, videa a 3D pro firmy.', 'I make ads, videos and 3D for businesses.')
  }

  // ---------- the works ----------
  // name, what it is, who it is for, what I did
  const inca = 'Inca Botanica', desi = 'DESISTORE', radio = 'Hitrádio', sacred = 'Sacred Gallery'
  const ad = ['Reklama na web', 'Web ad'], xmas = ['Vánoční reklama', 'Christmas ad'], clip = ['Reklamní video', 'Video ad'], post = ['Návrh příspěvku', 'Concept post'], own = ['Moje video na YouTube', 'My YouTube video']
  const works = Object.fromEntries([
    ['vanoce', ['Vánoce', 'Christmas'], xmas, inca, ['Scénu jsem postavil kolem zlatého měsíce. Pro telefon jsem ji přeskládal.', 'I built the scene around a golden moon and rearranged it for phones.']],
    ['polevka', ['Polévka', 'Soup'], clip, desi, ['Animované rty doprovázejí termosku s polévkou z kuchyně až do parku.', 'Animated lips follow a soup flask from the kitchen all the way to the park.']],
    ['swiss-peak', ['Swiss Peak'], ['3D model tašky', '3D model of a bag'], desi, ['Tašku na notebook jsem vymodeloval v Blenderu až po švy a zuby zipu.', 'I modelled this laptop bag in Blender, down to the seams and zipper teeth.']],
    ['aguaje', ['Aguaje'], ad, inca, ['Pro telefon jsem změnil rozložení produktů i listů, aby zůstal čitelný nadpis.', 'For phones I rearranged the products and leaves so the headline stays readable.']],
    ['adele', ['Adele'], ['Video', 'Video'], radio, ['K narozeninám zpěvačky Adele jsem propojil záběry z koncertů s rozhovory.', 'For Adele’s birthday I cut live performances together with interviews.']],
    ['quokka', ['Quokka'], ['3D modely termosek', '3D models of food flasks'], desi, ['Termosky na jídlo jsem vytvořil ve 3D i s potiskem kolem dokola.', 'I built these food flasks in 3D, with the print going all the way round.']],
    ['darky', ['Dárky', 'Gifts'], xmas, desi, ['Celou scénu s termoskou jsem vytvořil a rozpohyboval v Blenderu.', 'I built and animated the whole scene with the flask in Blender.']],
    ['matcha', ['Matcha'], clip, desi, ['Tři důvody, proč pít matchu, ve střihu s číslovanými titulky.', 'Three reasons to drink matcha, cut with numbered captions.']],
    ['mineral-steel', ['Steel'], ['3D modely lahví', '3D models of bottles'], desi, ['Lahve jsem vytvořil ve 3D pro zimní reklamu.', 'I built the bottles in 3D for a winter ad.']],
    ['aquas', ['Aquas'], ad, sacred, ['Do koruny stromu jsem zasadil šest vůní.', 'I set six fragrances among the branches of one tree.']],
    ['music-taste', ['Music Taste'], own, '', ['Videoesej „Your Music Taste Is Objectively Wrong“. Trvá 2:34.', 'The video essay “Your Music Taste Is Objectively Wrong”, 2:34.']],
    ['chladek', ['Chládek', 'Chill'], post, desi, ['Pětisekundová animace chladicí tašky na Instagram.', 'A five-second cooler bag animation for Instagram.']],
    ['prales', ['Prales', 'Jungle'], clip, inca, ['Průlet mezi listy a květy, poskládaný z několika vrstev. Bez zvuku.', 'A flight through leaves and flowers, built from several layers. No sound.']],
    ['mac-tweaks', ['Mac Tweaks'], ['Moje aplikace pro Mac', 'My app for the Mac'], '', ['Opravuje to, co mě na Macu štvalo.', 'It fixes what annoyed me on the Mac.']],
    ['langos', ['Langoš'], ['Video', 'Video'], radio, ['Rozhovor ze studia jsem zkrátil a pointu zvýraznil titulky.', 'I cut down a studio interview and timed the captions to the punchline.']],
    ['napij-se', ['Napij se', 'Drink up'], post, desi, ['Pětisekundová animace termohrnku na Instagram.', 'A five-second tumbler animation for Instagram.']],
    ['gaming', ['Gaming'], own, '', ['Videoesej „How Gaming Ruined My Life“. Trvá 5:32.', 'The video essay “How Gaming Ruined My Life”, 5:32.']],
    ['ochutnavka', ['Ochutnávka', 'Taste test'], clip, desi, ['Krátká komická scénka s ochutnávkou matchy venku.', 'A short comedy sketch with a matcha tasting outdoors.']],
    ['rlcraft', ['RLCraft'], own, '', ['Sestřih z hraní „RLCraft Hardcore Is Pure Chaos“. Trvá 5:53.', 'The gaming edit “RLCraft Hardcore Is Pure Chaos”, 5:53.']],
    ['draci-krev', ['Dračí krev', 'Dragon’s Blood'], ['Interaktivní reklama', 'Interactive ad'], inca, ['Lahvičky, dřevo i list jsem vytvořil v počítači. Pohněte myší nebo stránkou a uvidíte je z jiné strany.', 'I built the bottles, wood and leaf on the computer. Move the mouse or the page to see them from another side.']],
    ['ruzove-vanoce', ['Vánoce v růžové', 'Christmas in pink'], xmas, desi, ['Interaktivní banner na termohrnek. Jeho vrstvy se hýbou za myší.', 'An interactive tumbler banner. Its layers follow the mouse.']],
    ['vyloha', ['Výloha', 'Shop window'], ['Interaktivní část webu', 'Interactive part of a website'], desi, ['Zboží si v ní můžete prolistovat. Zkuste to.', 'You can flip through the products. Try it.']],
    ['mikulas', ['Mikuláš', 'St Nicholas'], ad, inca, ['Jednu reklamu jsem rozložil do čtyř formátů pro počítač, tablet a telefon.', 'I laid one ad out in four formats for desktop, tablet and phone.']],
    ['matcha-mac', ['Matcha pro Mac', 'Matcha for Mac'], ['Můj modpack pro Minecraft', 'My Minecraft modpack'], '', ['Grafiku má připravenou pro MacBook Neo, Air a Pro.', 'It comes with graphics presets for MacBook Neo, Air and Pro.']],
    ['bart', ['Bartoloměj Brabec'], ['Napište mi', 'Say hello'], '', ['Dělám reklamy, videa a 3D pro firmy.', 'I make ads, videos and 3D for businesses.']]
  ].map(([id, name, kind, client, did]) => [id, { id, client, name: name[L] || name[0], kind: kind[L] + (client && t(' pro ', ' for ') + client), did: did[L] }]))

  // ---------- the contact ----------
  const line = d => '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="' + d + '"/>'
  const full = d => '<path fill="currentColor" fill-rule="evenodd" d="' + d + '"/>'
  const contact = [
    ['E-mail', 'bartolomejbrabec@icloud.com', 'mailto:bartolomejbrabec@icloud.com', line('M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.6 7l8.4 6 8.4-6')],
    [t('Jen SMS', 'SMS only'), '+420 605 764 277', 'sms:+420605764277', line('M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 9h8M8 12.500h5'), t('prosím nevolejte', 'no calls please')],
    ['Instagram', '@uonknomew', 'https://www.instagram.com/uonknomew/', line('M8.300 2.700h7.400a5.600 5.600 0 0 1 5.600 5.600v7.400a5.600 5.600 0 0 1-5.600 5.600H8.300a5.600 5.600 0 0 1-5.600-5.600V8.300a5.600 5.600 0 0 1 5.600-5.600ZM12 7.600a4.400 4.400 0 1 1 0 8.800 4.400 4.400 0 0 1 0-8.800M17.500 6.500v.01')],
    ['YouTube', '@uonknomew', 'https://www.youtube.com/@uonknomew', full('M22.8 7.3a3 3 0 0 0-2.1-2.1C19 4.700 12 4.700 12 4.700s-7 0-8.700.5a3 3 0 0 0-2.100 2.100C.7 9 .7 12 .7 12s0 3 .5 4.700a3 3 0 0 0 2.100 2.100c1.700.5 8.700.5 8.700.5s7 0 8.700-.5a3 3 0 0 0 2.100-2.100c.5-1.700.5-4.700.5-4.700s0-3-.5-4.700ZM10 15.600l6-3.600-6-3.600z')],
    ['TikTok', '@uonknomew', 'https://www.tiktok.com/@uonknomew', full('M13.100 1.700h3.600c.4 3.200 2.100 5 5.300 5.400v3.700c-2-.1-3.900-.8-5.300-1.900v7a6.700 6.700 0 1 1-7.500-6.700V13a3 3 0 1 0 3.900 2.900z')],
    ['GitHub', 'uonknomew', 'https://github.com/uonknomew', full('M12 .95a11.200 11.200 0 0 0-3.570 21.820c.56.1.76-.24.76-.54v-2.090c-3.120.68-3.780-1.320-3.780-1.320-.51-1.290-1.250-1.630-1.250-1.630-1.020-.7.080-.68.080-.68 1.130.08 1.720 1.160 1.720 1.160 1 1.720 2.630 1.220 3.270.93.1-.73.39-1.220.71-1.500-2.490-.28-5.100-1.240-5.100-5.540 0-1.230.43-2.230 1.150-3.020-.11-.28-.5-1.420.11-2.970 0 0 .94-.3 3.080 1.150 1.800-.5 3.820-.5 5.610 0 2.140-1.450 3.080-1.150 3.080-1.150.61 1.550.22 2.690.11 2.970.72.79 1.150 1.790 1.150 3.020 0 4.310-2.620 5.260-5.120 5.530.4.35.76 1.030.76 2.080v3.060c0 .3.21.65.77.54A11.200 11.200 0 0 0 12 .95Z')]
  ]
  const reach = '<div class="reach">' + contact.map(([label, value, href, icon, note]) =>
    '<a href="' + href + '"' + (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg><span><small>' + label + (note ? ', ' + note : '') + '</small><b>' + value + '</b></span></a>').join('') + '</div>'
  const fill = () => { for (const el of document.querySelectorAll('[data-reach]:empty')) el.innerHTML = reach }
  fill()
  document.addEventListener('DOMContentLoaded', fill)

  // ---------- the name ----------
  // The full and the short name take turns. Once in a hundred changes the nickname shows up.
  const person = { full: 'Bartoloměj Brabec', short: 'Bárt Brabec', nick: 'uonknomew' }
  function nextName(active, visits) {
    if (visits && active !== person.nick && Math.random() < .01) return person.nick
    return active === person.short || active === person.nick && Math.random() < .5 ? person.full : person.short
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const still = () => { try { return reduced.matches || localStorage.getItem('folio-signature') === 'still' } catch { return reduced.matches } }
  function brand(link) {
    const slot = link.querySelector('.brandName'), name = slot.firstChild
    const effects = ['translateY(.26em)', 'rotateX(-72deg)', 'scale(.92)', 'translateY(-.22em)']
    let active = person.short, visits = 0, timer, animation
    const waiting = () => document.hidden || document.querySelector('dialog[open]')
    function schedule() {
      clearTimeout(timer)
      if (!waiting()) timer = setTimeout(() => { if (still()) schedule(); else if (!waiting()) show(nextName(active, visits++)) }, 4800)
    }
    function show(next, secret = '') {
      active = next
      name.textContent = next
      slot.dataset.secret = next === person.nick ? next : secret
      animation?.cancel()
      animation = name.animate?.([
        { opacity: .15, filter: 'blur(.12em)', transform: effects[visits % effects.length] },
        { opacity: 1, filter: 'blur(0px)', transform: 'none' }
      ], { duration: 430, easing: 'cubic-bezier(.16,.76,.19,1)' })
      schedule()
    }
    // The keyboard secret works here too. Ignore editable fields and open films.
    let typed = ''
    addEventListener('keydown', e => {
      if (still() || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.key.length !== 1 ||
          e.target.closest?.('input,textarea,select,[contenteditable],dialog') || document.querySelector('dialog[open]')) return
      typed = (typed + e.key.toLowerCase()).slice(-9)
      if (typed.endsWith('stutter')) { show(person.short, 'stutter'); typed = '' }
    })
    document.addEventListener('visibilitychange', schedule)
    document.addEventListener('close', schedule, true)
    addEventListener('pageshow', schedule)
    schedule()
  }

  // ---------- the top bar ----------
  const bar = document.getElementById('siteBar')
  let card = () => {}, place = () => {}
  if (bar) {
    const tour = bar.dataset.page === 'tour'
    if (tour && !cs) document.title = person.full + ' · ads, videos and 3D'
    bar.innerHTML = '<a class="brand" href="' + home + '" aria-label="' + person.full + '"><img src="' + home + 'assets/mark-sm.webp" width="30" height="30" alt=""><span class="brandName" data-long="' + person.full + '" aria-hidden="true"><span>' + person.short + '</span></span></a>' +
      '<nav><a class="go" href="' + home + (tour ? 'prace/' : '') + '">' + (tour ? words.all : words.tour) + '</a>' +
      '<a id="lang" lang="' + t('en', 'cs') + '" aria-label="' + t('English', 'Česky') + '">' + t('EN', 'CZ') + '</a>' +
      '<button id="hello" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="card">' + words.hello + '</button></nav>' +
      '<div id="card" role="dialog" aria-label="' + words.hello + '" hidden>' + reach + '<div class="cardTools"><button id="shareOpen" type="button"></button><button type="button" class="clickSound"></button></div></div>'
    const box = document.getElementById('card'), hello = document.getElementById('hello'), lang = document.getElementById('lang')
    card = on => { box.hidden = !on; hello.setAttribute('aria-expanded', on) }
    // The other language opens at the same place.
    place = hash => { lang.href = location.pathname + '?lang=' + t('en', 'cs') + hash }
    place(location.hash)
    hello.onclick = () => card(box.hidden)
    // The sound switch redraws itself when clicked, so the path is read from the event, not from the page.
    document.addEventListener('click', e => {
      const path = e.composedPath()
      if (!path.includes(box) && !path.includes(hello) || path.some(n => n.id === 'shareOpen')) card(false)
    })
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) { card(false); hello.focus() } })
    brand(bar.querySelector('.brand'))
  }

  window.SITE = { cs, L, t, home, words, works, person, nextName, still, card: on => card(on), place: hash => place(hash) }
})()
