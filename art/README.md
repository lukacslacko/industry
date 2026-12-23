# Art direction and storyboards

[Browser gallery](https://lukacslacko.github.io/industry/gallery.html) · [Order 07 and layout](../design/shift.md) · [Generation prompts](prompts.json)

These are original concept illustrations made with the built-in image generation tool. They explore the camera, colour, proportions and interaction sequence. The operational references and track diagram take precedence over incidental markings, hardware and rails in the images.

## Visual direction

Combine the legible equipment, working spaces and dense ground cover of [factory_game](https://github.com/lukacslacko/factory_game) with the vehicle-height perspective and changing views of [gardenracer](https://github.com/lukacslacko/gardenracer). Keep the first pass colourful and high contrast. Use low-poly modelling with full-sized vehicles, angular greenery and crisp light. Leave the final degree of stylisation open until the same location can be judged from the cab and on foot.

- A red diesel with cream stripe, yellow railings and dark running gear anchors the sequence. Pair it with an ivory cylindrical tank car and ribbed oxide boxcar.
- Alternate worn concrete, brick and metal roofs with hedges, weeds and poplars. Carry the blue warehouse canopy and depot tanks between camera angles so the player can navigate by sight.
- Keep distant signals distinct from scenery. Place working cab instruments, vehicle IDs, radio text and written orders in the game’s own interface and geometry. Test readability at driving distance and on a small screen.
- Keep local staff in navy workwear and distinguish the rail crew by the orange vest. Show which equipment is still connected when the driver returns.

## Concept views

### [Industrial quarter](district.png)

[![The station and the industrial district with the Sajó in the distance, red diesel, blue bus and a siding across the road.](../docs/images/district.webp)](district.png)

A station separates the housing estates from the factories. A branch crosses the main road and curves toward the loading bays.

### [Shunting engine](yard.png)

[![A red diesel with yellow handrails, an ivory tanker and a covered brown wagon by open steel gates.](../docs/images/yard.webp)](yard.png)

A short diesel works between the station and factory gates. The cream tank wagon and brown boxcar have different delivery points.

### [Cab view](cab.png)

[![The shunter’s green control desk below a forward view of a low signal, points and green overhead line masts.](../docs/images/cab.webp)](cab.png)

The driver looks along the hood toward the points. The radio, brake controls, gauges and wagon list are within reach.

### [Street crossing](street.png)

[![Rails set into patched asphalt beside a red-edged crossbuck, a blue bus, workers on foot and an approaching diesel.](../docs/images/street.webp)](street.png)

The siding leaves the road beside a workshop. The shift bus stops across the street, and a factory entrance lies just beyond the bend.

### [Driving controls](cab-controls.png)

[![The selected power handle shows the current notch. The radio, speedometer, pressure dials, brake and direction selector stay visible below the windscreen.](../docs/images/cab-controls.webp)](cab-controls.png)

The [driving plan](../design/driving.md) explains how to look around, grab a handle and keep control while watching the leading wagon.

## Storyboards

Read each sheet from left to right, then down. Select an image for the full-size PNG. The first five sheets follow [Order 07](../design/shift.md). Sheets 6–7 expand the [first-person interactions](../design/driving.md). Sheets 8–10 explore [map planning](../design/planning.md) between shifts.

### [1. Station orders](01-orders.png)

[![Enter the station office, read order 07, radio the dispatcher and use the power handle in the cab.](../docs/images/01-orders.webp)](01-orders.png)

1. **Enter the office** — Walk from the parked shunter to the station office for the morning handover.
2. **Check order 07** — Match T21 and B17 to the incoming list. Check the delivery window and the departure order.
3. **Call the dispatcher** — Request the route to track 2. Wait for the station to set the points and confirm the movement.
4. **Drive to the cut** — Check the signal and movement limit. Ease the black power handle up one notch and watch the speedometer as you approach T21.

### [2. Coupling](02-coupling.png)

[![Close the gap, join the vehicles, connect the brake pipe and release the handbrake.](../docs/images/02-coupling.webp)](02-coupling.png)

5. **Close the gap** — Bring the diesel up to T21. Stop and secure both vehicles before working between them.
6. **Join the vehicles** — Fit the screw coupling. The buffers can touch before the wagons are connected.
7. **Connect the brake pipe** — Join the air hoses and check the brake connection through the cut.
8. **Release the handbrake** — Check the brakes and release the required handbrakes. Once clear, draw both wagons into the neck.

### [3. Industrial sidings](03-sidings.png)

[![The shunter crosses the road. The crew sets the points and opens the gate. B17 stands parallel to the high platform.](../docs/images/03-sidings.webp)](03-sidings.png)

9. **Cross the road** — Reverse toward the industrial lead with B17 leading. Protect the crossing until the rear clears.
10. **Set the points** — Stop clear of I1. Leave the cab and set the local switch for the warehouse.
11. **Open the works gate** — Slide the gate clear of the track and check the approach to the loading bay.
12. **Spot B17** — Stop parallel to the high platform with B17’s side door at the bay. Secure and detach B17, then draw T21 clear of I1.

### [4. Unloading](04-crews.png)

[![A forklift unloads B17 through its long side. The shunter delivers T21 and workers connect the transfer hose and monitor the pump.](../docs/images/04-crews.webp)](04-crews.png)

13. **Unload the boxcar** — The forklift crosses the bridge plate through the sliding side door. The crew unloads eight pallets and loads six for the return.
14. **Spot T21** — Set the route to the liquid depot. Align the tank outlet with the pump and hand the wagon over.
15. **Connect the hose** — A depot worker brings the transfer hose to the secured wagon. T21 is unavailable for collection.
16. **Monitor the transfer** — The pump moves oil into storage. The crew disconnects the hose and releases T21 when the transfer is complete.

### [5. Departure](05-departure.png)

[![The shunter collects B17 alongside the platform and couples to T21. The train departs and the driver signs the order.](../docs/images/05-departure.webp)](05-departure.png)

17. **Collect B17** — Once the crew stows the bridge plate, secures the side door and releases B17, couple to the end and draw along the platform.
18. **Collect T21** — Pick up the empty tanker with B17 between it and the diesel. Request a route back to track 3.
19. **Hand over the train** — Push the pair onto track 3. The northbound engine takes T21 first and B17 behind it.
20. **Close the order** — Check the departure against the wagon list, record exceptions and sign the station copy.

### [6. Boarding](06-boarding.png)

[![The cab steps, yellow handrails, driving seat and reverser seen in first person.](../docs/images/06-boarding.webp)](06-boarding.png)

21. **Find the steps** — Approach the stopped, secured diesel on foot. Look at the yellow handrail to select the cab entrance.
22. **Climb aboard** — Hold the climb control. Your hands take the rails and the view rises one step at a time through the doorway.
23. **Take the seat** — Turn to the driving seat and sit down. Look between the radio, the brake handle, the gauges and the wagon list.
24. **Select direction** — At rest with power off, drag the short reverser from neutral into the required position. Check the indicator before moving.

### [7. Driving](07-driving.png)

[![A rearward glance along the wagons, a hand on the brake, the outside view and the climb down.](../docs/images/07-driving.webp)](07-driving.png)

25. **Look back along the cut** — Turn toward the side window. Follow the ground worker’s radio calls as B17 leads. The brake keys stay active while you look back.
26. **Brake at the limit** — On a forward move, ease off power and move the red brake handle. Watch the pressure change and the speed fall to zero.
27. **Switch to third person** — Orbit the moving cut from outside. Return to the same seat and sightline with the controls unchanged.
28. **Climb down** — Stop and secure the diesel. Leave the seat, check the landing, then face the steps and climb down to the path.

### [8. Station tracks](08-station.png)

[![Three station expansion options show a through line, a full-length receiving track and two short wagon sidings.](../docs/images/08-station.webp)](08-station.png)

29. **Choose the extension area** — Select the station. The grid shows space beside tracks 1–3. Compare the jobs an extra track could take over.
30. **Add a through track** — Drag the ends to both station approaches. Check whether a train can pass while a freight occupies the receiving track.
31. **Fit a full train** — Preview the arriving engine and all its wagons between the clearance marks. Lengthen the receiving track if the tail fouls a switch.
32. **Separate arrivals and departures** — Branch two short sidings off the lead. Put incoming wagons on one and assemble the outgoing cut on the other.

### [9. Preset yards](09-premade.png)

[![A timber yard selected, placed on a grid, linked by road and rail and served by a truck and a shunter.](../docs/images/09-premade.webp)](09-premade.png)

33. **Choose an industry** — Select a timber yard from the list. The preset includes the shed, storage area, road gate and loading siding.
34. **Place it on the grid** — Snap the yard beside the warehouse. Rotate it to face the road gate toward the street and the siding toward the lead.
35. **Preview both connections** — The planner proposes a road in amber and a rail link in teal. Check the truck turn and the shunter’s route before applying.
36. **Check access** — A truck enters from the main road. The shunter brings a flat wagon to the timber stacks on the new siding.

### [10. Custom yards](10-custom.png)

[![A reusable warehouse yard and its placement, then a free-form plot with separate buildings and hand-drawn road and rail links.](../docs/images/10-custom.webp)](10-custom.png)

37. **Design a reusable yard** — In a separate workspace, place a warehouse and a parallel siding. Mark the road gate and the rail entrance, then save the yard.
38. **Place the saved yard** — Pick the saved yard from the grid palette. Its internal layout stays fixed while the planner finds new road and rail links.
39. **Draw a free-form plot** — Work directly on the district map. Move the corners around the trees and choose individual buildings for the irregular site.
40. **Route the connections** — Place the tanks, workshop and storage shed. Draw the driveway from the street and curve a siding from the lead to the tanks.
