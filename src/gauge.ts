// Metres in the vehicle's own frame. +x is the riding step, regardless
// of direction of travel. The low shoulder clears the warehouse platform.
// Check these sections on the actual bogie chord, not the track tangent.
export const gauge = {
  platformHeight: 1.42,
  low: 1.75,
  body: 2.04,
  step: 2.8,
  roof: 4.85,
  collectorWidth: 1.3,
  wire: 5.78,
} as const

// Place the inside edge of a fitting beyond the corresponding shoulder.
// The second argument includes extra room for curvature where required.
export const stepSide = (halfWidth: number, margin = 0.1) => gauge.step + halfWidth + margin
export const plainSide = (halfWidth: number, margin = 0.1) => gauge.body + halfWidth + margin
export const betweenTracks = 3.1
export const leverOffset = stepSide(0.27, 0.53)
