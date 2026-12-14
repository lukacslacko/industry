# Industry

A planned 3D browser game about shunting freight wagons between a railway station and nearby factories. The setting draws on the area around Miskolc–Gömöri in northeast Hungary.

**Concept stage.** The [GitHub Pages gallery](https://lukacslacko.github.io/industry/) contains four concept views, ten storyboard sheets and a proposed track plan. There is no playable build yet.

[![A red shunter, tank wagon and boxcar in the station, with an industrial branch crossing the road toward a warehouse](docs/images/district.webp)](https://lukacslacko.github.io/industry/)

## The first shift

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

## View the concept locally

Open [docs/index.html](docs/index.html) in a browser. The gallery has no build step or external runtime dependencies. GitHub Pages publishes `docs/` from `main`. Full-size PNG files are in [art/](art/).

## License

[MIT](LICENSE)
