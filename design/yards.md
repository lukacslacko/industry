# Yard editor and open shifts

[Open the editor](https://lukacslacko.github.io/industry/play/?yard) · [Preview Riverside](https://lukacslacko.github.io/industry/play/?yard=riverside) · [Sajó](../yards/sajo.json) · [Gömöri bend](../yards/bend.json) · [Ladder yard](../yards/ladder.json) · [Operating rules](rules.md#open-shifts)

## Example yards

[Station layouts (PDF)](https://lukacslacko.github.io/industry/station-layouts.pdf) covers 30 stations from a single platform to a city junction. [Unzip the layouts](https://lukacslacko.github.io/industry/station-layouts.zip) and choose **Open JSON** for the matching page number. To add a station to an existing network, choose **Network**, **Station**, then **Use yard JSON** and place it on the map. This copies the tracks, equipment and town pieces. Add vehicles in the new station.

Open **28-five-station-network.json** for the connected example. Drive D1 with the two crude tanks from East Town to the chemical works. The passenger service calls at both town platforms in a ten-minute cycle.

**Examples** lists the built-in yards. **Preview** opens the initial 3D scene without changing the saved draft. **Open** or **Open in editor** replaces the current plan in one undo step. Save your existing layout as JSON first if you need a separate copy.

[Passing trains](../yards/commuter.json) has two automatic passenger sets and a diesel working a logging camp and sawmill. [Edit the calls or drive a service](#passenger-timetables).

[Works district](../yards/works.json) connects three stations by shunting lines. [Move crude oil to the chemical works](#factory-deliveries) or exchange freight in an open shift.

[Freight reception](../yards/freight.json) has two passenger platforms at East Yard, a wired shunting track and a bare warehouse siding. [Receive a train](#receive-a-train) or select X1 to edit its three sections.

[Branch and loop](../yards/junction.json) has four stations. Click **Junction** to try editing a ladder. Select X1 to see how each row works. T2 has a through track and a double slip. The next row has three arms and the last is a fixed curve. Try extending T3 to the left with **Add through track**. Press **Undo** to restore the original ladder.

[Riverside line](../yards/riverside.json) connects Riverside and Oil terminal with a 2.6 km line across the river. Choose either station in **Network** to edit its local plan. The **Free shunt** task starts beside the platform. Two further tasks serve the warehouse and oil terminal. Each building and parked vehicle is a separate town piece.

![Riverside station with the Town tools open](../docs/images/yard-editor.webp)

## Passenger timetables

[Open Passing trains](https://lukacslacko.github.io/industry/play/?yard=commuter). The gallery sets the first two departures together, 40 seconds after loading the example. Choose **Open in editor** and **Free shunt**. M1 leaves Lakeside, M2 leaves Hill End, and both call at Linden. M1 uses the north platform on C1. M2 diverges to the south platform on C2. They meet again after turning back. D1 can work the nearby timber sidings throughout.

[![M1 and M2 at Linden with the timetable open while D1 works the yard](../docs/images/passing-trains.webp)](https://lukacslacko.github.io/industry/play/?yard=commuter)

**Shift + T** opens a live panel. Watch the top row of each timetable advance at departure. A red message explains a delay. Use **Watch** to ride with that driver. A stopped manual engine is secured for you. Choose **Take control** at rest or **Manual at next stop** to take over after the doors close. If you have another engine selected, the train waits with its handbrake applied. Switch with **N** and release with **P**. If the driver stops at a red signal you can take control from the cab. The line remains occupied. Check the route and crossings before proceeding. For a manually driven set, use **R** at the platform before departure, observe the time and signals and request clearance with **J**. Choose **Run automatically** to hand a braked set back to its driver.

To create a service, put a passenger train on a track by itself. Select it in **Tasks** or under **Passenger timetables** in **Network**. Choose **Add timetable**. Pick a station, track and platform for each call and enter arrival and departure in local time. Each train can have its own driver setting and period. The last call returns to the first, so a simple shuttle needs only two calls. Allow at least six seconds at each stop and running time in both directions. Use **Place at first call** to set the starting position or start at another listed platform. **Depart in 20 s** shifts every call on this set together.

New services estimate clear running times from the route length, acceleration, braking and diverging switches. After changing platforms, choose **Fit running times** to recalculate later calls and the repeat period. It keeps your first departure and the time spent at each stop. Add time for traffic and check where opposing trains will meet.

Automatic sets reserve each leg before leaving, including the receiving berth, intervening lines and points. They can turn back at a platform. Plan a continuous route between calls on main lines and station tracks, and leave the far end of each passing loop free. Reversals between calls and running over shunting lines require manual driving. If two sets have to swap places on a single track, provide a passing loop and schedule the meet there. Local points and crossings still need someone on the ground. Open any gates before dispatch.

The clock follows the computer’s local time. The timetable panel leaves trains running. A pause or a station desk freezes movement and service work while the clock continues. Delayed sets keep the next booked platform. After a long pause the service can resume in a later cycle without jumping along the track.

## Drive the circuit

[Preview Branch and loop](https://lukacslacko.github.io/industry/play/?yard=junction), choose **Open in editor** and select **West to Lakeside via the loop** under **Active task**. See [the circuit and ladder on page 25](../docs/yard-rulebook.pdf#page=25). Start the task. M1 is at West facing Junction. Keep the same direction throughout. At each call, stop on the platform's centre mark, brake and press **R**. Wait for boarding to finish.

1. Make the first call at **W**. Red tail lights come on automatically. Leave all points straight. In **Route**, hold **R1** for both tracks. Press **J** to request **K4**. Check the entry at **B1** and the crossing lights. Open the road again after the rear clears it.
2. Call at **J**. Request **K2** to East and call at **E**. Request **K5** for the return line. It runs around the south side of Junction and re-enters West at **B3**.
3. Call at **W** again. Set only **P1** to diverge and hold **R1**. Request **K4**. Take the diagonal across the ladder. Reopen **R1** once clear.
4. Follow the bend to the north. Stop short of **K9** unless it has cleared. Once the train is clear of the line from West, request **K9** for Lakeside. Call at **Lake** to finish.

## Number station tracks

In **Layout**, choose **Track numbering** beside **Tracks** or open the station’s **Settings**. New stations use **From building**. Existing yards keep their IDs until you enable it. The station master’s building sets the order, with the nearest parallel track first. A short siding between two longer tracks still gets the middle number. Open curve tips and switch ends come last.

Adding a row or moving the building can change the numbers. The editor updates switches, lines, signals, gates, sites, vehicles and task destinations together. A wire boundary stays on its original track. Only IDs such as T1 and T2 change. Custom names stay fixed, and the editor skips IDs used elsewhere in the network.

Choose **Manual IDs** to freeze the current numbers. Typing a new T number also switches to manual numbering. **Undo** restores the previous IDs. As with other layout changes, renaming tracks gives the edited layout a separate shift save.

## Move around the plan

Each station remembers its zoom and position while you edit. Pan with **WASD** or drag empty space. You can hold **WASD** while drawing a track or dragging a piece. The first point stays fixed as the map moves under the pointer. Scroll or press **+** and **−** to zoom. **F** fits the current plan. On a touch screen, pan or pinch with two fingers in the plan or 3D preview. Swipe the toolbar to reach more tools.

Press **/** or choose **Find** to search the whole network by name, ID or type. Choose a result to open it at the right station. Selecting a vehicle also opens its task. Enter X and Y in metres to go directly to a location. **Hide scenery** in Layout or Tasks hides town pieces and landscape features on the plan. Tracks, roads, crossings and working sites stay visible.

## Connect stations

1. The editor starts in **Network**. **New** opens an empty map. Older stand-alone yards open as one station.
2. Choose **Station**. Click its centre or enter X and Y to place a 162 m straight without signals. You can also choose an existing station layout or **Use yard JSON…**. These options copy trackwork, main and shunting signals, sites, gates, roads, fences and town pieces. Set up rolling stock and tasks for the combined network separately.
3. Drag the station name to move it. Click its name or a track to open its local plan. Its tracks, buildings and starting vehicles are editable. Connecting lines appear in the background with the destination, advance signal and shunting limit. Destinations can be at other stations. Extending the track or adding a bend moves an unlinked signal to the new end. Connecting two ends in the station removes their unused boundary signals. For a perpendicular third exit, drag a **90° turn** from a straight. Choose **Signal** and click every end that will connect to a line. Select the signal and choose **Connect line** to link it or **Show line** to inspect its connection. **Network** returns to the map. Choose **Settings** and **Save station JSON** for a reusable copy centred on the origin without trains, tasks, terrain or connecting lines. Moving a station moves its tracks, roads, fences, town pieces, sites, starting positions and goal coordinates.
4. In **Network**, a green **K** marks each free exit. A gold dot on a blue marker means a line is already connected. Choose **Line** and drag between two free exits or click the markers in turn. Their arrows point out of the station. Nearby markers fan out for selection. You can also pick ends from the list. The preview shows the route, distance and any conflict. Each line works both ways. Each connection adds the entry and advance signals for both exits. It tries curves around existing tracks. Select the line and choose **Try another route** to change its path. To move one connection, choose **Change end** beside the end to move and pick a free exit. The line keeps its ID and wiring. The unused signal stays red. Press **Esc** to cancel.

   If the preview shows a conflict, click the end to check for another route. When one existing line needs to move, its proposed path appears dashed. The solid line is your new connection. Check both in **3D preview** or on the plan. **Reroute** applies both changes. **Esc** keeps the old layout. Allow at least 20 m of line and 50 m radius for curves. Each track end can serve one line. Link two different ends of one station for a return loop. On a longer circuit, request a fresh departure at each station.
5. For **River**, click both ends. A bridge spans each line crossing. For **Hill**, **Lake** or **Woods**, click opposite corners of the area. Select a hill to set its ridge height or a river to set its channel width. The land slopes down to the track bed. Join river ends to extend the channel.
6. Place locomotives in separate consists. Select a straight and set **Wires** for each section or the **Whole track**. A straight without switches has one **Overhead wires** setting. Station tracks and shunting lines start bare. Main lines start wired. Select a diagonal and set **Wires** and **Track use** separately between each pair of rows. The diesel has a flagman. The electric engine and two-car passenger set have one driver.

With the driver aboard, press **J** to request departure. A popup confirms clearance or gives the reason for a refusal. Check the last vehicle in the selected direction. Passenger sets and electric locomotives show two red tail lights automatically when they are last. This also covers a V43 pushing wagons. **X** swaps the lights. **Shift + X** only changes cabs.

If a wagon or diesel is last, stop with power off and at least half brake. Climb down with **G**. Choose **Find rear**, aim at the socket above the buffer and press **E** or click **Fit tail board**. You can fit a board before coupling. A board at the front blocks departure. Use **X** to travel the other way or pick it up with **E**. Refit it if the new rear has no red lights. Shunting within the yard needs no board. See the [operating rules](rules.md#stations-and-main-signals).

## Station buildings

Choose **Building** beside the station name or click the clock on the plan. Every station has a station master. An existing station building, hut or tower houses the office. Where several are available, select one in **Town** and choose **Move station master here** to switch buildings. Otherwise the editor finds a clear site near the tracks. A platform gets a station building where space allows. **Station building** lets you choose a signal hut, a station building or a signal tower.

Drag an automatic building to fix its position, or choose **Fix position and edit** for rotation, appearance and coordinates. **Return to automatic placement** removes the fixed lot. The station keeps its office. Choose **Station master** in the **3D preview** list to see the building from the tracks.

## Station map and local controls

Press **Y** to pause at the station desk. Click a neighbouring station name to visit its desk. Drag or use **WASD** to pan, scroll or pinch to zoom and choose **Fit** for the whole station. On tall screens a wide station turns to fit. Press **Y** or click **×** to return. **Esc** closes the desk first if the browser lets the game capture it in full screen.

Wide pale lines show through tracks. Thin grey lines show shunting tracks. Blue dashes show electrification on either type. On a ladder, check each section between switches. Hover over a section to read its settings.

Click a switch square to throw its lever. The bright line shows the connection in mint for straight and gold for diverging. Click a crossing to hold or release traffic. Wait for green before entering and clear all tracks before reopening. A lock marks points held by an axle or reserved route.

In the editor, select a diagonal and set each lever under **Switch control**. A double slip has one lever. For a level crossing, select a road and use **Crossing control**. The setting applies to all tracks and joined street segments of that crossing. **Remote** is the default and still allows operation on foot.

Choose **Local only** for equipment that must be worked by hand. The desk marks it with a hand symbol. Climb down with **G**, select the control on the map, return to the train view and press **Q** to face it. Walk to the lever or either outside cabinet and press **E**.

## Receive a train

[Preview Freight reception](https://lukacslacko.github.io/industry/play/?yard=freight) and choose **Open in editor**. Run **Receive V43 on T3**.

1. At West Mill, press **G**, walk to the back of F1 and press **E** to fit the tail board. Board the cab and request departure with **J**.
2. Press **Y** for **East Yard**, click its clock on the live plan or click the staffed building in **External** view. M1 occupies T1. T2 is a through track. T3 is a wired shunting track. The last part of the ladder to T4 has no wire.
3. Click **P1** and **P4** to diverge. Leave **P2** straight along the diagonal. Check for yellow and white at **E2** and yellow at **B2**. Click **B** to hold an entry at red and click again to release the hold.
4. Press **Y** to return. Enter at up to 30 km/h. Stop on T3 with F1 clear of the last points. Secure B17 with its handbrake. Uncouple V43 from B17. Leave the freight wagons together.

An electric locomotive needs wire all the way to a place where the whole train can stand clear. Press **J** or click the **K** signal ahead to request departure. To cancel unused clearance, stop, brake and click the green **K**.

The other tasks serve East2, shunt a diesel from T4 to T3 on sight, deliver a wagon to Goods and practise shunting onto wagons. The diesel can use the bare section of X1. You only need to mark the rear for a departure onto the line.

## Run around and couple

Leave the secured wagons on T1. Run the engine around on T2, clearing both switches. If you need to pass an exit, use [a line shunt](#shunting-beyond-an-exit). Once clear of the points, stop, press **X** and set the points for T1. The occupied road holds the entry or low signal at red.

With the driver aboard, power off and at least half brake, press **Shift + J** in the cab or at the station desk. Check the named wagon. Red and white together permit a single approach at up to 10 km/h, including a return from the line. A red light alone still means stop. Click the red and white signal on the desk at a braked stop to withdraw unused permission. Reversing ends the move.

To try just the final move, run **Shunt to B17** in **Freight reception**. Keep P1 straight. Request the shunt and close up at up to 3 km/h. Let the buffers settle, climb down, remove any board at the joint and couple. Release B17's handbrake. Fit the board to F1 and change direction. Request departure to West Mill. Secure both wagons together on A1 and uncouple V43.

## Factory deliveries

[Preview Works district](https://lukacslacko.github.io/industry/play/?yard=works). Choose **Industry exchange** for open work or **Crude to the chemical works** for a delivery. D1 starts coupled to T1. Load with **R**. Leave the points straight. Press **J** for L1, keep to 10 km/h and check B2. Stop before G1 and open the gate. Centre T1 at Crude on C1, unload with **R**, secure T1 and uncouple. In the open shift, secure D1 and use **N** for the teal diesel. Shunt the hopper on C3 between the two hatch marks at Plastic. Check **Freight** for ready loads and orders.

To build your own, place a station and its sidings. Select **Industry → Chemical plant** three times. Set **Delivery point** to receive crude oil, load granulate and receive cable reels respectively. Give all three the same **Works name**. Terminals stay independently editable. Use another name for a second plant at the same station. Unnamed cable factories keep their individual stock unless split into specialist points.

Place a **Gate** on the lead and draw a **Fence** across it. The posts leave an opening. Choose **Building** for the local office. Set a diesel's **Livery** under **Vehicle**. Put a K exit at each connecting track end. In **Network** choose **Line use → Shunting** before linking them, or select an existing link to change it. Set the wires separately. This type has no E or TH. At a braked stop with the driver aboard, **J** reserves the whole link. The other end waits until you cancel or the rear clears into either station.

[Factory deliveries in the rulebook](rules.md#factory-deliveries) lists ingredients, wagons and stock timing.

## Shunting beyond an exit

Set the route to a connected **K**. Stop with the driver aboard, power off and at least half brake. Press **Shift + J** or Shift-click the exit on the **Y** desk. Check the exit number and the distance in the reply. Red and white together permit a move at up to 10 km/h without a tail board. Cancel unused permission by reversing or clicking that exit at a braked stop.

Stop before **TH** (tolatási határ) on your right, opposite **E**. Each limit is 450 m or 45% of the line from its own exit, whichever is less. Press **X** to return. Check for red and white at **B** on a clear route. For wagons on the receiving track, request the approach separately with **Shift + J**.

Each station can reserve its own end. The line stays closed to ordinary departures until all shunting trains have returned behind their exits or cancelled unused permission. Gold marks the reserved line and the local TH on the desk. Secure a train with **P** before handing over with **N**. Automatic passenger trains can run on other routes.

## Station and shunting signals

A connected boundary has a **K** (kijárati) exit and a **B** (bejárati) entry on opposite sides. Each has a white shunting lamp below its nameplate. The exit clears on request when the line is empty. The leading buffer returns it to red. The entry checks the route set by the points and the space available for the approaching train, up to the first facing shunting signal. A wagon fouling the route at a junction also holds the entry red. The side panel shows the reason, usable length and train length. Select a signal on the live plan to check it.

Each linked entry gets an **E** (előjelző) repeater up to 450 m back along the line. White predicts green, yellow and white predict yellow, and yellow alone warns of a stop. The repeater gives no movement authority. Green at **B** clears a straight route. Yellow clears a diverging route at 30 km/h from the signal until the last buffer clears the diverging points. All turns through switches and double slips have the same speed limit in either direction.

Ordinary tracks allow shunting on sight. Choose **Track use → Main / through** to protect approaches from connected tracks. A blue edge marks the through track. Automatic heads move with their junctions. On a ladder, one head before the first points protects the selected route through the slips. Hover over the signal to see which tracks it protects. **Add through track** on a switch extends the physical rail. **Track use** decides how it is signalled.

To subdivide a plain track, click it with **Signal**. The two heads govern opposite directions. Select a head to change direction or remove the pair. Drag the head to move it. Keep both posts clear of buildings and platforms.

Stop at upper red alone. Lower white alone clears the next section. Shunting signals follow the points and track occupancy independently of the reverser. At a pair, the train's position determines which head can clear. Check **Y** for the selected route or obstruction. Passing white locks the route until the last buffer clears the points or the whole train backs behind the signal. Changing engines leaves that route reserved for the original train. Check gates and road crossings separately.

[**Preview Station signals**](https://lukacslacko.github.io/industry/play/?yard=signals) or open the [yard file](../yards/signals.json). Choose **Open in editor** and a task.

- **Shunt from B2 to B1** starts facing away from P1. Set **P1** to diverge. H-P1 turns white. Press **X** and back onto B1. Stop between P1 and K2 with the whole diesel off the points.
- **Receive freight before H1** starts on A1. Fit the board to F3 and request K1 with **J**. Entry B2 clears for track B1 even with F1 parked beyond H1. Bring V1 to 633 m on B1, short of H1.
- **Divert to B2 and cross R1** starts with B17 occupying B1. Fit the board on D1 and press **J**. Entry B2 remains red until you set P1 to track B2. Hold R1, wait for the rail lights to turn green and stop at 756 m on B2. Reopen R1.

## Terrain

Use **Terrain** to work on the landscape without losing the current station view. The whole district shares the same terrain. Moving a station leaves the landscape in place. A click on a feature in the list fits it on the plan.

Select a feature, then drag the shape to move it or a gold handle to resize it. **New shape** changes the contours, bends or outline within the same bounds. With **Snap** on, river ends snap to nearby river ends. Moving a river preserves its bends. Roads and tracks get bridges across water. Ridges taper into cuttings near the railway, water and buildings. Tracks stay level.

Choose **Field** and mark two opposite corners. Select wheat, row crops or ploughed soil. Rows follow the longer side until you set a direction. The 3D view leaves space for track, buildings, roads, woods, water and steep slopes. Each field can be changed or moved separately.

![The Riverside line crossing the river between fields and wooded hills](../docs/images/fields.webp)

## 3D preview

Press **V** or choose **3D preview** at any stage, even before placing a train. The preview uses the task’s starting positions and includes proposed street lots near the centre of your plan. It leaves shift progress alone. Select a piece on the plan first to frame it, or use the location menu in the preview.

Choose a diagonal to see the whole ladder or a switch for a close-up. A double slip has one lever and one view. The menu lists each line by its ID and both stations.

Drag to orbit and scroll to zoom. Pan with **WASD**, the arrow keys or Shift-drag. **H** hides or shows the controls. Click a placed town piece to edit it in the plan. Press **Esc** or **V** to return without selecting anything.

## Streets and buildings

In **Town**, draw a **Road** or select an existing one. Choose **Populate street** for one road or all roads at this station. Pick village, town centre, industrial, mixed street or gardens and parks. Choose low, medium or high density. Left and right follow the direction from the first point to the second. The arrow on each footprint faces the road.

**Include parked vehicles** adds cars, buses and lorries along clear kerbs. When placed by hand or dragged onto a road, a vehicle snaps to the nearer lane. Use the inspector to fine-tune its position and direction. Parked vehicles stay still during a shift.

Green outlines show the proposal. **New mix** changes the selection. **Add pieces** commits the proposed lots in one undo step. Existing pieces stay in place. The generator skips railway clearances, riverbanks, occupied lots, roads, sites and fences. A busy road may have little space left.

Use **Place piece** then **Browse pieces** to see each model, its variants and dimensions. Press **R** to rotate. Select a piece on the plan or in the list to locate it, drag it, edit its coordinates, change type or variant, place another copy or delete it. **Esc** returns to selection.

Drag a selected road to move it or use its gold handles to change its length. Changing or removing a road leaves the separate pieces in place. Use **Platform** and **Industry** for operational stops. Select a platform and choose **Add station building** to put an editable building behind it when space permits.

## Sajó valley

The [sample](../yards/district.json) has two tasks. For freight, set **Start load** to plastic granulate on a hopper and iron sheets on a flatbed. Add **unload** at a cable factory for each wagon. Add **load** there for the flatbed. Each pair of inputs supplies one flatbed of four cable reels. Press **R** at each centre mark with power off and at least 50% brake. Reuse the flatbed without moving between unloading and loading. Return, secure the wagons and detach the engine.

For passenger service, leave a gap between the set and other vehicles. Other trains can use the same yard. Attach platforms to the station tracks. Select the train, **Add call** for each stop and choose the platforms in order. Include the starting platform for boarding there. Leave room for the full 35.2 m train.

Each platform adds yellow stopping marks for both directions in 3D. In the leading cab, press **Z** to face the desk. Stop when the yellow sleeper end outside the right rail touches the bottom of the windscreen. With power off and at least half brake, **R** opens the platform-side doors for six seconds.

## Build a first yard

1. Save the current draft with **Save JSON**, then choose **New**. Place a station and click its name to edit it. Extend the starter track to about 220 m with **Track**. Drag blank paper to pan and use the wheel to zoom.
2. Choose **Switch**. Start about 75 m from the left end of the track. Move to the first guide dot above and to the right, 30 m along and 6 m across. Click to finish. Drag the gold **+** at the bend to draw at least 60 m of siding. You can also draw the siding first and drag a diagonal between the two tracks.
3. Use **Industry** to place a warehouse near the far end of the siding. Choose a point with 10 m clear on both sides. Attach a platform to the first track if desired. Draw a road across a clear straight with two clicks. Roads join at intersections and a road crossing rails gains a crew control. Use **Gate** to place a separate manual gate on a clear straight. Click or drag it to change its position.
4. Place a diesel near the left end. Add a boxcar about 12 m farther right to snap the buffers together. Select the car, set **Start load** to **Loaded**, add **unload** at the warehouse and set the siding as **Destination**. For an exact delivery, specify the warehouse centre. Use **Tasks** to duplicate or add another task on this map.
5. Select and drag sites and vehicles to move them. Edit numbers in the inspector for fine adjustments. Drawing from the end of a track extends it. Use Undo and Redo for changes, including replacing a layout. **Start shift** uses the selected task. An empty goal list offers **Free shunt**.

## Ladder yard

Choose **Examples → Four-track ladder** to try [the four-track transfer](../yards/ladder.json). D07 starts on A. Set **P1** to diverge onto X1. Leave **P2** and **P3** straight. Reverse across T2 to the fixed bend into T3. Stop at B1, couple and release its brake by hand. Pull both vehicles clear onto A. Leave **P1** set, throw **P2** and reverse onto T1. Brake the wagon and uncouple.

At T2, **P3** operates both curves. Press **E** at the stand beside the middle of the crossing or select **P3** under **Route** while aboard. A vertical bar keeps trains on T2 or X1. A white X connects A to the left end of T2 and T3 to the right end. Both routes work in either direction. See [the two settings on page 23 of the illustrated rulebook](../docs/yard-rulebook.pdf#page=23) or [read the route descriptions](rules.md#operating-a-double-slip).

To take over V43, bring both crew members aboard, select the driver and stop with power off and at least 50% brake. Press **N** to open **Choose engine**. The shift pauses. Press **P** to set D07’s handbrake, then select **V43** with a click or the arrow keys and **Enter**. Press **P** to release V43’s handbrake. The red **P** above the gauges indicates a set brake. Choose **D07** from the same list to use **T** for the flagman.

To build a ladder, select a straight or choose **Track**. Under **Add parallel**, choose a side. **Track centres** defaults to 6 m. Use **−** and **+** for 3 m steps or enter a distance. Leave room for platforms and buildings. Repeat to add more tracks. They match the length of the selected straight and skip occupied rows. Each starts as an empty shunting track. You can also draw each straight yourself.

Short red strokes beside the rails show where a diagonal cannot start. Read the direction of each stroke at a 3 m grid point. A mark slanting down and right blocks that direction only. The marks cover the station with any tool selected. They check the first parallel track the diagonal reaches. On an empty side they use **Track centres**. Check the full preview when crossing several rows.

Choose **Switch**. Drag between two rows or click the first and last tracks. The diagonal runs 30 m along for 6 m across, plus 15 m for every extra 3 m. You can mix gaps in a ladder. The green **+** uses the chosen spacing and snaps to a nearby row. Finish a straight at the meeting point for a branch or draw across it for a through route. Two ends make a fixed curve, three a switch and four a double slip. A diagonal between two through tracks has a separate lever at each end.

To shorten a straight in **Select**, drag its red end or the gold **+** inward. Red dashes show the part that will be removed. Drag outward to extend it. For an exact length, click a free end section and enter the distance from the switch centre to the buffer under **Length (m)**.

To remove the entire end section, drag it to the first switch. You can also select the section and press **Delete** or **Backspace**. For example, click T3 between its left buffer and P6, then choose **Delete section left of P6**. If only the diagonal and the rest of T3 meet there, the turnout becomes a fixed curve. No extra straight is left behind. Check the list of affected items if prompted. **Undo** restores the whole edit. Use **Delete whole track** to remove the entire straight.

Continue from either end. A green **+** adds a row. Use the same action in the side panel if the ladder extends beyond the plan. Drag the gold **+** to draw a new siding. You can also draw another straight across the middle of a diagonal. The points update automatically.

Click the straight on either side of a switch. The highlighted section ends at the next switch or track end. For example, to receive an electric freight from a diagonal onto the right of T2, set **Right of P2** to **Wired** and **Left of P2** to **Bare**. Keep the route into T2 wired. The left side remains available for a diesel. A wire end does not divide the track into signal blocks. The track can stay **Shunting**. Moving the switch moves the wire end. Removing a switch between a wired and a bare section leaves the joined section bare.

Click between rows to highlight one section of the diagonal. Set **Wires** to **Wired**, **Bare**, or **Auto**. Auto follows the two sides that turn onto the diagonal. Choose **Through** for protected shunting approaches or **Shunting** for moves on sight. The **All** row changes that setting along the whole ladder. You can electrify the first two sections and leave the rest bare. The switch curves follow the adjoining pieces automatically.

In **3D**, follow the lower contact wire across a ladder. It runs straight from row to row. Parallel tracks share a crossbeam where possible. On tighter curves the supports are closer together to keep each straight span within reach of the pantograph.

Drag the diagonal to move it. **Delete** cuts the selected diagonal section. Open a row to **Cut** a straight in the direction shown. Any straight of at least 14 m left beyond the crossing stays in place. **Add through track** reconnects it. **Remove whole diagonal** keeps the tracks you drew. Older diagrams with diamonds, single slips or linked crossovers keep their existing routes and editing controls.

## Gömöri bend

Choose **Examples → Gömöri bend** to open the [example](../yards/bend.json). It takes a siding around a 56 m radius corner to a fenced elevator. Save the current yard first. **Undo** also restores the previous layout during the editor session.

1. Open **SH1** using the shed chain or its route control. Leave P1 straight. Bring D1 to H1, climb down with **G**, couple with **E** and release H1’s brake.
2. Select **H1** and **M** for the flagman. Hold **R1** before the leading buffers enter the crossing. Open **K1** at a stop. The road control and the gate work separately.
3. At M, align a hatch, stop with the brakes applied and press **R**. Move 5.5 m for the second hatch. Secure H1 and uncouple. Return D1 to 9 m on A. Close the gate and doors once clear and reopen the road before finishing.

Choose **90° turn**. Drag from inside a straight for a switch, or from a free end for a fixed bend. You can also click the start and the exit. The preview shows the arc and its radius. A switch keeps the original straight and adds one lever. Select the branch to set **Overhead wires**, **Track use** and **Switch control**. Drawing straight past the start of a fixed bend adds a switch. Trim that straight back to the switch to restore the bend. **Remove 90° switch** keeps the straights.

Aim toward the exit. Set **Exit straight** only if you want one. With the default of 0, select **Continue to 180°** for a matching second quarter. You can also start another turn or a straight directly at the tip. Deleting a free exit straight leaves the curve. Deleting a bend with no exit straight returns its signal to the surviving track. An attached line follows if there is room. If the editor needs to remove a line, it lists the affected items before you confirm. To use an existing straight, aim at its free end. You can draw the straights in either direction. The tangent must be perpendicular and its end the same distance from the start on each axis. **Curve** instead makes a lateral shift with two opposite arcs between parallel tracks. Both tools use a minimum radius of 50 m.

**Snap** toggles the 3 m grid, on by default. For a new straight, **Track** measures increasing distance from the first click toward the second. Extend a straight from either end. **Switch** works in either direction. Select a track to see its direction and usable lengths. The clearance measurements use the outer buffers. **Shed** snaps to a free end with at least 25 m of clear track. A diesel centred 9 m inside the end fits. **Fence** follows successive clicks until Esc. Draw across an existing gate or snap to its posts. Moving that gate also moves attached fence ends.

## Four hoppers, two spaces

The elevator at G is 24 m from the buffer stop. With either hatch under the spout there is room for one more hopper ahead of it. The order requires four loaded hoppers coupled together on B. It specifies no cuts, staging positions, route or order between wagons.

Press **Tab** to toggle the crew panel. **I** fills the screen with the 3D view and key hints. Press **I** again to hide the hints. A third press restores the previous panels. **Esc** leaves full screen.

The first limit is **R3**. To work it on foot, press **T** to take the flagman, then **G** to climb down. Press **Q** and walk along the hoppers with **W**. Hold **Shift** to run. At the yellow cabinet press **E** to hold the road. Check for the green lamp. Walk back to a step and press **G** to board. Or leave the flagman clear of the line and press **T** to return to the driver. The driver can also do the walk. With either person aboard, **R3 · Hold road** is a shortcut.

On foot, press **E** for the action shown below the view. When several fittings are in reach, scroll in first person or click **Next fitting** to choose one. **E** and **G** keep your viewing direction. To mark a handwheel, click its wagon. Click **↔** between wagons to mark the joint, or a route control to mark a lever, gate or cabinet. Use **Q** to face the mark. Each group you leave behind needs a handbrake set before you uncouple it. After coupling, release the brakes on the moving part by hand.

Watch the window beside either yellow handwheel. A red and white striped bar rises as the brake goes on. It drops out of view when released, leaving the window black. The plan marks applied brakes with a red **P**. Press **G** to board or climb down, even beside a handwheel or coupling. The flagman can use a clear corner step at up to 3 km/h. The driver uses a cab ladder at rest.

Use a road cabinet while rolling. Wait for every vehicle to clear the crossing before you reopen it. Stop and brake for a gate.

You can throw points while rolling once the route lock releases and the last axle clears the blades and check rails. Read the lantern along the rails. Straight shows a vertical bar and white uppermost on the lever weight. For diverging the lantern turns to show a horizontal bar on a simple switch or a white X on a single or double slip. The weight tilts with red uppermost. Read the number below it to identify the lever. Both ends of a linked crossover must be clear. Leave parked wagons beyond the white–black–white bar between the tracks. Their buffers can still foul the other route after the lever unlocks.

**V** follows the flagman without switching roles. Scroll to zoom and press **V** to return. If you send H4 to G with P2 straight, the distance shown after protecting R3 is to a stop short of P2, measured from the leading buffers. Brake when the flag rises. Once P2 is set towards M, the distance is to the spout. **H** lists the keys.

**Spotting a hopper from the ground.** Leave the driver aboard. As flagman, stand at the marks opposite the silos, on the upper side of M on the plan. Press **U** if the driver needs to change windows. When the display reads **In sight**, use **1–3** for slow, normal or fast towards you and **4–6** for the same speeds away. Circles call the locomotive towards you and sweeps send it away. As the driver passes you, the flag changes from circles to sweeps at the same requested speed. Higher, quicker gestures mean faster travel. **Space** holds the flag overhead to stop. The driver selects the direction and brakes before reversing. If the driver loses sight, the train brakes. Restore sight and give another signal to move.

Match the stripe below either numbered gauge to the white line between the yellow marks. The spout at 234 m lines up with hatch 1 when the car centre is at 231.25 m and hatch 2 at 236.75 m. Stop within 0.55 m with power off and at least 50% brake. Press **R** when prompted. After the gauge fills yellow, move 5.5 m, stop and press **R** again. Signal **1** or **4** to creep back. As driver, use **X** at rest to reverse. Both gauges must be full. Your shift save remembers the individual fills.

One solution, using the centres on the plan, is as follows.

1. **Hold R3**. Leave P1 and P2 straight. Select H3 and click A near 218 m, or set **Spot on A** to 218 and **Send flagman**. Use W for power and brake with Space. Keep speed down for the last few metres. Climb down and press E at the H3 wheel, then E between H2 and H3. Leave H3 and H4 on A.
2. Pull back until H2 clears P2. Set P2 towards M. Fill both hatches of H2 at G, then both hatches of H1. Both cars can stay coupled.
3. Clear P1 with the last buffers. Restore P2 and set P1 towards B. Put H2 near 244 m on B. Set the H1 brake and detach the diesel. Pull back clear of P1 and straighten it. Keep R3 held for moves over the crossing.
4. Approach H3 at up to 3 km/h. Wait for the buffers to settle. On foot, press E at the joint, then E at the H3 wheel to release its brake. Work H4 and H3 at G. Bring them onto B, couple to the waiting pair and release the H1 brake. Set the H3 brake, detach the diesel and reopen R3. Press O to review the order and finish with the crew panel.

This solution is exercised in the [simulation tests](../tests/yard.test.ts). The other two tasks are **Warehouse delivery** and **Timber and oil exchange**. For controls see [Open shifts](rules.md#open-shifts).

## JSON version 1

**Save JSON** writes one UTF-8 document containing the layout and every task. **Open JSON** checks structure and references before replacing the draft. The bundled [Sajó file](../yards/sajo.json) goes through the same reader. Copy it for another default or import a saved file in the editor.

Coordinates are metres. On the plan, X increases to the right and Y increases down. A straight's local X is distance along its heading. Local Y is the perpendicular offset to the right when facing that heading. Rotate the pair (X, Y) clockwise about the plan origin by the track heading. For example, V in Gömöri has heading 1 and offset −156. A vehicle at 63 m on V appears at (156, 63). Fields marked with a question mark are optional.

| Collection | Fields and meaning |
| --- | --- |
| Document | `version` equal to 1, `name`, `tracks`, `switches`, `curves?`, `roads`, `gates?`, `fences?`, `sites`, `tasks`, `stations?`, `signals?`, `shunts?`, `terrain?`, `town?` |
| Station | `id`, `name`, `x`, `y`. Coordinates give the station anchor. Optional `office` selects `hut`, `station` or `tower` for automatic placement. The first matching town building takes priority. Optional `numbering: "building"` orders T numbers outward from the building in the editor. Omit it for manual IDs. In a network, every track, road and fence names its owner with `station`. |
| Main signal | `id`, `rail`, `end`. Use 1 at the increasing end or −1 at the start. One ID names a boundary. For example, `S2` displays as K2 at the exit and, once linked, B2 at the entry and E2 at the advance signal. |
| Shunting signal | `shunts` stores `id`, `rail`, `x` and `facing` (0 for both, 1 for increasing distance, −1 for decreasing). Automatic heads follow the through tracks and switches. |
| Landscape | `id`, `kind`, `x`, `y`, `x2`, `y2`. River endpoints or opposite corners of a lake, wood, hill or field. Optional river `width` (6–100 m), hill `height` (1–400 m) and shape `seed` (unsigned 32-bit integer). A field accepts `crop` (`grain`, `green` or `soil`) and `rows` (`x` or `y`). |
| Town piece | `id`, `building`, `x`, `y`, `heading` (0–3, front faces up, right, down or left), `variant` (0–5), `station` in a network. See [piece types and lot dimensions](../src/yard/lots.ts). |
| Track | `id`, `start`, `end`, `y`, `heading?`. Headings 0–3 mean right, down, left and up. Defaults to 0. Parallel rows need at least 6 m between centres. **Add parallel** uses 3 m steps. A zero-length track represents a curve tip, open switch end or joint. Optional `through: true` protects approaches to this track. A temporary approach has `support: true` until extended. Tracks, curves and switches accept an optional `wired` boolean. On a straight, it applies at `start`. The optional sorted `wireBreaks` array lists the local metre positions of switches where the state changes. A double slip has a single boundary at the centre. |
| Curve | `id`, `from`, `to`. A station curve joins two straight track ends. Optional `fromEnd` and `toEnd` select the physical ends, defaulting to 1 and −1. Their headings and endpoints determine the arc geometry. |
| Line | A curve with `line: true` joins two signal positions. Optional `shunting: true` makes a shunting line. `wired` overrides the default for either type. Both tracks can belong to one station. For return loops or detours, `alignment` records the [tangent arcs](../src/yard/alignment.ts). Its optional `via` array stores up to 12 intermediate circle centres with `x`, `y` and signed `turn`. The editor computes the tangents between them. |
| Switch | `id`, `from`, `to`, `at`, `dir`. Optional `span` is the distance between the toes of a regular switch. Older snapped turnouts use 45 m at 9 m spacing or 60 m at 18 m spacing. Without `span` the legacy distances are 43 m and 59 m. Use 1 for increasing distance and −1 for decreasing. A switch to a diagonal represents a single tangent arc. Its `from` is the row and its `to` is the diagonal. |
| Diagonal | `diagonals` stores each oblique track once. `origin` and `y` anchor distance zero in station coordinates. `start` and `end` are distances along it. A signed `slope` of ±5 spans 5 m along per metre across. New diagonals have `grid: true` for a 6 m toe offset and `automatic: true` to fit the connections when a row changes. Optional `sections` use local `start` and `end` distances between crossing centres and optional `wired` and `through` booleans. A diagonal made from a regular switch follows that switch’s existing tangent. Older `ladder` route lists import at their existing ±3 pitch. |
| Road | `id`, `x`, `y`, `x2`, `y2`. Horizontal or vertical. Joined straight segments over parallel rails share one crossing. Hold traffic at either outside cabinet and wait for every track to clear. |
| Switch and crossing controls | Optional `remote` boolean on switches and roads. Omit for remote operation. A value of `false` on any arm or road segment requires local operation of the shared control. |
| Gate | `id`, `rail`, `x`, `shed?`. Gates start closed. A shed uses 1 at the start or −1 at the end, with doors 19.9 m inside that end. |
| Fence | `id`, `x`, `y`, `x2`, `y2` in plan coordinates. Fence segments end at gate posts. |
| Site | `id`, `kind`, `rail`, `x`, `side`. Use −1 on the left and 1 on the right facing increasing distance. Use grain, mill, oil, food, logging, sawmill, furniture, mine, foundry, port, chemical, cable, warehouse, timber or platform. Optional `berth` restricts the point to one compatible cargo. Optional `plant` groups matching points at a station. |
| Task | `name`, `stock`, `goals`. Tasks share geometry. Each has its own vehicles. |
| Vehicle | `id`, `kind`, `rail`, `x`, `loaded`. Choose diesel (11.6 m), electric (14.6 m) or passenger (35.2 m). Wagons are 12.4 m long. Choose hopper, box, flat or tank. Loaded is a boolean. A loaded wagon can specify `cargo`. For hoppers use grain, ore or plastic. For flatbeds use logs, boards, iron or cable. For tanks use oil or crude. For boxcars use goods or flour. Diesel `livery` can be red, blue, teal, green, orange or maroon. |
| Goal | `car`, `work`, `rail?`, `x?`, `loaded?`, `group?`. One goal per vehicle. The centre tolerance is 1.25 m. Without an X, the whole vehicle must fit on the named straight clear of points. |
| Work entry | `site`, `action`. Use load or unload for goods. Grain accepts load only. Use stop for a platform call. |

A boxcar goal can require unloading, reloading and leaving with a specific group.

```json
{
  "car": "B17",
  "work": [
    { "site": "W", "action": "unload" },
    { "site": "W", "action": "load" }
  ],
  "rail": "B",
  "loaded": true,
  "group": "Out"
}
```

The game counts completed work in list order per car. Other moves and operations can intervene. For a load requirement with a free choice of site, set the end load and leave the work list empty. A named group must contain exactly its assigned wagons, in any order. Every goal wagon must finish detached from the engine. A powered vehicle goal can specify a parking position. Work takes six seconds per wagon. Goals look at the actual completed transfers and current state, independent of the flagman’s target.

A passenger vehicle can include a `timetable`. Its `auto` flag assigns the initial driver. The `period` is 1–1440 whole minutes. Up to 32 ordered `calls` reference platform IDs. Each `arrive` and `depart` is an integer from 0 to 86399 in local seconds since midnight. Calls may cross midnight within the cycle. The platform supplies the station and track, so moving or renaming it updates the service. Saved shifts include the current call, actual stop, driver, progress, route and outstanding authorities.

## Limits and storage

- IDs allow 1–10 letters or digits, with hyphens and underscores after the first character. Infrastructure IDs are unique across the layout. Vehicle IDs are unique per task. Names allow up to 60 characters.
- Files are limited to 1 MB, 64 stations, 256 main signals, 512 shunting signals, 256 landscape elements, 320 tracks, 96 switches, 32 diagonals, 160 curves, 512 roads, 3,500 town pieces, 160 fence segments (under 5 km), 160 gates including sheds, 160 sites, 32 tasks, 32 vehicles per task and 32 operations per goal. Keep coordinates within ±25,000 m. Straight tracks, curves and station links share a 100 km budget. Roads and rivers each have a separate 100 km limit. On long lines the live plan follows the crew. The order shows the whole network.
- Invalid geometry and unfinished tasks can be saved as drafts. The active task must pass the layout checks to run. Checks cover connections, overlaps, stock, work compatibility and local clearances. They cannot prove that every puzzle has a solution. Leave room to clear the points and reverse.
- The browser stores the draft and per-task progress separately. A changed layout or task starts a fresh shift. Restore the same definition to resume the old one. **Esc → Restart shift** clears progress for the current task. Export JSON to share initial conditions or keep a backup. Live progress stays in this browser.
- Older Ladder layouts import with individual switches. If the editor finds a shift saved with whole routes, **Restart shift** starts from the task’s initial positions and leaves the old save intact. **Resume shift** takes priority when the converted task has its own progress.
- Custom layouts use horizontal and vertical straights, quarter circles and paired arcs. Couplings, wagon brakes and local controls require ground work. The numbered jobs retain the station timetable, road traffic and detailed loading sequences. The editor runs one player-controlled train at a time. Each interstation line is a single block.
