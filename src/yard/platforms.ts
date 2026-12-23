import { markedSleepers, paintCentre, platformMarks, stopOffset, type StopMark } from '../platformMarks'
import { beside } from '../sight'
import { clamp } from '../track'
import { boundary, get, trackDirection, world, type Side } from './layout'
import { follow, type Network } from './network'
import type { CrossingPoint } from './crossings'

// Paint belongs to the track, including in an empty preview. Follow fixed
// continuations beyond a short platform track, always taking the straight
// road through points. A lever throw must never move a stopping mark.
export function platformStops(net: Network) {
  const beds = new Map<string, StopMark[]>()
  const buffers = new Map<string, number>()
  const decks = new Map<CrossingPoint, StopMark[]>()
  for (const site of net.map.sites) {
    if (site.kind !== 'platform') continue
    const track = get(net.rails, site.rail)
    for (const mark of platformMarks(site.x)) {
      const dir = mark.side < 0 ? 1 : -1
      let rail = site.rail
      if ((boundary(track, dir) - mark.at) * dir < 0.35) {
        const path = net.trace({ rail, x: site.x }, dir, [], true)
        const p = follow(path, stopOffset())
        const forward = trackDirection(p, dir)
        // The buffer footing covers the last part of the track.
        if (path.distance < stopOffset() + 0.35) {
          buffers.set(p.rail + ':' + forward, path.distance)
          continue
        }
        // On a bend the outer end of a sleeper can be several centimetres
        // ahead of its centre. Project that end onto the cab's forward axis.
        const cab = world(net.map, site)
        const end = beside(world(net.map, p), -dir * paintCentre, 0)
        const along = (end.x - cab.x) * Math.sin(cab.yaw) + (end.z - cab.z) * Math.cos(cab.yaw)
        rail = p.rail
        mark.side = -forward
        mark.at = p.x + forward * (stopOffset() - dir * along)
      }
      const deck = net.crossings.find((c) => c.rail === rail && Math.abs(c.x - mark.at) < 3.85)
      if (deck) {
        const at = mark.at + mark.side * (stopOffset() - stopOffset(-0.002))
        mark.at = clamp(at, deck.x - 3.72, deck.x + 3.72)
        decks.set(deck, [...(decks.get(deck) ?? []), mark])
      } else beds.set(rail, [...(beds.get(rail) ?? []), mark])
    }
  }
  const track = (id: string, a: number, b: number) => markedSleepers(a, b, beds.get(id) ?? [])
  // The turnout owns the timbers between its toe and the next plain
  // section. Transform the position and the painted end into its frame.
  function turnout(n: Network['nodes'][number], flip: number) {
    const marks: StopMark[] = []
    if (!n.stub)
      for (const p of beds.get(n.rail.id) ?? []) marks.push({ at: (p.at - n.x) * n.dir, side: p.side * flip })
    for (const p of beds.get(n.id) ?? [])
      marks.push({ at: n.along === 1 ? p.at : n.length - p.at, side: p.side * n.dir * n.along * flip })
    return marks
  }
  return {
    track,
    turnout,
    deck: (c: CrossingPoint) => decks.get(c) ?? [],
    buffer: (id: string, dir: Side) => buffers.get(id + ':' + dir),
  }
}
export type PlatformStops = ReturnType<typeof platformStops>
