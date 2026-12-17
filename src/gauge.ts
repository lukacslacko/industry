// Symmetric loading gauge in metres. A rider and a moving flag may
// occupy either side, including the inside of a curve.
export const gauge = {
  step: 2.8,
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
// Leave space for the inboard sweep of the weight and the end throw of
// a wagon on the bend at I2, even at the fully straight setting.
export const leverOffset = stepSide(1.11, 0.35)
export const leverAlong = 1.05
