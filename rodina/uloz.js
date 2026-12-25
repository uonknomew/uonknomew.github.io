(() => {
  'use strict';
  const k = location.pathname.includes('/kino') ? 'k' : 'j';
  const code = () => {
    let v = location.hash.slice(1);
    if (!v) for (const n of Object.keys(localStorage)) if (n.startsWith('cislo-')) v = localStorage.getItem(n);
    v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    return v.length === 12 ? v.replace(/(.{4})(?=.)/g, '$1-') : '';
  };
  let a, hash = code();
  setInterval(() => {
    hash = code() || hash;
    const show = hash && document.body.classList.contains('otevreno') &&
      ![...document.querySelectorAll('video')].some(v => !v.paused && !v.ended);
    if (show && (!a || !a.isConnected)) {
      a = document.createElement('a');
      a.textContent = '✦ Uložit klíč';
      a.style.cssText = 'position:fixed;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:2147483647;padding:9px 14px;border-radius:999px;background:#f1d194;color:#5a0d11;font:600 14px/1 Georgia,serif;text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.4)';
      document.body.append(a);
    }
    if (a) { a.href = '../rodina/#' + k + '=' + hash; a.hidden = !show; a.style.display = show ? '' : 'none'; }
  }, 700);
})();
