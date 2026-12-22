// Generates index.html from the lists below. Run: node build.mjs
import fs from 'fs'
const yt = id => `https://www.youtube.com/watch?v=${id}`
const e = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Positions are in hang units: the hang is 100 units wide, L = landscape, P = portrait, [x, y, width].
const WALLS = [
  { id: 'lobby', sign: 'Bárt Brabec', say: 'Welcome! Pick a frame to look closer. Find a stamp in each room to unlock the night tour.', hl: 37, hp: 122, kind: 'lobby', ex: [
    { id: 'the-hall', frame: 'screen', ar: 16 / 9, L: [40, 0, 60], P: [0, 0, 100], loop: 'hall', yt: 'puJIysBw4Qs', eager: 1,
      title: 'This Museum Won’t Let You Leave | The Hall', meta: '3D film · 2026 · 8:14',
      say: 'A museum guide and a visitor take a tour through eight rooms built around Edward Skeletrix. The exhibits have other plans.' },
  ] },
  { id: 'edits', sign: 'Video edits', say: 'I started editing in 2017. Here’s how I cut gameplay, jokes and stories about my life.', hl: 44, hp: 101, ex: [
    { id: 'rlcraft-chaos', ar: 16 / 9, L: [0, 0, 36], P: [0, 0, 74], img: 'yt-rtrBymCGBMI', yt: 'rtrBymCGBMI', title: 'RLcraft Hardcore in 2024 Is PURE CHAOS', meta: 'Gaming edit · 2024 · 5:52', say: 'I cut a chaotic Minecraft session into a six-minute story.' },
    { id: 'scripts', ar: 9 / 16, L: [38, 0, 11], P: [77, 0, 23], loop: 'camera', yt: 'xC5dNApZaIQ', title: 'Why I should write scripts instead of freestyling', meta: 'Short · 2026 · 0:20', say: 'Twenty seconds on the risks of making it up as I go.' },
    { id: 'rlcraft-exe-2', ar: 16 / 9, L: [51, 0, 23.5], P: [0, 45, 32], img: 'yt-nNZU0oGiFv8', yt: 'nNZU0oGiFv8', title: 'RLcraft in 2024.exe 2: A Series of Unfortunate Events', meta: 'Gaming edit · 2024 · 7:35', say: 'A string of close calls from my second RLCraft video.' },
    { id: 'music-taste', ar: 16 / 9, L: [76.5, 0, 23.5], P: [34, 45, 32], img: 'yt-Wduf4I4ZcaQ', yt: 'Wduf4I4ZcaQ', title: 'Your Music Taste is Objectively Wrong', meta: 'Video essay · 2026 · 2:33', say: 'My case for taking music opinions far too seriously.' },
    { id: 'unemployed', ar: 16 / 9, L: [51, 17, 23.5], P: [68, 45, 32], img: 'yt-z6o1ZBj8-0k', yt: 'z6o1ZBj8-0k', title: 'Why Am I So Unemployed?', meta: 'Video essay · 2026 · 3:54', say: 'A short film about looking for work.' },
    { id: 'gaming', ar: 16 / 9, L: [76.5, 17, 23.5], P: [0, 66, 32], img: 'yt-AaTNxyxXPhg', yt: 'AaTNxyxXPhg', title: 'How Gaming Ruined My Life', meta: 'Video essay · 2025 · 5:31', say: 'How much time did I really spend playing games?' },
    { id: 'just-right', ar: 16 / 9, L: [0, 24.5, 17.4], P: [34, 66, 32], img: 'yt-HZXcl6xK-Qo', yt: 'HZXcl6xK-Qo', title: 'Is It Autism or Am I Just Right?', meta: 'Video essay · 2026 · 3:20', say: 'A personal story about the way I see everyday things.' },
    { id: 'turning-21', ar: 16 / 9, L: [18.6, 24.5, 17.4], P: [68, 66, 32], img: 'yt-QBSjCRsG3ts', yt: 'QBSjCRsG3ts', title: 'I’m Turning 21..', meta: 'Video · 2026 · 3:12', say: 'Try typing 9+10 while you’re in a room.' },
    { id: 'cuisine-royale-exe', ar: 16 / 9, L: [51, 34.5, 11.35], P: [0, 87, 23.5], img: 'yt-1qYxAVgOZbA', yt: '1qYxAVgOZbA', title: 'Cuisine_Royale.exe', meta: '2020 · 3:02', say: 'One of my early gameplay edits.' },
    { id: 'phantom-forces-exe', ar: 16 / 9, L: [63.55, 34.5, 11.35], P: [25.5, 87, 23.5], img: 'yt-EKDzlD6lj8M', yt: 'EKDzlD6lj8M', title: 'Phantom_Forces.exe', meta: '2020 · 3:25', say: 'I spent fifteen hours cutting this three-minute video.' },
    { id: 'apex-royale-exe', ar: 16 / 9, L: [76.1, 34.5, 11.35], P: [51, 87, 23.5], img: 'yt-rop-wpZPUmU', yt: 'rop-wpZPUmU', title: 'APEX_ROYALE.EXE', meta: '2019 · 4:38', say: 'An early edit from my Apex Legends series.' },
    { id: 'yall-mind', ar: 16 / 9, L: [88.65, 34.5, 11.35], P: [76.5, 87, 23.5], img: 'yt-Kk-EBhvN_C4', yt: 'Kk-EBhvN_C4', title: 'Y’ALL MIND IF I APEX?', meta: '2019 · 5:24', say: 'One of my first Apex Legends videos.' },
  ] },
  { id: 'film', sign: 'Animation & 3D', say: 'Try the Swiss Peak bag. You can turn it around and look right down to the stitching.', hl: 43, hp: 127, ex: [
    { id: 'matcha-flavoured', frame: 'screen', ar: 16 / 9, L: [0, 5.5, 52], P: [0, 0, 100], loop: 'matcha', yt: 'ZiOHUfMmDpI', title: 'Everything New in Matcha Flavoured 1.12.10', meta: 'Animation · 2026 · 1:13', say: 'I edited the video introducing Klei_Wright’s changes to Minecraft.' },
    { id: 'mac-tweaks-film', frame: 'screen', ar: 16 / 9, L: [55, 0, 45], P: [0, 59, 49], loop: 'mac', yt: '-VevtQFg7mc', title: 'Switch Between Spotify and Apple Music Without Losing Your Place', meta: 'Animation · 2026 · 0:24', say: 'I animated two ways my Mac app makes switching music players easier.' },
    { id: '2cold', frame: 'screen', ar: 720 / 406, L: [55, 28.6, 24.8], P: [51, 59, 49], loop: 'cold', title: '2cold', meta: 'Animation', say: 'A short animation experiment.' },
    { id: 'swiss-peak', frame: 'mat', ar: 5 / 4, L: [82.5, 28.6, 17.5], P: [26, 89.5, 48], img: 'peak', full: '../media/collection/peak-hero', href: '../?lang=en&project=peak&view=spin', go: 'Spin it 360°', title: 'Swiss Peak', meta: '3D product model · DESISTORE', say: 'I built the bag in 3D, right down to the stitches and zipper teeth.' },
  ] },
  { id: 'art', sign: 'Art & photos', say: 'Find the couch twice. One is a photo and the other is a room I built in 3D.', hl: 45, hp: 129, ex: [
    { id: 'art-03', frame: 'mat', ar: 3 / 4, L: [0, 0, 15], P: [0, 0, 32], img: 'art_03-s', full: 'art_03', title: 'G6 Anthem', meta: 'Artwork', say: '' },
    { id: 'art-04', frame: 'mat', ar: 3 / 4, L: [16.5, 0, 15], P: [34, 0, 32], img: 'art_04-s', full: 'art_04', title: 'G6 Anthem II', meta: 'Artwork', say: 'A louder take on the first piece.' },
    { id: 'prague', frame: 'mat', ar: 2048 / 1356, L: [0, 24, 15], P: [0, 100, 32], img: 'foto_05-s', full: 'foto_05', title: 'Prague Castle', meta: 'Photograph', say: '' },
    { id: 'bird', frame: 'mat', ar: 3 / 2, L: [16.5, 24, 15], P: [34, 100, 32], img: 'foto_08-s', full: 'foto_08', title: 'Bird', meta: 'Photograph', say: '' },
    { id: 'couch', frame: 'mat', ar: 4 / 3, L: [34, 0, 27], P: [0, 46.5, 66], img: 'couch-s', full: 'couch', title: 'Cruelty couch', meta: '3D scene', say: 'I rebuilt the living room in 3D in the style of the game Cruelty Squad.' },
    { id: 'couch-photo', frame: 'mat', ar: 4 / 3, L: [34, 24, 27], P: [68, 105, 32], img: 'couch-photo-s', full: 'couch-photo', title: 'The actual couch', meta: 'Photograph · faces blurred', say: 'I used the coffee table corners to match the camera angle in my 3D scene.' },
    { id: 'art-01', frame: 'mat', ar: 1348 / 2400, L: [64, 0, 17], P: [68, 0, 32], img: 'art_01-s', full: 'art_01', title: 'Untitled', meta: 'Artwork', say: 'Blackletter, glasses, a green figure.' },
    { id: 'beagle', frame: 'mat', ar: 3 / 4, L: [83, 0, 17], P: [68, 60.5, 32], img: 'ps_05-s', full: 'ps_05', title: 'Untitled', meta: 'Photoshop', say: 'A beagle with laser eyes.' },
  ] },
  { id: 'shorts', sign: 'Short videos', say: 'For these phone videos, I timed each cut and caption to the action.', hl: 45, hp: 86, ex: [
    { id: 'soup', frame: 'phone', ar: 9 / 16, L: [3, 0, 23.6], P: [0, 0, 23], loop: 's-soup', video: 'media/shorts/soup', title: 'Soup to go', meta: 'Social video · DESISTORE', say: 'A pair of animated lips follows the flask from the kitchen to a park bench.' },
    { id: 'swiss-post', frame: 'mat', ar: 4 / 5, L: [29, 0, 15.6], P: [51.3, 44, 23], loop: 's-des05', video: 'media/selection/des050', title: 'Chládek.', meta: 'Instagram concept · DESISTORE', say: 'A five-second idea for an Instagram post.' },
    { id: 'adele', frame: 'phone', ar: 9 / 16, L: [46.8, 0, 10.97], P: [25.67, 0, 23], loop: 's-adele', video: 'media/shorts/adele', title: 'Adele’s birthday', meta: 'Social video · Hitrádio', say: 'Live performances cut against interviews for a birthday profile.' },
    { id: 'langos', frame: 'phone', ar: 9 / 16, L: [60, 0, 10.97], P: [51.3, 0, 23], loop: 's-langos', video: 'media/shorts/langos', title: 'Food stall fine', meta: 'Social video · Hitrádio', say: 'The studio conversation cut down, with captions timed to the punchline.' },
    { id: 'smile', frame: 'phone', ar: 9 / 16, L: [29, 22.5, 10.97], P: [0, 44, 23], loop: 's-smile', video: 'media/selection/smile0', sound: 1, title: 'Matcha sketch', meta: 'Social video · DESISTORE', say: 'A short comedy edit built around an outdoor matcha tasting.' },
    { id: 'jungle', frame: 'phone', ar: 9 / 16, L: [42.2, 22.5, 10.97], P: [25.67, 44, 23], loop: 's-jungle', video: 'media/selection/jungle0', title: 'Rainforest', meta: 'Animation · Inca Botanica', say: 'A short camera move through layers of tropical flowers and foliage.' },
    { id: 'quokka-post', frame: 'mat', ar: 4 / 5, L: [55.4, 22.5, 15.6], P: [77, 44, 23], loop: 's-des06', video: 'media/selection/des060', title: 'Napij se.', meta: 'Instagram concept · DESISTORE', say: 'A five-second idea for an Instagram post.' },
    { id: 'sale', frame: 'phone', ar: 9 / 16, L: [73.4, 0, 23.6], P: [77, 0, 23], loop: 's-sale', video: 'media/selection/sale0', sound: 1, title: 'Matcha promotion', meta: 'Social video · DESISTORE', say: 'An excerpt from a matcha promotion with numbered captions.' },
  ] },
  { id: 'commissions', sign: 'Brand work', say: 'Open a banner to see it move. The green door leads to my contact details.', hl: 62.5, hp: 95, kind: 'exit', ex: [
    { id: 'solstice', frame: 'screen', ar: 3840 / 1100, L: [0, 0, 100], P: [0, 0, 100], loop: 'b-solstice', video: 'media/work/solstice', href: 'https://incabotanica.com', go: 'incabotanica.com', title: 'Christmas in the tropics', meta: 'Animated banner · Inca Botanica', say: 'Lit around a golden crescent moon, with fireflies drifting between the leaves.' },
    { id: 'mikulas', frame: 'screen', ar: 3840 / 1100, L: [0, 32.6, 48.7], P: [0, 31.2, 49], loop: 'b-mikulas', video: 'media/selection/mikulas0', href: 'https://incabotanica.com', go: 'incabotanica.com', title: 'St Nicholas Day', meta: 'Animated banner · Inca Botanica', say: 'One promotion, four animated layouts for desktop, tablet and phone.' },
    { id: 'aguaje', frame: 'screen', ar: 3840 / 1100, L: [51.3, 32.6, 48.7], P: [51, 31.2, 49], loop: 'b-aguaje', video: 'media/work/aguaje', href: 'https://incabotanica.com', go: 'incabotanica.com', title: 'Aguaje', meta: 'Animated banner · Inca Botanica', say: 'I moved the leaves and bottles so the headline stays readable on phones.' },
    { id: 'quokka', frame: 'screen', ar: 2064 / 752, L: [0, 50.4, 27.5], P: [0, 48, 49], loop: 'b-winter', video: 'media/work/winter', href: '../desistore/?tip=2610', go: 'Explore the shop concept', title: 'Quokka', meta: '3D animation · DESISTORE', say: 'I made a holiday display around a Quokka food flask.' },
    { id: 'swiss-banner', frame: 'screen', ar: 2064 / 752, L: [29.75, 50.4, 27.5], P: [51, 48, 49], loop: 'b-swiss', video: 'media/work/swiss', href: '../desistore/?item=1921', go: 'Explore the shop concept', title: 'Swiss Peak', meta: '3D animation · DESISTORE', say: 'The laptop bag in motion on DESISTORE’s holiday homepage.' },
    { id: 'aquas', frame: 'screen', ar: 3200 / 780, L: [59.5, 50.4, 40.5], P: [0, 68.4, 100], img: 'b-aqua', full: '../media/aqua/hero', title: 'Aquas', meta: 'Campaign design · Sacred Gallery', say: 'Six fragrances arranged among the branches.' },
  ] },
]

const EXITS = [
  ['Watch & follow', [['YouTube', 'https://www.youtube.com/@uonknomew', 'Films and video edits'], ['Instagram', 'https://www.instagram.com/uonknomew/'], ['TikTok', 'https://www.tiktok.com/@uonknomew'], ['Threads', 'https://www.threads.com/@uonknomew'], ['Facebook', 'https://www.facebook.com/1597767820077364']]],
  ['Elsewhere', [['GitHub', 'https://github.com/uonknomew'], ['Mac Tweaks', 'https://github.com/uonknomew/mac-tweaks'], ['Steam', 'https://steamcommunity.com/id/uonknomew/'], ['Spotify', 'https://open.spotify.com/user/31wwywhdvjdelo2u7j6oa62pwqfe']]],
  ['Hire me', [['Email', 'mailto:bartolomejbrabec@icloud.com', 'bartolomejbrabec@icloud.com'], ['Text', 'sms:+420605764277', 'Text only, no calls please'], ['Portfolio', '../', 'Projects and contact']]],
]

const num = n => +(+n).toFixed(3)
const media = x => x.startsWith('../') ? x + '.webp' : `media/${x}.webp`
function exhibit(x, w) {
  const href = x.yt ? yt(x.yt) : x.href || (x.video ? `../${x.video}.mp4` : '') || media(x.full || x.img || x.loop)
  const pos = `--x:${num(x.L[0])};--y:${num(x.L[1])};--w:${num(x.L[2])};--px:${num(x.P[0])};--py:${num(x.P[1])};--pw:${num(x.P[2])};--ar:${num(x.ar)}`
  const d = [`data-id="${x.id}"`, `data-ar="${num(x.ar)}"`, `data-say="${e(x.say)}"`, `data-meta="${e(x.meta)}"`]
  if (x.yt) d.push(`data-yt="${x.yt}"`)
  if (x.full) d.push(`data-full="${media(x.full)}"`)
  if (x.loop) d.push(`data-loop="media/${x.loop}.mp4"`)
  if (x.video) d.push(`data-video="../${x.video}.mp4"`)
  if (x.sound) d.push('data-sound')
  if (x.go) d.push(`data-go="${e(x.go)}"`)
  if (x.href) d.push(`data-href="${e(x.href)}"`)
  const src = x.eager ? 'src' : 'data-src'
  const inner = x.loop
    ? `<video muted loop playsinline preload="none" ${x.eager ? 'poster' : 'data-poster'}="media/${x.loop}.webp" ${src}="media/${x.loop}.mp4" aria-hidden="true"></video><noscript><img src="media/${x.loop}.webp" alt=""></noscript>`
    : `<img ${src}="${media(x.img)}" alt="" draggable="false"><noscript><img src="${media(x.img)}" alt=""></noscript>`
  return `<a class="ex ${x.frame || 'plain'}" id="${x.id}" href="${e(href)}" draggable="false" style="${pos}" ${d.join(' ')}>
<span class="frame">${inner}</span><span class="plaque"><b>${e(x.title)}</b><i>${e(x.meta)}</i></span></a>`
}
function wall(w, i) {
  let extra = ''
  if (w.kind === 'lobby') extra = `<div class="sculpt" style="--x:4;--y:1;--w:28;--px:29;--py:62;--pw:42" aria-hidden="true"><div class="spin">${'<i></i>'.repeat(15)}</div><div class="plinth"><b>Bárt Brabec</b><i>uonknomew · Czechia</i><i>Video &amp; 3D · Since 2017</i></div></div>`
  const door = w.kind === 'exit' ? `<button class="door" type="button" data-exit><span class="exitsign">EXIT</span><span class="doorleaf"></span><span class="doortxt">All links</span></button>` : ''
  return `<section class="wall w${i}${w.kind ? ' ' + w.kind : ''}" id="${w.id}" data-say="${e(w.say)}" data-hl="${w.hl}" data-hp="${w.hp}" aria-label="${e(w.sign)}">
<div class="paper"><h2 class="sign">${e(w.sign)}</h2></div>
<div class="hang">${extra}${w.ex.map(x => exhibit(x, w)).join('\n')}</div>${door}
<div class="skirt"></div></section>`
}
const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Bárt Brabec · The Museum</title>
<meta name="robots" content="noindex">
<meta name="description" content="Explore Bárt Brabec’s films, artwork and client projects in six rooms.">
<meta property="og:title" content="Bárt Brabec · The Museum">
<meta property="og:description" content="Visit six rooms of films, artwork and client projects. Collect stamps to unlock a night tour.">
<meta property="og:image" content="https://uonknomew.github.io/assets/bartolomej-vertical.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Bartoloměj Brabec with a chrome mark on silver and black">
<meta property="og:url" content="https://uonknomew.github.io/alpha/"><link rel="canonical" href="https://uonknomew.github.io/alpha/">
<meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#160d1f">
<link rel="icon" href="media/icon-64.png"><link rel="apple-touch-icon" href="media/icon-180.png">
<link rel="preload" href="fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="room.css"><link rel="stylesheet" href="tour.css">
<script>document.documentElement.className='js'</script>
</head><body>
<header class="hud top">
<a class="brand" href="#lobby"><img src="media/mark-96.png" width="34" height="34" alt="">Bárt Brabec</a>
<div class="right"><a class="toFolio" href="../">Portfolio</a>
<button id="mapKey" type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/></svg><span>Map</span></button>
<button class="exitsign" type="button" data-exit aria-haspopup="dialog">Links</button></div>
</header>
<main class="stage" id="stage"><div class="world" id="world">
<div class="ceiling" aria-hidden="true"></div><div class="floor" aria-hidden="true"></div>
${WALLS.map(wall).join('\n')}
</div></main>
<nav class="hud turn" aria-label="Rooms"><button type="button" id="prev" aria-label="Previous room"><span></span></button><button type="button" id="next" aria-label="Next room"><span></span></button></nav>
<div class="hud talk" id="talk"><b id="who">GUIDE</b><div id="seals" aria-hidden="true"></div>
<svg class="ghost" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 2h10v2h2v2h2v13h-4v-3h-3v3H8v-3H5v3H1V6h2V4h2z"/><path fill="#12203b" class="eyes" d="M5 7h3v5H5zM12 7h3v5h-3z"/><path fill="#ff538c" d="M3 12h3v2H3zM14 12h3v2h-3z"/></svg><p id="line" aria-hidden="true"></p><span id="heard" class="sr" aria-live="polite"></span></div>
<div class="insert" id="insert" role="dialog" aria-modal="true" aria-label="Exhibit" hidden>
<div class="dim" data-close></div>
<img class="half l" src="media/mark-l.webp" alt="" aria-hidden="true" loading="lazy"><img class="half r" src="media/mark-r.webp" alt="" aria-hidden="true" loading="lazy">
<div class="piece" id="piece"></div>
<div class="award" role="status"></div>
<button class="dismiss" type="button" data-close aria-label="Close">×</button>
<div class="card"><h3 id="ctitle"></h3><p id="cmeta"></p><q id="csay"></q><div class="acts"><a id="cgo" target="_blank" rel="noopener"></a><button type="button" data-close>Back</button></div></div>
</div>
<div class="exits" id="exits" role="dialog" aria-modal="true" aria-label="All links" hidden>
<div class="dim" data-close></div>
<div class="sheet"><h2 class="sign">BÁRT BRABEC · CONTACT</h2>
<div class="cols">${EXITS.map(([h, l]) => `<div><h3>${h}</h3>${l.map(([n, u, note]) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><b>${n}${note ? `<small>${note}</small>` : ''}</b><span aria-hidden="true">${u === '../' ? '←' : '↗'}</span></a>`).join('')}</div>`).join('')}</div>
<button type="button" data-close>Back</button></div>
</div>
<div id="atlas" class="exits" role="dialog" aria-modal="true" aria-labelledby="mapHeading" hidden>
<div class="dim" data-close></div>
<div class="sheet guidebook">
<div class="mapHead"><h2 id="mapHeading">Museum map</h2><button class="dismiss" data-close aria-label="Close">×</button></div>
<div id="rooms"></div>
<div class="mission"><p id="goal"></p><button id="night" hidden></button></div>
<h3 id="worksTitle"></h3><div id="roomList"></div>
</div></div>
<script src="tour.js"></script><script src="room.js?v=tour2"></script>
</body></html>
`
fs.writeFileSync(new URL('./index.html', import.meta.url), html)
console.log('index.html', html.length, 'bytes,', WALLS.reduce((n, w) => n + w.ex.length, 0), 'exhibits')
