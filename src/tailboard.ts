import * as T from 'three'
import { child, iron, ivory, black, PI } from './kit'
import { tailSocket } from './steps'

// Removable enamel plate on an outboard buffer-beam socket. Keep the handle
// and bracket in the model so that an empty socket can be found on foot.
export function tailboard(parent: T.Object3D, half: number, end: number, height = 1.89) {
  const { x, z } = tailSocket(half, end)
  const post = child(parent, x, 0, z)
  post.rotation.y = end === 1 ? 0 : PI
  post.box(iron, 0, 1.29, -0.18, 0.092, 0.1, 0.4)
  post.box(black, 0, 1.35, 0, 0.123, 0.19, 0.09)
  post.finish()
  const plate = child(post, 0, height, 0)
  plate.name = 'End of train'
  plate.box(iron, 0, (1.34 - height) / 2, 0, 0.05, height - 1.34, 0.05)
  plate.box(iron, 0, 0, 0.017, 0.37, 0.536, 0.037)
  plate.box(ivory, 0, 0, 0.04, 0.35, 0.518, 0.019)
  for (const d of [-1, 1]) {
    plate.box(ivory, d * 0.132, 0.296, 0.026, 0.057, 0.118, 0.032)
    const tri = new T.Shape()
    tri.moveTo(-0.155, 0.233 * d)
    tri.lineTo(0.155, 0.233 * d)
    tri.lineTo(0, 0)
    tri.closePath()
    const half = new T.Mesh(
      new T.ShapeGeometry(tri),
      new T.MeshBasicMaterial({ color: 0xe5281c, side: T.DoubleSide }),
    )
    half.position.z = 0.052
    plate.add(half)
  }
  plate.box(ivory, 0, 0.348, 0.026, 0.32, 0.035, 0.032)
  plate.finish()
  return plate
}
