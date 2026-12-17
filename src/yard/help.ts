import rules from '../../design/rules.md?raw'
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
export const shiftKeys: Record<string, string> = {}
function key(code: string, action: string, description: string): Row {
  shiftKeys[code] = action
  const name = { BracketLeft: '[', BracketRight: ']', Escape: 'Esc' }[code] ?? code.replace(/^(Key|Digit)/, '')
  return [name, description]
}
const drive = section('Driver', [
  key('KeyG', 'board', 'Climb down at a stop'),
  key('KeyW', 'up', 'Release brake and add power'),
  key('KeyS', 'down', 'Reduce power'),
  key('BracketLeft', 'less', 'Reduce brake by 20%'),
  key('BracketRight', 'more', 'Increase brake by 20%'),
  key('Space', 'stop', 'Cut power and brake fully'),
  key('KeyX', 'reverse', 'Reverse at a stop'),
  key('KeyR', 'service', 'Transfer a load or fill one hatch'),
])
const flag = section('Flagman · on foot or riding', [
  key('Digit1', 'signal:approach', 'Approach · circle the flag'),
  key('Digit2', 'signal:slow', 'Creep · sweep the flag low'),
  key('Digit3', 'signal:stop', 'Stop · raise the flag'),
  ['Space', 'Stop'],
  ['X', 'Reverse at a stop'],
  ['U', 'Send driver to other window'],
  ['W S', 'On step only · approach or slow'],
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
  ['E', 'Couple or uncouple at buffers'],
  ['G', 'Board at a ladder or step'],
])
const crew = section('Crew and view', [
  key('KeyT', 'swap', 'Switch driver and flagman'),
  key('KeyK', 'send', 'Send flagman to selected move'),
  key('KeyU', 'side', 'As driver, move rider across at rest'),
  key('KeyV', 'zoom', 'Zoom to flagman or return'),
  key('KeyC', 'view', 'Change camera'),
  key('KeyF', 'turn', 'Look the other way'),
  key('KeyA', 'window:-1', 'Lean left in the cab'),
  key('KeyD', 'window:1', 'Lean right in the cab'),
  key('KeyZ', 'window:0', 'Return to the desk'),
])
const panels = section('Panels', [
  key('KeyO', 'order', 'View order and progress'),
  key('KeyM', 'map', 'Show or hide plan'),
  key('Tab', 'crew', 'Show or hide crew panel'),
  key('KeyL', 'rules', 'Yard rulebook'),
  key('KeyH', 'help', 'Show or hide controls'),
  key('Escape', 'pause', 'Pause or close panel'),
])
const work = section(
  'Working by hand',
  [
    ['Use E', 'Face the wheel or joint. Check the action below the view.'],
    ['Uncouple', 'Brake the wagons staying behind, then work the joint.'],
    ['Couple', 'Touch at up to 3 km/h. Couple, then release the handbrake.'],
    [
      'Handbrake',
      'Red and white stripes mean applied. Black means released. A red P marks an applied brake on the plan.',
    ],
    ['Points', 'Vertical for straight. Horizontal for diverging. Throw once the last axle clears.'],
    ['Clearance', 'Keep parked wagons beyond the white–black–white bar.'],
    ['Crossing', 'Hold the road at the cabinet. Check the lower green light.'],
  ],
  false,
)
const mouse = section(
  'Mouse and plan',
  [
    ['Drag', 'Look around or orbit outside.'],
    ['Scroll', 'Zoom outside or in flag view.'],
    ['On foot', 'Mark a wheel, joint or control. Use Q to face it.'],
    ['Aboard', 'Pick a wagon and destination. Use Route to set points and crossings.'],
    ['Sight', 'If the driver brakes, move into view or use U. Signal again.'],
    ['Hopper', 'Align one numbered gauge with the white line. Stop and press R. Repeat for the other hatch.'],
  ],
  false,
)
export function shiftHelp(showRules: boolean, walking: boolean) {
  const text = showRules
    ? rules
        .slice(rules.indexOf('## Yard editor'))
        .trim()
        .split(/\n\n+/)
        .map((p) => (p.startsWith('## ') ? '<h2>' + esc(p.slice(3)) + '</h2>' : '<p>' + esc(p) + '</p>'))
        .join('')
    : '<div class="keyGuide">' +
      (walking ? foot + flag + drive : drive + flag + foot) +
      crew +
      work +
      mouse +
      panels +
      '</div>'
  const panel = dialog(showRules ? 'Yard rulebook' : 'Open shift controls', text)
  const other = document.createElement('button')
  other.textContent = showRules ? 'Controls · H' : 'Yard rulebook · L'
  panel.querySelector('footer')!.prepend(other)
  other.onclick = () => {
    panel.close()
    shiftHelp(!showRules, walking)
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
          ['Drag', 'Move a vehicle, gate or site.'],
          ['Empty space', 'Drag to pan across the plan.'],
          ['Scroll', 'Zoom at the pointer.'],
        ],
        false,
      ) +
      section(
        'Layout',
        [
          ['Track', 'Pick both ends on one row. Start at an existing end to extend it.'],
          ['Switch', 'Choose a side and direction. Click a track to branch or join the next row.'],
          ['Road', 'Pick both ends. Cross a straight track to add a crossing.'],
          ['Gate', 'Click a straight for a manual gate.'],
          ['Industry', 'Choose a function and click its loading point. Platforms snap the same way.'],
        ],
        false,
      ) +
      section(
        'Tasks and saves',
        [
          ['Vehicle', 'Place one diesel and any wagons. Touching buffers start coupled.'],
          ['Tasks', 'Set a vehicle’s load, operations and destination. Leave goals empty for free shunting.'],
          ['Group', 'Give wagons a shared ID to finish coupled.'],
          ['Save JSON', 'Export the layout and all starting tasks. Shift progress saves in this browser.'],
          ['Start shift', 'Press H in the shift for driving and ground controls.'],
        ],
        false,
      ) +
      '</div>',
  )
  panel.onkeydown = (e) => {
    if (e.code !== 'KeyH' || e.ctrlKey || e.altKey || e.metaKey) return
    e.stopPropagation()
    if (!e.repeat) panel.close()
  }
}
