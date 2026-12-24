# Browser game plan

The [browser game](https://lukacslacko.github.io/industry/play/) covers B17’s delivery, collection, coupling to T21 on the departure track, a shed shunt, delivery of T21 to the oil depot and electric freight exchanges serving warehouse W, timber yard F and grain elevator M. The [gallery](https://lukacslacko.github.io/industry/) shows the broader plan.

## Implemented in the prototype

- The [editor and open shifts](yards.md) use one versioned file per yard. The [bundled example](../yards/sajo.json) uses the same loader as imported files. Straight tracks and switch links feed a shared diagram, 3D layout and distance model. The [open shift simulation](../src/yard/shift.ts) checks individual wagon work and end conditions at 60 Hz. A crew instruction only picks a guide target. [Ground work](../src/yard/ground.ts) uses the rendered vehicle poses for reach and clearance. Each open shift saves both crew positions, the active role, the chosen step, handbrakes and manual gates. Older saves initialise the crew aboard and one handbrake per parked cut. Numbered orders retain their existing station, walking and timetable simulation.

- [Simulation](../src/sim.ts) advances in 1/60 s steps. Track 4, the works lead and track 3 share a reversing neck. The track renderer and vehicle placement use the same [route geometry](../src/track.ts). The leading buffer triggers a violation at a red signal, unprotected crossing or shut gate. Recovery requires reversing clear. Clearance for the longer return move is measured past J3. The road stays closed until a stopped crew member operates the far cabinet after the last vehicle clears.
- [Station traffic](../src/service.ts) shares the shift clock, road traffic and crossing protection. A [two-car passenger train](../src/passenger.ts) alternates between tracks 2 and 1. Its doors and steps open on the island side. A reserved freight movement waits for any active service to clear.
- Order 14 keeps the same electric and wagon positions through unloading, reloading, the run-around on 4 and departure via 2. The electric changes paths on common stretches of track. The final coupling is at the far end of G32. B17 carries the handbrake.
- The brake handle commands cylinder pressure. Application and exhaust times depend on the number of coupled wagons. The gauge, braking force and stopping guidance all read the pressure as it changes.
- The [loading gauge](../src/gauge.ts) includes the signaller’s full flag sweep. [Clearance tests](../tests/gauge.test.ts) check the stock and crew meshes and move the envelope along each route in 10 cm steps. The line between the bogies determines the angle and offset on curves.
- [Turnouts](../src/points.ts) share their throw progress with the [switch indicators](../src/pointStand.ts). The lantern and counterweight use opaque painted faces with mipmaps. One tapered blade seats against its stock rail while the other opens. Both heels stay fixed. Both crossing paths have clearance between a tapered nose and bent wing rails. **V** cycles through the points, crossing and cab for the relevant turnout.
- [Player](../src/player.ts) uses manual walking, reach checks and a short ladder animation. Facing a marker leaves the player's feet in place. The cab has a desk position, two side positions and two open window views. Its vertical motion varies with speed and the location of each bogie over the points. [Cab instruments](../src/desk.ts) and on-screen controls read the same simulation state.
- [Signals](../src/signals.ts) use the track tangent and the approach direction to position each head. The game displays [design/rules.md](rules.md) directly. **L** opens it and links to the [illustrated edition](../docs/yard-rulebook.pdf).
- [Crew](../src/crew.ts) keeps a driver and a flagman together for each order. T changes control during motion, on the ground and during an assignment. The active role never grants a route or completes a task. Ground work uses shared checks for vehicle positions, braking, equipment state and reach. Power and braking pass unchanged until the player issues a driving or flag command.
- [Corner steps](../src/steps.ts) share coordinates across the rolling stock, camera and handrail grip. A saved choice records vehicle, end and side. U sends the flagman to the corresponding opposite step via a [walking route](../src/footpath.ts) outside the vehicle footprints. K uses the same paths to reach a fitting. Reserve 2.80 m each side throughout the full flag sweep. Low yard stands fit below 1.28 m where the steps and feet require 2.15 m. Above 3.10 m the cab and leaning driver need 2.30 m.
- [Shed](../src/shed.ts) has doors operated by a hand chain. Order 09 models battery, starter, air build-up, handbrake and shutdown. The other jobs start with a running diesel.
- [Depot L](../src/depot.ts) receives T21 on its own siding beyond W. The player releases the road and walks to I1 to set the switch. When the diesel has pulled clear and stopped, an 18-second sequence covers connection, transfer of 24 t of vegetable oil and disconnection. The hose endpoint follows the actual wagon position. Pump progress and the delivery record use the same saved timer.
- [Grain elevator M](../src/grain.ts) branches off the storage track at I2. Order 13 requires the whole hopper clear before the throw. The flagman watches each hatch in turn. Each 11-second cycle slides one cover, lowers the spout, loads 16 t and retracts. The save records the number of full bays and the current cycle time. Loaded H43 takes longer to stop.
- [Yard plans](../src/diagram.ts) use a top-down projection of the actual tracks and rolling stock. With the shed on the left, positive Z runs to the right and positive X runs up the page. The in-game rulebook, order and completion record share one diagram. The printed plan uses the same orientation and widens the spacing for labels.
- [Scene](../src/scene.ts) uses original procedural meshes, instanced geometry and canvas-drawn signs. The browser generates engine and horn sounds.
- [Browser integration](../src/main.ts) stores each active job separately, including traffic, brakes, route, coupling state, role and both crew positions. Older Order 07 saves without a ground position resume beside the ladder if the player was on foot. Completing or restarting clears only that job's save.
- [Simulation tests](../tests/sim.test.ts) cover all eight jobs, switch alignment, both flange paths, signal placement, traffic, missed marks and handover. [Player tests](../tests/player.test.ts) cover manual walking, role changes, delegated work and cab sightlines. The interlocking, speed limits and brake response are gameplay approximations. Checking the game against a real operating period and modelling detailed factory work remain design tasks.

The following sections describe the wider plan.

## Delivery

Use TypeScript, Three.js, WebGL 2 and Vite, following the [Garden Racer toolchain](https://github.com/lukacslacko/gardenracer/blob/main/package.json). Serve static assets from the GitHub Pages project path. A game should need no installed client, local simulation daemon or account.

GitHub Pages publishes `docs/` from `main`. The home page opens the editor at `/industry/play/?yard`. The numbered jobs remain at `/industry/play/` and the gallery lives at `/industry/gallery.html`. Use a relative build base and test a clean load from the project path. When a build pipeline is warranted, publish the combined static output as one Pages artifact. Keep browser saves independent of the deployment path and version their schema.

## Simulation boundaries

| Part | Owns | Test without graphics |
| --- | --- | --- |
| Track and rolling stock | Track geometry, path history, wheels, couplers, brake pipe and motion | Push and pull a loaded cut over a turnout, split it and reverse |
| Railway control | Occupancy, route locking, authority, signals, crossing state and radio messages | Refuse conflicting requests and hold a route under a trailing wagon |
| Work orders | Wagon identities, assignments, revisions, time windows and handover events | Reject a plausible but reversed departure |
| Business and street activity | Staff, jobs, operating calendars, vehicles, queues and inventory | Delay a bus, fill a tank, complete a partial load and reconcile quantities |
| Player | Current worker, location, cab controls and reachable equipment | Reject simultaneous driving and coupling |
| Presentation | 3D views, audio, controls, readable sheets, subtitles and accessibility settings | Compare the visible signal, gauges and paper record with simulation state |

**Clock.** Queue inputs as timestamped commands. Run the railway at fixed intervals and interpolate only its display. Resolve shared resources in a stable order. Progress slower customer work through scheduled events. Pause on tab loss and clear held controls. Any time advance while parked must stop for a call, conflict or release. Profile before deciding whether a Web Worker helps.

**State.** Store a versioned district plus a shift snapshot in IndexedDB. Include vehicle positions and orientations, routes, locks, controls, crew assignments, equipment connections, stock reservations, order revisions, pending events and random seed. Use stable IDs across saves. Allow local export and validated import. Keep the previous good save if a migration fails.

**Scale.** Batch repeated sleepers, fences, lamps and vegetation. Stream scenery by district and reduce distant mesh detail. Keep off-camera train occupancy, transfers and traffic conflicts active. Budget shadow range and grass density independently of physics. Profile a proposed 60 fps desktop target and a 30 fps reduced-detail preset on stated hardware. These targets remain unmeasured.

## Player interaction

Use [first person](driving.md) in the office, on foot, on the steps and at the desk. Head movement is independent of the direction selector. Drag a control to operate it or use the keyboard while looking back. An optional third-person camera preserves the driving position and settings. Ground crew guidance remains necessary when the leading end is hidden. Keep paper orders and radio transcripts available at readable size, with keyboard navigation. Use distinct shapes and labels alongside colour. Generate operational signs, wagon IDs and instruments from live data.

## Playable increments

1. **One movement.** Load a small yard, drive a diesel into a siding, couple a boxcar, reverse and save mid-move. Replay the same command log under two render rates.
2. **One authority boundary.** Request a station route, wait for a competing train, take local control, clear a road crossing and work a gate. Verify blocked as well as permitted actions.
3. **One full shift.** Run [order 07](shift.md) with two simultaneous crews. Reload an active pump transfer. Reproduce a wrong collection order and recover it before departure.
4. **Variable layouts.** Drive the same stock on the authored map and a saved [station extension and industrial yard](planning.md). Vary demand, delays and service windows without changing the railway code.
5. **Deeper simulation.** Exchange one site process for functional components. Verify unchanged wagon handover rules, inventory conservation and the ability to take over one worker.

Before each playable release, check a cold Pages load, performance in the yard and at the crossing, an interrupted save, keyboard-only paperwork, focus loss, and a complete shift on the declared browser matrix. Keep an example save and command log for each defect found.

[Web issue](https://github.com/lukacslacko/industry/issues/2) · [Development plan](roadmap.md)
