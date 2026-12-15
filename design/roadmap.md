# Development plan

[All GitHub issues](https://github.com/lukacslacko/industry/issues) · [Milestones](https://github.com/lukacslacko/industry/milestones) · [Illustrated shift](shift.md)

The [playable prototype](https://lukacslacko.github.io/industry/play/) covers delivery to the warehouse, collection for the outbound pair on track 3, a cold start and shutdown from the shed, and a tanker delivery to oil depot L. The [yard rulebook](rules.md) covers the playable orders. [Implementation notes](web.md#implemented-in-the-prototype) describe the subset of the first milestone.

The first release goal is one complete railway shift in a fixed district. Later work adds layout tools and expands what happens inside the factories. Each issue has its own acceptance criteria.

## [1. First shunting shift](https://github.com/lukacslacko/industry/milestone/1)

Start with the rules, train geometry and the shortest possible round trip between track 2 and a single spot. Add the second siding, both crews and the departure only once reversals and route release work reliably. Use issue #1 for the end-to-end test. [Frames 21–28](driving.md) expand the first-person interactions in that shift.

- [#1 Complete a shunting shift from the station office to the outbound train](https://github.com/lukacslacko/industry/issues/1)
- [#2 Run the 3D simulation and save a shift entirely in a browser](https://github.com/lukacslacko/industry/issues/2)
- [#3 Translate the low-poly concepts into a consistent playable art style](https://github.com/lukacslacko/industry/issues/3)
- [#4 Lay out a station and industrial quarter inspired by northeast Miskolc](https://github.com/lukacslacko/industry/issues/4)
- [#5 Define and verify a Hungarian railway ruleset for the simulated district](https://github.com/lukacslacko/industry/issues/5)
- [#6 Model connected rails, turnouts, clearance and occupancy along a whole consist](https://github.com/lukacslacko/industry/issues/6)
- [#7 Drive the diesel shunter from the cab and work beside it on foot](https://github.com/lukacslacko/industry/issues/7)
- [#8 Work the buffers, screw coupling and brake hoses on each vehicle end](https://github.com/lukacslacko/industry/issues/8)
- [#9 Apply and release wagon handbrakes and check the air brake state](https://github.com/lukacslacko/industry/issues/9)
- [#10 Interlock station routes, points and signals against the live yard](https://github.com/lukacslacko/industry/issues/10)
- [#11 Request station movements by radio and enforce the authorised limits](https://github.com/lukacslacko/industry/issues/11)
- [#12 Operate industrial switches, local signals, gates and road crossings on site](https://github.com/lukacslacko/industry/issues/12)
- [#13 Enforce speed restrictions and respond to signal and clearance violations](https://github.com/lukacslacko/industry/issues/13)
- [#14 Collect written shunting orders in the station office and reconcile each wagon](https://github.com/lukacslacko/industry/issues/14)
- [#15 Receive an inbound freight, sort the wagons and marshal a departure](https://github.com/lukacslacko/industry/issues/15)
- [#16 Have depot workers connect a tank wagon to the pump and transfer its load](https://github.com/lukacslacko/industry/issues/16)
- [#17 Unload and reload boxcars with warehouse workers and a forklift](https://github.com/lukacslacko/industry/issues/17)
- [#18 Bring workers by bus and customers by truck or car through the district](https://github.com/lukacslacko/industry/issues/18)

## [2. Configurable industrial district](https://github.com/lukacslacko/industry/milestone/2)

Keep the authored shift as a regression case. [Frames 29–40](planning.md) show how to add station tracks and new industries. Start with preset yards and automatic connections. The reusable yard designer and free-form tools are later options.

- [#19 Place whole factories, storage yards and warehouses of different sizes](https://github.com/lukacslacko/industry/issues/19)
- [#20 Connect each industrial entrance to the main road](https://github.com/lukacslacko/industry/issues/20)
- [#21 Lay industrial sidings, run-round tracks and turnouts to each loading spot](https://github.com/lukacslacko/industry/issues/21)
- [#22 Model each business’s inputs, products, processing method and storage](https://github.com/lukacslacko/industry/issues/22)
- [#23 Schedule urgent, slow, timed and batch deliveries and collections](https://github.com/lukacslacko/industry/issues/23)
- [#29 Extend the station with through, full-train receiving and wagon tracks](https://github.com/lukacslacko/industry/issues/29)
- [#30 Automatically connect a placed yard to the road and railway](https://github.com/lukacslacko/industry/issues/30)
- [#31 Design reusable yards separately and place them like presets](https://github.com/lukacslacko/industry/issues/31)
- [#32 Draw free-form plots and lay roads and railways around individual buildings](https://github.com/lukacslacko/industry/issues/32)

## [3. Factory and infrastructure simulation](https://github.com/lukacslacko/industry/milestone/3)

Replace one simplified process at a time. Start with the tanker transfer, then allow a player to take over that job. Extend the same approach to building and maintaining assets while the rest of the district keeps running.

- [#24 Simulate factory equipment and material flows component by component](https://github.com/lukacslacko/industry/issues/24)
- [#25 Let the player take over any worker’s shift and hand it back](https://github.com/lukacslacko/industry/issues/25)
- [#26 Build, operate and extend factories as working structures](https://github.com/lukacslacko/industry/issues/26)
- [#27 Construct, commission and modify railway and road infrastructure](https://github.com/lukacslacko/industry/issues/27)
- [#28 Diagnose faults, repair and reconstruct operating assets](https://github.com/lukacslacko/industry/issues/28)
