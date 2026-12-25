# Freight dispatch and shunting crews

Proposal for open shifts. The [factory chains](yards.md#factory-deliveries), [passenger timetable](yards.md#passenger-timetables) and manually driven shunting lines are playable. The freight dispatcher and automatic shunting orders below are proposed features. These are game mechanics.

## A ready cut goes to one destination

Start with on-demand freight. Have the player assemble and secure a cut, choose a receiving station and track, then mark the cut **Ready**. A road engine can collect it once a route is available. The destination crew handles the individual customers. Several customers at the same station can share a train.

Give each lane an optional minimum number of wagons and a maximum wait. For example, a lane could dispatch at four wagons or when the oldest ready wagon has waited ten minutes. Default to one wagon and immediate dispatch. A player can hold a cut for another delivery or send it early. The oldest waiting order keeps its age when a new wagon joins.

| Service | When it should run | Work along the route |
| --- | --- | --- |
| Direct freight | Enough ready wagons or the wait expires | Run directly to a receiving track. Allow intermediate stops for signals and meets. |
| Timed freight | A busy passenger line has recurring freight slots | Use the first feasible slot after the cut is ready. Carry late wagons forward. Skip empty trips. |
| Pickup and delivery | Small stations have infrequent loads and space to work | Use a fixed sequence of stations and booked work windows. Exchange only the blocks prepared for that stop. |

Add timed paths second. Introduce pickup trains once the planner can prove that each stop has a siding, room to uncouple, a route for the engine and enough time to rejoin the line. Group wagons by set-down order and show the proposed formation before accepting the job. A missed collection stays on the siding for the next run. Avoid sending the road train searching for individual wagons.

### A dispatch from the player's point of view

1. Select the coupled wagons on the plan. Choose the destination, acceptable receiving tracks and whether to bring empties back. Show length including the engine, contents, wagon order and the latest acceptable departure.
2. Select a preferred engine or allow assignment. Check that the engine is free, can reach the correct end and has suitable traction throughout. Reject a V43 if any required movement leaves the wire. Prefer the earliest feasible collection, then the least empty running. Use engine ID to break a tie.
3. Before collecting, prove the cut fits between clearance bars at the destination and that the engine can escape or stay with the cut. Protect room for the receiving crew. Keep the train parked if the next safe stopping place is unavailable.
4. The crew couples, releases the wagon brakes, checks the rear marker and obtains the usual departure authority. On a shunting line use its 10 km/h authority instead. A plant shunter can work both ends of a short branch without a road engine.
5. The arrival crew secures the wagons before detaching. Transfer ownership only after the receiving track is clear of the line. Return the engine to the pool when it reaches its assigned waiting track.

Every job shows its current owner, next action, blocker and estimated release time where known. Selecting the blocker on the plan should take the player directly to the point, train, occupied length or industry involved.

## Give the shunter a result to achieve

Start with player-issued orders. Select a crew, one or more wagons, the work for each and the desired final positions. Reuse the editor's existing wagon operations, loads, track targets and coupled groups. Let the player pin the sequence when order matters. Otherwise the crew may combine compatible moves.

For the [Works district](../yards/works.json), the player could issue these two orders.

| Crew | Wagon and work | Finish |
| --- | --- | --- |
| D1 at Harbour | Load T1 with crude at Port. Open G1, take L1 to Chemical works and unload at Crude on C1. | Return T1 empty to H1, secure it, close G1 and release D1. |
| D2 at Chemical works | Wait for plastic stock. Fill both PH hatches at Plastic on C3. | Secure PH on C3 for collection. Leave D2 on C2. |

D2 can work while D1 is elsewhere. If D2 needs the same throat as D1, hold one crew at a location that leaves the other's exit clear. Reserve the actual load when work begins. A partly filled hopper retains its first hatch and source across interruptions. A waiting order for plastic must never prevent the crude delivery that produces it.

### Plan and execute

- Search over useful stopping positions, including wagon ends, clearance bars, hatch positions, stop boards and safe reversal points. A state includes the engine, orientation, ordered cut, free wagons, current loads, secured brakes and completed operations.
- Model pulls, shoves, reversals, running round, securement, uncoupling, local walks and transfers as separate actions. Estimate running, braking and walking time. Prefer fewer reversals and fewer trips through a busy throat when timings are close.
- Show a proposed sequence on the station map before granting the order. Include which wagon leads, which point changes, which worker goes on foot and where the whole cut stops. Reject an impossible move with a specific reason such as “C2 needs 12 m more clearance for D2 and PH.”
- Execute through the same controls and checks as the player. A crew must reach a local lever or gate. Protect the whole level crossing and wait for road traffic. Observe signals, sighting and shunting limits. Check before each action that the plan still matches the yard.
- **Pause after move** leaves the train braked at its next safe stop. **Take over** hands the player the consist, crew and remaining order. **Cancel** releases unused claims and secures the current cut. Completed deliveries, fitted boards and vehicles remain where they are.

## Several crews in one yard

Use one dispatcher per connected district. The passenger system already knows how to reserve a route, protect a whole line, observe the player and release resources behind the last buffer. Extend that same ownership model to freight and shunts.

| Resource | Protect | Release |
| --- | --- | --- |
| Wagon or loading point | One order, its stock allocation and the occupied berth | Completed transfer or confirmed cancellation |
| Track length | The cut's swept path and its stopping length, including foul zones | Rear buffer passes the clearance bar. A parked cut keeps its actual occupied length. |
| Point or slip | All conflicting paths through the mechanism, including the other diagonal | Whole cut clears the mechanism and fouling zone |
| Road, gate or shed | All affected tracks, road clearance and the worker's access | Last buffer and worker clear, with no following claim |
| Main or shunting line | The applicable authority and a free berth at the far end | Rear clears into the receiving station or an unused authority is cancelled |

**Before moving**, find the next place where the whole cut can stop clear. Check an escape path from a single-ended lead. Acquire the entire movement and stopping space together or acquire nothing. Do not hold a throat while waiting for stock, a crew or a downstream berth. Separate queues for the two ends of a yard should allow independent moves in parallel.

**Before granting a conflicting request**, honour occupied track and granted movements first. Keep enough time for an approaching passenger train, then consider player requests and the oldest waiting freight or shunt. Age waiting jobs across retries. A train already using the throat must be allowed to clear it. A timetable can never override a lock.

**When crews are blocked**, record each waiting job and the owner of the resource it needs. Detect cycles each time ownership changes. Try a different receiving track or move order first. Next withdraw the youngest unused claim. If both trains already occupy the required tracks, reserve a complete retreat to a free refuge for one braked crew, then reverse under the normal rules. When there is no safe retreat, keep the trains braked and show the smallest set of conflicting jobs and the missing clearance. Ask the player to choose a new destination or take over. Never clear a lock under a vehicle or reposition stock to break a tie.

## First acceptance runs

1. Repeat the two Works district orders through a save made midway through the first hopper hatch. Deliver one load, retain one order per wagon and leave the gate closed.
2. Send two crews over separate ladders, then request the same slip. Only one crew may enter the slip. The other should continue as soon as the rear clears.
3. Put passenger services on a shared main line. Make one freight miss its window and verify that it remains secured until the next opportunity. No passenger should pass a held entry.
4. Give two trains opposite requests on a single line. Both must remain outside if neither has a clear receiving berth. Add a refuge and verify one complete retreat. Remove the refuge and check the player's explanation.
5. Change a point, close a gate, take over a shunter and resume a save during each stage. The affected job must revalidate before moving. No vehicle, load or clearance may belong to two crews.
