import * as T from 'three'
import { Model } from '../kit'

// Paged sections retain the shared kit geometry and materials. Only the
// instance buffers and unique terrain meshes belong to a section.
export function release(section: T.Object3D) {
  section.removeFromParent()
  section.traverse((node) => {
    if (node instanceof T.InstancedMesh) node.dispose()
    else if (node instanceof T.Mesh && node.userData.tile) node.geometry.dispose()
  })
}

type Section = { x: number; z: number; radius: number; build: (m: Model) => void; root?: Model }
export class Stream {
  private sections: Section[] = []
  private lastX = Infinity
  private lastZ = Infinity
  constructor(private scene: T.Scene) {}
  add(x: number, z: number, radius: number, build: (m: Model) => void) {
    this.sections.push({ x, z, radius, build })
  }
  update(x: number, z: number) {
    if ((x - this.lastX) ** 2 + (z - this.lastZ) ** 2 < 64) return
    this.lastX = x
    this.lastZ = z
    for (const s of this.sections) {
      const d = (s.x - x) ** 2 + (s.z - z) ** 2
      if (!s.root && d < s.radius ** 2) {
        s.root = new Model()
        s.build(s.root)
        this.scene.add(s.root.finish())
      } else if (s.root && d > (s.radius + 64) ** 2) {
        release(s.root)
        s.root = undefined
      }
    }
  }
}
