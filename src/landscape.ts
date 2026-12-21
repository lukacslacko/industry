import { mainX, outerX } from './gauge'
import * as T from 'three'
import { Model, PI, rand, choose, child, v } from './kit'
import { roadZ, track, J3, I2 } from './sim'

export function lighting(scene: T.Scene, renderer: T.WebGLRenderer) {
  scene.background = new T.Color(0x9fdaff)
  scene.fog = new T.FogExp2(0xc0e4ff, 0.005)
  scene.add(new T.HemisphereLight(0xe0eeff, 0xffcabe, 1.39))
  const sun = new T.DirectionalLight(0xfff0d5, 3.77)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 35, bottom: -35, near: 8, far: 164 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.00012
  sun.shadow.normalBias = 0.023
  scene.add(sun, sun.target)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const sky = new T.Mesh(
    new T.SphereGeometry(385, 32, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`,
    }),
  )
  sky.renderOrder = -5
  scene.add(sky)
  const clouds = child(sky)
  for (let i = 0; i < 28; i++) {
    const angle = rand() * PI * 2,
      y = 23 + rand() * 67
    const x = Math.cos(angle) * 224,
      z = Math.sin(angle) * 224
    for (let j = 0; j < 13; j++) {
      const l = j / 13 - 0.5
      const r = 4 + rand() * 9 * (1 - Math.abs(l) * 1.82)
      clouds.stone(
        0xfffbf5,
        x + l * Math.sin(angle) * 58,
        y + r * 0.57,
        z - l * Math.cos(angle) * 58,
        r * 1.39,
        r * 0.89,
        r,
        1,
        j,
      )
    }
  }
  clouds.finish(false)
  return (x: number, z: number) => {
    sky.position.set(x, 0, z)
    const ax = Math.round(x * 2) / 2,
      az = Math.round(z * 2) / 2
    sun.position.set(ax - 49, 68, az - 42)
    sun.target.position.set(ax, 0, az)
  }
}

export class Triangles {
  p: number[] = []
  colors: number[] = []
  add(a: T.Vector3, b: T.Vector3, c: T.Vector3, color: number, lighten = 1) {
    const col = new T.Color(color)
    this.p.push(...a.toArray(), ...b.toArray(), ...c.toArray())
    this.colors.push(...col.toArray(), ...col.toArray(), ...col.multiplyScalar(lighten).toArray())
  }
  build(scene: T.Object3D, lit: boolean, material?: T.Material) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    geo.computeVertexNormals()
    const opts = { vertexColors: true, side: T.DoubleSide }
    const mesh = new T.Mesh(
      geo,
      material ?? (lit ? new T.MeshLambertMaterial(opts) : new T.MeshBasicMaterial(opts)),
    )
    mesh.userData.tile = true
    mesh.receiveShadow = lit
    scene.add(mesh)
  }
}

const leaves = [0x77a127, 0x608c15, 0x89b025, 0x98b71f, 0x447921, 0x337720]
export function tree(
  m: Model,
  x: number,
  z: number,
  h: number,
  poplar = false,
  base = 0,
  detailed = x > -34 && x < 33,
) {
  const w = h * (poplar ? 0.092 : 0.286)
  m.cyl(0x695136, x, base + h * 0.24, z, 0.135 + h * 0.01, h * 0.58, 'y', 7, 0.54)
  m.stone(0x36541c, x, base + h * 0.484, z, w * 0.927, h * 0.291, w * 0.958, 1)
  const n = poplar ? 10 : 8
  for (let j = 0; j < n; j++) {
    const f = j / n,
      t = j * 2.39,
      r = poplar ? (0.9 - 0.37 * f) * w : w * (f < 0.64 ? 0.71 : 0.82)
    const y = base + h * (poplar ? 0.289 + f * 0.663 : 0.515 + f * 0.293)
    const s = poplar ? 0.41 * w : w * (1 - f * 0.86)
    m.stone(
      choose(j < 3 ? [0x416123, 0x375722, 0x506d22] : leaves),
      x + s * Math.sin(t),
      y,
      z + s * Math.cos(t),
      r,
      r * (poplar ? 2.31 : 1.035),
      r,
      1,
      t,
    )
    // A second tier of small crowns breaks the silhouette at the sunlit edge.
    if (h > 8 && detailed) {
      const a = t + 0.788
      m.stone(
        j < 3 ? 0x568121 : [0x79a021, 0x9abe22, 0x85ae18, 0xadbf25][j % 4],
        x + s * Math.sin(t) + r * 0.812 * Math.sin(a),
        y + r * 0.31,
        z + s * Math.cos(t) + r * 0.846 * Math.cos(a),
        r * 0.55,
        r * (poplar ? 1.34 : 0.741),
        r * 0.533,
        0,
        t,
      )
    }
  }
}
export function shrubs(m: Model, x: number, z: number, h: number, base = 0) {
  for (let j = -1; j <= 1; j++)
    m.stone(
      choose(leaves),
      x + rand() * 0.35,
      base + h * 0.305,
      z + j * h * 0.48,
      h * 0.64,
      h * (0.58 + rand() * 0.29),
      h * 0.66,
      1,
      rand() * PI,
    )
}

export { roadZ } from './sim'
export function landscape(scene: T.Scene) {
  const hills = new Triangles()
  for (let ring = 0; ring < 2; ring++) {
    const rows: T.Vector3[][] = []
    for (let j = 0; j < 4; j++) {
      const points: T.Vector3[] = []
      for (let i = 0; i < 132; i++) {
        const angle = (i * PI) / 66
        const dist = 108 + ring * 69 + j * 24 + rand() * 12
        const h =
          j === 0
            ? -6
            : j * (4 + ring * 1.9 + Math.sin(angle * 5 + ring) * 1.74 + Math.cos(9 * angle) * 1.16) + rand() * 6
        points.push(
          v(
            Math.cos(angle) * dist,
            h,
            Math.sin(angle) * dist +
              38 +
              Math.max(0, Math.sin(angle)) ** 4 * 145 -
              Math.max(0, -Math.sin(angle)) ** 6 * 163,
          ),
        )
      }
      points.push(points[0])
      rows.push(points)
    }
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 132; i++) {
        const [a, b, c, d] = [rows[j][i], rows[j + 1][i], rows[j + 1][i + 1], rows[j][i + 1]]
        const cols = ring
          ? [0x365b82, 0x2f5c7f, 0x39688c, 0x325573]
          : [0x44614c, 0x567757, 0x345c58, 0x40665b, 0x507354]
        hills.add(a, b, c, choose(cols))
        hills.add(a, d, c, choose(cols))
      }
  }
  hills.build(scene, false)
  const ground = child(scene)
  ground.box(0x91aa3a, 0, -0.522, 30, 479, 0.5, 650)
  for (let j = 0; j < 300; j++) {
    const angle = rand() * 2 * PI,
      r = 88 + rand() * 18
    // The through line continues beyond the shed. Leave a cutting in
    // the far tree line for the electric and its overhead wires.
    const x = r * Math.sin(angle)
    ground.stone(
      choose(leaves),
      x > -10 && x < 34
        ? x < 5
          ? -11
          : 35
        : // The oil spur reaches the far boundary on the west side.
          Math.cos(angle) > 0 && x < -24
          ? Math.min(-48, x)
          : x,
      3,
      r * Math.cos(angle) * 1.72 + 33 + Math.max(0, Math.cos(angle)) ** 4 * 98,
      3 + rand() * 3,
      4 + rand() * 8,
      6,
      1,
      j,
    )
  }
  ground.finish(false)
  for (let k = -75; k < 155; k += 25) {
    const trees = child(scene)
    for (let i = 0; i < 7; i++) {
      const z = k + rand() * 25
      if (Math.abs(z - roadZ) > 7) tree(trees, 35 + rand() * 8, z, 7 + rand() * 10, i % 2 === 0)
      if (Math.abs(z - roadZ) > 6) tree(trees, -50 - rand() * 10, z, 7 + rand() * 11, i % 2 === 1)
    }
    for (let i = 0; i < 3; i++) {
      const z = k + i * 8.1 + 2
      if (z < 55) tree(trees, -28 - rand() * 4, z, 10 + rand() * 9, true)
      if (z < 3 || (z > 49 && Math.abs(z - roadZ) > 7)) tree(trees, 31 + rand() * 7, z, 7 + rand() * 9, true)
      if (z > 44 && z < 141 && Math.abs(z - roadZ) > 7 && Math.abs(z - 89) > 10 && Math.abs(z - 119) > 11)
        tree(trees, z < 60 ? -26.55 : -6.55, z, 8 + rand() * 5, true)
      if (z < -6) tree(trees, -23 - rand() * 7, z, 8 + rand() * 8, i % 2 === 0)
    }
    for (let i = 0; i < 13; i++) {
      const z = k + rand() * 25
      if (z > 38 || z < 0) shrubs(trees, 29.2, z, 0.83 + rand())
      if (z < 4 || (z > 37 && z < 58)) shrubs(trees, -25, z, 1.05 + rand())
      if (z > 36 && Math.abs(z - roadZ) > 6) shrubs(trees, -4.35, z, 0.65 + rand() * 0.68)
    }
    trees.finish()
  }
  const boundary = child(scene)
  for (let i = 0; i < 15; i++) {
    const z = 181 + i * 5.2
    tree(boundary, 33 + rand() * 6, z, 9 + rand() * 8, i % 2 === 0)
    shrubs(boundary, 29.2, z, 1.2 + rand())
  }
  for (let i = 0; i < 6; i++) shrubs(boundary, -8.7, 172 + i * 2.1, 1.26)
  for (let i = 0; i < 4; i++) tree(boundary, -25, 161 + 4.68 * i, 9 + i * 1.81, true)
  boundary.finish()
  // A seeded ground cover layer follows the routes. Leave the gauge,
  // ballast shoulders, road and working paths clear.
  for (let k = -55; k < 248; k += 18) {
    const patch = new Triangles()
    for (let i = 0; i < 2900; i++) {
      const s = k + rand() * 18
      const branch = s > 0 && i % 2 === 0
      const dx = (rand() > 0.5 ? 1 : -1) * (1.63 + rand() ** 1.65 * 5.76)
      const { x, z } = track(s, branch && s > I2 ? 'grain' : branch, dx)
      if (
        s > 149 &&
        ((x < -15 && z < 197) ||
          (x < -9.24 && z > 203) ||
          (x < -6 && z < 167) ||
          (x < -1.7 && z > 241) ||
          (x < -4 && Math.abs(x - track(z + 5.1, 'grain').x) < 2.2) ||
          (s > 191 && x > -1.8))
      )
        continue
      if (
        Math.abs(x) < 1.68 ||
        (z > J3 && Math.abs(x - track(z + Math.min(0.62, (z - J3) * 0.021), 'three').x) < 1.8) ||
        Math.abs(x - mainX) < 1.78 ||
        Math.abs(x - outerX) < 1.73 ||
        (x < -6.3 && Math.abs(z - roadZ) < 5.4) ||
        (x < -19.8 && z > 80) ||
        (z > 77.95 && z < 102.14 && Math.abs(x + 15.384) < 0.91) ||
        (x < -5.8 && z > 2 && z < 24)
      )
        continue
      if (!branch && s > 0 && Math.abs(x - track(s + (s / 65) * 3).x) < 1.86) continue
      const h = (0.102 + rand() ** 2 * 0.389) * Math.min(1, Math.abs(dx) - 1.25)
      grass(patch, x, z, h, i % 15 === 0)
    }
    patch.build(scene, true)
  }
}

export function grass(patch: Triangles, x: number, z: number, h: number, flower: boolean, base = -0.278) {
  const c = choose([0x79852b, 0x768126, 0x7c9a2d, 0x9a9c2d, 0x70892b, 0x638128, 0xad962f, 0x5d7924])
  for (let j = 0; j < 4; j++) {
    const a = rand() * PI * 2,
      l = h * (0.58 + rand() * 0.73),
      u = x + j * 0.067 - 0.115,
      w = z + rand() * 0.12
    patch.add(
      v(u - 0.044, base, w),
      v(u + 0.051, base + 0.004, w - 0.033),
      v(u + 0.134 * Math.sin(a), l + base + 0.005, w + 0.13 * Math.cos(a)),
      c,
      1.68,
    )
  }
  if (flower) {
    const y = h + base - 0.002
    patch.add(v(x - 0.016, base + 0.008, z), v(x + 0.016, base + 0.008, z), v(x, y, z), 0x5c7324)
    patch.add(
      v(x - 0.082, y + 0.036, z),
      v(x + 0.075, y + 0.063, z),
      v(x, y - 0.024, z + 0.051),
      choose([0xffb51a, 0xffda43, 0xffe590, 0xe14f20]),
    )
  }
}
