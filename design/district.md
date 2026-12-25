# The industrial district

[Playable factory chains](yards.md#factory-deliveries) · [Proposed freight dispatch and shunting crews](freight-dispatch.md)

## Setting

Use the relationships around Miskolc–Gömöri as a starting point for a smaller fictional city. Housing, tiled roofs and pale apartment blocks sit west of a long station yard. The industrial side has a road parallel to the tracks, small workshops, sheds, tanks, open storage, gardens and rough ground toward the wooded Sajó.

| Reference area | Details to carry into original scenery | Play consequence |
| --- | --- | --- |
| Besenyői út | Railway offices with red dormers, ivy on concrete fences, green lattice masts and freight cars visible from the road | Identify the station end of the branch from the cab |
| Vágóhíd utca | A siding in a narrow grass strip, clipped hedge, parked hatchbacks and a low workshop with regular windows | Read a turnout almost at street level and watch vehicles at driveways |
| Sajórajáró út | Rails embedded in patched asphalt, a red-edged crossbuck, concrete-panel walls, overhead wires and a distant conveyor | Anticipate a partly hidden approach and protect the road before a shove |

Use original models, fictional businesses and an invented track layout. The map and street photographs serve as private visual references.

## Two businesses for the first shift

The [browser game](https://lukacslacko.github.io/industry/play/) splits these deliveries into separate orders. Orders 07 and 08 cover the warehouse. Order 10 covers the oil depot, with an accelerated transfer of 24 t and a stop at W to release the road. The combined shift, limited storage capacity and competing schedules below remain planned.

**Warehouse W.** B17 stops on a straight siding parallel to the high platform. The deck is level with the wagon floor. Centre the sliding door on the platform-facing long side opposite the warehouse bay. Both wagon ends stay closed.

After securement and handover, the crew opens that side door and lays the bridge plate. A forklift crosses at right angles to the rails, taking eight pallets of packaging into storage. Six pallets of prepared goods return through the same door. A waiting truck can delay the last pallet. The crew clears the forklift, stows the plate, secures the door and releases B17. The diesel couples at the end and draws the wagon along the platform.

[Spotting](../art/03-sidings.png) · [Side unloading](../art/04-crews.png) · [Collection](../art/05-departure.png)

**Liquid depot L.** The local crew accepts a correctly positioned tank wagon during the booked window. A worker connects a hose to the pump, monitors transfer into a compatible tank, disconnects and stows the hose. The load decreases as the receiving inventory increases. A full tank pauses transfer. Free capacity, crew availability and physical disconnection all affect the pickup time.

The player sees the reason for a hold and can leave to work another siding. Both crews continue when out of view. A parked shunter can wait for the next event, stopping the wait when the dispatcher calls or a site releases a wagon.

### Streets and shifts

Schedule a bus from the residential side to a works stop. Passengers walk through the gate and take up duties. A customer parks a car, a truck queues for a free bay and dispatches with real goods. Vehicles have destinations, finite queues and an exit path across the railway. A delayed worker or missing shipment changes the site's readiness. A road user already on the crossing must have room to leave.

## District editor

The [map planning storyboards](planning.md) show station extensions and three ways to add industries. Start with complete yards that snap to a grid and automatically propose both external links. Later, let players author reusable yards separately or draw plots, place buildings and route both networks directly on the map. Compare a direct spur with a run-round loop or a shared yard before committing. Keep the authored district available and edit copies.

Check the following conditions before issuing work.

1. A bus, customer car and delivery truck can reach their assigned stops, wait clear and leave. Workers can walk from the bus stop to the relevant workplaces.
2. The largest proposed cut can clear each switch and road crossing, fit in the neck, serve the required side of the wagon and leave again.
3. Gates, ramps and hose connections have space. Rolling stock does not overlap structures on curves. A crossing creates an explicit conflict between road and rail.
4. Each job has compatible stock, a serviceable destination, capacity and a feasible collection route. Mark the exact obstruction and permit undo.

## Recurring demand

| Service | Trigger and processing | Railway decision |
| --- | --- | --- |
| Urgent | A customer is about to exhaust its input buffer. A short delivery prevents a stoppage. | Bring forward one wagon or risk an idle customer. |
| Slow | A small depot transfers a load over several hours at a limited rate. | Leave the car and use the engine elsewhere. |
| Timed | A crew and pump are booked for a specific window. | Allow for the crossing and a conflicting main-line route. Report a missed slot. |
| Batch | A works needs multiple inputs for one run. A warehouse consolidates several pallets before dispatch. | Deliver the missing input first or hold the departure for the full batch. |

Model stock, reserved quantities, handling rate, inputs, process duration, output, storage capacity, staff and opening hours per site. A storage yard can simply hold and transship material. A works can consume a batch of parts and release finished goods. Rail and road jobs draw on the same inventory. Distinguish requested, reserved, spotted, working, released, collected and departed quantities.

## Longer-term operations

- **Components.** Replace the simple transfer calculation with an actual wagon connection, hose, pump, pipes, storage and power supply. Extend the same approach to conveyors, individual machines, structures and utilities. A fault changes throughput and updates the collection forecast.
- **People.** Start by taking over the depot worker from the shunter. Keep identity, roster, location, task progress and tool reservations on handover. Apply the same model to every occupation, including dispatching, loading, customer service, production, building and repairs.
- **Management.** Let a manager schedule production, hiring, shifts, deliveries, maintenance and shutdowns once the underlying jobs exist.
- **Construction.** Deliver materials, stage equipment, assign workers, build a part, connect it and commission it. Model a live extension or reconstruction as a series of closures and reopenings. Keep unaffected services working.
- **Maintenance.** Inspect, diagnose, isolate, repair or replace and test an asset before its return to service. Apply this lifecycle to buildings, equipment, roads, track, points, signals, crossings and other functional structures.

[Order 07](shift.md) · [Editor issues](https://github.com/lukacslacko/industry/milestone/2) · [Long-term issues](https://github.com/lukacslacko/industry/milestone/3)
