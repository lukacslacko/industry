// Symmetric loading gauge in metres. A rider and a moving flag may
// occupy either side, including the inside of a curve.
export const gauge = {
  // Below the flag and elbows, allow for the riding step and both boots.
  low: 2.15,
  lowHeight: 1.28,
  step: 2.8,
  // Above the highest hand signal, allow for the driver leaning out.
  high: 2.3,
  highFrom: 3.1,
  roof: 4.85,
  collectorWidth: 1.3,
  wire: 5.78,
} as const

export const stepSide = (halfWidth: number, margin = 0.1) => gauge.step + halfWidth + margin
export const betweenTracks = stepSide(0.3)
export const mainX = 2 * betweenTracks
// From the industries out toward the station, tracks 4, 3, 2, 1.
// The two through roads straddle the passenger island.
export const outerX = 2 * mainX
export const platformX = outerX + 10.4
// Low stands sit by the blade tips, midway between two roads on 6 m
// centres. The slip curves bow towards the lantern, needing more room.
export const leverAlong = 1.05
export const leverOffset = 3
export const slipLeverOffset = 3.25
