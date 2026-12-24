import * as T from 'three'
import { black, board, child, iron, PI, steel, surface, surfaceMaterials, yellow, type Model } from './kit'

// Put the enamel on the solid itself. Even at oblique views and long
// distances the depth buffer has only one surface to resolve per face.
const lanterns = new Map<boolean, T.BoxGeometry>()
function lantern(slip: boolean) {
  const cached = lanterns.get(slip)
  if (cached) return cached
  const box = new T.BoxGeometry()
  const { uv, normal } = box.attributes
  for (let i = 0; i < uv.count; i++) {
    if (normal.getY(i)) uv.setXY(i, 0, 0)
    else uv.setX(i, (uv.getX(i) + Math.abs(normal.getX(i))) / 2)
  }
  const map = surface(256, 128, (c) => {
    c.fillStyle = '#111a22'
    c.fillRect(0, 0, 256, 128)
    c.fillStyle = '#fffdf1'
    c.fillRect(47, 13, 34, 102)
    if (slip) {
      c.strokeStyle = c.fillStyle
      c.lineWidth = 26
      c.beginPath()
      c.moveTo(150, 22)
      c.lineTo(234, 106)
      c.moveTo(150, 106)
      c.lineTo(234, 22)
      c.stroke()
    } else c.fillRect(141, 47, 102, 34)
  })
  surfaceMaterials.set(box, new T.MeshBasicMaterial({ map, toneMapped: false }))
  lanterns.set(slip, box)
  return box
}

let disc: T.CylinderGeometry | undefined
function counterweight() {
  if (disc) return disc
  disc = new T.CylinderGeometry(1, 1, 1, 32)
  const { uv, normal, position } = disc.attributes
  for (let i = 0; i < uv.count; i++) {
    // Both ends have the same physical top after turning the axle onto Z.
    if (normal.getY(i)) uv.setXY(i, 0.5 + position.getX(i) / 2, 0.5 - position.getZ(i) / 2)
    else uv.setXY(i, 0, 0)
  }
  const map = surface(128, 128, (c) => {
    c.fillStyle = '#171d23'
    c.fillRect(0, 0, 128, 128)
    for (const [i, color] of ['#e8381b', '#fffdf1'].entries()) {
      c.fillStyle = color
      c.beginPath()
      c.arc(64, 64, 55, i * PI, (i + 1) * PI)
      c.fill()
    }
    c.fillStyle = '#333a3e'
    c.beginPath()
    c.arc(64, 64, 10, 0, PI * 2)
    c.fill()
  })
  surfaceMaterials.set(disc, new T.MeshBasicMaterial({ map, toneMapped: false }))
  return disc
}

export function indicatorHead(m: Model, onStand: boolean, slip: boolean) {
  const w = onStand ? 0.52 : 0.32,
    h = onStand ? 0.48 : 0.424,
    d = onStand ? w : 0.49
  m.part(lantern(slip), 0xffffff, 0, 0, 0, w, h, d)
  for (const a of [-1, 1]) m.box(iron, 0, (a * (h + 0.022)) / 2, 0, w + 0.016, 0.022, d + 0.016)
  if (!onStand) {
    m.cyl(iron, 0, 0.251, 0, 0.069, 0.1)
    m.cyl(black, 0, 0.307, 0, 0.084, 0.027)
  }
}

export function handle(stand: Model, id: string, side: number) {
  const length = 0.355
  const r = 0.17
  stand.cyl(yellow, 0, length / 2, 0, 0.05, length)
  const weight = child(stand, 0, length, 0)
  weight.name = id + ' weight'
  weight.rotation.z = (-side * PI) / 2
  weight.part(counterweight(), 0xffffff, 0, 0, 0, r, 0.17, r, PI / 2)
  weight.finish()
}

// Keep the number between the bearings. A plate projecting to the
// outside of the lever would encroach on the neighbouring track.
export function lowStand(m: Model, id: string, parent: T.Object3D) {
  m.box(0x928877, 0, -0.15, 0.18, 0.84, 0.25, 1.04)
  m.box(iron, 0, 0.07, 0.425, 0.54, 0.26, 0.35)
  for (const side of [-1, 1]) {
    m.box(iron, side * 0.33, 0.116, 0, 0.085, 0.31, 0.5)
    m.box(yellow, side * 0.33, 0.155, 0, 0.095, 0.082, 0.515)
    m.cyl(steel, side * 0.33, 0.285, 0, 0.04, 0.035, 'y', 6)
  }
  m.box(iron, 0, 0.258, 0, 0.605, 0.06, 0.363)
  m.cyl(black, 0, 0.36, 0, 0.11, 0.457, 'z')
  m.cyl(steel, 0, 0.36, 0, 0.064, 0.53, 'z', 8)
  // Extend the casing to the back of the spindle, so neither number
  // is obscured by the mounting block on the opposite approach.
  const plate = child(m, 0, 0.125, 0.245)
  plate.scale.set(parent.scale.x, 1, parent.scale.z * 5)
  board(plate, id, 0, 0, 0, 0.522, 0.22)
  plate.finish()
}
