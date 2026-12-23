import * as T from 'three'
import { Model } from '../kit'
import { cover, Detail, inRange, type Band } from './detail'

// Paged sections retain the shared kit geometry and materials. Only the
// instance buffers and unique terrain meshes belong to a section.
export function release(section: T.Object3D) {
  cover(section, 0)
  section.removeFromParent()
  section.traverse((node) => {
    if (node instanceof T.InstancedMesh) node.dispose()
    else if (node instanceof T.Mesh && node.userData.tile) node.geometry.dispose()
  })
}

type Build = (m: Model) => void
type Section = {
  x: number
  z: number
  range: Band
  build: Build
  distant?: Build
  root?: Model
  far?: Model
}
const horizon: Band = [940, 1100]
export class Stream {
  private sections: Section[] = []
  private detail = new Detail()
  constructor(private scene: T.Scene) {}
  add(x: number, z: number, radius: number, build: Build, distant?: Build) {
    this.sections.push({ x, z, range: [radius, radius + 64], build, distant })
  }
  update(x: number, z: number) {
    if (this.detail.scan(x, z)) {
      for (const s of this.sections) {
        const d = Math.hypot(s.x - x, s.z - z)
        const layer = (root: Model | undefined, build: Build, outer: Band, inner?: Band) => {
          if (!inRange(d, !!root, outer, inner)) {
            if (root) release(root)
            return
          }
          if (!root) {
            root = new Model()
            build(root)
            this.scene.add(root.finish(!inner))
          }
          this.detail.add(root, s.x, s.z, d, outer, inner)
          return root
        }
        s.root = layer(s.root, s.build, s.range)
        if (s.distant) s.far = layer(s.far, s.distant, horizon, s.range)
      }
    }
    this.detail.update(x, z)
  }
}
