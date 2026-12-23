import { CircleGeometry, Mesh, MeshBasicMaterial } from 'three'
import { black, child, iron, ivory, Model, panel, PI, red, steel, v } from './kit'
import { windowMat } from './stock'

// The working desk is drawn facing local -Z. The windscreens and rear
// partition must meet the real body at either driving end.
const windscreen = 1.28
const partition = 4.06
export type DrivingEnd = { end: number; nose: number; shell: Model }

// Each end has an upper headlamp and two paired housings. Keep the lenses
// on the car body, so the two ends of an articulated set follow their own cars.
export function cabLamps() {
  const ends: { end: number; white: MeshBasicMaterial; red: MeshBasicMaterial }[] = []
  function fit(body: Model, end: number, nose: number, height: number, trim: number) {
    const white = new MeshBasicMaterial({ color: 0x626267 })
    const red = new MeshBasicMaterial({ color: 0x651819 })
    ends.push({ end, white, red })
    function lens(x: number, y: number, r: number, material: MeshBasicMaterial) {
      body.cyl(iron, x, y, end * (nose + 0.113), r, 0.236, 'z', 20)
      body.cyl(steel, x, y, end * (nose + 0.236), r * 0.93, 0.039, 'z', 20)
      const face = new Mesh(new CircleGeometry(r * 0.78, 20), material)
      face.name = material === white ? 'Headlamp' : 'Tail lamp'
      face.position.set(x, y, end * (nose + 0.26))
      face.rotation.y = end > 0 ? 0 : PI
      body.add(face)
    }
    lens(0, 3.8, 0.19, white)
    for (const side of [-1, 1]) {
      body.box(trim, side * 0.894, height, end * (nose + 0.074), 0.72, 0.36, 0.15)
      body.box(steel, side * 0.894, height, end * (nose + 0.152), 0.672, 0.333, 0.032)
      lens(side * 1.04, height, 0.149, white)
      lens(side * 0.747, height, 0.1095, red)
    }
  }
  function lights(positive: boolean, front = true, rear = true) {
    for (const { end, white, red } of ends) {
      const leading = (end === 1) === positive
      white.color.setHex(leading && front ? 0xfff5b7 : 0x626267)
      red.color.setHex(!leading && rear ? 0xff2112 : 0x651819)
    }
  }
  return { fit, lights }
}

// Only the opaque cab boxes and window decals give way to the interior.
// Leave the roof, steps, running gear and the body behind the partition
// on the original vehicle, including on a two-car passenger set.
export function cabSections(body: Model, nose: number, ends: number[]) {
  const cut = nose - (partition - windscreen)
  const cabs = ends.map((end) => ({ end, nose, shell: child(body) }))
  function band(colour: number, y: number, width: number, height: number, length: number) {
    const half = length / 2
    const start = ends.includes(-1) ? -cut : -half
    const stop = ends.includes(1) ? cut : half
    body.box(colour, 0, y, (start + stop) / 2, width, height, stop - start)
    for (const { end, shell } of cabs) shell.box(colour, 0, y, (end * (cut + half)) / 2, width, height, half - cut)
  }
  return { cabs, band }
}

export function placeCab(
  cab: Model,
  cabs: DrivingEnd[],
  body: { x: number; z: number; yaw: number },
  cabEnd: number,
  inside: boolean,
) {
  cab.visible = inside
  for (const { end, nose, shell } of cabs) {
    shell.visible = !inside || end !== cabEnd
    // The sound listener follows the driver's position in outside views too.
    if (end !== cabEnd) continue
    cab.rotation.y = body.yaw + (end === 1 ? PI : 0)
    const offset = end * (nose + windscreen)
    cab.position.set(body.x + Math.sin(body.yaw) * offset, -0.57, body.z + Math.cos(body.yaw) * offset)
  }
}

// Keep the rear half of each side window open all the way through the
// lean. The fixed pane, door pillars and sill meet the exterior panels.
export function cabInterior(cab: Model, passenger: boolean) {
  const body = passenger ? ivory : 0x175b9c
  const frame = passenger ? 0x16344c : 0x163e6a
  cab.box(iron, 0, 1.81, 2.65, 3, 0.18, 2.95)
  cab.box(0x244962, 0, 2.25, 1.27, 3, 1.05, 0.15)
  cab.box(ivory, 0, 4.14, 2.66, 3, 0.17, 2.95)
  cab.box(iron, 0, 3.38, 1.27, 0.065, 1.42, 0.09)
  cab.box(black, 0, 3.97, 1.27, 3, 0.1, 0.11)
  cab.box(0x33536a, 0, 2.94, partition, 3, 2.24, 0.15)
  if (passenger) cab.box(ivory, 0, 4.27, 2.66, 2.96, 0.14, 2.95)
  for (const d of [-1, 1]) {
    cab.box(0x33536a, d * 1.45, 2.28, 2.61, 0.14, 1.11, 2.82)
    cab.box(ivory, d * 1.41, 3.42, windscreen, 0.173, 1.29, 0.21)
    cab.box(iron, d * 1.42, 3.42, 3.93, 0.137, 1.29, 0.24)
    cab.box(body, d * 1.525, 2.42, 2.67, 0.022, 1.02, 2.78)
    cab.box(
      passenger ? red : ivory,
      d * 1.541,
      passenger ? 2.33 : 2.76,
      2.67,
      0.014,
      passenger ? 0.146 : 0.199,
      2.78,
    )
    for (const z of [1.42, 2.765, 3.92]) cab.box(frame, d * 1.49, 3.417, z, 0.105, 1.305, 0.104)
    for (const y of [2.91, 4.02]) cab.box(frame, d * 1.476, y, 2.67, 0.16, 0.079, 2.78)
    cab.box(steel, d * 1.45, 2.855, 2.67, 0.173, 0.041, 2.78)
    panel(cab, windowMat, d * 1.49, 3.46, 2.09, 0.007, 1.08, 1.33)
    cab.line(black, v(d * 0.98, 2.78, 1.149), v(d * 1.19, 3.35, 1.149), 0.024)
    cab.box(black, d * 1.22, 3.32, 1.149, 0.028, 0.79, 0.029)
  }
  cab.finish('detail')
}
