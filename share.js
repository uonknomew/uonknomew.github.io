;((script) => {
  // The gallery sets its language in a module, after deferred scripts in the head.
  if (document.readyState === 'complete') setup()
  else document.addEventListener('DOMContentLoaded', setup, { once: true })

  function setup() {
    const open = document.getElementById('shareOpen')
    if (!open) return
    const assets = new URL('assets/', script.src)
    const portfolio = { id: 'portfolio', title: 'Bárt Brabec', url: 'https://uonknomew.github.io/' }
    const t = (cs, en) => document.documentElement.lang === 'cs' ? cs : en
    const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>'
    const up = icon('M12 15V2m-5 5 5-5 5 5M7 10H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2')
    const copy = icon('M9 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2ZM3 16V4a2 2 0 0 1 2-2h10')
    const check = icon('m4 12 5 5L20 6')
    const mail = icon('M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 7 9-7')
    const share = t('Sdílet', 'Share')
    const copyLabel = copy + t('Kopírovat odkaz', 'Copy link')
    open.innerHTML = up + '<span>' + share + '</span>'
    open.title = share
    open.setAttribute('aria-label', share)
    open.setAttribute('aria-haspopup', 'dialog')

    const card = document.getElementById('sharePortfolio')
    if (card) {
      document.getElementById('shareTitle').textContent = t('Pošlete to dál.', 'Pass it on.')
      card.innerHTML = up + t('Sdílet portfolio', 'Share portfolio')
      card.addEventListener('click', showCard)
    }
    open.addEventListener('click', showCard)
    function showCard(event) {
      const trigger = event.currentTarget
      const item = window.__stage?.share?.()
      const project = item && /^[a-z0-9-]+$/.test(item.id)
        ? { id: item.id, title: item.id === 'bart' ? portfolio.title : item.title, url: portfolio.url + 'alpha/#' + item.id }
        : null
      const dialog = document.createElement('dialog')
      dialog.id = 'folioShare'
      dialog.setAttribute('aria-label', share)
      dialog.innerHTML = `
        <button type="button" class="fsClose" aria-label="${t('Zavřít','Close')}" autofocus>${icon('M6 6l12 12M6 18 18 6')}</button>
        <div class="fsCode">
          <img class="fsQr" alt="" width="245" height="245">
          <img class="fsLogo" src="${new URL('mark-sm.webp', assets)}" width="46" height="46" alt="">
        </div>
        <div class="fsInfo">
          <div class="fsScope" role="group" aria-label="${t('Co sdílet','What to share')}">
            <button type="button">${t('Tento projekt','This project')}</button>
            <button type="button">${t('Celé portfolio','Portfolio')}</button>
          </div>
          <div class="fsCaption" aria-live="polite">
            <h2></h2>
            <p class="fsUrl"></p>
          </div>
          <div class="fsActions">
            <button type="button" class="fsCopy" aria-live="polite"></button>
            <button type="button" class="fsSend">${up}${share}</button>
            <a>${mail}${t('E-mail','Email')}</a>
          </div>
          <p class="fsStatus" role="status"></p>
        </div>`
      const find = s => dialog.querySelector(s)
      const scope = find('.fsScope'), qr = find('.fsQr'), url = find('.fsUrl')
      const copyLink = find('.fsCopy'), send = find('.fsSend'), fallback = find('a')
      const status = find('.fsStatus')
      let target, data, reset
      scope.hidden = !project
      function select(next) {
        if (next === target) return
        clearTimeout(reset)
        target = next
        data = { url: target.url, title: target.title === portfolio.title ? portfolio.title : target.title + ' · ' + portfolio.title }
        scope.firstElementChild.setAttribute('aria-pressed', target === project)
        scope.lastElementChild.setAttribute('aria-pressed', target === portfolio)
        find('h2').textContent = target.title
        url.textContent = portfolio.url
        if (target === project) url.append(document.createElement('wbr'), target.url.slice(portfolio.url.length))
        qr.alt = t('QR kód pro ', 'QR code for ') + data.title
        qr.style.visibility = 'hidden'
        qr.onload = () => { qr.style.visibility = 'visible' }
        qr.onerror = () => { qr.parentElement.hidden = true }
        qr.parentElement.hidden = false
        qr.src = new URL('qr/' + target.id + '.svg', assets)
        fallback.href = 'mailto:?subject=' + encodeURIComponent(data.title) + '&body=' + encodeURIComponent(target.url)
        send.hidden = !navigator.share || !!(navigator.canShare && !navigator.canShare(data))
        fallback.hidden = !send.hidden
        copyLink.innerHTML = copyLabel
        status.textContent = ''
      }
      scope.firstElementChild.onclick = () => select(project)
      scope.lastElementChild.onclick = () => select(portfolio)
      copyLink.onclick = async () => {
        const current = target
        try {
          await navigator.clipboard.writeText(current.url)
          if (target !== current || !dialog.open) return
          copyLink.innerHTML = check + t('Zkopírováno', 'Copied')
          status.textContent = ''
          clearTimeout(reset)
          reset = setTimeout(() => { copyLink.innerHTML = copyLabel }, 2300)
        } catch {
          if (target !== current || !dialog.open) return
          window.getSelection()?.selectAllChildren(url)
          status.textContent = t('Zkopírujte označený odkaz.', 'Copy the selected link.')
        }
      }
      send.onclick = async () => {
        try { await navigator.share(data) }
        catch (err) {
          if (err.name === 'AbortError') return
          send.hidden = true
          fallback.hidden = false
          fallback.focus()
          status.textContent = t('Pošlete odkaz e-mailem nebo ho zkopírujte.', 'Email the link or copy it instead.')
        }
      }
      find('.fsClose').onclick = () => dialog.close()
      // Let the browser handle Escape and Tab without rotating the gallery underneath.
      dialog.onkeydown = event => event.stopPropagation()
      dialog.onclick = e => {
        if (e.target !== dialog) return
        const box = dialog.getBoundingClientRect()
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close()
      }
      dialog.onclose = () => {
        clearTimeout(reset)
        dialog.remove()
        trigger.focus({ preventScroll: true })
        document.dispatchEvent(new Event('viewerchange'))
      }
      select(project || portfolio)
      document.body.append(dialog)
      dialog.showModal()
      document.dispatchEvent(new Event('viewerchange'))
    }
  }
})(document.currentScript)
