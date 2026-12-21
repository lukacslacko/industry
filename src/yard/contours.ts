import { lineBox, type Landscape, type Point } from './layout'
import { relief } from './landform'

// March a regular grid over the ridge. Each contour crosses a particular
// grid edge at most once. Use that edge as its key, so paths close exactly
// even at a narrow saddle or a secondary summit.
export function hillContours(a: Landscape, levels: number[]) {
  const { w, h } = lineBox(a)
  if (!w || !h) return levels.map(() => [] as Point[][])
  const x = Math.min(a.x, a.x2),
    y = Math.min(a.y, a.y2)
  const step = Math.min(w, h) / 34
  const cols = Math.min(120, Math.ceil(w / step)),
    rows = Math.min(120, Math.ceil(h / step))
  const stride = cols + 1
  const ridge = { ...a, height: 1 }
  const values = new Float64Array(stride * (rows + 1))
  for (let j = 1; j < rows; j++)
    for (let i = 1; i < cols; i++) values[j * stride + i] = relief(ridge, x + (i * w) / cols, y + (j * h) / rows)

  return levels.map((level) => {
    const next = new Map<number, number>()
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const k = j * stride + i
        const a = values[k],
          b = values[k + 1],
          c = values[k + stride + 1],
          d = values[k + stride]
        if (Math.max(a, b, c, d) < level || Math.min(a, b, c, d) >= level) continue
        // Even edges run to the right, odd edges run down. Trace each
        // cell clockwise, joining high to low crossings to low to high.
        const edges = [2 * k, 2 * k + 3, 2 * (k + stride), 2 * k + 1]
        const high = [a >= level, b >= level, c >= level, d >= level]
        for (let e = 0; e < 4; e++) {
          if (!high[e] || high[(e + 1) % 4]) continue
          const across = high[(e + 2) % 4],
            before = high[(e + 3) % 4]
          // Opposite corners are high. Join them only if the centre is high too.
          let turn = across ? 1 : before ? 2 : 3
          if (across && !before && a + b + c + d < 4 * level) turn = 3
          next.set(edges[e], edges[(e + turn) % 4])
        }
      }
    const rings: Point[][] = []
    for (const start of next.keys()) {
      const points: Point[] = []
      let e = start
      while (next.has(e)) {
        const k = e >> 1
        const vertical = e & 1
        const t = (level - values[k]) / (values[k + (vertical ? stride : 1)] - values[k])
        points.push({
          x: x + (((k % stride) + (vertical ? 0 : t)) * w) / cols,
          y: y + ((Math.floor(k / stride) + (vertical ? t : 0)) * h) / rows,
        })
        const following = next.get(e)!
        next.delete(e)
        e = following
      }
      rings.push(points)
    }
    return rings
  })
}
