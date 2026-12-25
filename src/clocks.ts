import { decal, iron, PI, surface, type Model } from './kit'
import { clockText, localTime } from './time'

// A single dial texture serves every station, including newly streamed lots.
// The clock updates only once per second, independently of simulation speed.
function clockFace(w: number, h: number, draw: (c: CanvasRenderingContext2D, now: number) => void) {
  let context: CanvasRenderingContext2D
  const map = surface(w, h, (c) => (context = c))
  let previous = -1
  const update = (now: number) => {
    if (previous === now) return
    previous = now
    draw(context, now)
    map.needsUpdate = true
  }
  update(localTime())
  return { map, update }
}

let dial: ReturnType<typeof clockFace> | undefined
export function updateStationClocks() {
  dial?.update(localTime())
}
export function stationClock(m: Model, x: number, y: number, z: number, radius: number, side = 1) {
  dial ??= clockFace(256, 256, (c, t) => {
    const circle = (r: number, color: string) => {
      c.beginPath()
      c.arc(128, 128, r, 0, PI * 2)
      c.fillStyle = color
      c.fill()
    }
    const stroke = (turn: number, start: number, end: number, width: number, color = '#12282d') => {
      const dx = Math.sin(turn * PI * 2), dy = -Math.cos(turn * PI * 2)
      c.beginPath()
      c.strokeStyle = color
      c.lineWidth = width
      c.moveTo(128 + dx * start, 128 + dy * start)
      c.lineTo(128 + dx * end, 128 + dy * end)
      c.stroke()
    }
    circle(126, '#fff8e4')
    for (let i = 0; i < 60; i++) stroke(i / 60, i % 5 ? 109 : 94, 119, i % 5 ? 2 : 8)
    stroke((t % 43200) / 43200, -13, 69, 13)
    stroke((t % 3600) / 3600, -17, 100, 8)
    stroke((t % 60) / 60, -26, 108, 4, '#c53219')
    circle(8, '#b72c18')
  })
  m.cyl(iron, x + side * 0.083, y, z, radius, 0.18, 'x', 32)
  const d = radius * 1.86
  decal(m, dial.map, x + side * 0.18, y, z, d, d, (side * PI) / 2).name = 'Station clock'
}

export function cabClock(m: Model) {
  const face = clockFace(512, 96, (c, t) => {
    c.fillStyle = '#091918'
    c.fillRect(0, 0, 512, 96)
    c.font = 'bold 86px monospace'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#ffd36e'
    c.fillText(clockText(t), 256, 51)
  })
  m.box(iron, 0.344, -0.116, 0.023, 0.45, 0.104, 0.044)
  decal(m, face.map, 0.344, -0.116, 0.047, 0.429, 0.081).name = 'Cab clock'
  return () => face.update(localTime())
}
