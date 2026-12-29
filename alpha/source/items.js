// The pieces of the tour, in order: ad, video, 3D and round again, so every visitor soon
// meets their kind of work. Names and captions come from ../../site.js, shared by every page.
export const AT = new URL('.', import.meta.url).href
const { works } = window.SITE
export const ITEMS = [
  { id: 'vanoce', kind: 'wide', src: 'solstice', ar: 3840 / 1100, tall: 720 / 934, bg: ['#0e6a5f', '#04302f'], ink: '#ffcf9a' },
  { id: 'polevka', kind: 'phone', src: 'soup', sound: 1, bg: ['#e2502f', '#7f1a10'], ink: '#ffe0c2' },
  { id: 'swiss-peak', kind: 'model', src: 'peak', bg: ['#17b3a1', '#0a5f58'], ink: '#d4fff6' },
  { id: 'aguaje', kind: 'wide', src: 'aguaje', ar: 3840 / 1100, tall: 720 / 956, bg: ['#f0952e', '#a84a08'], ink: '#fff0d0' },
  { id: 'adele', kind: 'phone', src: 'adele', sound: 1, bg: ['#4a5cc7', '#1c2463'], ink: '#e2e6ff' },
  { id: 'quokka', kind: 'model', src: 'whim', bg: ['#e9a23b', '#9a5410'], ink: '#fff1cf' },
  { id: 'darky', kind: 'wide', src: 'winter', ar: 2064 / 752, bg: ['#3f8a68', '#123d2c'], ink: '#ffc65c' },
  { id: 'matcha', kind: 'phone', src: 'sale', sound: 1, bg: ['#86c232', '#35610c'], ink: '#f3ffd6' },
  { id: 'mineral-steel', kind: 'model', src: 'steel', bg: ['#3d8fd1', '#153f78'], ink: '#dcf0ff' },
  { id: 'aquas', kind: 'wide', still: 1, src: 'aqua', ar: 3200 / 780, tallStill: 1, bg: ['#d9a7b0', '#7d4457'], ink: '#fff3ee' },
  { id: 'music-taste', kind: 'film', yt: 'Wduf4I4ZcaQ', ar: 16 / 9, bg: ['#a13bd0', '#3d0f5c'], ink: '#d7ff5e' },
  { id: 'chladek', kind: 'card', src: 'des05', ar: .8, bg: ['#5fd0c4', '#0f8a82'], ink: '#004a4d' },
  { id: 'prales', kind: 'phone', src: 'jungle', bg: ['#7d8f5a', '#343f22'], ink: '#ffd3e6' },
  { id: 'mac-tweaks', kind: 'app', still: 1, file: '../assets/mac-tweaks.webp', ar: 1520 / 1240, href: 'https://github.com/uonknomew/mac-tweaks', bg: ['#5a78f0', '#1b2c86'], ink: '#e6ecff' },
  { id: 'langos', kind: 'phone', src: 'langos', sound: 1, bg: ['#2f8fe0', '#0d4384'], ink: '#fff2a8' },
  { id: 'napij-se', kind: 'card', src: 'des06', ar: .8, bg: ['#ff9dbd', '#c43a6b'], ink: '#7a0c35' },
  { id: 'gaming', kind: 'film', yt: 'AaTNxyxXPhg', ar: 16 / 9, bg: ['#4b5563', '#14181f'], ink: '#ff5a4d' },
  { id: 'ochutnavka', kind: 'phone', src: 'smile', sound: 1, bg: ['#4fae8b', '#1b5742'], ink: '#eafff4' },
  { id: 'rlcraft', kind: 'film', yt: 'rtrBymCGBMI', ar: 16 / 9, bg: ['#8b6bd6', '#35206e'], ink: '#ffe066' },
  { id: 'bart', kind: 'mark', src: 'mark', me: 1, bg: ['#101626', '#040509'], ink: '#fcfcff' }
].map(it => ({ ...it, name: works[it.id].name, client: works[it.id].client, what: works[it.id].kind, did: works[it.id].did }))
