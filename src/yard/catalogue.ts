import { lots, type Building } from './lots'
import { btn, dialog, select } from './ui'

// tools/town.html renders a sheet from the same models used in the shift.
const rows = Object.keys(lots) as Building[]
export const variants = Array.from({ length: 6 }, (_, i) => [String(i), String(i + 1)])

function picture(type: Building) {
  const y = (100 * rows.indexOf(type)) / (rows.length - 1)
  return `<span class="piecePhoto" aria-hidden="true" style="--row:${y}%;--rows:${rows.length * 100}%"></span>`
}
const dimensions = (k: Building) => lots[k].w + ' × ' + lots[k].h + ' m'

export function sample(type: Building, variant: number) {
  return (
    `<div style="--column:${variant * 20}%">` +
    btn(
      'catalogue',
      picture(type) + '<span>Browse pieces<small>' + dimensions(type) + '</small></span>',
      'pieceSample',
      'Browse town pieces',
    ) +
    '</div>'
  )
}

export function catalogue(initial: Building, variant: number, choose: (type: Building, variant: number) => void) {
  const panel = dialog(
    'Town pieces',
    select('appearance', 'Variant', variants, String(variant)) +
      '<div class="pieceGrid">' +
      rows
        .map(
          (k) =>
            `<button data-type="${k}" aria-pressed="${initial === k}">${picture(k)}` +
            `<strong>${lots[k].name}</strong><small>${dimensions(k)}</small></button>`,
        )
        .join('') +
      '</div>',
    'Cancel',
  )
  const field = panel.querySelector('select')!
  const change = () => panel.style.setProperty('--column', Number(field.value) * 20 + '%')
  field.onchange = change
  change()
  for (const card of panel.querySelectorAll<HTMLButtonElement>('[data-type]'))
    card.onclick = () => {
      panel.close()
      choose(card.dataset.type as Building, Number(field.value))
    }
}
