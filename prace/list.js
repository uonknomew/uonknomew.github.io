/* Every work on one page. The names, captions and the contact come from ../site.js. */
;(() => {
const { t, works, home, words } = SITE
const $ = (q, el = document) => el.querySelector(q)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData
const phone = matchMedia('(max-width:760px)')
const here = hash => location.pathname + location.search + hash
const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'
const mark = { play: icon('M8 5.500v13l11-6.500Z'), big: icon('M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7'), out: icon('M7 17 17 7M8 7h9v9') }

// ---------- what a card shows, and what opens ----------
const W = 'media/work/', S = 'media/selection/', A = 'alpha/media/', C = 'prace/clips/'
const desktop = t('Počítač', 'Desktop'), mobile = t('Telefon', 'Phone')
/* id: [picture, width, height, moving?, views] */
const ads = {
  vanoce: { pic: W + 'solstice-mobile', w: 784, h: 1016, views: [[desktop, W + 'solstice.mp4'], [mobile, W + 'solstice-mobile.mp4']],
    brief: t('Propojit vánoční kolekci s tropickým původem výrobků.', 'Connect the Christmas collection with the tropical origins of the products.'),
    more: t('Scénu jsem postavil kolem zlatého měsíce. Na telefonu jsem produkty přesunul pod text a nechal světlušky poletovat mezi listy.', 'I built the scene around a golden moon. On phones I moved the products below the text and let fireflies drift among the leaves.') },
  aguaje: { pic: A + 'aguaje-m', w: 720, h: 956, views: [[desktop, W + 'aguaje.mp4'], [mobile, W + 'aguaje-mobile.mp4']],
    brief: t('Ukázat různé podoby aguaje v jediném animovaném banneru i na úzkém displeji.', 'Show the whole Aguaje range in one animated banner, even on a narrow screen.') },
  mikulas: { pic: S + 'mikulas1', w: 550, h: 730, tall: [S + 'mikulas3', 1440, 800], views: [[desktop, S + 'mikulas0.mp4'], [t('Notebook', 'Laptop'), S + 'mikulas2.mp4'], ['Tablet', S + 'mikulas3.mp4'], [mobile, S + 'mikulas1.mp4']] },
  darky: { pic: A + 'winter', w: 1600, h: 582, shop: '?tip=2610', views: [['Evergreen', W + 'winter.mp4'], ['Cranberry', W + 'cranberry.mp4'], ['Snowlight', W + 'snowlight.mp4']],
    brief: t('Představit termosku Quokka jako vánoční dárek na e-shopu.', 'Give the Quokka flask a place among the Christmas gifts in the shop.') },
  'ruzove-vanoce': { w: 1660, h: 606, live: '<ds-gift lang="cs"></ds-gift>', url: ['https://www.desistore.cz/', 'desistore.cz'] },
  aquas: { pic: 'media/aqua/hero-mobile', w: 1520, h: 760, still: 1, views: [[desktop, 'media/aqua/hero.webp'], [mobile, 'media/aqua/hero-mobile.webp'], ...['Blanca', 'Chichita', 'Pachamama', 'Purifica', 'Rosita', 'Viva'].map(n => [n, 'media/aqua/' + n.toLowerCase() + '.webp'])],
    brief: t('Představit šest vůní na společném banneru pro počítač i telefon.', 'Introduce six fragrances on one banner, for desktop and phone.'),
    more: t('Do koruny stromu jsem zasadil šest vůní. Pro telefon jsem větve i lahvičky přeskládal, aby se vedle nich vešel nadpis i tlačítko.', 'I set six fragrances among the branches of one tree, then rearranged the branches and bottles for phones to leave room for the headline and the button.') },
  chladek: { pic: A + 'des05', w: 900, h: 1126, views: [['', A + 'des05.mp4']] },
  'napij-se': { pic: A + 'des06', w: 900, h: 1126, views: [['', A + 'des06.mp4']] }
}
const clip = (file, poster, sound = 1) => ({ pic: poster, w: 9, h: 16, clip: 1, sound, views: [['', A + file + '.mp4?v=full2']] })
const clips = {
  polevka: clip('soup', 'media/shorts/soup'), adele: clip('adele', 'media/shorts/adele'), matcha: clip('sale', A + 'sale'),
  prales: clip('jungle', A + 'jungle', 0), langos: clip('langos', 'media/shorts/langos'), ochutnavka: clip('smile', A + 'smile')
}
const spin = (folder, w, h, bg, start = 0) => ({ spin: folder, w, h, bg, start })
const K = 'media/collection/peak-'
const models = {
  'swiss-peak': { ...spin('peak', 2400, 1771, ['#17b3a1', '#0a5f58']), shop: '?item=1921',
    views: [['360°', 'spin'], ['Studio', K + 'hero.webp'], [t('Reklama', 'Ad'), W + 'swiss.mp4'], [t('Zepředu', 'Front'), K + 'front.webp'], [t('Zezadu', 'Back'), K + 'back.webp'], ['Detail', K + 'detail.webp']],
    brief: t('Ukázat střih, materiál a detaily tašky i bez návštěvy prodejny.', 'Show the shape, fabric and details of the bag without a visit to the shop.'),
    more: t('Tašku jsem vymodeloval v Blenderu až po švy a zuby zipu. V detailu je vidět i struktura látky.', 'I modelled the bag in Blender, down to the seams and zipper teeth. Up close you can see the weave of the fabric.') },
  quokka: { ...spin('whim', 2430, 1407, ['#e9a23b', '#9a5410']), views: [['', 'spin']] },
  'mineral-steel': { ...spin('steel', 1445, 1706, ['#3d8fd1', '#153f78']), views: [['', 'spin']] }
}
const film = id => ({ pic: 'media/yt-' + id, w: 16, h: 9, clip: 1, sound: 1, yt: id })
const films = { 'music-taste': film('Wduf4I4ZcaQ'), gaming: film('AaTNxyxXPhg'), rlcraft: film('rtrBymCGBMI') }
const apps = {
  'mac-tweaks': { pic: 'assets/mac-tweaks', w: 1520, h: 1240, still: 1, go: 'https://github.com/uonknomew/mac-tweaks' },
  'matcha-mac': { pic: 'matcha/art/glade', w: 1200, h: 840, still: 1, go: 'matcha/?lang=' + t('cs', 'en') }
}
const all = { ...ads, ...clips, ...models, ...films, ...apps }

// ---------- cards ----------
const text = id => '<b>' + works[id].name + '</b><small>' + works[id].kind + '</small><span>' + works[id].did + '</span>'
const frames = folder => (n, hd) => 'alpha/spin/' + folder + (hd ? '/hd/' + n : '/s/' + n * 2) + '.webp'
const picture = (id, m) => {
  const [src, w, h] = phone.matches && m.tall || [m.pic, m.w, m.h]
  // The picture stays under the film, so a card is never empty while the film loads.
  const img = '<img src="' + src + '.webp" width="' + w + '" height="' + h + '" decoding="sync" alt="">'
  return m.still ? img : img + '<video muted loop playsinline preload="none" data-src="' + (m.clip && !m.yt ? C + id : src) + '.mp4"></video>'
}
function card(id, wide = '') {
  const m = all[id], [, w, h] = phone.matches && m.tall || [0, m.w, m.h], style = ' style="--r:' + (w / h).toFixed(4) + (m.bg ? ';--a:' + m.bg[0] + ';--b:' + m.bg[1] : '') + '"'
  if (m.live) return '<figure class="card ' + wide + '" id="c-' + id + '"' + style + '><div class="pic">' + m.live + '</div><figcaption>' + text(id) + live(m.url) + '</figcaption></figure>'
  if (m.spin) return '<figure class="card model ' + wide + '" id="c-' + id + '"' + style + '><div class="pic turn" data-id="' + id + '" tabindex="0" role="slider" aria-label="' + works[id].name + ' 360°" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"><img src="' + frames(m.spin)(m.start) + '" decoding="sync" draggable="false" alt=""><i>' + t('Tažením otočíte', 'Drag to turn') + '</i><button type="button" class="open" aria-label="' + t('Zvětšit', 'Enlarge') + ' · ' + works[id].name + '">' + mark.big + '</button></div><figcaption>' + text(id) + '</figcaption></figure>'
  const out = m.go?.startsWith('http')
  return '<a class="card ' + wide + '" id="c-' + id + '" href="' + (m.go || here('#' + id)) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + style + (m.go ? '' : ' data-open="' + id + '"') + '><div class="pic">' + picture(id, m) + '<i class="open">' + (m.go ? mark.out : m.clip ? mark.play : mark.big) + '</i></div><div class="say">' + text(id) + '</div></a>'
}
const live = ([url, site]) => '<a class="live" href="' + url + '" target="_blank" rel="noopener">' + t('Živě na ', 'Live at ') + site + mark.out + '</a>'
const row = (ids, kind = '') => '<div class="row ' + kind + '">' + ids.map(id => card(id)).join('') + '</div>'
const groups = [
  ['reklamy', t('Reklamy pro e-shopy', 'Ads for online shops'),
    '<figure id="c-draci-krev" class="dragon"><div class="depth"><img class="still" src="' + W + 'dragon/view0-mid.webp" srcset="' + W + 'dragon/view0-mid.webp 2200w, ' + W + 'dragon/view0.webp 3600w" sizes="(max-width:760px) 168vw, 102vw" width="3600" height="1512" draggable="false" alt="' + t('Dvě lahvičky Dračí krve na dřevěné polici', 'Two bottles of Dragon’s Blood on a wooden shelf') + '"><img class="title" src="' + W + 'dragon/title.webp" width="1851" height="495" draggable="false" alt="Dračí krev. Příběh jedné červené kapky"></div><figcaption class="wrap">' + text('draci-krev') + live(['https://incabotanica.com/produkt/draci-krev/', 'incabotanica.com']) + '</figcaption></figure>' +
    '<div class="wrap">' + row(['vanoce', 'aguaje', 'mikulas'], 'posters') + row(['darky', 'ruzove-vanoce'], 'banners') + row(['aquas', 'chladek', 'napij-se'], 'mixed') +
    '<figure id="c-vyloha" class="shopWindow"><iframe src="' + W + 'window/" loading="lazy" title="' + works.vyloha.name + ' DESISTORE"></iframe><figcaption>' + text('vyloha') + live(['https://www.desistore.cz/#ds-vyloha', 'desistore.cz']) + '</figcaption></figure></div>'],
  ['videa', t('Krátká videa pro firmy', 'Short videos for businesses'), '<div class="wrap">' + row(Object.keys(clips), 'clips') + '</div>'],
  ['3d', t('3D modely', '3D models'), '<div class="wrap">' + row(Object.keys(models), 'models') + '</div>'],
  ['youtube', t('Moje videa na YouTube', 'My YouTube videos'), '<div class="wrap">' + row(Object.keys(films), 'films') + '</div>'],
  ['aplikace', t('Aplikace a hry', 'Apps and games'), '<div class="wrap">' + row(Object.keys(apps), 'apps') + '</div>']
]
document.title = words.all + ' · Bartoloměj Brabec'
$('#top h1').textContent = words.all
$('#top p').textContent = words.about + ' ' + t('Pracuju v After Effects, Premiere Pro, Photoshopu a Blenderu.', 'I work in After Effects, Premiere Pro, Photoshop and Blender.')
$('#kontakt h2').textContent = words.hello
$('#jump').setAttribute('aria-label', t('Co tu najdete', 'What’s here'))
for (const [id, title, html] of groups) {
  document.getElementById(id).innerHTML = '<div class="wrap"><h2>' + title + '</h2></div>' + html
  $('#jump').insertAdjacentHTML('beforeend', '<a href="' + here('#' + id) + '">' + title + '</a>')
}
const soft = calm ? 'instant' : 'smooth'
$('#jump').onclick = e => {
  const link = e.target.closest('a')
  if (!link) return
  e.preventDefault()
  history.replaceState(null, '', link.hash ? here(link.hash) : link.href)
  SITE.place(link.hash)
  document.getElementById(link.hash.slice(1)).scrollIntoView({ behavior: soft })
}
depthScene($('.depth'), $('.depth .still'), W + 'dragon/', calm)

// ---------- pictures are unpacked one by one after loading, so none is empty or stutters when it scrolls in ----------
addEventListener('load', async () => { for (const i of document.querySelectorAll('main .pic>img')) await i.decode().catch(() => {}) })

// ---------- moving pictures run only while you can see them ----------
const seen = new Set(), view = $('#view')
const run = () => {
  const stop = document.hidden || $('dialog[open]')
  for (const v of document.querySelectorAll('main video')) !stop && seen.has(v) ? v.play().catch(() => {}) : v.pause()
}
if (!calm) {
  const watch = new IntersectionObserver(list => {
    for (const { target: v, isIntersecting: on } of list) {
      if (on && !v.src) { v.muted = true; v.src = v.dataset.src }
      on ? seen.add(v) : seen.delete(v)
    }
    run()
  }, { rootMargin: '60px 0px' })
  document.querySelectorAll('main video').forEach(v => watch.observe(v))
  document.addEventListener('visibilitychange', run)
  document.addEventListener('viewerchange', run)
}

// ---------- 3D models you turn by dragging ----------
for (const el of document.querySelectorAll('.turn')) {
  const m = models[el.dataset.id], img = $('img', el)
  const player = spinFrames(img, '', () => {}, frames(m.spin))
  let at = m.start, from = null, moved = false
  const set = n => { at = (n % 48 + 48) % 48; player.show(at, true); el.setAttribute('aria-valuenow', Math.round(at * 7.5)) }
  new IntersectionObserver((list, o) => { if (list[0].isIntersecting) { o.disconnect(); set(at) } }, { rootMargin: '400px 0px' }).observe(el)
  el.onpointerdown = e => { if (e.isPrimary && !e.button && !e.target.closest('button')) { el.setPointerCapture(e.pointerId); from = { x: e.clientX, at }; moved = false } }
  el.onpointermove = e => {
    if (!from) return
    const dx = e.clientX - from.x
    if (!moved && Math.abs(dx) < 5) return
    moved = true
    el.classList.add('used')
    const n = from.at + Math.round(dx * 48 / el.clientWidth)
    if ((n % 48 + 48) % 48 !== at) set(n)
  }
  el.onlostpointercapture = el.onpointercancel = el.onpointerup = () => { from = null }
  el.onclick = e => { if (!moved || e.target.closest('button') || !e.detail) open(el.dataset.id); moved = false }
  el.onkeydown = e => {
    if (e.target !== el) return
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (step) { e.preventDefault(); set(at + step) } else if (e.key === 'Enter') open(el.dataset.id)
  }
}

// ---------- a work in full ----------
let dispose, back
const line = (cls, body) => body ? '<p class="' + cls + '">' + body + '</p>' : ''
function open(id, first = 0) {
  const m = all[id], w = works[id]
  if (!m || m.go || m.live) return document.getElementById('c-' + id)?.scrollIntoView({ block: 'center' })
  back = document.activeElement
  const links = [
    m.spin && ['?lang=' + t('cs', 'en') + '#' + id, t('Otočit všemi směry ve 3D', 'Turn it any way in 3D'), home],
    m.shop && ['desistore/' + m.shop, t('Vyzkoušet můj návrh obchodu DESISTORE', 'Try my DESISTORE shop concept'), home],
    m.yt && ['https://www.youtube.com/watch?v=' + m.yt, t('Přehrát na YouTube', 'Watch on YouTube'), '']
  ].filter(Boolean)
  view.className = m.w < m.h && m.views?.length === 1 && !m.spin ? 'tall' : m.yt ? 'movie' : ''
  view.innerHTML = '<div class="bar"><div><h2 id="viewName" tabindex="-1" autofocus>' + w.name + '</h2>' + line('kind', w.kind) + '</div><button type="button" id="close" aria-label="' + t('Zavřít', 'Close') + '">' + icon('M5 5l14 14M19 5 5 19') + '</button></div><div class="display"></div><div class="about"><div class="options" role="group" aria-label="' + t('Zobrazení', 'Views') + '"></div>' +
    (m.brief ? '<dl><div><dt>' + t('Zadání', 'The brief') + '</dt><dd>' + m.brief + '</dd></div><div><dt>' + t('Moje řešení', 'My approach') + '</dt><dd>' + (m.more || w.did) + '</dd></div></dl>' : line('did', w.did)) +
    links.map(([href, label, base]) => '<a class="live" href="' + base + href + '"' + (base ? '' : ' target="_blank" rel="noopener"') + '>' + label + mark.out + '</a>').join('') + '</div>'
  const box = $('.display', view), tabs = $('.options', view), choices = m.yt ? [['', m.yt]] : m.views
  function show(n) {
    dispose?.(); dispose = null
    const [label, src] = choices[n]
    for (const b of tabs.children) b.setAttribute('aria-pressed', b.value === String(n))
    box.className = 'display'
    if (src === 'spin') {
      dispose = rotateProduct(box, t, icon, { name: w.name, pixels: [m.w, m.h], aspect: m.w / m.h, path: frames(m.spin), plain: true })
    } else if (m.yt && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      box.innerHTML = '<iframe title="' + w.name + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + m.yt + '?playsinline=1&rel=0&autoplay=1"></iframe>'
    } else if (/\.webp$/.test(src)) {
      box.innerHTML = '<img src="' + src + '" alt="' + w.name + (label ? ' · ' + label : '') + '">'
      box.firstChild.onclick = () => box.classList.toggle('zoom')
    } else {
      const file = m.yt ? m.pic + '.mp4' : src
      box.innerHTML = '<video playsinline loop' + (m.sound || calm ? ' controls controlslist="nodownload"' : '') + ' poster="' + (choices.length === 1 ? m.pic : src.replace('.mp4', '')) + '.webp" src="' + file + '"></video>'
      const v = box.firstChild
      v.muted = !m.sound
      v.play().catch(() => { if (!v.error) { v.muted = true; v.play().catch(() => {}) } })
    }
  }
  if (choices.length > 1) choices.forEach(([label], n) => {
    const b = document.createElement('button')
    b.type = 'button'; b.value = n; b.textContent = label
    b.onclick = () => show(n)
    tabs.append(b)
  })
  tabs.hidden = choices.length < 2
  $('#close').onclick = () => view.close()
  history.replaceState(null, '', here('#' + id))
  SITE.place('#' + id)
  view.showModal()
  view.scrollTop = 0
  document.dispatchEvent(new Event('viewerchange'))
  show(Math.max(0, Math.min(choices.length - 1, first)))
}
view.onclick = e => {
  const r = view.getBoundingClientRect()
  if (e.target === view && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) view.close()
}
view.onclose = () => {
  dispose?.(); dispose = null
  view.replaceChildren()
  history.replaceState(null, '', here(''))
  SITE.place('')
  back?.focus?.({ preventScroll: true })
  document.dispatchEvent(new Event('viewerchange'))
}
document.addEventListener('click', e => {
  const link = e.target.closest('[data-open]')
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  // On a phone the poster is the phone version, so that is what opens.
  const m = all[link.dataset.open]
  open(link.dataset.open, phone.matches && m.views?.length === 2 ? 1 : 0)
})

// ---------- links from before ----------
const old = { peak: 'swiss-peak', whim: 'quokka', steel: 'mineral-steel', winter: 'darky', aqua: 'aquas', solstice: 'vanoce', soup: 'polevka', jungle: 'prales', sale: 'matcha', smile: 'ochutnavka', des05: 'chladek', des06: 'napij-se', Wduf4I4ZcaQ: 'music-taste', AaTNxyxXPhg: 'gaming', rtrBymCGBMI: 'rlcraft' }
const places = { contact: 'kontakt', share: 'kontakt', work: 'reklamy', adsHead: 'reklamy', banners: 'reklamy', bannerWall: 'reklamy', dragon: 'c-draci-krev', social: 'videa', video: 'youtube', apps: 'aplikace' }
const q = new URLSearchParams(location.search), asked = q.get('project') || q.get('film') || q.get('short')
if (asked || q.has('klasika') || q.has('view')) history.replaceState(null, '', location.pathname + '?lang=' + t('cs', 'en') + (asked ? '' : location.hash))
function arrive() {
  const id = asked ? old[asked] || asked : decodeURIComponent(location.hash.slice(1))
  if (all[id]) open(id)
  else (document.getElementById(places[id] || id) || document.getElementById('c-' + id))?.scrollIntoView()
}
if (asked || location.hash) arrive()
SITE.place(location.hash)
addEventListener('hashchange', () => { if (view.open) view.close(); arrive() })
})()
