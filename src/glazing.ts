import * as T from 'three'
import { surfaceMaterials } from './kit'

// Keep street windows opaque and instanced. A slanted pane catches more
// sky than an upright one, with a brighter reflection at grazing angles.
export const pane = new T.BoxGeometry()
const glazing = new T.MeshLambertMaterial()
glazing.onBeforeCompile = (shader) => {
  const varying = 'varying float paneHeight;\n'
  shader.vertexShader =
    varying +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n paneHeight = position.y + .5;',
    )
  shader.fragmentShader =
    varying +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `vec3 eye = normalize(vViewPosition);
    vec3 reflected = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
    float rim = pow(1. - clamp(dot(eye, normal), 0., 1.), 3.);
    float sky = smoothstep(-.5, .47, reflected.y + paneHeight * .42);
    vec3 sheen = mix(vec3(.015,.023,.028), vec3(.145,.26,.38), sky);
    outgoingLight *= .54 + .46 * paneHeight;
    outgoingLight += sheen * (.2 + .75 * rim + .22 * paneHeight);
    #include <opaque_fragment>`,
    )
}
surfaceMaterials.set(pane, glazing)
