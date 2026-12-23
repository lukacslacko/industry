import * as T from 'three'

// Also used by the caster bounds in sky.ts.
export const shadowBlendStart = 0.72

// Each map is centred on the same subject. Use the actual light-space
// edges, so a change of viewing direction can't uncover a gap. Orthographic
// projections have w = 1. Blend *visibility* before lighting the surface.
const directional = '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'
const lights = T.ShaderChunk.lights_fragment_begin.replace(
  directional,
  `#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHTS == 3 && NUM_DIR_LIGHT_SHADOWS == 3 && defined( RE_Direct )
  getDirectionalLightInfo( directionalLights[0], directLight );
  if (directLight.visible && receiveShadow) {
    vec3 closeEdge = abs(vDirectionalShadowCoord[0].xyz * 2. - 1.);
    vec3 middleEdge = abs(vDirectionalShadowCoord[1].xyz * 2. - 1.);
    float nearFade = smoothstep(${shadowBlendStart}, .975, max(max(closeEdge.x, closeEdge.y), closeEdge.z));
    float middleFade = smoothstep(${shadowBlendStart}, .975, max(max(middleEdge.x, middleEdge.y), middleEdge.z));
    float visibility = 0.;
    if (nearFade < 1.) {
      DirectionalLightShadow s = directionalLightShadows[0];
      visibility += (1. - nearFade) * getShadow(directionalShadowMap[0], s.shadowMapSize,
        s.shadowIntensity, s.shadowBias, s.shadowRadius, vDirectionalShadowCoord[0]);
    }
    if (nearFade > 0. && middleFade < 1.) {
      visibility += nearFade * (1. - middleFade) * wideShadow(directionalShadowMap[1],
        directionalLightShadows[1], vDirectionalShadowCoord[1].xyz);
    }
    if (middleFade > 0.) {
      visibility += nearFade * middleFade * wideShadow(directionalShadowMap[2],
        directionalLightShadows[2], vDirectionalShadowCoord[2].xyz);
    }
    directLight.color *= visibility;
  }
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`,
)

// Four bilinear depth comparisons keep a wagon's silhouette intact even
// when it only covers a few texels. Keep Three's full soft filter nearby.
const filter = `#include <shadowmap_pars_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
float wideShadow(sampler2D depths, DirectionalLightShadow s, vec3 coord) {
  if (any(lessThan(coord, vec3(0.))) || any(greaterThan(coord, vec3(1.)))) return 1.;
  vec2 stepUV = 1. / s.shadowMapSize;
  vec2 f = fract(coord.xy * s.shadowMapSize - .5);
  vec2 uv = coord.xy - f * stepUV;
  float z = coord.z + s.shadowBias;
  return mix(
    mix(texture2DCompare(depths, uv, z), texture2DCompare(depths, uv + vec2(stepUV.x, 0.), z), f.x),
    mix(texture2DCompare(depths, uv + vec2(0., stepUV.y), z), texture2DCompare(depths, uv + stepUV, z), f.x),
    f.y);
}
#endif`

const receivers = new WeakSet<T.Material>()

// Install once per shared material, leaving the global Three shader chunks
// and other scenes alone. Preserve the crop, glazing and terrain shaders.
export function receiveSun(mesh: T.Mesh, cast: boolean | 'detail' = mesh.castShadow) {
  mesh.castShadow = !!cast
  if (cast === 'detail') mesh.userData.detailShadow = true
  mesh.receiveShadow = true
  for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
    if (receivers.has(material) || material instanceof T.MeshBasicMaterial) continue
    receivers.add(material)
    const compile = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + '/sun'
    material.onBeforeCompile = function (shader, renderer) {
      compile.call(this, shader, renderer)
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <shadowmap_pars_fragment>', filter)
        .replace('#include <lights_fragment_begin>', lights)
    }
  }
}
