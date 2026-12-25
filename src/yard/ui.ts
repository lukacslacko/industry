import { esc } from './drawing'
export const by = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
export const btn = (id: string, text: string, cls = '', tip = '', disabled = false) =>
  '<button type="button" data-act="' +
  id +
  '" class="' +
  cls +
  '" title="' +
  esc(tip || text) +
  (disabled ? '" disabled>' : '">') +
  text +
  '</button>'
export const field = (name: string, label: string, value: string | number, type = 'text') =>
  '<label>' +
  label +
  '<input data-field="' +
  name +
  '" type="' +
  type +
  '" value="' +
  esc(value) +
  '" ' +
  (type === 'number' ? 'min="-25000" max="25000" step="0.1"' : type === 'time' ? 'step="1"' : 'maxlength="60"') +
  '></label>'
export const option = (v: string, label: string, sel: string) =>
  '<option value="' + esc(v) + '"' + (sel === v ? ' selected' : '') + '>' + esc(label) + '</option>'
export const select = (id: string, title: string, values: string[][], chosen: string) =>
  '<label>' +
  title +
  '<select data-field="' +
  id +
  '">' +
  values.map(([v, name]) => option(v, name, chosen)).join('') +
  '</select></label>'
export const pair = (a: string, b: string) => '<div class="pair">' + a + b + '</div>'
export const format = (x: number) => Math.round(x * 10) / 10 + ' m'
export const dialog = (title: string, body: string, yes = 'Close', onYes?: () => void) => {
  const panel = document.createElement('dialog')
  panel.className = 'yardDialog'
  panel.innerHTML =
    '<div class="head"><h1>' +
    esc(title) +
    '</h1><button aria-label="Close">×</button></div>' +
    body +
    '<footer>' +
    (onYes ? '<button>Cancel</button>' : '') +
    '<button class="gold">' +
    yes +
    '</button></footer>'
  for (const b of panel.querySelectorAll('button')) b.onclick = () => panel.close()
  const b = panel.querySelector<HTMLButtonElement>('.gold')!
  b.onclick = () => {
    panel.close()
    onYes?.()
  }
  panel.onclose = () => panel.remove()
  document.body.append(panel)
  panel.setAttribute('aria-label', title)
  panel.showModal()
  return panel
}
export const logo =
  '<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M5 3v22M11 3v22M11 15C12 9 22 9 22 3M11 24C14 14 27 14 27 3M2 6h12M2 12h10M2 19h10M2 24h10M16 8l5 8M21 5l5 5"/></svg>'
