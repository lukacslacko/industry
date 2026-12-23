// Local coordinates shared by the footboards, the rider and the camera.
// Positive Z is the cab end of the diesel, positive X the I2 lever side.
import { ENGINE, ELECTRIC, WAGON } from './track'

export type Vehicle = 'engine' | 'wagon' | 'tank' | 'electric'
export type Sign = -1 | 1
export type Corner = { vehicle: Vehicle; side: Sign; end: Sign }
export const signs = [-1, 1] as const
export const stepSpeed = 3 // km/h, game limit for the flagman's corner steps
export const canStep = (v: number) => Math.abs(v) * 3.6 <= stepSpeed
export const stepWarning = 'Slow to ' + stepSpeed + ' km/h or less to use the step.'
export const lengthOf = (vehicle: Vehicle) =>
  vehicle === 'engine' ? ENGINE : vehicle === 'electric' ? ELECTRIC : WAGON
export const stepAlong = (length: number) => length / 2 - 0.995
// The socket on a passenger set is inboard of the tail lights.
export const tailSocket = (half: number, end: number) => ({
  x: end * (half === 8.8 ? 0.39 : 1.17),
  z: end * (half - (half === 8.8 ? 0.036 : 0.19)),
})
export const wagonBrakeZ = -4.69,
  dieselBrakeZ = 2.3
export const stepX = 1.862,
  stepY = 0.573,
  footX = 2.39,
  grabX = 1.609,
  grabZ = 0.302
export const sameCorner = (a: Corner, b: Corner) => a.vehicle === b.vehicle && a.side === b.side && a.end === b.end
