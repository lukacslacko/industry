import * as T from 'three'

export function makeWaypoint(scene: T.Scene, camera: T.Camera) {
  const marker = new T.Group()
  const arrow = new T.Group()
  const shape = new T.Shape(
    [
      [-0.124, 0.985],
      [0.124, 0.985],
      [0.124, 0.462],
      [0.365, 0.462],
      [0, 0],
      [-0.365, 0.462],
      [-0.124, 0.462],
    ].map(([x, y]) => new T.Vector2(x, y)),
  )
  const arrowBody = new T.ExtrudeGeometry(shape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 1,
  })
  const ink = new T.MeshBasicMaterial({ color: 0x132b32 })
  const gold = new T.MeshBasicMaterial({ color: 0xffca31 })
  const edge = new T.Mesh(arrowBody, ink)
  edge.scale.set(1.23, 1.11, 0.85)
  edge.position.y = -0.048
  arrow.add(edge, new T.Mesh(arrowBody, [gold, ink]))
  const ring = new T.Mesh(new T.RingGeometry(0.349, 0.392, 32), gold)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.028
  marker.add(arrow, ring)
  scene.add(marker)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  return function waypoint(at?: T.Vector3, height = 0) {
    marker.visible = !!at
    if (!at) return
    marker.position.set(at.x, 0, at.z)
    arrow.position.y = height + 0.474 + (reduced.matches ? 0 : 0.119 * Math.sin(performance.now() * 0.004))
    arrow.rotation.y = Math.atan2(camera.position.x - at.x, camera.position.z - at.z)
  }
}
