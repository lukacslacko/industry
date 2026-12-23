import * as T from 'three'

// Two versions of a section share a screen-door mask. Each pixel belongs
// to exactly one version, so trees and roofs still write ordinary depth
// and the ground cannot show through a pair of overlapping surfaces.
function masked(source: T.Material, coverage: { value: number }) {
  const material = source.clone()
  material.customProgramCacheKey = () => source.customProgramCacheKey() + '/detail'
  material.onBeforeCompile = (shader, renderer) => {
    source.onBeforeCompile(shader, renderer)
    shader.uniforms.detailCoverage = coverage
    shader.fragmentShader =
      'uniform float detailCoverage;\n' +
      shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
      float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (detailCoverage > 0. ? grain >= detailCoverage : grain < 1. + detailCoverage) discard;`,
      )
  }
  return material
}

const active = new WeakMap<T.Object3D, { coverage: { value: number }; restore: () => void }>()
const depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })

// Only sections in a transition need a shader variant. Never change the
// shared kit materials or dispose the textures used by other sections.
export function cover(root: T.Object3D, fraction: number) {
  root.visible = fraction !== 0
  const previous = active.get(root)
  if (!root.visible || Math.abs(fraction) === 1) {
    if (previous) {
      previous.restore()
      active.delete(root)
    }
    return
  }
  if (previous) {
    previous.coverage.value = fraction
    return
  }
  const coverage = { value: fraction }
  const variants = new Map<T.Material, T.Material>()
  const meshes = new Map<T.Mesh, { material: T.Material | T.Material[]; customDepthMaterial?: T.Material }>()
  function variant(source: T.Material) {
    if (!variants.has(source)) variants.set(source, masked(source, coverage))
    return variants.get(source)!
  }
  root.traverse((object) => {
    if (!(object instanceof T.Mesh)) return
    const { material, customDepthMaterial } = object
    meshes.set(object, { material, customDepthMaterial })
    object.material = Array.isArray(material) ? material.map(variant) : variant(material)
    // Both models also share the pixels of the shadow map. Otherwise the
    // complete silhouettes overlap until one model suddenly disappears.
    if (object.castShadow) object.customDepthMaterial = variant(customDepthMaterial ?? depth)
  })
  active.set(root, {
    coverage,
    restore() {
      for (const [mesh, source] of meshes) Object.assign(mesh, source)
      for (const material of variants.values()) material.dispose()
    },
  })
}

export type Band = readonly [start: number, end: number]
const stride = 10
export function inRange(d: number, loaded: boolean, outer: Band, inner?: Band) {
  const margin = loaded ? 2 * stride : stride
  return d < outer[1] + margin && (!inner || d > inner[0] - margin)
}

// Rebuild the list in ten-metre steps, but move the transition on every
// frame. Include the next step on both edges so no visible tile pops in.
export class Detail {
  private x = Infinity
  private z = Infinity
  private blending: { root: T.Object3D; x: number; z: number; outer: Band; inner?: Band }[] = []
  scan(x: number, z: number) {
    if ((x - this.x) ** 2 + (z - this.z) ** 2 < stride * stride) return false
    this.x = x
    this.z = z
    this.blending.length = 0
    return true
  }
  add(root: T.Object3D, x: number, z: number, d: number, outer: Band, inner?: Band) {
    if (d > outer[0] - stride || (inner && d < inner[1] + stride)) {
      this.blending.push({ root, x, z, outer, inner })
    } else cover(root, 1)
  }
  update(x: number, z: number) {
    for (const layer of this.blending) {
      const { root, outer, inner } = layer
      const d = Math.hypot(x - layer.x, z - layer.z)
      const fraction =
        inner && d < inner[1]
          ? -T.MathUtils.smoothstep(d, inner[0], inner[1])
          : 1 - T.MathUtils.smoothstep(d, outer[0], outer[1])
      cover(root, fraction)
    }
  }
}
