import { busPaint, carPaint, truckPaint, roofTiles, metalRoofs } from '../finishes'
import { lots, type Building, type TownPiece } from './lots'

const finishes: Partial<Record<Building, number[]>> = {
  house: roofTiles,
  cottage: roofTiles,
  shop: roofTiles,
  station: roofTiles,
  hut: roofTiles,
  workshop: metalRoofs,
  bus: busPaint,
  car: carPaint,
  lorry: truckPaint,
  coach: busPaint,
}

export function planPaint(p: TownPiece) {
  const color = finishes[p.building]?.[p.variant]
  return color === undefined ? lots[p.building].color : '#' + color.toString(16).padStart(6, '0')
}

// Reuse one top view per kind, including during dragging. All footprints
// are in plan metres with the street at the top before rotation.
const rect = (x: number, y: number, w: number, h: number, fill = 'currentColor', r = 0.16) =>
  `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dot = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const stroke = (path: string, ink: string, w: number) =>
  `<path d="${path}" stroke="${ink}" stroke-width="${w}" fill="none"/>`
const crown = (x: number, y: number, r: number) =>
  dot(x + 0.25, y + 0.45, r, '#46694a') +
  dot(x, y, r, '#6d9d59') +
  dot(x - 0.23 * r, y - 0.32 * r, 0.61 * r, '#98ba68')
const roof = (w: number, h: number, y: number) => {
  const x = w / 2,
    z = h / 2,
    a = w * 0.31
  return (
    rect(0.32, y + 0.48, w + 0.54, h + 0.5, '#827566') +
    rect(0, y, w, h) +
    `<path d="M${-x} ${y - z}h${w}L${a} ${y}H${-a}Z" fill="#ffffff38"/>` +
    `<path d="M${x} ${y - z}v${h}L${a} ${y}Z" fill="#432b283d"/>` +
    stroke(`M${-x} ${y + z}L${-a} ${y}H${a}L${x} ${y + z}`, '#f8cb91', 0.27) +
    rect(-w * 0.26, y - 0.98, 0.91, 0.94, '#783e30')
  )
}

function icon(type: Building) {
  switch (type) {
    case 'house':
    case 'cottage': {
      const cottage = type === 'cottage'
      return (
        rect(0, 0, cottage ? 13.5 : 15.5, cottage ? 17.5 : 15.5, '#bfd19c') +
        rect(0, -5, 1.9, 6, '#e1cfb1') +
        roof(cottage ? 8.7 : 11.7, cottage ? 7.7 : 9.7, cottage ? -1.7 : -0.6) +
        crown(-4.52, 5.3, 1.98)
      )
    }
    case 'hut':
      return rect(0, -2.5, 6.6, 2, '#efe5c3') + roof(7.7, 5.4, 0.3) + rect(-2.2, 0.6, 0.83, 0.86, '#633822')
    case 'tower':
      return rect(0, 0, 12.7, 8.5, '#938c70') + stroke('M-5.8 -4V4', '#eee3bd', 1.55) + roof(9.4, 7.3, 0)
    case 'station':
      return rect(0, -4, 23.5, 4, '#e8c07c') + roof(25.8, 9.8, 1) + rect(6, 0.18, 0.93, 1, '#783e30')
    case 'shop':
      return (
        roof(17.6, 9.7, 0.3) +
        stroke('M-8.3 -5H8.3', '#ffefcc', 1.52) +
        '<path d="M-8.3 -5H8.3" stroke="#ad4938" stroke-dasharray=".84 .84" stroke-width="1.52"/>'
      )
    case 'flats':
      return (
        rect(0, 0, 28, 12, '#b59e89') +
        rect(0, 0, 27, 11, '#e6d9bf') +
        [-1, 1]
          .map(
            (a) =>
              rect(a * 7.5, -6, 5.7, 1.9, '#bf794d') +
              rect(a * 7.5, 6, 5.7, 1.9, '#bf794d') +
              rect(a * 8, 0, 3.8, 2, '#aea598'),
          )
          .join('') +
        rect(0, 0, 3.1, 4.2, '#b8ab96')
      )
    case 'workshop':
      return (
        rect(0, -6, 19, 3.9, '#436681') +
        rect(0, 1.3, 21.6, 13.4) +
        rect(0, -2.05, 21.6, 6.7, '#ffffff2c') +
        stroke('M-10.7 1.3H10.7', '#cee3e9', 0.44)
      )
    case 'mill':
      return (
        rect(0, 1.3, 29.8, 19.5, '#82959a') +
        [-2, -1, 0, 1, 2]
          .map((a) => rect(a * 5.8, 1.3, 4.7, 19.5, '#dcd3bd') + rect(a * 5.8 + 1.6, 1.3, 1.45, 19.5, '#c6bbaa'))
          .join('')
      )
    case 'tanks':
      return (
        [-7.3, 0, 7.3]
          .map(
            (x) =>
              dot(x + 0.4, 0.66, 3.29, '#948876') +
              dot(x, 0, 3.19, '#fff5dc') +
              dot(x, 0, 2.38, '#d9d7c6') +
              dot(x, 0, 0.63, '#7a939a'),
          )
          .join('') + stroke('M-7 0V-5H7V0M0 -5V0', '#9e613c', 0.41)
      )
    case 'chimney':
      return (
        rect(0, 0, 6, 6, '#c47951') +
        dot(0, 0, 2.62, '#fff0d6') +
        dot(0, 0, 2, '#b94b3e') +
        dot(0, 0, 1.08, '#484743')
      )
    case 'timber':
      return (
        rect(0, 5, 24, 7, '#797465') +
        [-9, 0, 9]
          .map((x) =>
            [-7, -4, -1]
              .map((y) => rect(x, y, 7.5, 2.42, '#ba854d') + rect(x, y - 0.51, 7.5, 0.87, '#e2b378'))
              .join(''),
          )
          .join('')
      )
    case 'garden':
      return (
        rect(0, 0, 13.4, 16.3, '#9b7955') +
        [-5, -3, -1, 1, 3, 5].map((x) => rect(x, -2.4, 1.37, 9.6, '#93b158')).join('') +
        rect(-3, 4.86, 5, 4.3, '#9e5639') +
        crown(3.43, 4.97, 2.4)
      )
    case 'park':
      return (
        rect(0, 0, 1.85, 17, '#e5d2a3') +
        crown(-5.4, -3.3, 3.25) +
        crown(-5.4, 3.5, 2.83) +
        crown(5.2, -4.07, 2.9) +
        crown(5.2, 3.4, 3.3)
      )
    case 'tree':
      return crown(0, -0.1, 2.62)
    case 'poplar':
      return crown(0, -0.1, 1.61)
    case 'lamp':
      return dot(0, 0, 1.14, '#335860') + dot(0, -0.3, 0.57, '#ffecac')
    case 'bus':
      return (
        rect(0, -0.9, 10, 2.44) +
        rect(0, -0.9, 9.4, 1.53, '#fff3d3') +
        rect(2, 1.91, 6.2, 1.75, '#33675d') +
        dot(-4, 1.86, 0.68, '#2873a0')
      )
    case 'coach':
      return rect(0, 0, 2.42, 10) + rect(0, 0, 1.9, 9.16, '#fff1c7') + rect(0, -4.46, 2.15, 0.59, '#335a6b')
    case 'car':
      return rect(0, 0, 1.82, 4.28) + rect(0, -0.82, 1.61, 0.69, '#344e5f') + rect(0, 1.13, 1.6, 0.47, '#73959f')
    case 'lorry':
      return rect(0, 0, 2.4, 6.17) + rect(0, -2.68, 2, 0.56, '#244458') + rect(0, 1, 2.27, 3.8, '#cdac77')
  }
}

export function townSymbols() {
  return (Object.keys(lots) as Building[]).map((k) => `<g id="lot-${k}">${icon(k)}</g>`).join('')
}
