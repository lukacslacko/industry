# Yard editor and open shifts

[Open the editor](https://lukacslacko.github.io/industry/play/?yard) · [Sajó](../yards/sajo.json) · [Gömöri bend](../yards/bend.json) · [Operating rules](rules.md#open-shifts)

## Build a first yard

1. Save the existing draft with **Save JSON**, then choose **New**. Click the two ends of a straight track about 220 m long. The strip below the plan reports metres. Drag blank paper to pan and use the wheel to zoom.
2. Select **Switch**, choose a side and direction, then click about 75 m along the track. Allow 59 m for the curve. A new 74 m siding continues from its far end. If the curve meets an existing parallel track, the editor connects it. Use two such links to build a run-around loop.
3. Use **Industry** to place a warehouse near the far end of the siding. Choose a point with 10 m clear on both sides. Attach a platform to the first track if desired. Draw a road across a clear straight with two clicks. Roads join at intersections and a road crossing rails gains a crew control. Use **Gate** to place a separate manual gate on a clear straight. Click or drag it to change its position.
4. Place a diesel near the left end. Add a boxcar about 12 m farther right to snap the buffers together. Select the car, set **Start load** to **Loaded**, add **unload** at the warehouse and set the siding as **Destination**. For an exact delivery, specify the warehouse centre. Use **Tasks** to duplicate or add another task on this map.
5. Select and drag sites and vehicles to move them. Edit numbers in the inspector for fine adjustments. Drawing from the end of a track extends it. Use Undo and Redo for changes, including replacing a layout. **Start shift** uses the selected task. An empty goal list offers **Free shunt**.

## Gömöri bend

Choose **Gömöri** to open the [example](../yards/bend.json). It takes a siding around a 56 m radius corner to a fenced elevator. Save the current yard first. **Undo** also restores the previous layout during the editor session.

1. Open **SH1** using the shed chain or its route control. Leave P1 straight. Bring D1 to H1, climb down with **G**, couple with **E** and release H1’s brake.
2. Select **H1** and **M** for the flagman. Hold **R1** before the leading buffers enter the crossing. Open **K1** at a stop. The road control and the gate work separately.
3. At M, align a hatch, stop with the brakes applied and press **R**. Move 5.5 m for the second hatch. Secure H1 and uncouple. Return D1 to 9 m on A. Close the gate and doors once clear and reopen the road before finishing.

To make your own, choose **90° turn**, click a free end and move toward the intended exit. The preview shows the circular arc, its radius and the new straight. Click to accept. Set the straight length before placement. To use an existing straight, aim at the opposite free end. Its tangent must be perpendicular and its end the same distance from the start on each axis. **Curve** instead makes a lateral shift with two opposite arcs between parallel tracks. Both tools use a minimum radius of 50 m.

For a new straight, **Track** measures increasing distance from the first click toward the second. Extend a straight from either end. **Switch** branches along increasing or decreasing track distance. Select a track to see its direction and usable lengths. The clearance measurements use the outer buffers. **Shed** snaps to a free end with at least 25 m of clear track. A diesel centred 9 m inside the end fits. **Fence** follows successive clicks until Esc. Draw across an existing gate or snap to its posts. Moving that gate also moves attached fence ends.

## Four hoppers, two spaces

The elevator at G is 24 m from the buffer stop. With either hatch under the spout there is room for one more hopper ahead of it. The order requires four loaded hoppers coupled together on B. It specifies no cuts, staging positions, route or order between wagons.

Press **Tab** to toggle the crew panel. **I** fills the screen with the 3D view and key hints. Press **I** again to hide the hints. A third press restores the previous panels. **Esc** leaves full screen.

The first limit is **R3**. To work it on foot, press **T** to take the flagman, then **G** to climb down. Press **Q** and walk along the hoppers with **W**. Hold **Shift** to run. At the yellow cabinet press **E** to hold the road. Check for the green lamp. Walk back to a step and press **G** to board. Or leave the flagman clear of the line and press **T** to return to the driver. The driver can also do the walk. With either person aboard, **R3 · Hold road** is a shortcut.

On foot, face a fitting and press **E**. Check the action below the view. To mark a handwheel, click its wagon. Click **↔** between wagons to mark the joint, or a route control to mark a lever, gate or cabinet. Use **Q** to face the mark. Each group you leave behind needs a handbrake set before you uncouple it. After coupling, release the brakes on the moving part by hand.

Watch the window beside either yellow handwheel. A red and white striped bar rises as the brake goes on. It drops out of view when released, leaving the window black. The plan marks applied brakes with a red **P**. Press **G** to board or climb down, even beside a handwheel or coupling. The flagman can use a clear corner step at up to 3 km/h. The driver uses a cab ladder at rest.

Use a road cabinet while rolling. Wait for every vehicle to clear the crossing before you reopen it. Stop and brake for a gate.

You can throw points while rolling once the last axle clears the blades and check rails. Read the lantern along the rails. Straight shows a vertical bar and white uppermost on the lever weight. For diverging the lantern turns to a horizontal bar and the weight swings towards the branch with red uppermost. Both ends of a linked crossover must be clear. Leave parked wagons beyond the white–black–white bar between the tracks. Their buffers can still foul the other route after the lever unlocks.

**V** follows the flagman without switching roles. Scroll to zoom and press **V** to return. If you send H4 to G with P2 straight, the distance shown after protecting R3 is to a stop short of P2, measured from the leading buffers. Brake when the flag rises. Once P2 is set towards M, the distance is to the spout. **H** lists the keys.

**Spotting a hopper from the ground.** Leave the driver aboard. As flagman, stand at the marks opposite the silos, on the upper side of M on the plan. Press **U** if the driver needs to change windows. When the display reads **In sight**, use **1–3** for slow, normal or fast towards you and **4–6** for the same speeds away. Circles call the locomotive towards you and sweeps send it away. Higher, quicker gestures mean faster travel. **Space** holds the flag overhead to stop. The driver selects the direction and brakes before reversing. If the driver loses sight, the train brakes. Restore sight and give another signal to move.

Match the stripe below either numbered gauge to the white line between the yellow marks. The spout at 234 m lines up with hatch 1 when the car centre is at 231.25 m and hatch 2 at 236.75 m. Stop within 0.55 m with power off and at least 50% brake. Press **R** when prompted. After the gauge fills yellow, move 5.5 m, stop and press **R** again. Signal **1** or **4** to creep back. As driver, use **X** at rest to reverse. Both gauges must be full. Your shift save remembers the individual fills.

One solution, using the centres on the plan, is as follows.

1. **Hold R3**. Leave P1 and P2 straight. Select H3 and click A near 218 m, or set **Spot on A** to 218 and **Send flagman**. Use W for power and brake with Space. Keep speed down for the last few metres. Climb down and press E at the H3 wheel, then E between H2 and H3. Leave H3 and H4 on A.
2. Pull back until H2 clears P2. Set P2 towards M. Fill both hatches of H2 at G, then both hatches of H1. Both cars can stay coupled.
3. Clear P1 with the last buffers. Restore P2 and set P1 towards B. Put H2 near 244 m on B. Set the H1 brake and detach the diesel. Pull back clear of P1 and straighten it. Keep R3 held for moves over the crossing.
4. Approach H3 at up to 3 km/h. Stop at contact. On foot, press E at the joint, then E at the H3 wheel to release its brake. Work H4 and H3 at G. Bring them onto B, couple to the waiting pair and release the H1 brake. Set the H3 brake, detach the diesel and reopen R3. Press O to review the order and finish with the crew panel.

This solution is exercised in the [simulation tests](../tests/yard.test.ts). The other two tasks are **Warehouse delivery** and **Timber and oil exchange**. For controls see [Open shifts](rules.md#open-shifts).

## JSON version 1

**Save JSON** writes one UTF-8 document containing the layout and every task. **Open JSON** checks structure and references before replacing the draft. The bundled [Sajó file](../yards/sajo.json) goes through the same reader. Copy it for another default or import a saved file in the editor.

Coordinates are metres. On the plan, X increases to the right and Y increases down. A straight's local X is distance along its heading. Local Y is the perpendicular offset to the right when facing that heading. Rotate the pair (X, Y) clockwise about the plan origin by the track heading. For example, V in Gömöri has heading 1 and offset −156. A vehicle at 63 m on V appears at (156, 63). Fields marked with a question mark are optional.

| Collection | Fields and meaning |
| --- | --- |
| Document | `version` equal to 1, `name`, `tracks`, `switches`, `curves?`, `roads`, `gates?`, `fences?`, `sites`, `tasks` |
| Track | `id`, `start`, `end`, `y`, `heading?`. Headings 0–3 mean right, down, left and up. Defaults to 0. Parallel rows are 18 m apart. |
| Curve | `id`, `from`, `to`. Joins the end of one straight to the start of another. Their headings and endpoints determine the arc geometry. |
| Switch | `id`, `from`, `to`, `at`, `dir`. A link runs from X = at to X = at + 59 × dir. Use 1 for increasing distance and −1 for decreasing. A link to a through track controls both ends. |
| Road | `id`, `x`, `y`, `x2`, `y2`. Horizontal or vertical. A crossing control holds the whole segment. |
| Gate | `id`, `rail`, `x`, `shed?`. Gates start closed. A shed uses 1 at the start or −1 at the end, with doors 19.9 m inside that end. |
| Fence | `id`, `x`, `y`, `x2`, `y2` in plan coordinates. Fence segments end at gate posts. |
| Site | `id`, `kind`, `rail`, `x`, `side`. Use −1 on the left and 1 on the right facing increasing distance. Choose grain, warehouse, timber, oil or platform. |
| Task | `name`, `stock`, `goals`. Tasks share geometry. Each has its own vehicles. |
| Vehicle | `id`, `kind`, `rail`, `x`, `loaded`. One diesel, 11.6 m long. Wagons are 12.4 m long. Choose hopper, box, flat or tank. Loaded is a boolean. |
| Goal | `car`, `work`, `rail?`, `x?`, `loaded?`, `group?`. One goal per vehicle. The centre tolerance is 1.25 m. Without an X, the whole vehicle must fit on the named straight clear of points. |
| Work entry | `site`, `action`. The action is load or unload. Grain accepts load only. Platforms have no transfer action. |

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

The game counts completed work in list order per car. Other moves and operations can intervene. For a load requirement with a free choice of site, set the end load and leave the work list empty. A named group must contain exactly its assigned wagons, in any order. Every goal wagon must finish detached from the diesel. A diesel goal can specify a parking position. Work takes six seconds per wagon. Goals look at the actual completed transfers and current state, independent of the flagman’s target.

## Limits and storage

- IDs allow 1–10 letters or digits, with hyphens and underscores after the first character. Infrastructure IDs are unique across the layout. Vehicle IDs are unique per task. Names allow up to 60 characters.
- Files are limited to 1 MB, 40 tracks, 48 switches, 40 curves, 64 roads, 160 fence segments (under 5 km), 40 gates including sheds, 40 sites, 32 tasks, 32 vehicles per task and 32 operations per goal. Keep coordinates within ±1000 m and total straight length below 6 km.
- Invalid geometry and unfinished tasks can be saved as drafts. The active task must pass the layout checks to run. Checks cover connections, overlaps, stock, work compatibility and local clearances. They cannot prove that every puzzle has a solution. Leave room to clear the points and reverse.
- The browser stores the draft and per-task progress separately. A changed layout or task starts a fresh shift. Restore the same definition to resume the old one. **Esc → Restart shift** clears progress for the current task. Export JSON to share initial conditions or keep a backup. Live progress stays in this browser.
- Custom layouts use horizontal and vertical straights, quarter circles and paired arcs. Couplings and wagon brakes require ground work. Route controls also work aboard. The numbered jobs retain the station timetable, road traffic and detailed loading sequences. The editor currently builds independent yards.
