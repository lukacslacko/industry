import * as T from 'three'
import { v, type Model } from '../kit'
import { Triangles } from '../landscape'
import { groundMaterial } from '../meadow'
import { hash, noise } from '../noise'
import { edgeDistance, fieldAt, nearby, type Field, type Land } from './landform'

const soil = {
  grain: new T.Color(0xd0a241),
  green: new T.Color(0x75a12f),
  soil: new T.Color(0x955d3b),
}
const leaves = { grain: 0xcd9e43, green: 0x67912a, soil: 0x955d3b }
const height = { grain: 0.54, green: 0.37, soil: 0.14 }
const ridges = new T.MeshLambertMaterial({ map: groundMaterial.map, vertexColors: true, side: T.DoubleSide })
// Sink the close-up stalks before the edge of the nearest scenery page.
// The soil beneath them carries the same row spacing at any camera height.
ridges.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `#include <begin_vertex>
    vMapUv = position.xz * .19 + position.y * vec2(.15, .29);
    transformed.y -= 2. * smoothstep(24., 73., distance(position, cameraPosition));`,
  )
}
export const cultivated = groundMaterial.clone()
cultivated.onBeforeCompile = (shader) => {
  const rows = 'varying vec2 vRows;\n'
  shader.vertexShader =
    rows +
    'attribute vec2 cropRows;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRows = cropRows;')
  shader.fragmentShader =
    rows +
    shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
    vec2 tracks = vMapUv * 8.;
    vec2 mask = 1. - smoothstep(vec2(.22), vec2(.68), fwidth(tracks));
    diffuseColor.rgb *= 1. - dot(vRows * mask, cos(6.283185 * tracks));`,
    )
}

export function markRows(rows: T.BufferAttribute, i: number, f: Field) {
  const depth = f.crop === 'green' ? 0.37 : f.crop === 'soil' ? 0.21 : 0.09
  rows.setXY(i, f.vertical ? depth : 0, f.vertical ? 0 : depth)
}

// Use the same metre grid on both sides of a tile boundary. At a distance
// the colour of the ground carries the planting pattern.
export function tintCrop(col: T.Color, f: Field, x: number, y: number) {
  const across = f.vertical ? x : y
  const band = Math.cos((across * Math.PI) / 6)
  const light = 0.84 + 0.27 * noise(x / 14, y / 14) + 0.13 * band + 0.04 * Math.cos((across * Math.PI) / 3)
  col.copy(soil[f.crop]).multiplyScalar(light)
}

export function furrows(tile: Model, land: Land, x0: number, y0: number, size: number, fields: Field[]) {
  if (!fields.length) return
  const plants = new Triangles()
  const woods = nearby(land.woods, x0, y0, size)
  for (const vertical of new Set(fields.map((f) => f.vertical))) {
    const along = (vertical ? y0 : x0) - size / 2
    const cross = (vertical ? x0 : y0) - size / 2
    for (let j = 0.75; j < size; j += 1.5) {
      let prev: T.Vector3[] | undefined
      let prevField: Field | undefined
      for (let i = 0; i <= size; i += 2) {
        const x = vertical ? cross + j : along + i
        const y = vertical ? along + i : cross + j
        const f = fieldAt(fields, x, y)
        if (
          !f ||
          f.vertical !== vertical ||
          !land.space(x, y, 2) ||
          woods.some((b) => edgeDistance(b, x, y) < 0)
        ) {
          prev = undefined
          continue
        }
        const base = land.height(x, y)
        if (!land.arable(x, y, base)) {
          prev = undefined
          continue
        }
        const rise = height[f.crop] * (0.7 + 0.5 * hash(x * 4, y * 4))
        const at = (s: number, h: number, d = 0) => v(-y - (vertical ? d : s), base + h, x + (vertical ? s : d))
        const drift = (hash(y * 4, x * 4) - 0.5) * 0.24
        const row = [at(-0.74, -0.07), at(drift, rise), at(0.74, -0.07)]
        if (prev && prevField === f) {
          const tint = leaves[f.crop]
          for (const a of [0, 2]) {
            plants.add(prev[a], row[a], row[1], tint, 1.18)
            plants.add(row[1], prev[1], prev[a], tint, 0.83)
          }
          if (f.crop !== 'soil') {
            const slope = (base - prev[0].y - 0.07) / 2
            for (let k = 0; k < 8; k++) {
              const seed = hash(x * 4 + k * 23, y * 4 - k)
              const s = (seed - 0.5) * (f.crop === 'green' ? 0.82 : 1.39)
              const d = -k * 0.25 - 0.23
              const bottom = slope * d
              const top = rise * (1.04 + hash(k - x * 4, k + y * 4) * 0.75)
              plants.add(
                at(s - 0.17, bottom - 0.05, d),
                at(s + 0.16, bottom, d + 0.22),
                at(s + drift * 1.4, bottom + top, d + 0.1),
                tint,
                1.34 + 0.66 * seed,
              )
            }
          }
        }
        prev = row
        prevField = f
      }
    }
  }
  if (plants.p.length) plants.build(tile, true, ridges)
}
