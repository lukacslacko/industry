# Order 07 · Two deliveries and a northbound departure

This proposed first shift is a test of the railway design. The wagon codes, times, dimensions and locations below are fictional game data. The sheet describes work to do. Each movement still needs the appropriate authority.

[Follow frames 1–20](https://lukacslacko.github.io/industry/gallery.html#storyboards) · [Cab interactions, frames 21–28](driving.md) · [First shift issue](https://github.com/lukacslacko/industry/issues/1)

## Station copy

| Field | Entry |
| --- | --- |
| Report | 06:40 · Collect the order in the station office |
| Arrival | 06:50 · Track 2 · From the north |
| Incoming wagons, south to north | T21, then B17 |
| Return | Track 3 · Ready by 14:40 |
| Departure | 15:00 · Northbound · Main-line engine, T21, B17 |

| Wagon | Incoming load | Delivery | Collection |
| --- | --- | --- | --- |
| T21 · Tank wagon | 24 t of vegetable oil | L · Place at the pump between 07:40 and 08:10 | Empty, hose stowed and depot release received |
| B17 · Boxcar | 8 pallets of packaging | W · Align the sliding side door with the high platform by 07:30 | 6 pallets of packed goods, doors secured and warehouse release received |

Record arrival, handover, release, collection and exception times by wagon ID. The proposed comparison is between **when the wagon is ready for its customer** and the customer's time window. A train merely passing the gate has made no delivery.

## Track plan

![The south neck connects the station and industrial lead. After the crossing, switch I1 separates the warehouse from the liquid depot.](../docs/track-plan.svg)

Read left to right as south to north within the station. The industrial lead bends east in the landscape. The drawing shows connectivity and omits individual signal positions. The artwork shows camera views. Neither is a survey of Miskolc.

- **1, 2 and 3** share the station approaches. Keep through movements on 1 available when the interlocking permits.
- **S** is a reversing neck. Draw the full cut beyond **J** before changing routes. The station controls J.
- **H** marks the handover between station and industrial control. The driver needs a fresh station route to come back. Wait on the industrial side clear of the road if the route is unavailable.
- **I1** is a local turnout. Both gated spurs face the same way. The holding track between the crossing and I1 lets the crew change branches without repeatedly stopping road traffic.
- **W** runs parallel to the high platform. Centre the platform-facing side door on the bay. **L** lines up the tanker outlet with the transfer point. Each location needs a clear approach and room for the rest of the cut outside the working area.

### Fit check for the proposed rolling stock

Allow 14 m for the diesel, 14 m for T21 and 16 m for B17, measured over buffers. The longest shunting movement is 44 m. Reserve at least 60 m of usable track in S beyond J, between J and H, and between the crossing clearance line and I1. Each branch needs room for the full cut between the switch clearance point and the stop, plus space to keep the gate clear while loading. Reserve 75 m per spur, with the spots toward the far end. Tracks 2 and 3 each have 120 m of usable length, enough for the pair and a proposed 20 m main-line engine.

These are level-design allowances. The geometry pass must test actual overhang, clearances, gradients, sighting and stopping distances.

## One solution

Read each string from the shunter outward. D is the diesel. All movements include required securement, crew clearance and a new radio request where the limit or direction changes.

| Move | Work | Result |
| --- | --- | --- |
| 1 | Receive the train on 2. Let the arriving engine leave by the south main connection. Request the route from S to the south end of the pair. | T21 is the nearer wagon. |
| 2 | Bring the diesel to T21. Secure the vehicles, work the screw coupling and brake pipe, check the cut and release the required handbrakes. Draw into S clear of J. | D – T21 – B17 |
| 3 | Obtain the route via J to H. Carry out the local handover, protect the crossing and shove the cut clear of the road. Arrange guidance at the leading end. | B17 leads toward the works. |
| 4 | Set I1 for W, open the gate and spot B17 lengthwise beside the high platform. Secure and detach B17. Withdraw the rest to the holding track. | D – T21 · B17 at W |
| 5 | Work the local route to L. Spot, secure and detach T21. Clear the work area and restore the route. | D alone · T21 at L |
| 6 | Watch or check the crew reports. The forklift crosses the bridge plate through B17’s side door while depot staff connect the pump. Advance the shift clock to the next event only when safely parked. | Two independent releases |
| 7 | After release, collect B17 first. Pull clear of I1, set the route to L and use the free end of B17 to collect the released T21. Restore the gates and points. | D – B17 – T21 |
| 8 | Obtain a station route, protect the return crossing and draw into S. Request 3 and reverse. Secure the pair and withdraw the diesel to S. | From the north end of 3, T21 – B17 |
| 9 | The main-line engine attaches at the north end. Confirm its formation and brake checks. Observe the departure and return the completed sheet. | Main-line engine – T21 – B17 |

## Recoverable mistakes

**T21 collected first.** The cut becomes D – T21 – B17. Track 3 would have B17 at the north end. Before leaving the works, set B17 back on W, leave T21 on L, then repeat the pickups in the required order. The signed cargo records survive these moves. If already back at the station, request the necessary routes to use the empty reception track for sorting.

**Missed bay.** If the end of B17 reaches the bay but the side door is still short of it, the warehouse reports the offset and keeps the bridge plate stowed. Reposition the car parallel to the platform, secure it and offer it again. A layout with the rails ending head-on at the dock fails the [planner check](planning.md).

**Warehouse not ready.** The order does not force a sequence. If T21 is released early, keep it on L and leave the crossing open. A late outbound batch can be held for a revised departure. A report should say which pallets are missing.

**Signal at stop or radio request pending.** The movement stays pending even if the delivery window is about to close. Waiting, reporting delay and obtaining a replacement slot remain valid outcomes.

[Railway behaviour](railway.md) · [Customer workflows](district.md) · [Issue index](roadmap.md)
