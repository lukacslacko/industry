import * as T from 'three'
import { PI, black, child, iron, ivory, label, red, steel, yellow, type Model } from './kit'

// All signal faces look along local +Z. Only the mounting rotation depends
// on the approach. Keep the lens recessed under a hood with an opaque back.
function lamp(m: Model, x: number, y: number, radius: number, name: string) {
  const ring = radius + 0.038
  m.cyl(0x414750, x, y, 0.139, ring, 0.142, 'z', 16)
  m.box(black, x, y + ring, 0.253, ring * 2.05, 0.032, 0.295, 0.083)
  const lens = new T.Mesh(new T.CircleGeometry(radius, 20), new T.MeshBasicMaterial())
  lens.name = name
  lens.position.set(x, y, 0.215)
  m.add(lens)
  return lens.material.color
}

// Upper red / lower green and a white X distinguish a crossing from a
// movement signal. A gate bracket replaces the pole at the works entrance.
export function railRepeater(parent: T.Object3D, x: number, z: number, direction: number, gatePost = false, compact = false) {
  const m = child(parent, x, gatePost ? 0.54 : 0, z)
  m.name = 'Rail repeater'
  if (compact) m.scale.x = 0.65
  m.rotation.y = direction > 0 ? PI : 0
  if (gatePost) {
    m.box(iron, 0, 2.08, -0.14, 0.1, 1.28, 0.17)
    m.box(iron, 0, 2.36, -0.4, 0.14, 0.124, 0.64)
  } else {
    m.box(0x968d80, 0, 0.029, 0, 0.44, 0.54, 0.4)
    m.cyl(iron, 0, 1.27, 0, 0.068, 2.48)
    m.cyl(black, 0, 0.329, 0, 0.135, 0.068)
  }
  m.box(ivory, 0, 2.58, 0, 0.556, 1.095, 0.175)
  m.box(black, 0, 2.58, 0.082, 0.538, 1.038, 0.112)
  m.box(iron, 0, 2.58, -0.131, 0.534, 1.027, 0.113)
  m.box(black, 0, 1.662, 0, 0.452, 0.52, 0.16)
  for (const sign of [-1, 1])
    m.box(ivory, 0, 1.662, 0.093 + sign * 0.003, 0.062, 0.49, 0.024, 0, 0, sign * 0.63)
  const stop = lamp(m, 0, 2.81, 0.17, 'Rail red')
  const clear = lamp(m, 0, 2.35, 0.17, 'Rail green')
  m.finish()
  return (heldAndClear: boolean) => {
    stop.setHex(heldAndClear ? 0x491b16 : 0xff2316)
    clear.setHex(heldAndClear ? 0x11ff75 : 0x102f23)
  }
}

// Each road approach has its own cross and alternating pair of red lamps.
// Side is the side of the track the motorist approaches from, along world X.
export function roadSignal(parent: T.Object3D, x: number, z: number, side: number) {
  const m = child(parent, x, 0, z)
  m.name = 'Road signal'
  m.rotation.y = (side * PI) / 2
  m.box(0x968d80, 0, -0.045, 0, 0.42, 0.41, 0.42)
  m.cyl(iron, 0, 1.43, 0, 0.064, 2.83)
  m.cyl(black, 0, 0.192, 0, 0.13, 0.072)
  for (const sign of [-1, 1]) {
    const depth = 0.107 + sign * 0.018
    m.box(red, 0, 2.68, depth, 0.247, 1.845, 0.064, 0, 0, sign * 0.59)
    m.box(ivory, 0, 2.68, depth + 0.034, 0.158, 1.721, 0.012, 0, 0, sign * 0.59)
  }
  m.cyl(iron, 0, 2.68, 0.17, 0.034, 0.026, 'z', 6)
  m.box(iron, 0, 1.537, 0, 0.86, 0.508, 0.213)
  m.box(black, 0, 1.537, 0.1, 0.831, 0.478, 0.065)
  const left = lamp(m, -0.203, 1.537, 0.134, 'Road left')
  const right = lamp(m, 0.203, 1.537, 0.134, 'Road right')
  m.finish()
  return (held: boolean, elapsed: number) => {
    const phase = Math.floor(elapsed * 2.5) % 2
    left.setHex(held && phase === 0 ? 0xff2013 : 0x431b1b)
    right.setHex(held && phase === 1 ? 0xff2013 : 0x431b1b)
  }
}

// The ID is fitted to the door below the buttons. Editor cabinets can be
// worked from either face. W retains its single approach-side panel.
export function crossingCabinet(parent: T.Object3D, x: number, z: number, id: string, approach?: number) {
  const cabinet = child(parent, x, 0, z)
  cabinet.name = id + ' cabinet'
  cabinet.box(0x958b7c, 0, -0.082, 0, 0.899, 0.412, 0.578)
  cabinet.box(iron, 0, 0.201, 0, 0.75, 0.17, 0.417)
  cabinet.box(approach ? 0x738782 : 0xe59916, 0, 0.919, 0, 0.77, 1.317, 0.43)
  cabinet.box(iron, 0, 1.59, 0, 0.827, 0.052, 0.49)
  for (const side of approach ? [approach] : [-1, 1]) {
    const door = child(cabinet, 0, 0, 0)
    door.rotation.y = side > 0 ? 0 : PI
    door.box(iron, 0, 0.925, 0.216, 0.715, 1.206, 0.024)
    door.box(approach ? 0x738782 : yellow, 0, 0.925, 0.23, 0.686, 1.174, 0.026)
    door.box(0x203538, 0, 1.239, 0.252, 0.562, 0.389, 0.042)
    for (const d of [-1, 1]) {
      door.cyl(steel, d * 0.136, 1.238, 0.28, 0.096, 0.038, 'z')
      door.cyl(d < 0 ? red : 0x239762, d * 0.136, 1.238, 0.316, 0.076, 0.057, 'z')
      door.cyl(steel, -0.348, 0.912 + d * 0.408, 0.248, 0.019, 0.146)
    }
    door.box(black, 0, 0.824, 0.251, 0.582, 0.322, 0.038)
    label(door, id, 0, 0.824, 0.274, 0.545, 0.288, 0, '#fff6e8', '#241912')
    for (const y of [0.427, 0.493, 0.559]) door.box(iron, 0, y, 0.249, 0.417, 0.027, 0.031, 0.3)
    door.finish()
  }
  cabinet.finish()
}
