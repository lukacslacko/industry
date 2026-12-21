import { lineBox, type Landscape, type Point, type Road } from './layout'
import { terrainSeed } from './landform'

export const terrainTools = { river: 'Riv', lake: 'Lake', woods: 'Wood', hill: 'Hill', field: 'Field' }
export type TerrainHandle = 'start' | 'end' | 'move'
export function isTerrainTool(tool: string): tool is Landscape['kind'] {
  return Object.hasOwn(terrainTools, tool)
}
export function fitsArea(a: Landscape) {
  return (
    Math.hypot(a.x2 - a.x, a.y2 - a.y) >= 12 &&
    (a.kind === 'river' || (Math.abs(a.x2 - a.x) >= 3 && Math.abs(a.y2 - a.y) >= 3))
  )
}

export function stretchArea<T extends Road | Landscape>(a: T, handle: TerrainHandle, p: Point): T {
  if ('kind' in a && a.kind === 'river' && handle !== 'end') a = { ...a, seed: terrainSeed(a) }
  if (handle === 'move') return { ...a, x: a.x + p.x, y: a.y + p.y, x2: a.x2 + p.x, y2: a.y2 + p.y }
  // Road ends stay on the original axis. A landscape has two free corners.
  const x = !('kind' in a) && a.x === a.x2 ? a.x : p.x
  const y = !('kind' in a) && a.y === a.y2 ? a.y : p.y
  if (handle === 'start') return { ...a, x, y }
  return { ...a, x2: x, y2: y }
}

export function nextShape(a: Landscape) {
  // Step by the golden ratio so successive bends and ridges look distinct.
  return (terrainSeed(a) + 0x9e3779b9) >>> 0
}

export function snapRoad(roads: Road[], p: Point, except?: Road) {
  let { x, y } = p
  let dx = 3,
    dy = 3
  for (const r of roads) {
    if (r === except) continue
    if (r.x === r.x2 && Math.abs(p.x - r.x) < dx) {
      dx = Math.abs(p.x - r.x)
      x = r.x
    }
    if (r.y === r.y2 && Math.abs(p.y - r.y) < dy) {
      dy = Math.abs(p.y - r.y)
      y = r.y
    }
  }
  return { x, y }
}

export function joinBank(areas: Landscape[], p: Point, radius: number, except?: Landscape) {
  let nearest = p
  for (const a of areas) {
    if (a.kind !== 'river' || a === except) continue
    for (const q of [
      { x: a.x, y: a.y },
      { x: a.x2, y: a.y2 },
    ]) {
      const d = Math.hypot(p.x - q.x, p.y - q.y)
      if (d < radius) {
        radius = d
        nearest = q
      }
    }
  }
  return nearest
}

export function handles(a: Road, k: number) {
  const b = lineBox(a)
  const guide =
    !('kind' in a) || a.kind === 'river'
      ? ''
      : `<rect x="${Math.min(a.x, a.x2)}" y="${Math.min(a.y, a.y2)}" width="${b.w}" height="${b.h}" fill="none" stroke="#965116" stroke-dasharray="6 4" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`
  const marker = (corner: string, x: number, y: number) =>
    `<circle data-handle="${corner}" cx="${x}" cy="${y}" r="${6.5 * k}" fill="#f3b73e" stroke="#613b1c" stroke-width="1.6" vector-effect="non-scaling-stroke" style="cursor:move"/>`
  return `<g data-piece="${a.id}">${guide}${marker('start', a.x, a.y)}${marker('end', a.x2, a.y2)}</g>`
}
