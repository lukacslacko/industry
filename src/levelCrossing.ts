// One pair of road stop lines around the entire set of rails. The leading
// bumper decides whether a vehicle is committed. Its rear bumper decides
// when a train may enter. Coordinates increase along the road.
export type CrossingSpan = { first: number; last: number }
export const roadStop = 6.3
export const roadMargin = 4.8
export const entrance = (span: CrossingSpan, dir: number) =>
  dir > 0 ? span.first - roadStop : span.last + roadStop
export const onCrossing = (span: CrossingSpan, centre: number, length: number, dir: number) => {
  const front = centre + (dir * length) / 2
  const rear = centre - (dir * length) / 2
  return (
    (front - entrance(span, dir)) * dir > 1e-6 &&
    (dir > 0 ? rear <= span.last + roadMargin : rear >= span.first - roadMargin)
  )
}
// Only an approaching vehicle can stop. Never stop or snap one backwards
// inside the crossing, including when a hold starts between frames.
export function stopGap(span: CrossingSpan, centre: number, length: number, dir: number) {
  const gap = (entrance(span, dir) - centre) * dir - length / 2
  return gap < -1e-6 ? Infinity : Math.max(0, gap)
}
