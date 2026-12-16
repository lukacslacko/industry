# Map planning

[Station expansion](https://github.com/lukacslacko/industry/issues/29) · [Preset yards](https://github.com/lukacslacko/industry/issues/30) · [Yard designer](https://github.com/lukacslacko/industry/issues/31) · [Free-form plots](https://github.com/lukacslacko/industry/issues/32)

The [playable editor](yards.md) supports independent yards, task sets and free shunting. The following storyboards describe expansion of the numbered station, reusable yard templates and free-form plots as future work.

The first shift uses the [prepared station and two customers](shift.md). The proposed planner opens a copy of that district between shifts. Start with station extensions and complete yards on a grid. Keep the two more flexible options for later. All three should produce districts that the same driver, dispatcher and local crews can work.

## Extend the station · 29–32

[![An overhead map shows the station, a second through route, a receiving track with an entire train and two short wagon sidings.](../docs/images/08-station.webp)](../art/08-station.png)

Select the station and the open strip beside tracks 1–3. Choose a purpose for the new track. Drag its end handles to compare the available length and route conflicts. The three proposals can be combined if there is space. The sketches compress distances.

| Job | What to draw | What the preview must prove |
| --- | --- | --- |
| Through train | A second continuous route joining both main-line approaches | A train can pass the station while the received freight stands clear. Highlight any shared switches that prevent simultaneous moves. |
| Whole arriving freight | A receiving track connected at both ends, with clearance marks around the standing train | The engine and last wagon fit clear of the switches. Show how the main-line engine can leave and the shunter can reach the cut. |
| Individual arrivals and departures | Two short sidings with stops, branching from the station shunting lead | The diesel can set wagons down on the arrival siding, return for a different wagon and assemble a departure alongside it. Access to either siding survives occupation of the other. |

**Length example.** A 20 m engine and twelve 16 m wagons need 212 m. A track with 200 m usable is 12 m short. Shade the overhanging tail, mark the affected turnout and keep the end handle active. At 240 m usable the train has 28 m to spare. Recheck the route and engine escape separately.

**Sorting example.** Reserve 60 m usable on each short siding. The 14 m shunter, T21 and B17 together occupy 44 m. Put the pair on the arrival siding. Transfer one wagon to the departure siding, then place the second in the required order. Check the lead can hold the full cut beyond the turnout. Keep the route via J to the industrial boundary H available.

Use the available length between clearance limits, including any stop clearance, for these comparisons. The figures are test cases for a fictional layout. Before accepting a change, show the new points, signals, route conflicts, radio destinations and order assignments. The station dispatcher retains control. Building the extension during live operations belongs to [later infrastructure work](https://github.com/lukacslacko/industry/issues/27).

## Option 1 · Place a complete yard · 33–36

[![A timber yard goes from the palette to the grid. Proposed road and rail connections become a working truck entrance and siding.](../docs/images/09-premade.webp)](../art/09-premade.png)

1. **Choose.** Compare a warehouse, tank depot, open timber yard or larger works by footprint, cargo, road gate and rail capacity. The chosen timber yard includes a shed, stacks, vehicle path and loading siding.
2. **Place.** Position it beside the existing businesses. Snap the boundary to the grid and rotate the entire yard. The driveway and rail entrance move with the buildings. Each entrance has a position and approach direction.
3. **Connect automatically.** Propose a driveway to the main street and a turnout and curved link from the industrial lead. Show an amber road and teal track with labels and handles. Let the player choose a different junction or rotate the yard to recalculate both links.
4. **Check and apply.** Trace a truck from the road to the stacks and back. Trace the shunter bringing a flat wagon in and withdrawing. Apply the yard and both links in one change. After saving, the site can request wagons and receive road traffic.

If the truck can turn but the siding curve crosses a shed, keep the road preview visible. Mark the obstruction on the rail route and suggest moving the yard or changing the turnout location. Withhold new work while a required connection is missing. Cancel leaves the previous district untouched. Undo removes just the new yard and its connections.

## Options 2 and 3 · Custom yards · 37–40

[![The top row shows a separate warehouse yard designer and a saved yard on the grid. Below, a free-form plot gains tanks, a workshop, a shed, a road and a railway.](../docs/images/10-custom.webp)](../art/10-custom.png)

### 2. Design once and place again · 37–38

Use a separate yard workspace for the area inside the fence. Set its type and footprint, arrange buildings, add internal roads and sidings, and designate work faces. Mark the boundary gate and rail entrance. In the example, the high dock runs along the long side of a warehouse. Check that B17’s sliding side door aligns with the bay.

Test the internal movements before saving a version to the palette. Place that yard like any preset. Two rotated copies keep their internal geometry and get different automatic links to the district. Changing the saved design leaves existing copies intact until the player chooses a replacement and reviews its connections.

### 3. Draw directly on the map · 39–40

Drag the corners of a plot around trees or a neighbouring fence. Drop individual factory, storage and service buildings inside it. In this example the tanks need rail access, while the workshop and shed share a truck courtyard. Draw the road and its junction, then pull a turnout from the lead and shape the siding beside the tanks. Move a control point to clear a building or make room for the delivery wagon.

Keep drafts editable when a plot crosses itself, a truck cannot leave, or a siding is too short. Highlight the affected segment or building and allow a single edit to be undone. A saved free-form district uses the same orders and handling rules as a district of presets.

## Shared acceptance checks

- Trace each railway move through the actual switches, including the return trip. Check the longest cut against curves, gates, crossings, stopping space and escape paths.
- Match the working side and height of every cargo spot. At W the wagon runs parallel to the high platform. A wagon end facing the bay cannot serve it. At L the outlet must reach the pump.
- Trace vehicles and pedestrians from the main road and bus stop to their destinations. Verify that a truck waiting at a gate leaves the crossing clear.
- Save a copy, reopen it, issue an order, drive the delivery and collect the released wagon. Keep the original [Order 07](shift.md) available unchanged.

[Industrial customers and streets](district.md) · [Browser plan](web.md) · [Development plan](roadmap.md)
