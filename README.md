# Industry

[**Play the prototype**](https://lukacslacko.github.io/industry/play/) · [Concept art and storyboards](https://lukacslacko.github.io/industry/) · [Issues](https://github.com/lukacslacko/industry/issues)

A 3D browser game about shunting freight wagons between a railway station and nearby factories. The setting draws on the area around Miskolc–Gömöri in northeast Hungary.

## Playable delivery

Take the diesel from track 2, couple B17 and bring eight pallets of packaging to warehouse W. Stop with the sliding door alongside the high platform, secure the wagon and pull clear to watch the crew start unloading.

Use a desktop browser with WebGL 2. **E** boards the shunter, climbs down at a work site and operates the indicated ground equipment. **O** opens the order and track diagram. **H** shows all controls. Click the prompt at the bottom to perform the displayed action.

| Control | Action |
| --- | --- |
| Drag, arrow keys | Look around |
| W / S | Add or reduce power by one notch in the cab |
| Space / X | Brake to a stop / change direction while stopped |
| R | Call for a station route |
| F / C | Look ahead or back / switch between first person and exterior |
| A / D | Lean in the cab |
| G / WASD | Climb down while stopped / walk near the shunter |
| B / M | Sound the horn / mute audio |
| Esc | Pause, resume or restart |

The black handle sets power. Drag up to accelerate, or tap **W** to release the brake and add power. The red handle controls braking. Use **Space** when the stop prompt appears. If you pass the door mark, stop, change direction and ease back. A saved delivery can be resumed after a reload when browser storage is available.

This prototype covers the B17 delivery from [order 07](design/shift.md). It uses a fixed layout, assisted approach speeds, guided climbs and a simplified interlocking. The tanker is parked scenery. The office, second delivery, outbound train, map editor and detailed factory processes are planned.

[![A red shunter, tank wagon and boxcar in the station, with an industrial branch crossing the road toward a warehouse](docs/images/district.webp)](https://lukacslacko.github.io/industry/)

## Planned full shift

Collect a written order in the station office. Request routes by radio, drive the shunter and get down to work the couplings and brakes. Beyond the station boundary, operate local points, gates and crossings. Leave a boxcar at the warehouse and a tanker at the pump. Collect the released wagons in the order needed for the departing train.

| Design | Contents |
| --- | --- |
| [Concept art and storyboard sheets](art/README.md) | Full-resolution images and notes for all 40 frames |
| [Order 07](design/shift.md) | Wagon list, track diagram, movements and a recovery case |
| [First-person driving](design/driving.md) | Boarding, looking around, [operating the desk](art/cab-controls.png), switching views and climbing down |
| [Map planning](design/planning.md) | Station extensions, preset yards, a separate yard designer and free-form plots |
| [Railway operations](design/railway.md) | Control boundaries, brake and coupling state, sources and test cases |
| [Industries and streets](design/district.md) | Site types, delivery policies, local crews, layout tools and future worker roles |
| [Browser app](design/web.md) | Proposed 3D runtime, simulation, saves, testing and Pages deployment |
| [Development plan](design/roadmap.md) | All [32 issues](https://github.com/lukacslacko/industry/issues) across [three milestones](https://github.com/lukacslacko/industry/milestones) |

## Scope

1. **Railway shift.** Start in a prepared district with working businesses. The player does the railway work while local crews handle cargo.
2. **District layout.** Extend the station and place complete yards on a grid with automatic road and rail links. Later, design reusable yards or draw plots and routes directly on the map.
3. **Factory and infrastructure simulation.** Model individual components, take over any worker’s tasks, manage production and build, extend, reconstruct and repair the district.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root run `npm ci`, then `npm run dev`. Open the local address shown by Vite.

- `npm test` exercises the fixed-step simulation, including a complete delivery and a missed stop.
- `npm run build` checks TypeScript and rebuilds `docs/play/`. Commit that directory with game changes for the current Pages deployment.
- `npm run preview` serves the production build locally.

## View the concept locally

Open [docs/index.html](docs/index.html) in a browser. The gallery has no build step or external runtime dependencies. GitHub Pages publishes `docs/` from `main`. Full-size PNG files are in [art/](art/).

## License

[MIT](LICENSE) · [Three.js license](public/three-LICENSE.txt)
