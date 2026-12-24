// Same orientation as Ladder yard on the plan and in the printed rulebook.
function paths(diverging: boolean) {
  const straight = 'M34 52H206 M62 14L178 90'
  const curves = 'M34 52H69Q120 52 156 75.59L178 90 M206 52H171Q120 52 84 28.41L62 14'
  const open = diverging ? curves : straight
  return `<svg viewBox="0 0 240 104" aria-hidden="true">
    <g fill="none">
      <path d="${straight} ${curves}" stroke="#b5c3b9" stroke-width="3"/>
      <path d="${open}" stroke="#00695c" stroke-width="7"/>
      <path d="${open}" stroke="#ffe173" stroke-width="2.4"/>
      <rect x="108" y="75" width="18" height="18" rx="2" fill="#142f32"/>
      <path d="${diverging ? 'M111 78l12 12M111 90l12-12' : 'M117 77v14'}" stroke="white" stroke-width="3.5"/>
    </g>
    <g fill="#142f32" stroke="none" font-family="sans-serif" font-weight="bold" font-size="13">
      <text x="7" y="57">T2</text><text x="216" y="57">T2</text>
      <text x="6" y="18">X1 · T3</text><text x="188" y="95">X1 · A</text>
      <text x="81" y="89">P3</text>
    </g>
  </svg>`
}

// Keep the full text readable in the Markdown edition and both L-key panels.
export function illustrateSlips(panel: HTMLElement) {
  for (const p of panel.querySelectorAll('p')) {
    const match = p.textContent?.match(/^(P3 (Straight|Diverging))\. (.+)$/)
    if (!match) continue
    const [, title, position, description] = match
    const caption = document.createElement('span')
    const heading = document.createElement('strong')
    heading.textContent = title
    caption.append(heading, description)
    p.className = 'slipExample'
    p.replaceChildren(caption)
    p.insertAdjacentHTML('afterbegin', paths(position === 'Diverging'))
  }
}
