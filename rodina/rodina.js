(() => {
  'use strict';
  const PAGES = { j: ['../japonsko/', 'Japonsko'], k: ['../kino/', 'Kino'] };
  const text = document.getElementById('text'), go = document.getElementById('go'), links = document.getElementById('links');
  const rand = n => crypto.getRandomValues(new Uint8Array(n));
  const parse = s => s.split('&').map(p => p.split('=')).filter(([k, v]) => PAGES[k] && /^[A-Za-z0-9-]{4,24}$/.test(v || ''));
  let invite = [];

  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function valid([k, v]) {
    const html = await (await fetch(PAGES[k][0], { cache: 'no-store' })).text();
    const M = JSON.parse(html.match(/window\.__X\s*=\s*(\{[^}]*\})/)[1]);
    const code = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(M.s), iterations: M.r }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try { await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(M.i), additionalData: enc.encode(M.p) }, key, b64(M.w)); return true; } catch { return false; }
  }

  function show() {
    invite = parse(location.hash.slice(1));
    links.textContent = '';
    go.hidden = false;
    go.textContent = invite.length ? 'Vytvořit klíč' : 'Otevřít';
    text.textContent = invite.length
      ? 'Vytvoř si klíč. Příště se sem dostaneš přes Face ID nebo otisk prstu.'
      : 'Poprvé tady? Nejdřív otevři svou pozvánku a vytvoř si klíč. Potom stačí Otevřít.';
    if (!window.PublicKeyCredential) {
      go.hidden = true;
      text.textContent = 'Tenhle prohlížeč neumí přístupové klíče. Otevři stránku v Safari nebo v Chromu.';
    }
  }

  function open(pairs) {
    go.hidden = true;
    links.textContent = '';
    for (const [k, v] of pairs) {
      const a = document.createElement('a');
      a.href = PAGES[k][0] + '#' + v;
      a.textContent = PAGES[k][1];
      links.append(a);
    }
  }

  async function create() {
    for (const p of invite) if (!(await valid(p))) { text.textContent = 'Tahle pozvánka neplatí.'; return; }
    const id = new TextEncoder().encode(invite.map(p => p.join('=')).join('&'));
    await navigator.credentials.create({ publicKey: {
      rp: { name: 'Rodina' },
      user: { id, name: 'Rodina', displayName: 'Rodina' },
      challenge: rand(32),
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
      attestation: 'none'
    } });
    const pairs = invite;
    history.replaceState(null, '', location.pathname);
    text.textContent = 'Klíč je uložený. Tady to máš:';
    open(pairs);
  }

  async function get() {
    const c = await navigator.credentials.get({ publicKey: { challenge: rand(32), userVerification: 'required' } });
    const pairs = parse(new TextDecoder().decode(c.response.userHandle || new ArrayBuffer(0)));
    if (!pairs.length) { text.textContent = 'Tenhle klíč sem nepatří. Zkus jiný.'; return; }
    text.textContent = 'Tady to máš:';
    open(pairs);
  }

  go.addEventListener('click', () => {
    go.disabled = true;
    (invite.length ? create() : get())
      .catch(() => { text.textContent = 'Nepovedlo se to. Zkus to ještě jednou.'; })
      .finally(() => { go.disabled = false; });
  });
  addEventListener('hashchange', show);
  show();
})();
