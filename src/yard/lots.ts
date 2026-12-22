import type { Box, Point } from './layout'

// Frontage runs along local X on the plan. Heading 0 faces the top edge.
export const lots = {
  house: { name: 'House', w: 16, h: 16, color: '#c66642' },
  cottage: { name: 'Garden cottage', w: 14, h: 18, color: '#d59357' },
  flats: { name: 'Apartment block', w: 30, h: 16, color: '#d2b88a' },
  shop: { name: 'Shops', w: 19, h: 13, color: '#aa5a43' },
  station: { name: 'Station building', w: 29, h: 14, color: '#dc983f' },
  hut: { name: 'Signal hut', w: 10, h: 8, color: '#bd5938' },
  tower: { name: 'Signal tower', w: 14, h: 10, color: '#34746f' },
  workshop: { name: 'Workshop', w: 24, h: 19, color: '#5484aa' },
  mill: { name: 'Factory hall', w: 32, h: 25, color: '#8b9296' },
  chimney: { name: 'Chimney', w: 8, h: 8, color: '#ab4d37' },
  tanks: { name: 'Storage tanks', w: 24, h: 15, color: '#ada99b' },
  timber: { name: 'Lumber yard', w: 28, h: 22, color: '#b5915a' },
  garden: { name: 'Allotment', w: 14, h: 17, color: '#80a058' },
  park: { name: 'Park', w: 21, h: 17, color: '#5b9563' },
  tree: { name: 'Tree', w: 6, h: 6, color: '#55905c' },
  poplar: { name: 'Poplar', w: 4, h: 4, color: '#598539' },
  bus: { name: 'Bus stop', w: 16, h: 6, color: '#3889ac' },
  car: { name: 'Parked car', w: 2, h: 4.6, color: '#b54f34' },
  lorry: { name: 'Parked lorry', w: 2.6, h: 6.4, color: '#357468' },
  coach: { name: 'Parked bus', w: 2.6, h: 10.4, color: '#266394' },
  lamp: { name: 'Street light', w: 1, h: 1, color: '#577675' },
} as const
export const officeKinds = ['hut', 'station', 'tower'] as const
export type OfficeKind = (typeof officeKinds)[number]
export type Building = keyof typeof lots
export type TownPiece = Point & {
  id: string
  building: Building
  heading: number
  variant: number
  station?: string
}
export const townLimit = 3500
export const chimneyHeights = [33, 25.5, 19, 41, 28, 22]
export const tankHeights = [12, 14, 16, 10, 9, 18]

// Approximate the silhouette in metres for the editor camera, including roofs.
export function skyline(p: TownPiece) {
  const k = p.variant
  return {
    house: k % 3 === 1 ? 10 : 7,
    cottage: 7,
    flats: 14 + (k % 3) * 3,
    shop: 6 + (k % 2) * 3,
    station: 10,
    hut: 5,
    tower: 10,
    workshop: 9,
    mill: 11.5,
    chimney: chimneyHeights[k] + 4.6,
    tanks: tankHeights[k] + 1,
    timber: 6,
    garden: 4,
    park: 12,
    tree: 7 + 0.74 * k,
    poplar: 13 + 0.74 * k,
    bus: 3,
    car: 1.65,
    lorry: 3.4,
    coach: 3.1,
    lamp: 8,
  }[p.building]
}

export function lotBox(p: TownPiece): Box {
  const { w, h } = lots[p.building]
  return { x: p.x, y: p.y, w: p.heading % 2 ? h : w, h: p.heading % 2 ? w : h }
}

export const parked = (type: Building) => type === 'car' || type === 'lorry' || type === 'coach'
