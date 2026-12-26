// "Uložit klíč": a ticket page offers to save its ticket as a passkey for the family button.
// It only shows on the end menus and never on top of another control.
(() => {
  'use strict';
  const k = location.pathname.includes('/kino') ? 'k' : 'j';
  const code = () => {
    let v = location.hash.slice(1);
    if (!v) for (const n of Object.keys(localStorage)) if (n.startsWith('cislo-')) v = localStorage.getItem(n);
    v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    return v.length === 12 ? v.replace(/(.{4})(?=.)/g, '$1-') : '';
  };
  const onTop = e => {
    if (!e || !e.checkVisibility || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return null;
    const r = e.getBoundingClientRect();
    const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return t && (t === e || e.contains(t)) ? r : null;
  };
  let hash = code(), a, moved;
  function tick() {
    hash = code() || hash;
    if (!a || !a.isConnected) {
      a = document.createElement('a');
      a.textContent = '✦ Uložit klíč';
      a.style.cssText = 'position:fixed;z-index:2147483647;display:none;align-items:center;justify-content:center;box-sizing:border-box;white-space:nowrap;text-decoration:none;font:600 15px/1 "Avenir Next",Avenir,"Segoe UI",Roboto,sans-serif';
      document.body.append(a);
    }
    a.href = '../rodina/#' + k + '=' + hash;
    const replay = [...document.querySelectorAll('.film-znovu')].find(e => onTop(e));
    if (moved && moved !== replay) { moved.style.translate = ''; moved = null; }
    const s = a.style;
    if (!hash || !document.body.classList.contains('otevreno')) { s.display = 'none'; return; }
    if (replay) {                        // film end screen: a twin button next to "Přehrát znovu"
      const W = innerWidth, w = 150, gap = 10;
      moved = replay;
      replay.style.translate = -(w + gap) / 2 + 'px 0';
      const r = replay.getBoundingClientRect();
      Object.assign(s, { display: 'flex', left: Math.min(r.right + gap, W - w - 6) + 'px', top: r.top + 'px', width: w + 'px', height: r.height + 'px', background: '#f8ecd4', color: '#5a0d11', borderRadius: '2px' });
      return;
    }
    const menu = [...document.querySelectorAll('.nabidka button, .znovu')].map(onTop).filter(Boolean);
    const card = document.querySelector('main');
    if (menu.length && card) {           // end menu: a quiet line under the ticket, on the table
      const c = card.getBoundingClientRect(), room = innerHeight - c.bottom;
      const above = room < 36, space = above ? c.top : room;   // under the ticket, or over it on a short screen; never on it
      if (space >= 24) {   // a phone on its side leaves only a thin strip
        const h = Math.min(40, space - 6);
        Object.assign(s, { display: 'flex', left: (innerWidth - 160) / 2 + 'px', top: (above ? 0 : c.bottom) + (space - h) / 2 + 'px', width: '160px', height: h + 'px', fontSize: h < 32 ? '13px' : '15px', background: 'rgba(20,10,5,.55)', color: '#f8ecd4', borderRadius: '999px' });
        return;
      }
    }
    s.display = 'none';
  }
  setInterval(tick, 250);
  addEventListener('resize', tick);
})();
