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

type Build = (m: Model) => void
type Section = {
  x: number
  z: number
  radius: number
  build: Build
  distant?: Build
  active?: Build
  root?: Model
}
export class Stream {
  private sections: Section[] = []
  private lastX = Infinity
  private lastZ = Infinity
  constructor(private scene: T.Scene) {}
  add(x: number, z: number, radius: number, build: Build, distant?: Build) {
    this.sections.push({ x, z, radius, build, distant })
  }
  update(x: number, z: number) {
    if ((x - this.lastX) ** 2 + (z - this.lastZ) ** 2 < 64) return
    this.lastX = x
    this.lastZ = z
    for (const s of this.sections) {
      const d = (s.x - x) ** 2 + (s.z - z) ** 2
      const near = s.radius + (s.active === s.build ? 64 : 0)
      const build = d < near ** 2 ? s.build : d < 1100 ** 2 ? s.distant : undefined
      if (s.active === build) continue
      if (s.root) release(s.root)
      s.active = build
      s.root = undefined
      if (build) {
        s.root = new Model()
        build(s.root)
        this.scene.add(s.root.finish(build === s.build))
      }
    }
  }
}
