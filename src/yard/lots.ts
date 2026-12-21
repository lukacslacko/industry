import type { Box, Point } from './layout'

// Frontage runs along local X on the plan. Heading 0 faces the top edge.
export const lots = {
  house: { name: 'House', w: 16, h: 16, color: '#c66642' },
  cottage: { name: 'Garden cottage', w: 14, h: 18, color: '#d59357' },
  flats: { name: 'Apartment block', w: 30, h: 16, color: '#d2b88a' },
  shop: { name: 'Shops', w: 19, h: 13, color: '#aa5a43' },
  station: { name: 'Station building', w: 29, h: 14, color: '#dc983f' },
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
export type Building = keyof typeof lots
export type TownPiece = Point & {
  id: string
  building: Building
  heading: number
  variant: number
  station?: string
}
export const townLimit = 3500
export function lotBox(p: TownPiece): Box {
  const { w, h } = lots[p.building]
  return { x: p.x, y: p.y, w: p.heading % 2 ? h : w, h: p.heading % 2 ? w : h }
}

export const parked = (type: Building) => type === 'car' || type === 'lorry' || type === 'coach'
