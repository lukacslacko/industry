import { allParts, type Layout, type Road } from './layout'
import { Land, hash } from './landform'
import { lots, lotBox, townLimit, type Building, type TownPiece } from './lots'

export const neighbourhoods = {
  village: 'Village',
  urban: 'Town centre',
  works: 'Industrial',
  mixed: 'Mixed street',
  green: 'Gardens and parks',
}
export type DistrictStyle = keyof typeof neighbourhoods
export type Frontage = {
  style: DistrictStyle
  density: 'low' | 'medium' | 'high'
  side: 'both' | 'left' | 'right'
  seed: number
}

const types: Record<DistrictStyle, Building[]> = {
  village: ['house', 'cottage', 'house', 'garden', 'house', 'shop', 'cottage', 'poplar'],
  urban: ['flats', 'shop', 'flats', 'house', 'shop', 'flats', 'park', 'bus'],
  works: ['workshop', 'tanks', 'mill', 'timber', 'chimney', 'workshop', 'mill', 'tree'],
  mixed: ['house', 'shop', 'flats', 'park', 'workshop', 'cottage', 'bus', 'house'],
  green: ['park', 'garden', 'garden', 'poplar', 'park', 'tree'],
}

// Sample each parcel, including its edges. The half-grid diagonal is
// reserved as a margin so narrow fences and oblique curves cannot slip
// between samples. A plot has one centre and one footprint in both views.
export function lotIssue(land: Land, p: TownPiece) {
  const b = lotBox(p)
  if (Math.abs(b.x) + b.w / 2 > 25000 || Math.abs(b.y) + b.h / 2 > 25000) return 'outside the map'
  const nx = Math.ceil(b.w / 2),
    ny = Math.ceil(b.h / 2)
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= ny; j++) {
      const x = b.x + (i / nx - 0.5) * b.w,
        y = b.y + (j / ny - 0.5) * b.h
      if (land.rail.distance(x, y) < 1.5) return 'too close to the railway'
      if (land.banks.distance(x, y) < 2.5) return 'on the riverbank'
      if (land.hard.distance(x, y) < 1.5) return 'overlaps another lot, road, site or fence'
    }
  return ''
}

export function townProblems(m: Layout) {
  if (!m.town?.length) return []
  const land = new Land({ ...m, town: undefined })
  const errors: string[] = []
  for (const p of m.town) {
    const reason = lotIssue(land, p)
    if (reason) errors.push(p.id + ' · ' + reason + '.')
    land.hard.box(lotBox(p))
  }
  return errors
}

// The result is a proposal, never a hidden render layer. Accepting it adds
// ordinary, independent pieces in a single undo step. Higher densities fill
// the same slots so sparse proposals remain stable as density increases.
export function populate(m: Layout, roads: Road[], settings: Frontage) {
  const { style, density, side, seed } = settings
  const allowed = types[style]
  const land = new Land(m)
  const used = new Set(allParts(m).map((p) => p.id))
  const result: TownPiece[] = []
  let index = 1
  const capacity = townLimit - (m.town?.length ?? 0)
  for (const road of roads) {
    const dx = road.x2 - road.x,
      dy = road.y2 - road.y
    if ((dx && dy) || (!dx && !dy)) continue
    const length = Math.abs(dx || dy),
      ux = Math.sign(dx),
      uy = Math.sign(dy)
    const base = dx ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3
    const salt = Array.from(road.id).reduce((s, c) => Math.imul(s, 31) + c.charCodeAt(0), seed)
    for (const dir of [-1, 1]) {
      if (side !== 'both' && dir !== (side === 'left' ? -1 : 1)) continue
      const heading = (base + (dir < 0 ? 2 : 0)) % 4
      for (let d = 3, slot = 1; d < length - 3; slot++) {
        if (result.length >= capacity) return result
        const random = (k: number) => hash(slot * dir, salt + k * 317)
        const building = allowed[Math.floor(random(1) * allowed.length)]
        const { w, h } = lots[building]
        if (d + w > length - 2) break
        const along = d + w / 2
        d += w + 2 + Math.floor(random(2) * 2)
        if (random(3) > { low: 0.34, medium: 0.67, high: 1 }[density]) continue
        const offset = dir * (6 + h / 2 + (style === 'village' ? Math.floor(3 * random(5)) : 0))
        const p: TownPiece = {
          id: '',
          building,
          heading,
          variant: Math.floor(random(4) * 6),
          x: road.x + along * ux - offset * uy,
          y: road.y + along * uy + offset * ux,
          station: road.station,
        }
        if (lotIssue(land, p)) continue
        while (used.has('Bld' + index)) index++
        p.id = 'Bld' + index++
        land.hard.box(lotBox(p))
        result.push(p)
      }
    }
  }
  return result
}
