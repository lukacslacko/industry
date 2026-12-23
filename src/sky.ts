import * as T from 'three'
import { noise } from './noise'
import { shadowBlendStart } from './shadows'

// A continuous cylindrical panorama. Sample nested ridges at increasing
// frequencies, with tones for sunlit meadows, wooded slopes and folds.
function horizon() {
  const w = 4096,
    h = 288
  const pixels = new Uint8Array(w * h * 4)
  const tint = new T.Color(),
    rooftops = new T.Color(0xe4b687)
  const bands = [
    [0x5384ab, 0x6799ba, 0x83aabe],
    [0x38698d, 0x527e94, 0x8ca49b],
    [0x274f59, 0x4d755c, 0xa2ae50],
  ].map((p) => p.map((c) => new T.Color(c)))
  for (let i = 0; i < w; i++) {
    const a = (2 * Math.PI * i) / w,
      x = Math.cos(a),
      y = Math.sin(a)
    for (let k = 0; k < 3; k++) {
      const detail = (s: number) => noise(11 * k + x * s, 5 * k + y * s) - 0.5
      const peak =
        0.075 -
        0.026 * k +
        detail(4 + k) * 0.039 +
        detail(13) * 0.017 +
        detail(32) * 0.009 +
        detail(78) * 0.004 +
        detail(204) * 0.002
      const [shadow, base, grass] = bands[k]
      const ridge = detail(26) + 0.5 * detail(43)
      for (let j = 0; j < h && (j / h) * 0.235 - 0.045 < peak; j++) {
        const d = (peak + 0.045 - (j / h) * 0.235) * 30
        const fold = noise(x * 27 + d * 0.72, y * 27 - d * 0.56 + 18 * k)
        const field =
          noise(x * 82 + d * 1.1, y * 82 + d * 2.7 + 7 * k) + 0.2 * noise(x * 234 + d * 6, y * 234 + d * 11)
        tint.copy(shadow).lerp(base, Math.min(1, fold * 0.85 + 0.36 + ridge * 0.38))
        if (d > 0.15 && field > 0.86) tint.lerp(grass, 0.39)
        if (k === 2 && d > 0.45) {
          const parcel = noise(Math.floor(x * 185 + d * 0.91), Math.floor(y * 185 + d * 21))
          if (parcel > 0.49) tint.lerp(grass, (parcel - 0.49) * 0.37)
          if (parcel > 0.59 && field > 0.7 && noise(x * 512 + d * 184, y * 512 + d * 42) > 0.79)
            tint.lerp(rooftops, 0.39)
        }
        tint.multiplyScalar(0.95 + 0.08 * noise(x * 192 + d * 15, y * 192 + d * 9))
        const p = 4 * (i + w * j)
        pixels[p] = 255 * tint.r
        pixels[p + 1] = 255 * tint.g
        pixels[p + 2] = 255 * tint.b
        pixels[p + 3] = 255
      }
    }
  }
  const map = new T.DataTexture(pixels, w, h)
  map.wrapS = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipMapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}
function clouds() {
  const n = 256,
    pixels = new Uint8Array(n * n)
  // Tileable value noise. Let the sky shader combine octaves, so the
  // silhouettes stay sharp without a large texture or extra meshes.
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const u = i / n,
        v = j / n
      const a = 12 * u,
        b = 12 * v
      const x = (1 - u) * noise(a, b) + u * noise(a - 12, b)
      const y = (1 - u) * noise(a, b - 12) + u * noise(a - 12, b - 12)
      pixels[i + n * j] = 255 * ((1 - v) * x + v * y)
    }
  const map = new T.DataTexture(pixels, n, n, T.RedFormat)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}
let cover: T.DataTexture | undefined
let painting: T.DataTexture | undefined
const sunlight = new T.Vector3(-78, 64, -31).normalize()
const across = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), sunlight).normalize()
const vertical = new T.Vector3().crossVectors(sunlight, across)

// Restrict the depth passes to shadows the camera can actually see. An
// off-screen tree can still shade the view, so test the whole sweep from
// its bounding sphere down the sun ray to below the river bed.
function shadowBounds(scene: T.Scene, lights: T.DirectionalLight[]) {
  const view = new T.Frustum()
  const matrix = new T.Matrix4()
  const offset = new T.Vector3()
  scene.onBeforeRender = (_, __, camera) => {
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
  }
  lights.forEach(({ shadow }, i) => {
    const inner = lights[i - 1]
    const frustum = shadow.getFrustum()
    if (inner) {
      const visible = frustum.intersectsObject.bind(frustum)
      frustum.intersectsObject = (object) => !object.userData.detailShadow && visible(object)
    }
    const intersects = frustum.intersectsSphere.bind(frustum)
    frustum.intersectsSphere = (sphere) => {
      if (!intersects(sphere)) return false
      const { center, radius } = sphere
      const texel = (2 * shadow.camera.right) / shadow.mapSize.width
      const margin = radius + 3 * texel
      const reach = Math.max(0, (center.y + margin + 4) / sunlight.y)
      if (inner) {
        // Skip the centre of a wider map. Nothing samples it inside the
        // preceding map's blend band, even along the cast shadow.
        const camera = inner.shadow.camera
        const width = shadowBlendStart * camera.right - margin
        const depth = shadowBlendStart * (camera.far - camera.near) * 0.5 - margin
        offset.subVectors(center, inner.target.position)
        const z = offset.dot(sunlight) + camera.near * 0.5
        if (
          Math.abs(offset.dot(across)) < width &&
          Math.abs(offset.dot(vertical)) < width &&
          z < depth &&
          z - reach > -depth
        ) return false
      }
      for (const plane of view.planes) {
        const d = plane.distanceToPoint(center) + margin
        if (d < 0 && d < reach * plane.normal.dot(sunlight)) return false
      }
      return true
    }
  })
}

// Keep the shadow samples fixed on the subject. A train camera translates
// continuously with the vehicle. On foot and in the editor, align the
// projection to whole shadow texels in the light's own image plane.
export function focusSun(sun: T.DirectionalLight, x: number, z: number, r: number, elevation: number, riding: boolean) {
  const shadow = sun.shadow
  const texel = (2 * r) / shadow.mapSize.width
  const distance = 105 + r
  if (shadow.camera.right !== r) {
    Object.assign(shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 3, far: distance * 2 })
    shadow.camera.updateProjectionMatrix()
    shadow.normalBias = Math.min(0.3, 0.55 * texel)
    shadow.bias = -Math.min(0.25, 0.38 * texel) / (shadow.camera.far - shadow.camera.near)
  }
  const centre = sun.target.position.set(x, elevation, z)
  if (!riding) {
    for (const axis of [across, vertical]) {
      const offset = centre.dot(axis)
      centre.addScaledVector(axis, Math.round(offset / texel) * texel - offset)
    }
  }
  sun.position.copy(centre).addScaledVector(sunlight, distance)
}

export function daylight(scene: T.Scene, renderer: T.WebGLRenderer, district = false) {
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { map: { value: (painting ??= horizon()) }, cover: { value: (cover ??= clouds()) } },
      vertexShader: `varying vec3 p;
      void main(){
        p = position;
        gl_Position = (projectionMatrix * vec4(mat3(viewMatrix)*p,1.0)).xyww;
      }`,
      fragmentShader: `varying vec3 p;
      uniform sampler2D map;
      uniform sampler2D cover;
      float cloudAt(vec2 uv) {
        return texture2D(cover,uv).r*.52+
          texture2D(cover,uv*2.35+.3).r*.28+
          texture2D(cover,uv*5.31+.72).r*.14+
          texture2D(cover,uv*10.41+.6).r*.06;
      }
      void main(){
        vec3 dir = normalize(p);
        float angle = atan(dir.z,dir.x)/6.28318530718;
        float elevation = dir.y;
        vec3 sky = mix(vec3(.62,.85,.98),vec3(.09,.417,.91),smoothstep(.0,.43,elevation));
        sky = mix(sky,vec3(.027,.18,.62),smoothstep(.42,1.,elevation));
        vec2 uv=dir.xz/max(.055,dir.y)*vec2(.082,.069);
        float cloud=cloudAt(uv);
        float shade=cloudAt(uv-vec2(.003,.005));
        vec3 white=mix(vec3(.74,.82,.95),vec3(1.,.98,.96),smoothstep(-.05,.08,cloud-shade));
        sky=mix(sky,white,smoothstep(.57,.71,cloud)*smoothstep(.075,.25,elevation)*.92);
        // The entire distant range drops as the eye rises. Keeping its
        // angular height fixed avoids stretching the foot of the hills.
        float slope = elevation + max(0.,cameraPosition.y-6.)/2400.;
        vec4 mountains = texture2D(map,vec2(angle,(slope+.045)/.235));
        vec3 haze = vec3(.208,.375,.441);
        float treeline = .012 + .102 * smoothstep(28.,175.,cameraPosition.y);
        sky = mix(sky,mix(haze,mountains.rgb,smoothstep(-.045,treeline,slope)),mountains.a);
        float halo=max(0.,dot(dir,normalize(vec3(-.78,.64,-.31))));
        gl_FragColor=vec4(sky+vec3(.85,.72,.47)*pow(halo,12.),1.);
        #include <colorspace_fragment>
      }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = -5
  scene.add(sky)
  const fog = district ? new T.FogExp2(0x7fa5b1, 0.00152) : new T.Fog(0x7fa5b1, 30, 410)
  scene.fog = fog
  scene.add(new T.HemisphereLight(0xcfe3ff, 0xffd0ae, 1.42))
  // Only the first light illuminates the scene. The other two supply
  // progressively wider depth maps for the same sun (see shadows.ts).
  const [sun, yard, landscape] = [2048, 1536, district ? 2048 : 1024].map((size, i) => {
    const light = new T.DirectionalLight(0xffe6bd, i === 0 ? 4.31 : 0)
    light.castShadow = true
    light.shadow.mapSize.set(size, size)
    scene.add(light, light.target)
    return light
  })
  shadowBounds(scene, [sun, yard, landscape])
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  return (x: number, z: number, radius = 48, elevation = 0, riding = !district) => {
    if (fog instanceof T.Fog) fog.near = Math.max(30, Math.min(140, radius * 0.66 - 20))
    const near = Math.max(48, Math.min(150, radius))
    focusSun(sun, x, z, near, elevation, riding)
    focusSun(yard, x, z, district ? 128 + 2 * near : 96 + near, elevation, riding)
    focusSun(landscape, x, z, district ? 1280 : 480, elevation, false)
  }
}
