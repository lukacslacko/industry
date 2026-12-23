import * as T from 'three'
import { receiveSun } from './shadows'

export const PI = Math.PI,
  V = T.Vector3
export const iron = 0x343640,
  black = 0x20252d,
  steel = 0x899399,
  steelLight = 0xbec9c8
export const yellow = 0xffb91b,
  ivory = 0xffedc8,
  red = 0xd73522,
  scarlet = 0xe63720
export const glass = 0x244458,
  ink = 0x122c35,
  green = 0x13685d
export const paint = new T.MeshLambertMaterial({ side: T.FrontSide })
const tinted = new T.MeshLambertMaterial({vertexColors:true})
const geometries = new Map<string, T.BufferGeometry>()
// A geometry can carry its own shared texture without losing instancing.
export const surfaceMaterials = new WeakMap<T.BufferGeometry, T.Material>()
function shape(key: string, make: () => T.BufferGeometry) {
  if (!geometries.has(key)) geometries.set(key, make())
  return geometries.get(key)!
}
const cube = new T.BoxGeometry()
const up = new V(0, 1, 0),
  o = new T.Object3D()
const to = new V()
export const v = (x: number, y: number, z: number) => new V(x, y, z)
type Batch = { geom: T.BufferGeometry; transforms: number[]; colors: number[] }

// Parts are authored in metres. Batch identical solids per moving assembly or
// scenery tile, with one matrix and one colour per instance.
export class Model extends T.Group {
  private batches = new Map<string, Batch>()
  private push(geom: T.BufferGeometry, c: number) {
    let b = this.batches.get(geom.uuid)
    if (!b) this.batches.set(geom.uuid, (b = { geom, transforms: [], colors: [] }))
    o.updateMatrix()
    b.transforms.push(...o.matrix.elements)
    b.colors.push(c)
  }
  part(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = 1,
    d = 1,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    o.position.set(x, y, z)
    o.scale.set(w, h, d)
    o.rotation.set(rx, ry, rz, 'YXZ')
    this.push(g, c)
  }
  box(c: number, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) {
    this.part(cube, c, x, y, z, w, h, d, rx, ry, rz)
  }
  cyl(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    axis: 'x' | 'y' | 'z' = 'y',
    n = 12,
    taper = 1,
  ) {
    const g = shape('c' + n + ':' + taper, () => {
      const a = new T.CylinderGeometry(taper, 1, 1, n, 1).toNonIndexed()
      a.computeVertexNormals()
      return a
    })
    this.part(g, c, x, y, z, r, h, r, axis === 'z' ? PI / 2 : 0, 0, axis === 'x' ? PI / 2 : 0)
  }
  stone(c: number, x: number, y: number, z: number, w: number, h: number, d: number, detail = 0, angle = 0) {
    this.part(
      shape('f' + detail, () => {
        const a = new T.IcosahedronGeometry(1, detail)
        a.computeVertexNormals()
        return a
      }),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      0,
      angle,
    )
  }
  line(c: number, a: T.Vector3, b: T.Vector3, r: number, depth = 0) {
    to.subVectors(b, a)
    const length = to.length()
    if (length < 0.0001) return
    o.position.lerpVectors(a, b, 0.5)
    o.scale.set(r, length, depth || r)
    o.quaternion.setFromUnitVectors(up, to.normalize())
    this.push(depth ? cube : shape('rail', () => new T.CylinderGeometry(1, 1, 1, 8)), c)
  }
  torus(c: number, x: number, y: number, z: number, r: number, t: number, axis: 'x' | 'y' | 'z' = 'z') {
    this.part(
      shape('t' + r + ':' + t, () => new T.TorusGeometry(r, t, 6, 20)),
      c,
      x,
      y,
      z,
      1,
      1,
      1,
      axis === 'y' ? PI / 2 : 0,
      axis === 'x' ? PI / 2 : 0,
    )
  }
  // Extrude an end profile along local Z.
  profile(c: number, xy: number[][], x: number, y: number, z: number, length: number, bevel = 0, rot = 0) {
    const key = 'profile' + JSON.stringify(xy) + length + ':' + bevel
    const g = shape(key, () => {
      const p = new T.Shape(xy.map(([a, b]) => new T.Vector2(a, b)))
      return new T.ExtrudeGeometry(p, {
        depth: length,
        bevelEnabled: !!bevel,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 1,
      }).translate(0, 0, -length / 2)
    })
    this.part(g, c, x, y, z, 1, 1, 1, 0, rot)
  }
  // Fold a static model into this batch after placing it in local space.
  // Street windows and trim then cost one draw per tile, not per house.
  absorb(model: Model) {
    model.updateMatrix()
    const transform = new T.Matrix4()
    for (const [key, batch] of model.batches) {
      let target = this.batches.get(key)
      if (!target) this.batches.set(key, (target = { geom: batch.geom, transforms: [], colors: [] }))
      for (let i = 0; i < batch.colors.length; i++) {
        transform.fromArray(batch.transforms, i * 16).premultiply(model.matrix)
        target.transforms.push(...transform.elements)
        target.colors.push(batch.colors[i])
      }
    }
    model.batches.clear()
    if (model.children.length) this.add(model)
  }
  // Fine hardware can share its parent's silhouette on the wider maps.
  finish(shadow: boolean | 'detail' = true) {
    for (const { geom, transforms, colors } of this.batches.values()) {
      const material = surfaceMaterials.get(geom) ?? (geom.attributes.color ? tinted : paint)
      const m = new T.InstancedMesh(geom, material, colors.length)
      m.instanceMatrix.array.set(transforms)
      colors.forEach((c, i) => m.setColorAt(i, temp.setHex(c)))
      receiveSun(m, shadow)
      this.add(m)
    }
    this.batches.clear()
    return this
  }
}
const temp = new T.Color()
export function child(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const m = new Model()
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
export function panel(
  m: T.Object3D,
  c: number | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  ry = 0,
) {
  const mesh = new T.Mesh(cube, typeof c === 'number' ? new T.MeshLambertMaterial({ color: c }) : c)
  mesh.position.set(x, y, z)
  mesh.scale.set(w, h, d)
  mesh.rotation.y = ry
  m.add(mesh)
  return mesh
}
export function surface(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d')!)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
const plane = new T.PlaneGeometry(1, 1)
export function decal(
  m: T.Object3D,
  map: T.Texture,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  yaw = 0,
  lit = false,
) {
  const opt = {
    map,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  }
  const a = new T.Mesh(plane, lit ? new T.MeshLambertMaterial(opt) : new T.MeshBasicMaterial(opt))
  a.position.set(x, y, z)
  a.scale.set(w, h, 1)
  a.rotation.y = yaw
  receiveSun(a)
  m.add(a)
  return a
}
const signs = new Map<string, T.Texture>()
export function label(
  m: T.Object3D,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  ry = 0,
  bg = '#123640',
  fg = '#fff4dd',
) {
  const key = [text, bg, fg, w / h].join('|')
  const width = Math.min(512, Math.round((128 * w) / h))
  if (!signs.has(key))
    signs.set(
      key,
      surface(width, 128, (c) => {
        if (bg) {
          c.fillStyle = bg
          c.fillRect(0, 0, width, 128)
        }
        c.fillStyle = fg
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.font = 'bold 88px Helvetica, Arial, sans-serif'
        c.fillText(text, width / 2, 69, width * 0.916)
      }),
    )
  return decal(m, signs.get(key)!, x, y, z, w, h, ry, true)
}
// Opaque, independently oriented faces. The mounting post ends inside the board.
export function board(
  m: Model,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = '#fff6e8',
  fg = '#241912',
) {
  // Leave both faces open. No backing plane competes with the painted face.
  for (const sign of [-1, 1]) {
    m.box(iron, x + (sign * (w + 0.02)) / 2, y, z, 0.02, h + 0.04, 0.2)
    m.box(iron, x, y + (sign * (h + 0.02)) / 2, z, w, 0.02, 0.2)
    const face = label(m, text, x, y, z + sign * 0.1, w, h, sign === 1 ? 0 : PI, bg, fg)
    face.material.transparent = false
    face.material.depthWrite = true
    face.material.polygonOffset = false
    // The painted faces are the solid part of the sign, not overlays.
    face.castShadow = true
  }
}
let shade: T.CanvasTexture | undefined
const shadowMap = () =>
  (shade ??= surface(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 1, 64, 64, 64)
    g.addColorStop(0, 'rgba(29,20,26,.79)')
    g.addColorStop(0.55, 'rgba(35,23,33,.5)')
    g.addColorStop(1, 'rgba(40,23,17,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }))
export function shadow(m: T.Object3D, x: number, y: number, z: number, w: number, d: number, opacity = 1) {
  const a = decal(m, shadowMap(), x, y, z, w, d)
  a.rotation.x = -PI / 2
  a.material.opacity = opacity
  return a
}
let seed = 783
export const rand = () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 4294967296
}
export const choose = (p: number[]) => p[Math.floor(rand() * p.length)]

// Recreated scenery sections must look identical when the camera returns.
export function withSeed(value: number, build: () => void) {
  const previous = seed
  seed = value >>> 0
  try {
    build()
  } finally {
    seed = previous
  }
}
