// Same orientation as Ladder yard on the plan and in the printed rulebook.
// P3 joins the left arm of T2 to the A end of X1. P4 takes the opposite pair.
function paths(p3: boolean, p4: boolean) {
  const straight = !p3 && !p4
  const tracks = [
    ['M34 52H206', straight],
    ['M62 14L178 90', straight],
    ['M34 52H69Q120 52 156 75.59L178 90', p3],
    ['M206 52H171Q120 52 84 28.41L62 14', p4],
  ] as const
  const open = tracks
    .filter(([, set]) => set)
    .map(([path]) => path)
    .join(' ')
  const blocked = p3 === p4 ? '' : p3 ? 'M206 45v14 M58 20l8 -12' : 'M34 45v14 M174 96l8 -12'
  return `<svg viewBox="0 0 240 104" aria-hidden="true">
    <g fill="none">
      <path d="${tracks.map(([path]) => path).join(' ')}" stroke="#b5c3b9" stroke-width="3"/>
      <path d="${open}" stroke="#00695c" stroke-width="7"/>
      <path d="${open}" stroke="#ffe173" stroke-width="2.4"/>
      <path d="${blocked}" stroke="#b9381e" stroke-width="4"/>
    </g>
    <g fill="#142f32" stroke="none" font-family="sans-serif" font-weight="bold" font-size="13">
      <text x="7" y="57">T2</text><text x="216" y="57">T2</text>
      <text x="6" y="18">X1 · T3</text><text x="188" y="95">X1 · A</text>
      ${p3 ? '<text x="86" y="82">P3</text>' : ''}
      ${p4 ? '<text x="137" y="30">P4</text>' : ''}
    </g>
  </svg>`
}

// Keep the full text readable in the Markdown edition and both L-key panels.
export function illustrateSlips(panel: HTMLElement) {
  for (const p of panel.querySelectorAll('p')) {
    const match = p.textContent?.match(/^(P3 (Straight|Curve) · P4 (Straight|Curve))\. (.+)$/)
    if (!match) continue
    const [, title, p3, p4, description] = match
    const caption = document.createElement('span')
    const heading = document.createElement('strong')
    heading.textContent = title
    caption.append(heading, description)
    p.className = 'slipExample'
    p.replaceChildren(caption)
    p.insertAdjacentHTML('afterbegin', paths(p3 === 'Curve', p4 === 'Curve'))
  }
}
