type Point = { x: number; z: number }
type Pose = Point & { yaw: number }

export function beside(p: Pose, x: number, z: number) {
  const c = Math.cos(p.yaw),
    s = Math.sin(p.yaw)
  return { x: p.x + x * c + z * s, z: p.z + z * c - x * s }
}
// Keep the driver's eye and the sight test in the same local frame as
// the leaning cab figure. A stopped driver can watch either side.
export const windowX = 1.78,
  windowZ = 3.37
export const deskEye = { y: 3.49, z: 3.087 }

// Intersect the finite eye-to-flag segment with each oriented body. Keeping
// the height interval lets the driver see over a low deck or an empty flat.
export function cabSight(loco: Pose, side: number, flag: Point, onFoot: boolean) {
  const eye = beside(loco, side * windowX, windowZ)
  const dx = flag.x - eye.x,
    dz = flag.z - eye.z
  const intersects = (p: Pose, halfWidth: number, halfLength: number, height: number) => {
    const c = Math.cos(p.yaw),
      s = Math.sin(p.yaw)
    const x = eye.x - p.x,
      z = eye.z - p.z
    let enter = 0,
      leave = 1
    function clip(a: number, d: number, extent: number) {
      if (Math.abs(d) < 1e-8) return Math.abs(a) <= extent
      const t = (-extent - a) / d,
        u = (extent - a) / d
      enter = Math.max(enter, Math.min(t, u))
      leave = Math.min(leave, Math.max(t, u))
      return enter <= leave
    }
    return (
      clip(x * c - z * s, dx * c - dz * s, halfWidth) &&
      clip(x * s + z * c, dx * s + dz * c, halfLength) &&
      3.1 + ((onFoot ? 1.53 : 2.22) - 3.1) * leave <= height
    )
  }
  const cab =
    intersects({ ...beside(loco, 0, 3.14), yaw: loco.yaw }, 1.44, 1.48, 4.2) ||
    intersects({ ...beside(loco, 0, -1.55), yaw: loco.yaw }, 0.84, 3.3, 2.55)
  const blocked = cab ? 'Cab blocks view' : Math.hypot(dx, dz) > 110 ? 'Too far from cab' : ''
  return { intersects, blocked, eye }
}

// Face the middle of the cab so the body turns gradually even when
// the leaning driver passes just a few centimetres from the flag.
export function groundGesture(flag: Point, engine: Point, side: number, heading: number) {
  const cab = beside({ ...engine, yaw: heading }, 0, windowZ)
  const yaw = Math.atan2(flag.x - cab.x, flag.z - cab.z)
  return { yaw, side: Math.cos(yaw - heading) > 0 ? side : -side }
}
