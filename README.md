# Industry

[**Yard editor**](https://lukacslacko.github.io/industry/) · [Numbered jobs](https://lukacslacko.github.io/industry/play/) · [Illustrated rulebook (PDF)](https://lukacslacko.github.io/industry/yard-rulebook.pdf) · [Concept art and storyboards](https://lukacslacko.github.io/industry/gallery.html) · [Issues](https://github.com/lukacslacko/industry/issues)

A 3D browser game about shunting freight wagons between a railway station and nearby factories. The setting draws on the area around Miskolc–Gömöri in northeast Hungary.

## Yard editor and open shifts

[Station layouts (PDF)](https://lukacslacko.github.io/industry/station-layouts.pdf) has 30 illustrated plans, one per page. [Download the editable layouts (ZIP)](https://lukacslacko.github.io/industry/station-layouts.zip) and choose **Open JSON**. The five-station example connects the town on page 28 to a foundry, a chemical plant and two passenger stops.

[![Diesel and freight wagons beside the ladder at Junction, seen in the yard editor](docs/images/junction.webp)](https://lukacslacko.github.io/industry/play/?yard=junction)

[Preview Passing trains](https://lukacslacko.github.io/industry/play/?yard=commuter) to [run a repeating timetable](design/yards.md#passenger-timetables). Choose **Open in editor** and start the shift. Drive D1 while two automatic passenger trains meet at Linden. **Shift + T** opens the live timetable and driver controls. **N** lets you ride with another crew.

[Preview Works district](https://lukacslacko.github.io/industry/play/?yard=works) to move crude oil through a gated factory, work a logging camp or make cable reels. [Factory deliveries](design/yards.md#factory-deliveries) explains how to set up delivery points and connect stations by shunting lines.

[Preview Freight reception](https://lukacslacko.github.io/industry/play/?yard=freight) to receive a V43 on a wired shunting track beside a passenger train. Choose **Open in editor** and run the first task. Fit the board to F1, return to the cab and press **J**. Press **Y** for the [station master](design/yards.md#receive-a-train). At East Yard click **P1** and **P4** and leave **P2** straight to reach **T3**. Yellow and white at E2 warn of a yellow entry at B2 for 30 km/h.

For [coupling after a run-around](design/yards.md#run-around-and-couple), choose **Shunt to B17** in the same yard. Stop and brake, then press **Shift + J** in the cab or at the station desk. Red and white together permit 10 km/h to the wagons. Close up at 3 km/h or less.

[Preview Branch and loop](https://lukacslacko.github.io/industry/play/?yard=junction) to try a four-track ladder and a station with three exits. In the location menu, choose **Diagonal · X1** for the ladder or **Double slip · P2 · T2** for the blades and lever. Choose **Open in editor** and click **Junction** to edit the [ladder on page 25](docs/yard-rulebook.pdf#page=25). For the [passenger run](design/yards.md#drive-the-circuit), choose **West to Lakeside via the loop** under **Active task**.

[Preview Riverside line](https://lukacslacko.github.io/industry/play/?yard=riverside) to explore two stations, a 2.6 km line and editable streets. Drag to orbit, scroll to zoom and press **H** to hide the controls. **Open in editor** loads the example. **Undo** restores your previous plan.

[Open the editor](https://lukacslacko.github.io/industry/play/?yard) or choose **Editor** in the game. In **Network**, place a station, then click its name or track to edit that station. Drag to lay a track or click both ends. Select it and use **Add parallel** to lay matching tracks on 6 m centres or choose a wider gap. Choose **Switch** and drag a diagonal between parallel tracks. Two ends form a curve, three a switch and four a double slip with one lever. A green + continues the diagonal. Drag a gold + to extend a track. Use **Curve** for an offset between parallel tracks. With **90° turn**, start inside a straight for a switch or at a free end for a fixed bend. Add roads, gates, fences, sheds, platforms and industries. Under **Tasks**, place vehicles and choose their initial loads, work and final positions. Leave goals empty for free shunting.

**Town** lets you [populate streets](design/yards.md#streets-and-buildings) by type, density and side. Use **Place piece** to add individual buildings, trees, street furniture and parked vehicles. Drag to move or press **R** to rotate. In **Terrain**, draw hills, woods, fields, lakes and rivers. Press **V** to preview a selection in 3D. Click a town piece in the preview to edit it.

Use **Network** to return to the district and choose another station. **Settings** opens the station name, location and file controls. Coordinates extend to ±25 km. Press **F** to fit the view or **/** to find an item or jump to coordinates. **Examples** opens the built-in layouts.

[**Station signals**](https://lukacslacko.github.io/industry/play/?yard=signals) has three short exercises. In the first, set **P1** to diverge and watch **H-P1** turn white. Press **X**, back onto B1 and stop before K2. The other exercises cover an occupied second section and a diversion over a two-track crossing.

Tracks start with shunting on sight. Select a track and set **Track use → Main / through** to add automatic low signals on approaches. Click along a straight with **Signal** to divide it into sections. At a station boundary, the exit starts red and returns to red as the train enters the line. The entry clears automatically if the selected track is free and the train fits up to the first facing subdivision. [Signal guide](design/yards.md#station-and-shunting-signals)

**Sajó valley** opens [two connected stations](yards/district.json). Choose **Cable reels for Gömöri** for electric freight or **Gömöri – Sajó Works return** for the two-car passenger train. Press **J** with the driver aboard to request departure. Red tail lights mark the rear automatically on the passenger set and on an electric locomotive running alone or pushing wagons. If a wagon or diesel is last, fit its tail board with **E**. Green at the exit clears the line up to the entry signal at the next station. At a platform or factory, stop on the centre mark and press **R**.

**Ladder yard** opens [a four-track transfer](yards/ladder.json). Set P1 for the diagonal and leave P2 and P3 straight to reach B1 on T3. After coupling, pull clear onto A. Leave P1 set and throw P2 for T1. To take over the electric, stop with power off and at least half brake. Bring the crew aboard and select the driver. Press **N** to open **Choose engine**, set D07’s handbrake with **P** and select **V43**. Release its handbrake with **P**. On the diesel, **T** switches between the driver and flagman.

The editor snaps to 3 m by default. Under **Add parallel**, set **Track centres** to 6 m or more in 3 m steps. Short red strokes along the straights show blocked diagonal directions at each grid point, with any tool selected. A diagonal runs 30 m along for 6 m across and 45 m for 9 m. A ladder can cross different gaps. Select a section between two tracks to set **Wires** and **Track use** independently. Choose **All** to change the whole ladder. Drag to move it or cut a section while keeping the drawn tracks. Open a row to cut one arm. **Add through track** rejoins it. Select a 90° turn with zero exit length and choose **Continue to 180°**. Choose **Start load** while placing wagons or when editing them in **Tasks**.

On the **Y** station map, wide pale lines mark through tracks, thin grey lines mark shunting tracks and blue dashes show wiring. Read the same symbols on the switch number and the 3D lantern. A vertical bar means straight. A horizontal bar means a simple switch is diverging. A white X means a slip is diverging.

New stations start without main signals. In **Layout**, choose **Signal** and click each track end that will connect to a line. In **Network**, choose **Line** and drag between two green **K** markers. A gold dot marks an existing connection. Select a line and choose **Change end** to move its connection. In **Layout**, connected lines appear as read-only routes. Lines work both ways. Connect two ends of one station to form a return loop. For a third exit, draw a branch in the station. It can turn through 90° before joining a line. Use **Overhead wires** on each track or connection. Select a diagonal to change **Wires** and **Track use** independently between each pair of tracks. New station tracks start bare and interstation lines start wired. [Network and service guide](design/yards.md#connect-stations)

To [shunt beyond an exit](design/yards.md#shunting-beyond-an-exit), set the route to **K** and request **Shift + J** at a braked stop. Red and white permit up to 10 km/h. Stop before **TH** opposite the advance signal **E**. Press **X** to return and check the entry **B**. Ordinary departures with **J** wait until both ends have finished shunting.

**Gömöri** opens [Gömöri bend](yards/bend.json). Open the shed doors at SH1, take H1 around the 56 m radius curve, protect R1, open K1 and fill both hatches at M. Leave H1 secured and return D1 to the shed. The layout is inspired by the industrial approaches to Gömöri station.

**Sajó** opens [Sajó industrial sidings](yards/sajo.json). Try **Warehouse delivery** for one move, **Timber and oil exchange** for mixed loads or **Four hoppers, two spaces** for a short elevator siding. Press **O** to check the order. Select a wagon and a destination to send the flagman. You decide where to split, park and reassemble the train.

**Custom yard view.** Drag or use the arrow keys to look around. Each crew member keeps their own view. Press **.** to toggle the centre dot and **Tab** to hide or show the crew panel. **I** cycles through full screen with key hints, a clear view and your previous layout. Press **Y** to open or close the station map. **Esc** closes the map first when the browser allows it.

**Local controls.** In the editor, select a diagonal, switch or crossing road. Choose **Local only** to require a crew member at a lever or cabinet. The [station map](design/yards.md#station-map-and-local-controls) marks these with a hand. Existing yards default to **Remote**.

**Working R3.** Press **T** to take the flagman and **G** to climb down at a stop. Press **Q** to face the yellow cabinet, walk there with **W** and press **E** to hold road traffic. Road traffic stops before the first track in each direction. Vehicles already on the crossing clear every track before the rail lights turn green. Press **T** to return to the driver. You can use the cabinet while rolling. Wait for the last buffer to clear before reopening. You can also select **R3 · Hold road** while aboard.

Press **H** for the key list. On foot, press **E** for the action shown below the view. If several fittings are in reach, scroll in first person or click **Next fitting**. Press **G** to board or climb down. Both **E** and **G** keep your viewing direction.

Set a handbrake on each group staying behind, uncouple at the buffers and release the brake by hand after recoupling. Check the window beside the wheel. Red and white stripes mean applied. Black means released. The plan marks applied brakes with a red **P**. Press **V** to follow the flagman, scroll to zoom and press **V** again to return. When a switch would send the train the wrong way, the flagman calls a stop before it. See [Open shifts](design/rules.md#open-shifts).

**Loading at G.** Leave the driver in the cab. Stand at the white mark opposite the silos as flagman. Press **U** to change the driver’s window if needed. Signal **1** to creep towards you or **4** to creep away. Use **Space** to stop with an empty hatch gauge between the yellow marks. Press **R** once stopped and braked. The gauge fills yellow. Move 5.5 m to the other hatch and repeat. If the driver loses sight, the train brakes. Move into view and signal again.

**Save JSON** exports the layout and all starting tasks. The game keeps your current shift separately in this browser. See the [editor guide and file format](design/yards.md) for controls, limits and a worked example.

**Sound.** The active crew member hears the engine, brakes, wheelsets and working machinery from their own position. Lean out to hear more of the yard. Switch crew with **T**. The game synthesizes the sound locally, including offline.

## Playable jobs

Use a desktop browser with WebGL 2. Press **J** to choose a job and **L** to open the [yard rulebook](design/rules.md). Each job has a separate save in browser storage.

- **07 · Deliver B17.** Couple the boxcar on track 4 and bring eight pallets of packaging to warehouse W. Stop with the sliding side door alongside the high platform, secure the wagon and pull clear. Press **C** to watch the crew unload.
- **08 · Collect B17.** Start after the crew has loaded six outbound pallets and closed the door. Collect the wagon, protect the crossing from the works side, draw clear of J3 and push B17 onto track 3. Couple it to empty T21, secure the pair, detach the diesel and pull clear. You can start this job directly or choose **Collect B17** on the delivery record.
- **09 · Shunt from the shed.** Press **E** at the yellow chain to open the doors. Board, connect the battery, start the diesel and wait for air. Take the engine to track 4, couple B17 and stage it clear of the road. Secure it, detach and shut down the diesel inside the shed. Climb down and pull the chain again to close up.
- **10 · Deliver T21.** Take 24 t of vegetable oil from track 4 to depot L. Release road traffic once the train clears the crossing. Close the works gate. Leave T21 coupled, walk to I1 and set the points by hand. Spot the tanker at the pump, secure it and pull clear. Press **C** to watch the crew connect the hose, transfer the oil and stow the hose.
- **11 · Receive a freight.** Radio for the electric on freight track 3. Set B17’s brake and uncouple the electric. Take both wagons to the works. Follow the signaller on G32 to crane F. After the split, wait for him to walk back to B17 and guide you to warehouse W.
- **12 · Make up the return freight.** Push B17 up to G32 and press **K** to send the signaller to the coupling. Draw up to the works gate or walk to the cabinet. Place both loads on track 3, withdraw clear of J3 and call the electric. Couple it to B17 and release B17’s brake.
- **13 · Load the grain hopper.** Collect empty H43 beyond the timber crane. Pull clear of I2 and set the hand points for grain elevator M. Stop twice under the same spout and press **R** for each 16 t load. Return the wheat to track 3 for electric pickup.
- **14 · Turn the freight around.** Receive B17 and G32 from track 1 onto 3. Serve F and W, wait for both loads and bring back the same wagons. Leave room for the electric at the G32 end. Withdraw past J3 and park on the works lead beyond signal W. Press **R** and watch with **C** as the electric runs around on 4. Couple it to G32 and release B17’s brake for the return on 2.

**Station layout.** From the station building, 1 and 2 are right-hand through tracks on either side of an island platform. Trains run towards the shed end on 1 and the road end on 2. Crossovers at both ends connect the main lines to freight tracks 3 and 4. Press **O** for the map and timetable. Passenger trains alternate each minute from 0:32. The station holds conflicting movements.

**On foot**, press **Q** to face the gold arrow. Walk there with **WASD** or hold the **Walk** button. Press **G** at the cab ladder. Use **E** to operate equipment. Climbing down leaves you at the foot of the ladder. Walk to the coupling, handbrake or crossing cabinet, then walk back to board.

**At the road**, press **E** on foot at the W cabinet. A red lamp above the white X means stop. Green means road traffic is held and the crossing is clear. Walk to the yellow handwheel and press **E** to open the works gate. In 08, 12, 13 and 14, you can also open the gate first from inside the works. Hold traffic separately and check for green. Radio for the neck before passing signal W on the works lead. Ignore T4 there. Its arrow points to track 4.

**After crossing**, wait for the last buffers to clear. The cabinet works on the move. Stop and brake to work the gate. On the way in, release traffic at the far cabinet, then shut the gate at its wheel once the train is clear. On the way out, look for **Stop · Road** from the last wagon. Press **T** to switch to the signaller, **G** to step down, then walk back and shut the gate. Release traffic at the station-side cabinet. Press **T** to return to the driver, or assign both tasks from the cab with **K**. Watch for **Stop · J3** when the last buffers clear the points. The station protects tracks 1–4. A request at W or a station route stops road traffic outside all five tracks. Each rail route still needs its own clearance.

**Work as a pair.** Press **T** at any time to switch between the driver and the flagman. Both stay where you left them until they move or start an assignment. Either can work the ground equipment. In 13, pull back at a crawl. Use **T** and **G** to step off H43, **Q** to face I2, then walk up and press **E** once the last axle clears the points. Signal stop with **Space**. You can also stop and send the flagman with **K**.

On the step, press **F** to look between the driver and the track. The flagman normally rides the far wagon and faces the direction of travel. Circles mean towards the flagman, sideways sweeps mean away. As the driver passes a flagman on foot, the gesture changes from circles to sweeps. The train keeps its direction and requested speed. Gesture height and pace increase with speed. A steady flag overhead means stop. After leaving the last wagon for unloading the flagman can guide the light diesel from the long hood.

| Control | Action |
| --- | --- |
| Drag or arrow keys | Look around |
| . | Show or hide the centre dot |
| Shift while walking | Walk faster |
| Q on foot | Face the destination or inspect nearby equipment |
| E on foot | Use equipment within reach |
| G as driver | Board or leave the cab when stopped and braked |
| A / D in the cab | Step sideways relative to the view. Hold to lean out. Opposite key returns to the desk |
| Z / F | Return to the desk / switch between forward and rear views |
| C / V | Toggle the exterior camera / cycle through switch blades, crossing nose and cab |
| I then F | Toggle buffer view, then change ends |
| W / S in the cab | Add or reduce power by one notch |
| [ / ] | Reduce / increase the service brake by 20 percentage points |
| Space / X | Apply full brake / change direction while stopped |
| P / Y | Set or release the engine handbrake / operate battery and diesel in 09 |
| T / K | Switch crew members at any time / assign wagon work, points, return crossing or electric handover |
| G as flagman | Board the nearest corner step or step down at up to 3 km/h |
| U as driver / flagman | Send the rider around the stopped train / move the driver to the other window |
| 1 / 2 / 3 as flagman | Towards me · slow / normal / fast |
| 4 / 5 / 6 as flagman | Away from me · slow / normal / fast |
| Space as flagman | Stop |
| W / S on the step | Normal / slow in current direction |
| R | Call for authority, a route or the next hopper fill |
| B / M | Sound the horn / mute audio |
| J / O | Choose a job / open the order and live track diagram |
| H / L | Show controls / read the yard rulebook |
| Esc | Pause, resume or restart |

Drag the black handle up or tap **W** to release the brake and add power. Drag the red handle for variable braking. The percentage shows the command. The red bar shows cylinder pressure. Full application takes 1.35 seconds with the diesel alone and 2.21 with two wagons. Release takes 1.9 to 3.06 seconds. Use **Space** for full braking. If you pass the door mark, stop, change direction and ease back.

**Speed and score.** The speed guide is advisory. Brake early and use notch 1 for the final approach. Wait for the buffers to compress and settle before coupling. First contact or an enforced stop at a movement boundary above 3 km/h deducts two points per excess km/h, rounded up. Passing a red signal costs 30 points, entering an unprotected crossing costs 40 and hitting the shut works gate costs 50. After a violation press **X**, ease back clear and brake. Open **O** after completion for the score.

The numbered orders use a fixed layout, animated ladder climbs and a simplified interlocking. Order 08 skips the warehouse turnaround and starts with T21 already on track 3. Order 10 starts separately with T21 loaded on track 4 and uses a timed transfer. Orders 11 and 12 are independent shifts either side of the timber processing and warehouse turnaround. Order 13 starts with an empty hopper on the storage track and uses two timed fills. The office, station expansion and detailed factory processes remain in the [full shift plan](design/shift.md).

[![A red shunter, tank wagon and boxcar in the station, with an industrial branch crossing the road toward a warehouse](docs/images/district.webp)](https://lukacslacko.github.io/industry/gallery.html)

## Planned full shift

Collect a written order in the station office. Request routes by radio, drive the shunter and get down to work the couplings and brakes. Beyond the station boundary, operate local points, gates and crossings. Leave a boxcar at the warehouse and a tanker at the pump. Collect the released wagons in the order needed for the departing train.

| Design | Contents |
| --- | --- |
| [Concept art and storyboard sheets](art/README.md) | Full-resolution images and notes for all 40 frames |
| [Order 07](design/shift.md) | Wagon list, track diagram, movements and a recovery case |
| [First-person driving](design/driving.md) | Boarding, looking around, [operating the desk](art/cab-controls.png), switching views and climbing down |
| [Map planning](design/planning.md) | Station extensions, preset yards, a separate yard designer and free-form plots |
| [Railway operations](design/railway.md) | Control boundaries, brake and coupling state, sources and test cases |
| [Freight dispatch and shunting crews](design/freight-dispatch.md) | Proposal for dispatching ready trains, assigning wagon orders and resolving conflicts between crews |
| [Industries and streets](design/district.md) | Site types, delivery policies, local crews, layout tools and future worker roles |
| [Browser app](design/web.md) | Proposed 3D runtime, simulation, saves, testing and Pages deployment |
| [Development plan](design/roadmap.md) | All [32 issues](https://github.com/lukacslacko/industry/issues) across [three milestones](https://github.com/lukacslacko/industry/milestones) |

## Scope

1. **Railway shift.** Start in a prepared district with working businesses. The player does the railway work while local crews handle cargo.
2. **District layout.** Extend the station and place complete yards on a grid with automatic road and rail links. Later, design reusable yards or draw plots and routes directly on the map.
3. **Factory and infrastructure simulation.** Model individual components, take over any worker’s tasks, manage production and build, extend, reconstruct and repair the district.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root run `npm ci`, then `npm run dev`. Open the local address shown by Vite.

- `npm test` checks the JSON format, custom shifts, all eight numbered jobs, overhead map orientation, oil and grain transfers and resumption, crew changes, walking and cab movement, switch geometry, signal positions, traffic and braking. The clearance test sweeps the [yard loading gauge](design/rules.md#loading-gauge) along each route and checks the vehicle models and moving flag.
- `npm run build` checks TypeScript and rebuilds `docs/play/`. Commit that directory with game changes for the current Pages deployment.
- `npm run preview` serves the production build locally.

## View the concept locally

Open [docs/gallery.html](docs/gallery.html) in a browser. The gallery has no build step or external runtime dependencies. GitHub Pages publishes `docs/` from `main` and opens the yard editor by default. Full-size PNG files are in [art/](art/).

## License

[MIT](LICENSE) · [Three.js license](public/three-LICENSE.txt)
