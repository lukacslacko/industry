# Driving the shunter

[Order 07](shift.md) · [Boarding and driving frames](../art/README.md#6-boarding) · [Cab and ground work issue](https://github.com/lukacslacko/industry/issues/7)

First person is the default from the office to the cab and back to the ground. The player can turn their head while driving. The direction they face, the direction selected on the desk and the direction the train is rolling are three separate things.

[![First-person view of the radio, brakes, speedometer, pressure gauges, direction selector and selected power handle. A single label shows the first power notch.](../docs/images/cab-controls.webp)](../art/cab-controls.png)

*Frame 4, control detail.* The player has moved the black handle into the first power notch. A short scale beside the hand shows the selected setting. The large needle shows the resulting speed. The label disappears when the player lets go.

## Current controls

In the [playable jobs](https://lukacslacko.github.io/industry/play/), **WASD** moves on foot, **Q** faces the next task and **E** operates equipment within reach. The bobbing arrow marks the task in the yard. It gets larger as you approach. **E** at the ladder boards the diesel. **G** or **E** in the stopped, braked cab climbs down to the same ladder.

In the cab, tap **A** or **D** to step sideways relative to the view. Hold or tap again to lean through the window. The position persists while you look around, operate the engine and turn with **F**. The opposite key brings you back to the desk, even if held. Release and press again to cross the cab. **Z** recentres the view. **I** looks down at the buffers. **F** changes ends in this view, including the far end of B17 when coupled. **V** cycles through the blades, crossing nose and cab.

Drag the red handle or use **[** and **]** for graduated braking. **Space** applies full braking and **X** changes direction at rest. Use **P** for the engine handbrake. In 09, **Y** operates the battery and starter in the shed, then the diesel stop and battery isolator on return.

**T** switches between driver and flagman anywhere in an order. **K** delegates the current wagon task, hand points, return crossing or electric handover. As flagman, use **G** beside any corner step to ride or dismount. **U** sends the flagman around the stopped train to the opposite step. In 08, face the rear and lean toward the rider to see the flag on B17. Read the [yard rulebook](rules.md) with **L** for signals and handovers. See the [controls table](../README.md#playable-jobs) for all bindings. The storyboard below describes the wider design.

## From the path to the seat · 21–24

[![Approach the steps, take the rails, enter the cab and select a direction.](../docs/images/06-boarding.webp)](../art/06-boarding.png)

1. **Find the entrance.** Walk up beside the stopped shunter. Looking at a reachable yellow handrail offers **Climb aboard**. A moving diesel, unsecured vehicle or blocked step gives a specific reason to wait.
2. **Climb.** Hold the action to take the rails. The view rises past the tread edges to the door sill. Releasing midway pauses at a foothold. Backing down returns to the same path. A reduced-motion option keeps the horizon level.
3. **Enter.** Open the door if needed. Step into the cab, close the door and select the seat. The desk is visible from the doorway, but driving controls become available only at the seat.
4. **Choose direction.** Check the wagon list and radio, then move the short selector through its marked positions. The proposed game accepts a direction change at rest with power off. A direction change leaves the camera where the player put it.

## Looking and operating the desk

These are proposed, rebindable desktop controls. The diagram and artwork describe a fictional cab. The selected locomotive and [railway rules](railway.md) will determine the final desk, indications and procedures.

| Intent | Proposed input | What happens |
| --- | --- | --- |
| Look or lean | Drag to look. Tap A or D to step, hold or repeat to lean. | Pan from the front glass to either side or the rear. The door glass lowers as the player leans through the opening. No lever moves. |
| Face the leading end | Tap F | Turn toward the end currently leading. At rest use the selected direction, or the last view if neutral. A manual look interrupts the turn. |
| Reach for a control | Look at a handle, hold the primary mouse button and drag along its travel | Only the targeted handle takes mouse motion. A notch clicks and a short label shows the setting. Release to resume looking. Looking at a lever alone has no effect. |
| Adjust power while looking away | W and S from the seat | Step the black power handle up or down. The handle stays in its last notch. Engine sound changes before speed catches up. |
| Brake while watching the wagons | Space for the train brake. Separate locomotive brake controls are planned. | The red train brake and separate locomotive brake have distinct positions and pressure feedback. Show the changed setting briefly if the desk is out of view. |
| Use the radio | Select the handset or hold R | Request a specific route or listen for a ground worker’s call. Subtitles repeat the wagon, distance or limit. The movement stays subject to the signal and authority. |
| Change camera | Tap C to toggle, drag to orbit outside | The driver stays at the desk. Key controls keep working. Tap C again to restore the previous cab sightline. |
| Work on foot | Use the interaction key at the seat, door, steps or ground equipment | Switch from cab bindings to walking only after leaving the seat. A camera change alone never lets the player operate a coupling or points. |

If the player switches tabs or loses mouse capture mid-drag, pause the simulation, end the drag and clear held keys. Preserve the last confirmed setting. On resume, require a fresh input before changing it.

## A look back and a return to the ground · 25–28

[![Look along T21 toward B17, brake on a forward approach, switch to an exterior view and climb down facing the steps.](../docs/images/07-driving.webp)](../art/07-driving.png)

**Pushing toward W.** After the reversal at S, B17 leads and T21 obscures part of the view. Turn toward the rear side window and lean to watch the wagons follow the curve. Keep a hand on the brake keys. The ground worker reports the remaining distance to the door mark. If guidance is lost with the leading end hidden, stop and re-establish contact. An exterior view grants no additional authority.

**Returning from W.** On the forward move with T21, turn back to the hood and check the movement limit. Bring power down and use the red handle. Pressure and speed respond over time. Try the exterior camera as the wagons clear the turnout, then return to the same seat.

**Getting down at I1.** Once stopped and secured, leave the seat, turn to the door and check the landing. An obstructed side stays unavailable. Face the cab, take the rails and descend until both feet reach the path. Walk to the switch. On returning, the controls, wagon positions and dispatcher's last message are as the player left them, subject to elapsed simulation time.

## Checks for the first prototype

- Look over a shoulder while reducing power and braking. Return to the desk and compare handle positions, speed and pressure with the same move made facing forward.
- Drag the power handle, then move the pointer across the brake. Only the power setting should change. Repeat with a tab switch mid-drag.
- Change camera during a shove. Verify that the movement limit, required crew guidance, control settings and player location are unchanged.
- Attempt to leave a rolling vehicle, then stop and try a blocked exit. After choosing a clear exit, verify the first walking step lands on the expected side.
