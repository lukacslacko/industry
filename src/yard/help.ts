import { flags, flagCode, flagLabel } from '../flags'
import rules from '../../design/rules.md?raw'
import { pageLink } from '../pageLinks'
import { illustrateSlips } from '../slipGuide'
import { esc } from './drawing'
import { dialog } from './ui'

type Row = [string, string]
function section(title: string, rows: Row[], keycaps = true) {
  return (
    '<section><h2>' +
    title +
    '</h2><dl>' +
    rows
      .map(([label, action]) => {
        const name = keycaps
          ? label
              .split(' ')
              .map((key) => '<kbd>' + esc(key) + '</kbd>')
              .join(' ')
          : esc(label)
        return '<div><dt>' + name + '</dt><dd>' + esc(action) + '</dd></div>'
      })
      .join('') +
    '</dl></section>'
  )
}

// Register every one-shot action beside the key shown in Help. Movement
// and free look use held keys, handled separately by the animation loop.
export const shiftKeys: Record<string, string> = { 'Shift+KeyJ': 'shunt', 'Shift+KeyX': 'cab', 'Shift+KeyT': 'timetable' }
function key(code: string, action: string, description: string): Row {
  shiftKeys[code] = action
  const name = { BracketLeft: '[', BracketRight: ']', Escape: 'Esc', Period: '.' }[code] ?? code.replace(/^(Key|Digit)/, '')
  return [name, description]
}
const drive = section('Driver', [
  key('KeyG', 'board', 'Climb down at a stop'),
  key('KeyW', 'up', 'Release brake and add power'),
  key('KeyS', 'down', 'Reduce power'),
  key('BracketLeft', 'less', 'Reduce brake by 20%'),
  key('BracketRight', 'more', 'Increase brake by 20%'),
  key('Space', 'stop', 'Cut power and brake fully'),
  key('KeyB', 'horn', 'Sound the horn'),
  key('KeyX', 'reverse', 'Reverse at a braked stop. ↑ FWD goes toward the windscreen. ↓ REV backs up.'),
  key('KeyR', 'service', 'Transfer cargo or open platform doors'),
  key('KeyP', 'hand', 'Toggle the engine handbrake. The red P shows when applied.'),
  key('KeyN', 'engines', 'Choose an engine after securing this one at a station or inside its TH limit'),
  key('KeyJ', 'request', 'Request departure. The last vehicle needs red tail lights or a tail board.'),
  ['Shift + J', 'Request a shunt to wagons or out to TH'],
])
const flag = section('Flagman · on foot or riding', [
  ...flags
    .filter((f) => f !== 'stop')
    .map((f) => key(flagCode(f), 'signal:' + f, flagLabel(f) + (f.startsWith('away') ? ' · sweep' : ' · circle'))),
  ['Space', 'Stop · hold flag overhead'],
  ['U', 'Send driver to other window'],
  ['W S', 'On step · normal or slow in current direction'],
  ['G', 'Step on or off at up to 3 km/h'],
  ['R', 'Load or unload when aligned'],
])
const foot = section('On foot', [
  ['W A S D', 'Walk'],
  ['Shift', 'Hold to run'],
  ['← ↑ ↓ →', 'Look around'],
  key('KeyQ', 'face', 'Face the marked target'),
  key('KeyE', 'use', 'Use a switch, cabinet or gate'),
  ['E', 'Apply or release a handbrake'],
  ['E', 'Fit or collect the tail board at either free end'],
  ['E', 'Couple or uncouple at buffers'],
  ['G', 'Board at a ladder or step'],
])
const crew = section('Crew and view', [
  key('KeyT', 'swap', 'Switch driver and flagman'),
  key('KeyK', 'send', 'Send flagman to selected move'),
  key('KeyU', 'side', 'As driver, move rider across at rest'),
  key('KeyV', 'zoom', 'Zoom to flagman or return'),
])
const camera = section('View', [
  ['← ↑ ↓ →', 'Look around or orbit outside'],
  key('Period', 'dot', 'Show or hide the centre dot'),
  key('KeyC', 'view', 'Change camera'),
  key('KeyF', 'turn', 'Look the other way'),
  key('KeyA', 'window:-1', 'Lean left in the cab'),
  key('KeyD', 'window:1', 'Lean right in the cab'),
  key('KeyZ', 'window:0', 'Sit back and face the controls'),
])
const panels = section('Panels', [
  key('KeyO', 'order', 'View order and progress'),
  ['Shift + T', 'Live passenger timetables and driver handover'],
  key('KeyM', 'map', 'Show or hide plan'),
  key('KeyY', 'station', 'Station master · switches, crossings and signals'),
  key('KeyI', 'immersive', 'Full screen with keys, hide keys, restore panels'),
  key('Tab', 'crew', 'Show or hide side panel'),
  key('KeyL', 'rules', 'Yard rulebook'),
  key('KeyH', 'help', 'Show or hide controls'),
  key('Escape', 'pause', 'Pause or close panel'),
])
const work = section(
  'Working by hand',
  [
    ['Use E', 'Check the action below the view. Scroll on foot to choose another fitting in reach.'],
    ['Uncouple', 'Brake the wagons staying behind, then work the joint.'],
    ['Couple', 'Touch at up to 3 km/h. Couple, then release the handbrake.'],
    [
      'Handbrake',
      'Red and white stripes mean applied. Black means released. A red P marks an applied brake on the plan.',
    ],
    [
      'Points',
      'Read along the rails. Vertical bar and white on top mean straight. Horizontal and red on top mean diverging.',
    ],
    ['Timetable', 'Shift + T shows live calls and delays. Choose Watch to ride along. Request manual control at a stop. When driving, serve the platform with R and wait for departure.'],
    ['Clearance', 'Keep parked wagons beyond the white–black–white bar.'],
    [
      'Exit K · J',
      'Check for red lights or a tail board at the rear. Press J in the cab. Green clears the line up to the next entry.',
    ],
    [
      'Station · Y',
      'Click a switch square or crossing. Select B to hold or release an entry. Use the station names to visit neighbours. Drag or use WASD to pan. Scroll to zoom. Y returns to the train.',
    ],
    [
      'Hand symbol',
      'Local only. Climb down with G, select the control to mark it and press Q to face it. Walk to the lever or cabinet and press E.',
    ],
    [
      'Entry B',
      'Red means stop. Green clears a straight entry. Yellow limits speed to 30 km/h through diverging points. The whole train must fit and the V43 needs wire.',
    ],
    ['Advance E', 'White warns of green. Yellow and white warn of 30 km/h. Yellow alone warns of a stop.'],
    [
      'Shunting',
      'Red means stop. White clears the next section. Signals follow points and occupancy independently of X. Shunt on sight on unsignalled tracks.',
    ],
    [
      'Line shunt · Shift + J',
      'Stop, brake and set the route to K. Request a shunt. Red and white permit 10 km/h up to TH opposite E. Reverse to return on red and white at B. Normal departures wait until all shunts clear. On a shunting line J reserves the whole link at 10 km/h. Observe B at the other end.',
    ],
    [
      'Wagons · Shift + J',
      'Stop, brake and set the points for the wagons. Press Shift + J in the cab or at the station desk. Red and white together permit 10 km/h to the wagons. Couple at up to 3 km/h.',
    ],
    [
      'Crossing',
      'Use either outside cabinet or Hold road. Wait for traffic to clear all tracks and the rail light to turn green. Reopen after the last buffer.',
    ],
  ],
  false,
)
const mouse = section(
  'Mouse and plan',
  [
    ['Drag', 'Look around or orbit outside.'],
    ['Station', 'Click the staffed building in External view or the clock on the plan to open the station desk.'],
    ['Scroll', 'Zoom outside or in flag view. On foot, choose a fitting in reach.'],
    ['On foot', 'Mark a wheel, joint or control. Use Q to face it.'],
    ['Aboard', 'Pick a wagon and destination. Use Route for remote switches and crossings.'],
    ['Sight', 'If the driver brakes, move into view or use U. Signal again.'],
    ['Hopper', 'Align one numbered gauge with the white line. Stop and press R. Repeat for the other hatch.'],
  ],
  false,
)
export function shiftHelp(showRules: boolean, walking: boolean, solo = false) {
  const text = showRules
    ? rules
        .slice(rules.indexOf('## Yard editor'))
        .trim()
        .split(/\n\n+/)
        .map((p) => (p.startsWith('## ') ? '<h2>' + esc(p.slice(3)) + '</h2>' : '<p>' + esc(p) + '</p>'))
        .join('')
    : '<div class="keyGuide">' +
      (walking ? foot + drive : drive + foot) +
      (solo
        ? section(
            'One driver',
            [
              ['J', 'Wait for green. The block releases when the last buffer leaves.'],
              ['Shift + X', 'Change cabs at a braked stop. Travel direction stays set.'],
              ['G', 'Board at either end. Both cabs drive both ways.'],
              [
                'Platform',
                'Press Z in the leading cab. Stop when the yellow sleeper end on the right touches the bottom of the windscreen.',
              ],
              ['R', 'Cut power and apply at least half brake. Allow six seconds for the doors.'],
            ],
            false,
          )
        : flag + crew) +
      camera +
      work +
      (solo ? '' : mouse) +
      panels +
      '</div>'
  const panel = dialog(showRules ? 'Yard rulebook' : 'Open shift controls', text)
  if (showRules) illustrateSlips(panel)
  const other = document.createElement('button')
  other.textContent = showRules ? 'Controls · H' : 'Yard rulebook · L'
  panel.querySelector('footer')!.prepend(other)
  other.onclick = () => {
    panel.close()
    shiftHelp(!showRules, walking, solo)
  }
  panel.onkeydown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !['KeyH', 'KeyL'].includes(e.code)) return
    e.stopPropagation()
    if (e.repeat) return
    if ((e.code === 'KeyL') === showRules) panel.close()
    else other.click()
  }
}

export function editorHelp() {
  const panel = dialog(
    'Yard editor',
    '<div class="keyGuide editGuide">' +
      section('Keyboard', [
        ['WASD', 'Pan the plan or 3D preview with any tool selected'],
        ['Esc', 'Cancel the current tool'],
        ['Delete', 'Remove selection'],
        ['Ctrl/⌘ Z', 'Undo'],
        ['Ctrl/⌘ Shift Z', 'Redo'],
        ['H', 'Show or hide controls'],
      ]) +
      section(
        'Select and move',
        [
          ['Click', 'Edit a selected item.'],
          ['Drag', 'Move a vehicle, switch, shunting signal, gate or site.'],
          ['Empty space', 'Drag to pan across the plan.'],
          ['Scroll', 'Zoom at the pointer.'],
        ],
        false,
      ) +
      section(
        'Layout',
        [
          [
            'Track',
            'Pick both ends to lay a horizontal or vertical straight. Start at an existing end to extend it.',
          ],
          [
            'Track ends',
            'Drag a red end or gold + to resize. At a switch, select the end section to enter its length in metres. Delete or Backspace removes the highlighted end up to the switch. Undo restores it.',
          ],
          [
            'Add parallel',
            'Select a straight and pick a side. Track centres start at 6 m. Use − or + to change the gap by 3 m. Occupied rows are skipped.',
          ],
          [
            'Track numbering',
            'From building numbers tracks outward from the station master. It skips IDs used elsewhere. Choose Manual IDs to keep existing numbers. Named tracks keep their names.',
          ],
          ['Snap', '3 m grid by default. Click Snap to place freely.'],
          [
            'Wires',
            'Select a straight on either side of a switch. Set that section to Wired or Bare. Whole track changes both sides. On a diagonal, Auto follows the two connecting sections.',
          ],
          [
            'Switch',
            'Drag between parallel tracks or click the first and last. The guide runs 30 m along for 6 m across, plus 15 m for each extra 3 m. A ladder can cross different gaps.',
          ],
          [
            'Red strokes',
            'Each stroke points in a direction where a diagonal cannot start at that grid point. Check the first parallel track, or the selected track spacing on an empty side.',
          ],
          [
            'Edit switch',
            'Select the diagonal. Open a row to cut one arm and keep the track beyond it if there is room. Add through track rejoins it. Drag the diagonal to move it.',
          ],
          [
            'Ladder',
            'A green + continues the diagonal. Drag a gold + to extend a track. Two ends form a curve, three a switch and four a double slip with one lever.',
          ],
          ['Road', 'Pick both ends. One control protects the full crossing over parallel tracks.'],
          ['Control', 'Select a diagonal, switch or crossing road. Remote is the default. Choose Local only to require E at the lever or either cabinet.'],
          ['Curve', 'Start at a free track end. Pick another row or the opposite end of another track.'],
          [
            '90° turn',
            'Start on a straight for a switch or at a free end for a bend. Connect a perpendicular end to a straight in either order. Leave Exit straight at 0 to continue to 180°.',
          ],
          ['Shed', 'Click near the end of a straight. Use E by the yellow door chain in play.'],
          ['Gate', 'Click a straight for a manual gate.'],
          ['Fence', 'Click successive corners. Snap to the posts or draw across a gate. Esc finishes.'],
          ['Industry', 'Select the industry, then All cargo or a single delivery point. Use the same works name on matching sites at one station to share stock. Click a track to place it.'],
        ],
        false,
      ) +
      section(
        'Tasks and saves',
        [
          [
            'Signal',
            'Click a free track end for an exit (K). Linking it adds an entry (B). Main lines also have an advance signal (E) and shunting limit (TH).',
          ],
          [
            'Track use',
            'Choose Through to protect approaches with low signals. Shunting allows movement on sight. Each diagonal section has its own setting.',
          ],
          [
            'Shunting signal',
            'Click along a straight with Signal. Select a direction or protect both. Drag to move the boundary between sections.',
          ],
          [
            'Network',
            'Place a station, then click its name or track to edit it. Drag the name to move the station. Settings opens the station file controls.',
          ],
          [
            'Edit station',
            'Only the selected station is editable. F fits the plan. New stations start without signals. Click a free end with Signal to add an exit. It follows the track if you extend it.',
          ],
          [
            'Line',
            'Use Line between two green K markers in Network. A gold dot marks an existing link. Use two exits at one station for a loop. Layout shows the line and destination. Edit the line in Network.',
          ],
          [
            'Reroute',
            'Click a blocked end to check other routes. The dashed path moves an existing line. The solid path is your new connection. Esc keeps the old plan.',
          ],
          [
            'Terrain',
            'Click river ends or opposite corners of woods, lakes and hills. Select a feature to move it or drag a gold handle to resize. Adjust channel width or ridge height. New shape changes the outline in place.',
          ],
          [
            'Field',
            'Click two opposite corners. Choose wheat, row crops or ploughed soil and set the row direction.',
          ],
          ['Examples', 'Preview a yard or open it in the editor. Undo restores the previous plan.'],
          ['Find · /', 'Search all stations by name, ID or type. Choose a vehicle to open its task. Enter X and Y in metres to move the map. Use + or − to zoom.'],
          ['Touch', 'Use two fingers to pan and pinch to zoom on the plan or in 3D. Swipe the toolbar to reach more tools.'],
          ['Hide scenery', 'Hide town pieces and terrain in Layout and Tasks. Roads, working sites and tracks stay visible. The 3D view is unchanged.'],
          ['3D preview · V', 'Choose a line, diagonal or switch by ID. Drag to orbit, pan with WASD or Shift-drag and scroll to zoom. Click a town piece to edit it. H hides or shows controls. Esc returns to the plan.'],
          ['Town', 'Populate one road or all local roads. Choose type, density and side. New mix changes the preview. Add the outlined pieces together or place one with Place piece.'],
          ['Parked vehicles', 'Include them in a street or place a car, bus or lorry by hand. Drag onto a road to snap to a lane.'],
          ['Roads', 'Select a road, then drag it or its gold end handles. Town pieces stay in place.'],
          [
            'Town pieces',
            'Browse pieces shows the models and their dimensions. Drag to move, press R to rotate or Delete to remove.',
          ],
          [
            'Station buildings',
            'Building shows the station master’s office. Choose a hut, station building or tower. Drag it to fix its location. Select another suitable building and choose Move station master here. Removing the last one restores automatic placement.',
          ],
          [
            'Vehicle',
            'Choose Start load for wagons and Livery for diesels. Keep engines in separate cuts. The diesel includes a flagman. Leave a gap between a passenger set and other vehicles.',
          ],
          [
            'Freight chains',
            'Check Freight for available loads and demand. Mills turn grain into flour. Sawmills cut logs into timber. Foundries make sheets from ore. Chemical plants make granulate from crude oil.',
          ],
          [
            'Cable factory',
            'One hopper of plastic granulate and one flatbed of iron sheets supply one flatbed of cable reels. Deliver reels to factories with open orders.',
          ],
          [
            'Passenger',
            'Select a separate set in Tasks. Add one-time calls or choose Add timetable for repeating manual or automatic service. Choose platforms across the network. Allow 6 s for doors. The last call returns to the first.',
          ],
          ['Tasks', 'Set a vehicle’s load, operations and destination. Leave goals empty for free shunting.'],
          ['Group', 'Give wagons a shared ID to finish coupled.'],
          ['Save JSON', 'Export the layout and all starting tasks. Shift progress saves in this browser.'],
          ['Start shift', 'Press H in the shift for driving and ground controls.'],
        ],
        false,
      ) +
      '</div>',
  )
  panel.querySelector('footer')!.prepend(pageLink('gallery.html', 'Concept art and storyboards'))
  panel.onkeydown = (e) => {
    if (e.code !== 'KeyH' || e.ctrlKey || e.altKey || e.metaKey) return
    e.stopPropagation()
    if (!e.repeat) panel.close()
  }
}
