import { type Model, rand, withSeed } from '../kit'
import { tree, shrubs, distantTree } from '../planting'
import { hash, noise, edgeDistance, fieldAt, nearby, type Land } from './landform'
import { tileSize as size } from './distance'

type Plant = {
  x: number
  y: number
  h: number
  base: number
  seed: number
  poplar?: boolean
  close?: boolean
}

// Tree positions and colours are independent of both the model detail
// and the order in which the camera visits nearby tiles.
function populate(land: Land, x0: number, y0: number, plants: Plant[]) {
  function bush(x: number, y: number, h: number, base: number) {
    plants.push({ x, y, h, base, seed: rand() })
  }
  const woods = nearby(land.woods, x0, y0, size)
  const fields = nearby(land.fields, x0, y0, size)
  for (let i = 0; i < 320; i++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const rail = land.rail.distance(x, y),
      hard = land.hard.distance(x, y)
    const gap = Math.min(rail, hard)
    const b = land.banks.distance(x, y)
    if (b < 0.3) continue
    const patch = noise(x / 28 + 19, y / 28) * 0.64 + noise(x / 7, y / 7) * 0.36
    const forest = woods.some(
      (q) => Math.abs(x - q.x) < q.w / 2 && Math.abs(y - q.y) < q.h / 2 && edgeDistance(q, x, y) < 0,
    )
    const bank = b < 5
    const height = land.height(x, y, rail, hard, b)
    if (!forest && !bank && fieldAt(fields, x, y) && land.arable(x, y, height)) continue
    if (
      gap > 4.5 &&
      b > 1 &&
      (forest || (gap > 10 && rail > 22) || bank) &&
      patch > (forest ? 0.22 : bank ? 0.44 : height > 2 ? 0.48 : 0.58) &&
      rand() < (forest ? 0.78 : 0.48)
    ) {
      const poplar = rand() < (bank ? 0.58 : 0.19)
      const h = 6 + rand() * 7 + (poplar ? 4 : 0)
      plants.push({ x, y, h, base: height - 0.14, poplar, close: gap < 18 || bank, seed: rand() })
      if (gap > 6 && rand() < 0.38) bush(x + 0.85, y + 0.58, 1.3 + rand(), height)
    } else if (gap > 1.6 && (bank || forest || patch > 0.53) && rand() < 0.39) {
      const h = 0.55 + rand() * 1.14
      bush(x, y, h, height - 0.12)
      if (gap > 3.1 && rand() < 0.57)
        bush(x + 0.7, y - h * 1.2, h * 0.77, land.height(x + 0.7, y - h * 1.2) - 0.08)
    }
  }
}

export class Woodland {
  private cache = new Map<number, Plant[]>()
  constructor(private land: Land) {}

  private patch(x: number, y: number) {
    const i = x / size,
      j = y / size
    const key = i * 10000 + j
    const cached = this.cache.get(key)
    if (cached) return cached
    const plants: Plant[] = []
    withSeed(hash(i + 15, j + 9) * 4294967296, () => populate(this.land, x, y, plants))
    // Enough to cover the visible range, regardless of the total line length.
    if (this.cache.size >= 512) this.cache.delete(this.cache.keys().next().value!)
    this.cache.set(key, plants)
    return plants
  }

  draw(tile: Model, x0: number, y0: number, detail: number) {
    for (const { x, y, h, base, poplar, close, seed } of this.patch(x0, y0)) {
      if (poplar === undefined) {
        if (detail === 2) withSeed(seed * 4294967296, () => shrubs(tile, -y, x, h, base))
        else if (detail === 1)
          tile.stone(
            seed < 0.5 ? 0x547225 : 0x69902e,
            -y,
            base + h * 0.41,
            x,
            h * 1.27,
            h * 0.86,
            h,
            0,
            seed * 6.28,
          )
      } else {
        withSeed(seed * 4294967296, () => {
          if (detail < 2) distantTree(tile, -y, x, h, poplar, base, detail === 0)
          else tree(tile, -y, x, h, poplar, base, close)
        })
      }
    }
    tile.finish(detail === 2)
  }

  // Bake soft canopy shade into the ground even beyond the sun's shadow
  // map. Sample neighbouring crowns so adjoining tiles share their edges.
  shade(x0: number, y0: number, step: number) {
    const n = size / step
    const amount = new Float32Array((n + 1) ** 2)
    const darken = (x: number, y: number, radius: number, depth: number) => {
      const u = (x - x0 + size / 2) / step,
        v = (y - y0 + size / 2) / step,
        r = radius / step
      if (u < -r || u > n + r || v < -r || v > n + r) return
      for (let i = Math.max(0, Math.ceil(u - r)); i <= n && i <= u + r; i++)
        for (let j = Math.max(0, Math.ceil(v - r)); j <= n && j <= v + r; j++) {
          const t = 1 - ((i - u) ** 2 + (j - v) ** 2) / (r * r)
          const k = j * (n + 1) + i
          if (t > 0) amount[k] = Math.max(amount[k], depth * t * t)
        }
    }
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (const { x, y, h, poplar } of this.patch(x0 + i * size, y0 + j * size)) {
          if (poplar === undefined) darken(x, y, 1.3 * h + 1, 0.42)
          else {
            const r = (poplar ? 0.26 : 0.51) * h + 0.9
            darken(x, y, r, 0.49)
            darken(x + h * 0.19, y - h * 0.5, r * 1.1, 0.36)
          }
        }
    return amount
  }
}
