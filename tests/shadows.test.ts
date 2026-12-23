import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { daylight } from '../src/sky'
import { receiveSun } from '../src/shadows'
import { Model } from '../src/kit'

function outdoor(district: boolean, halfWidth = 1280) {
  const scene = new T.Scene()
  const renderer = { shadowMap: {} } as T.WebGLRenderer
  const light = daylight(scene, renderer, district)
  const suns = scene.children.filter((o): o is T.DirectionalLight => o instanceof T.DirectionalLight)
  const camera = new T.OrthographicCamera(-halfWidth, halfWidth, halfWidth, -halfWidth, 1, 2000)
  const frame = (x: number, z: number, radius: number, riding = false) => {
    light(x, z, radius, 0, riding)
    camera.position.set(x, 500, z)
    camera.up.set(0, 0, -1)
    camera.lookAt(x, 0, z)
    camera.updateMatrixWorld()
    scene.updateMatrixWorld()
    scene.onBeforeRender(renderer, scene, camera, null)
    for (const sun of suns) sun.shadow.updateMatrices(sun)
  }
  return { frame, suns }
}

test('one sun covers the full railway at train, yard and aerial scales without a gap between maps', () => {
  for (const district of [false, true]) {
    const { frame, suns } = outdoor(district)
    assert.equal(suns.length, 3)
    assert.equal(suns.filter((s) => s.intensity > 0).length, 1)
    assert.ok(suns.every((s) => s.castShadow))
    for (const radius of [10, 95, 640]) {
      frame(5317, -2732, radius)
      const [near, middle, far] = suns.map((s) => s.shadow)
      assert.equal(near.camera.right, Math.max(48, Math.min(150, radius)))
      assert.equal(near.mapSize.width, 2048)
      const spacing = (s: T.DirectionalLightShadow) => (2 * s.camera.right) / s.mapSize.width
      assert.ok(spacing(near) < spacing(middle) && spacing(middle) < spacing(far))
      // Sample actual shadow coordinates as well as caster culling. Every
      // map with nonzero weight must still contain the wagon at that point.
      for (let angle = 0; angle < 2 * Math.PI; angle += Math.PI / 8) {
        for (let d = 0; d <= (district ? 1160 : 410); d += 2) {
          const point = new T.Vector3(5317 + d * Math.cos(angle), 2, -2732 + d * Math.sin(angle))
          const wagon = new T.Sphere(point, 6.5)
          let previous = 1
          for (const map of [near, middle, far]) {
            const uv = point.clone().applyMatrix4(map.matrix).multiplyScalar(2).subScalar(1)
            const edge = Math.max(Math.abs(uv.x), Math.abs(uv.y), Math.abs(uv.z))
            if (previous > 0.72 && edge < 0.975) assert.ok(map.getFrustum().intersectsSphere(wagon))
            if (map === far) assert.ok(edge < 0.975)
            previous = edge
          }
        }
      }
    }
  }
})

test('shadow culling keeps off-screen objects that shade the view and skips duplicated central geometry', () => {
  const { frame, suns } = outdoor(true, 12)
  frame(0, 0, 48)
  const [near, middle, far] = suns.map((s) => s.shadow.getFrustum())
  // The sun shines from the negative X side.
  const crown = (x: number) => new T.Sphere(new T.Vector3(x, 12, 0), 2)
  assert.ok(near.intersectsSphere(crown(-24)))
  assert.ok(!near.intersectsSphere(crown(24)))
  assert.ok(!middle.intersectsSphere(crown(0)))
  assert.ok(!far.intersectsSphere(crown(0)))
})

test('middle shadow samples travel with a train while the distant landscape stays on a fixed grid', () => {
  const { frame, suns } = outdoor(true)
  const sample = (z: number) => {
    frame(0, z, 48, true)
    return suns.map(({ shadow }, i) =>
      new T.Vector3(4, 2, i === 2 ? 600 : z - 90).applyMatrix4(shadow.matrix).multiplyScalar(shadow.mapSize.width),
    )
  }
  const start = sample(0)
  for (let z = 0; z < 5; z += 0.17) {
    sample(z).forEach((value, i) => {
      const delta = value.sub(start[i])
      for (const d of [delta.x, delta.y]) assert.ok(Math.abs(d - (i === 2 ? Math.round(d) : 0)) < 1e-8)
    })
  }
})

test('shared receiving materials keep their existing shader and use the blended sun once', () => {
  const material = new T.MeshLambertMaterial()
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader += '\n// original'
  }
  const mesh = new T.Mesh(new T.BoxGeometry(), material)
  receiveSun(mesh)
  receiveSun(new T.Mesh(mesh.geometry, material))
  const shader = { fragmentShader: T.ShaderLib.lambert.fragmentShader }
  material.onBeforeCompile(shader)
  assert.match(shader.fragmentShader, /original/)
  assert.equal(shader.fragmentShader.match(/float wideShadow\(/g)?.length, 1)
  for (const i of [0, 1, 2]) assert.ok(shader.fragmentShader.includes('directionalShadowMap[' + i + ']'))
  assert.ok(mesh.receiveShadow)
  assert.ok(!T.ShaderChunk.lights_fragment_begin.includes('wideShadow'))
})

test('a wagon casts at every range and fine fittings share its distant silhouette', () => {
  const wagon = new Model()
  wagon.box(0, 0, 2, 0, 3, 4, 11)
  wagon.finish()
  wagon.box(0, 1, 1, 5.8, 0.3, 0.5, 0.2)
  wagon.finish('detail')
  const { frame, suns } = outdoor(true)
  frame(0, 0, 48)
  const [body, buffer] = wagon.children
  assert.ok(body.castShadow && body.receiveShadow)
  assert.ok(buffer.castShadow && buffer.receiveShadow)
  for (const [i, distance] of [15, 110, 640].entries()) {
    wagon.position.z = -distance
    wagon.updateMatrixWorld()
    const frustum = suns[i].shadow.getFrustum()
    assert.ok(frustum.intersectsObject(body))
    assert.equal(frustum.intersectsObject(buffer), i === 0)
  }
})
