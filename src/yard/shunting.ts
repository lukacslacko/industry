import { powered, size, type Side } from './layout'
import { findDistance } from './network'
import { lineOccupant, locksOn, occupied, signalName, signalStandOff, type Aspect } from './signalling'
import type { Indication, Shift } from './shift'

// One stopped train, one route and one buffer face.
export type ShuntPermission = {
  engine: string
  dir: Side
  target: string
  signals: { id: string; kind: Indication['kind']; dir?: Side; extent: number; locks: Aspect['locks'] }[]
  points: string[]
  roads: string[]
  gates: string[]
  used?: boolean
}

// A local shunt reserves only its end for manoeuvring, but excludes main
// departures over the entire line, even before the first buffer enters.
export type LineShunt = {
  engine: string
  signal: string
  line: string
  dir: Side
  points: string[]
  entered?: true
}

function lineRoute(g: Shift, points: string[]): LineShunt | string {
  const { s, map, net } = g
  if (g.lineShunt)
    return 'Return behind ' + signalName(g.lineShunt.signal, 'Exit') + ' or cancel the unused shunt.'
  if (s.block) return 'No red entry or shunting signal ahead.'
  const exit = g.nextSignal(s.dir, false, points)
  if (!exit?.line) {
    const path = net.trace(g.unit(g.head.car),s.dir,points)
    const held = path.axleStop && g.routeLock(path.stop)
    if (held) return path.stop + ' locked by ' + held + '.'
    return 'Set a route to a connected exit or to wagons behind a red signal.'
  }
  const { line, signal, distance } = exit
  const owner = g.passengers.owner('lines',line.id)
  if (owner) return line.id + ' reserved for ' + owner + '.'
  const name = signalName(signal.id, 'Exit')
  const reserved = s.lineShunts?.find((p) => p.signal === signal.id || (line.shunting && p.line === line.id))
  if (reserved) return name + ' reserved for ' + reserved.engine + '.'
  // The only stock allowed on the line belongs to a shunt confined to
  // the other end. Never ignore unaccounted-for wagons or a normal train.
  const other = s.lineShunts?.find((p) => p.line === line.id && p.entered)
  const opposite = other && g.cut(other.engine)
  const busy = lineOccupant(
    map,
    line,
    s.stock.filter((u) => !opposite?.includes(u.id)),
    net,
    points,
  )
  if (busy) return line.id + ' occupied by ' + busy.id + '.'
  const { lead, stop, distance: room, contact } = g.limit(s.dir, [], points)
  if (room + signalStandOff + 1e-6 < distance || contact) return stop + ' · No clear path to ' + name + '.'
  const route = net.trace(lead, s.dir, points)
  const extent = distance + size(lead) / 2
  if (g.engine.kind === 'electric') {
    const path = net.trace(g.engine, s.dir, points)
    const off = net.wireEnd(path)
    const link = path.spans.find((a) => a.rail === line.id)
    if (off && link && off.offset <= link.offset + 1e-6) return 'Wire ends · ' + off.label
  }
  const locks = locksOn(net, route, extent)
  const conflict = s.locks.find((l) => l.engine !== s.activeEngine && locks.some((k) => k.id === l.id))
  if (conflict) return conflict.id + ' reserved for ' + conflict.engine
  return {
    engine: s.activeEngine,
    signal: signal.id,
    line: line.id,
    dir: s.dir,
    points: locks.map((l) => l.id),
  }
}

export function shuntRoute(g: Shift, changes: string[] = []): ShuntPermission | LineShunt | string {
  const { s, net, map } = g
  if (s.shunt) return 'Shunt to ' + s.shunt.target + ' already permitted.'
  if (s.crew.driver) return 'Board the cab to request a shunt.'
  if (g.free) return g.free
  if (s.authority) return 'Cancel departure before requesting a shunt.'
  if (g.lineShunt && !g.lineShunt.entered)
    return signalName(g.lineShunt.signal, 'Exit') + (g.fullLineShunt ? ' · Line shunt already permitted.' : ' · Shunt to TH already permitted.')
  for (const id of changes) {
    const issue = g.pointIssue(id)
    if (issue) return issue
  }
  const points = s.points
    .filter((id) => !changes.includes(id))
    .concat(changes.filter((id) => !s.points.includes(id)))
  const readings = g.indications(s.dir, points)
  const red = readings.find((a) => !a.clear)
  if (!red) return lineRoute(g, points)
  if (!red.occupiedBy) return signalName(red.id, red.kind) + ' · ' + red.reason

  // Remove only the signal check. The ordinary driving limit still sees
  // points, the line boundary, traffic, gates, wire and fouling vehicles.
  const { lead, contact, distance, stop } = g.limit(s.dir, [], points)
  if (!contact) return stop + ' · No clear path to the wagons.'
  if (distance <= red.distance || distance > red.distance + red.extent)
    return 'No wagons to approach in the protected section.'
  const target = g.unit(contact)
  if (g.engine.kind === 'passenger' || g.cut(contact).some((id) => powered(g.unit(id))))
    return 'Request a shunt to uncoupled wagons. Keep powered trains separate.'
  if (!net.parked(target)) return contact + ' must be clear of the points.'
  const route = net.trace(lead, s.dir, points)
  const end = distance + size(lead) / 2
  const foul = occupied(net, route, end, {
    stock: s.stock,
    train: [...g.train, contact],
    points,
    openGates: s.openGates,
    protectedRoads: g.protectedRoads,
  })
  if (foul) return foul + ' fouls the route.'
  const entry = readings.find((a) => !a.head && a.distance < distance)
  if (entry && (!s.block || distance - entry.distance < entry.required))
    return 'Too little room to clear the line.'
  const locks = locksOn(net, route, end)
  const conflict = s.locks.find((l) => l.engine !== s.activeEngine && locks.some((k) => k.id === l.id))
  if (conflict) return conflict.id + ' reserved for ' + conflict.engine

  // An entry and an automatic low head may protect the same cut. Give
  // both the restricted aspect, never a signal beyond those buffers.
  const signals: ShuntPermission['signals'] = []
  for (const a of readings) {
    if (a.distance >= distance) break
    if (a.clear) continue
    const extent = distance - a.distance
    if (!a.occupiedBy || extent > a.extent) return signalName(a.id, a.kind) + ' · ' + a.reason
    const along = a.distance + size(lead) / 2
    signals.push({
      id: a.id,
      kind: a.kind,
      dir: a.head?.dir,
      extent,
      locks: locks.filter((k) => k.until > along).map((k) => ({ id: k.id, until: k.until - along })),
    })
  }
  return {
    engine: s.activeEngine,
    dir: s.dir,
    target: contact,
    signals,
    points: locks.map((l) => l.id),
    roads: net.crossings.filter((r) => findDistance(route, r) - 4.7 < end).map((r) => r.id),
    gates: (map.gates ?? []).filter((p) => findDistance(route, p) - 1 < end).map((p) => p.id),
  }
}

export function applyShunt(g: Shift, readings: Indication[], permission: ShuntPermission) {
  const { s } = g
  if (permission.engine !== s.activeEngine || permission.dir !== s.dir) return readings
  const { contact, distance } = g.limit(s.dir, [])
  if (contact !== permission.target) return readings
  const target = g.unit(contact)
  return readings
    .filter((r) => r.distance < distance)
    .map((r) => {
      const h = permission.signals.find((a) => a.id === r.id && a.kind === r.kind && a.dir === r.head?.dir)
      if (!h || !r.occupiedBy || Math.abs(h.extent - (distance - r.distance)) > 1e-4) return r
      return {
        ...r,
        callOn: contact,
        track: target.rail,
        locks: h.locks,
        extent: h.extent,
        end: contact,
        reason: 'Shunt to ' + contact,
      }
    })
}
