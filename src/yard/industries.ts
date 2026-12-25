import type { Layout, Site, Unit, Vehicle, Work } from './layout'

export const sites = {
  grain: 'Grain elevator',
  mill: 'Flour mill',
  oil: 'Oil depot',
  food: 'Food factory',
  logging: 'Logging camp',
  sawmill: 'Sawmill',
  furniture: 'Furniture factory',
  mine: 'Iron mine',
  foundry: 'Foundry',
  port: 'Oil port',
  chemical: 'Chemical plant',
  cable: 'Cable factory',
  warehouse: 'Warehouse',
  timber: 'Timber crane',
  platform: 'Platform',
}
export type Facility = keyof typeof sites
export const cargoNames = {
  grain: 'Grain', flour: 'Flour', oil: 'Vegetable oil', logs: 'Logs', boards: 'Sawn timber',
  ore: 'Iron ore', iron: 'Iron sheets', crude: 'Crude oil', plastic: 'Plastic granulate',
  cable: 'Cable reels', goods: 'Goods',
}
export type Cargo = keyof typeof cargoNames
export const wagonFor: Record<Cargo, Vehicle> = {
  grain: 'hopper', flour: 'box', oil: 'tank', logs: 'flat', boards: 'flat', ore: 'hopper',
  iron: 'flat', crude: 'tank', plastic: 'hopper', cable: 'flat', goods: 'box',
}
export const commonLoads: Partial<Record<Vehicle, Cargo>> = {
  flat: 'logs', hopper: 'grain', tank: 'oil', box: 'goods',
}
export const cargoOf = (c: Unit) => c.loaded ? c.cargo ?? commonLoads[c.kind] : undefined
export function cargoLabel(c: Unit) {
  const cargo = cargoOf(c)
  return cargo ? cargoNames[cargo] : c.loaded ? 'Loaded' : 'Empty'
}

// One complete set makes one wagonload. Cable deliveries are maintenance
// orders, independent of production, so a works can start without its own output.
type Recipe = { needs: Cargo[]; output?: Cargo; reels?: true; returns?: Cargo[]; source?: true }
export const recipes: Record<Facility, Recipe> = {
  grain: { needs: [], output: 'grain', source: true },
  mill: { needs: ['grain'], output: 'flour', reels: true },
  oil: { needs: [], output: 'oil', returns: ['oil'], source: true },
  food: { needs: ['flour', 'oil'], reels: true },
  logging: { needs: [], output: 'logs', source: true },
  sawmill: { needs: ['logs'], output: 'boards', reels: true },
  furniture: { needs: ['boards'], reels: true },
  mine: { needs: [], output: 'ore', source: true, reels: true },
  foundry: { needs: ['ore'], output: 'iron', reels: true },
  port: { needs: [], output: 'crude', source: true },
  chemical: { needs: ['crude'], output: 'plastic', reels: true },
  cable: { needs: ['plastic', 'iron'], output: 'cable' },
  warehouse: { needs: [], output: 'goods', returns: ['goods'] },
  timber: { needs: [], output: 'boards', returns: ['logs', 'boards'] },
  platform: { needs: [] },
}
type Dock = Pick<Site, 'kind' | 'berth'>
export function deliveries(s: Dock): Cargo[] {
  const r = recipes[s.kind]
  const goods: Cargo[] = [...r.needs, ...(r.returns ?? [])]
  if (r.reels) goods.push('cable')
  return s.berth ? goods.filter(c => c === s.berth) : goods
}
export function outputOf(s: Dock, kind?: Vehicle) {
  const c = recipes[s.kind].output
  if (c && (!s.berth || s.berth === c) && (!kind || wagonFor[c] === kind)) return c
}
export function berths(kind: Facility) {
  const out = recipes[kind].output
  return [...new Set([...deliveries({ kind }), ...(out ? [out] : [])])]
}
export function dockLabel(kind: Facility, cargo: Cargo) {
  const send = recipes[kind].output === cargo
  return (send ? deliveries({ kind }).includes(cargo) ? 'Transfer ' : 'Load ' : 'Receive ') + cargoNames[cargo].toLowerCase()
}
export function processLabel(kind: Facility) {
  const r = recipes[kind]
  const needs = r.needs.map(c => cargoNames[c]).join(' + ')
  const out = r.output && cargoNames[r.output]
  return (needs && out ? needs + ' → ' + out : needs ? 'Receive ' + needs : out ? dockLabel(kind, r.output!) : '') +
    (r.reels ? ' · Also takes cable reels' : '')
}
export function actions(s: Dock, kind?: Vehicle): Work['action'][] {
  if (s.kind === 'platform') return !kind || kind === 'passenger' ? ['stop'] : []
  const ops: Work['action'][] = []
  if (outputOf(s, kind)) ops.push('load')
  if (deliveries(s).some(c => !kind || wagonFor[c] === kind)) ops.push('unload')
  return ops
}
export const serves = (s: Dock, kind: Vehicle) => actions(s, kind).length > 0

export type Store = Partial<Record<Cargo, number>> & {
  nextSupply?: number
  nextReels?: number
  batches?: number
}
export type Stores = Record<string, Store>
const supplyInterval = 60, maxSupply = 4, reelsInterval = 600

// Existing independent cable factories used their own ID as a save key.
// Separate receiving and shipping berths share by station, industry and works name.
export function worksKey(map: Layout, s: Site) {
  if (s.kind === 'cable' && !s.plant && !s.berth) return s.id
  const st = map.tracks.find(t => t.id === s.rail)?.station ?? ''
  return '@' + st + '/' + s.kind + '/' + (s.plant ?? '')
}

export class Production {
  private keys = new Map<string, string>()
  constructor(map: Layout, private state: { inventory: Stores; elapsed: number }) {
    for (const site of map.sites) this.keys.set(site.id, worksKey(map, site))
  }
  key(id: string) { return this.keys.get(id) ?? id }
  private read(s: Site) {
    const store = this.state.inventory[this.key(s.id)] ?? {}
    const { source, output, needs } = recipes[s.kind]
    const now = this.state.elapsed
    let ready = 0, next = now + supplyInterval
    if (source && output) {
      const extra = store.nextSupply === undefined || store.nextSupply > now ? 0 :
        1 + Math.floor((now - store.nextSupply) / supplyInterval)
      ready = Math.min(maxSupply, (store[output] ?? maxSupply) + extra)
      if (ready < maxSupply) next = store.nextSupply! + extra * supplyInterval
    } else if (needs.length && output) ready = Math.min(...needs.map(c => store[c] ?? 0))
    return { store, now, ready, next, reelsWait: Math.max(0, Math.ceil((store.nextReels ?? 0) - now)) }
  }
  inputs(id: string) {
    const b = this.state.inventory[this.key(id)]
    return { plastic: b?.plastic ?? 0, iron: b?.iron ?? 0 }
  }
  status(s: Site) {
    const { store, ready, now, reelsWait } = this.read(s)
    const r = recipes[s.kind]
    const text = r.needs.map(c => cargoNames[c] + ' ' + (store[c] ?? 0))
    if (r.output && (r.needs.length || r.source))
      text.push(cargoNames[r.output] + ' ready ' + ready +
        (r.source && !ready ? ' (+1 in ' + Math.ceil(store.nextSupply! - now) + ' s)' : ''))
    if (!r.output && r.needs.length) text.push('Batches used ' + (store.batches ?? 0))
    if (r.reels) text.push(reelsWait ? 'Reels in ' + reelsWait + ' s' : 'Reels wanted')
    return text.join(' · ')
  }
  reason(s: Site, c: Unit, firstHatch?: string) {
    const { store, ready, now, reelsWait } = this.read(s)
    const r = recipes[s.kind]
    if (c.loaded) {
      const cargo = cargoOf(c)
      if (!cargo || !deliveries(s).includes(cargo)) {
        const accepted = deliveries(s).map(k => cargoNames[k].toLowerCase())
        return accepted.length ? 'Deliver ' + accepted.join(' or ') + '.' : 'Loading only · Bring an empty wagon.'
      }
      return cargo === 'cable' && reelsWait ? 'Next cable delivery in ' + reelsWait + ' s.' : ''
    }
    const output = outputOf(s, c.kind)
    if (!output) return s.kind === 'cable' ? 'Use a flatbed for cable reels.' : 'Unloading only · Bring a loaded wagon.'
    if (firstHatch) return this.key(s.id) === this.key(firstHatch) ? '' : 'Finish loading at ' + firstHatch + '.'
    if (r.source && !ready) return 'Next load in ' + Math.ceil(store.nextSupply! - now) + ' s.'
    const missing = r.needs.filter(k => !store[k])
    return missing.length ? 'Needs ' + missing.map(k => cargoNames[k].toLowerCase()).join(' and ') + '.' : ''
  }
  // Debit a whole wagon at the first hatch. A partly loaded wagon must
  // finish at the same works, even after saving or turning on a loop.
  transfer(s: Site, c: Unit) {
    const { store, ready, now, next } = this.read(s)
    this.state.inventory[this.key(s.id)] = store
    const { needs, output, source } = recipes[s.kind]
    const consume = () => { for (const k of needs) store[k]!-- }
    if (!c.loaded && output) {
      if (source) {
        store[output] = ready - 1
        store.nextSupply = next
      } else consume()
    } else {
      const cargo = cargoOf(c)
      if (cargo === 'cable') store.nextReels = now + reelsInterval
      else if (cargo && needs.includes(cargo)) {
        store[cargo] = (store[cargo] ?? 0) + 1
        if (!output && needs.every(k => store[k])) {
          consume()
          store.batches = 1 + (store.batches ?? 0)
        }
      }
    }
  }
}
