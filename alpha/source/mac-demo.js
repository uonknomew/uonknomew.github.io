// A self-contained sample of Mac Tweaks’ clipboard shelf. Never reads or writes
// the visitor’s clipboard. Removing the host discards the entire example.
export function mountDemo(host, t) {
  const demo = document.createElement('div')
  demo.className = 'macDemo'
  const clips = [
    [t('Pátek 9.30', 'Friday 9:30'), t('Kalendář', 'Calendar')],
    ['Studio A', t('Mapy', 'Maps')],
    [t('Stativ', 'Tripod'), t('Zprávy', 'Messages')]
  ]
  const icon = path => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`
  const reset = t('Vymazat poznámku', 'Clear note')
  demo.innerHTML = `
    <div class="mdScene">
      <div class="mdNote">
        <div class="mdBar">
          <i aria-hidden="true"></i>
          <span>${t('Poznámky', 'Notes')}</span>
          <button type="button" aria-label="${reset}" title="${reset}" disabled>
            ${icon('M4 5v6h6M4 11a8 8 0 1 1 2 7')}
          </button>
        </div>
        <div class="mdSheet">
          <strong>${t('Natáčení', 'Video shoot')}</strong>
          <div class="mdText" role="status" aria-atomic="true"></div>
          <span class="mdPrompt">${t('Vyberte text ze schránky', 'Pick a clip to paste')}</span>
        </div>
      </div>
      <div class="mdShelf" role="group" aria-label="${t('Ukázka historie schránky', 'Clipboard history demo')}">
        <div class="mdTitle">
          ${icon('M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 2h6a1 1 0 0 1 1 1v3H8V3a1 1 0 0 1 1-1ZM8 12h8M8 16h5')}
          ${t('Schránka', 'Clipboard')}<small>${t('Ukázka', 'Demo')}</small>
        </div>
        ${clips.map(([clip, source]) => `
          <button class="mdClip" type="button" aria-pressed="false">
            <span>${clip}</span>
            <small aria-hidden="true">${source}</small>
            ${icon('M12 5v14M5 12h14')}
          </button>`).join('')}
      </div>
    </div>`
  host.replaceChildren(demo)

  const note = demo.querySelector('.mdText')
  const clear = demo.querySelector('.mdBar button')
  const buttons = demo.querySelectorAll('.mdClip')
  const lines = new Map()
  function setPicked(button, picked) {
    button.setAttribute('aria-pressed', String(picked))
    button.querySelector('path').setAttribute('d', picked ? 'M4 12l5 5L20 6' : 'M12 5v14M5 12h14')
    clear.disabled = lines.size === 0
  }
  function remove(button) {
    lines.get(button).remove()
    lines.delete(button)
    setPicked(button, false)
  }
  clear.onclick = () => {
    for (const button of lines.keys()) remove(button)
    buttons[0].focus({ preventScroll: true })
  }
  buttons.forEach((button, i) => {
    button.onclick = () => {
      if (lines.has(button)) return remove(button)
      const line = document.createElement('div')
      line.textContent = clips[i][0]
      note.append(line)
      lines.set(button, line)
      setPicked(button, true)
      if (!line.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const from = button.querySelector('span').getBoundingClientRect()
      const to = line.getBoundingClientRect()
      line.animate([
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, opacity: 0 },
        { opacity: 1, offset: .22 },
        { transform: 'translate(0,0)' }
      ], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' })
    }
  })
}
