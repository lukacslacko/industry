# Railway operations

The aim is credible Hungarian shunting in a fictional district. The game needs one consistent period, operator and equipment set. Those choices are open. This is a simulation design, unsuitable for real railway operations.

The [yard rulebook](rules.md) defines what the player sees and does in the current build. Check new signals, markers, crew actions and road controls against it. Revise it when an order needs a new convention. The sections below describe the wider design.

## Authority and responsibilities

| Area | Player interaction | World response |
| --- | --- | --- |
| Station office | Read the current sheet, compare vehicles, query a discrepancy and sign the handover | Retain the original, amendments, actual times and incomplete work |
| Station | Identify the cut, direction and destination on the radio | Check the route, set and prove points, operate signals and communicate permission or a specific hold |
| Boundary H | Confirm limits, control handover and the next movement | Keep the station end protected while the last vehicle clears. Require fresh authority for re-entry |
| Industrial tracks | Walk to local points and signal controls, check the route, operate gates and protect crossings | Animate physical state and reject a blocked or occupied change. Return road access after the complete cut clears |
| Loading spots | Align the wagon, secure it, separate it and offer it to the business | Crew accepts or names a blocker. A wagon stays unavailable while workers, hoses or equipment are engaged |

The station sheet says **what the customer needs**. A radio request says **which move the driver wants**. Signals, applicable rules and the current authority determine **how far the movement may proceed**. These records have separate lifetimes.

## Track and vehicles

Use track centre lines with measured length, gradient and curvature. Store connected paths at each turnout, fouling limits, occupancy sections, authority limits, signals, crossing extents and siding stops. Draw the rails and switch blades from that same geometry. A road crossing is a shared space with a separate road queue.

Each vehicle retains its identity, end orientation, mass, wheel locations, overhang, brake equipment and cargo. Track a path history under the cut. Reversing changes the leading end. Splitting preserves each wheel position and leaves the appropriate sections occupied. In the game, a switch stays locked while a wheelbase overlaps the section from blade tips through check rails. For a linked crossover check both ends. The separate white–black–white bar lies where the two 2.80 m gauge offsets meet. Use the complete vehicle including buffers to determine fouling and parking clearance.

| State | Simulation requirement |
| --- | --- |
| Diesel | Power, direction, drag, grade, adhesion and independent brake affect movement. Read speed and pressure from the simulation. Check loaded and empty stopping curves. |
| Coupling | Buffers can touch without a mechanical connection. Screw links transmit tension. Preserve slack and compression on a reversal. |
| Air | Each hose and end cock has a state. Derive the connected pipe, pressure response and available braking per vehicle. Keep a separate brake-test record tied to the formation. |
| Handbrake | A fitted wheel or lever changes an individual wagon’s securement and resistance. Preserve it across a split, pickup and save. Link the sliding indicator on both sides to wheel rotation. Show red and white stripes when applied and a black window when released. Mark applied brakes on the live plan. |
| People | Require immobilisation for work in the coupling space and clearance before movement. Model guidance when visibility from the cab is obstructed. |
| Interlocking | Track requested, proved, locked, occupied, releasing and cancelled routes. Include incompatible routes and conditional entry to standing stock. A failed check must explain what is pending. |
| Indications | Model the selected main and shunting aspects, boards, local indicators and hand signals by approach and direction. Represent speed changes with the correct start and release conditions. |

## Evidence to collect before implementation

Use the [MÁV instruction register](https://www.mavcsoport.hu/palyavasut/szerzodesekhez-kapcsolodo-utasitasok) to select and record applicable editions and amendments. The [private-network instructions](https://www.mavcsoport.hu/palyavasut/sajatcelu-vasuti-palyahalozatok-szolgalati-utasitasa) are a separate research starting point for the industrial side.

| Research source | Design question |
| --- | --- |
| F.1, Jelzési Utasítás | Which signals and signs apply to each movement, and how do they appear from the cab? |
| F.2, Forgalmi Utasítás and appendices | Who can authorise a move, how are limits communicated and when does the authority end? |
| E.2, Fékutasítás | Which braking, testing and securement conditions apply to each formation? |
| Private-network and local instructions | Where does control transfer? Who can operate each gate, signal, turnout and crossing? |
| Chosen vehicle manuals and measured references | How do actual controls, couplers, sightlines and braking responses differ from the illustrated studies? |

For every simulated rule, record the source, edition, clause, applicable movement, visible indication, expected behaviour, intentional simplification and regression case. Validate the table with someone familiar with the selected railway. Keep unverified values and mechanisms marked as provisional. The game order, artwork and scenario times carry no regulatory status.

## Acceptance cases

| Case | Expected observation |
| --- | --- |
| A through train reserves a conflicting route | Radio reports a hold. The driver can request again after release. |
| A shunt approaches a wagon for coupling | The correct restricted move can reach the intended occupied track. An unrelated conflicting move remains blocked. |
| The locomotive clears I1 while B17’s wheelbase still straddles it | The local lever cannot change the rails. The reason identifies B17. |
| The screw is joined with the air pipe disconnected | Traction can transmit through the mechanical link. Brake availability and any required checks still reflect the missing connection. |
| The front clears the crossing but the rear stops on it | Road traffic stays held. Reversing keeps the crossing occupied. |
| A requested move exceeds its authority or speed | Record location, relevant indication, current speed and cause. Provide a recovery path without granting a delivery. |
| B17 reaches W with only its end aligned to the bay | The crew waits for the side door to align along the high platform. No pallet moves. |
| The driver returns with the bridge plate in place | B17 remains unavailable even if all six outbound pallets are aboard. |
| The driver looks back or switches to third person | The train keeps its actual speed, lever settings and movement limit. Camera position gives no ground access. |
| A player reloads mid-transfer | The tanker remains attached and unavailable. Crew work resumes with the same remaining quantity. |

[Order 07](shift.md) · [Cab views and controls](driving.md) · [Station planning](planning.md) · [Railway issues](https://github.com/lukacslacko/industry/labels/railway)
