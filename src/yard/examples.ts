import works from '../../yards/works.json'
import worksView from './examples/works.webp'
import sajo from '../../yards/sajo.json'
import valley from '../../yards/district.json'
import ladder from '../../yards/ladder.json'
import bend from '../../yards/bend.json'
import riverside from '../../yards/riverside.json'
import signals from '../../yards/signals.json'
import freight from '../../yards/freight.json'
import junction from '../../yards/junction.json'
import sajoView from './examples/example.webp'
import valleyView from './examples/district.webp'
import ladderView from './examples/fan.webp'
import bendView from './examples/bend.webp'
import riverView from './examples/riverside.webp'
import signalView from './examples/signals.webp'
import freightView from './examples/freight.webp'
import junctionView from './examples/junction.webp'
import { btn, dialog } from './ui'
import { readLayout } from './files'
import { esc } from './drawing'
import type { Layout } from './layout'

const examples = [
  {
    id: 'works',
    map: works,
    image: worksView,
    description: 'Three shunters, linked factories and a gated chemical works',
  },
  {
    id: 'freight',
    map: freight,
    image: freightView,
    description: 'Route electric freight onto a wired shunting track',
  },
  {
    id: 'junction',
    map: junction,
    image: junctionView,
    description: 'Three exits, a ladder and a passenger circuit',
  },
  {
    id: 'riverside',
    map: riverside,
    image: riverView,
    description: 'Two stations, a 2.6 km line and editable streets',
  },
  {
    id: 'signals',
    map: signals,
    image: signalView,
    description: 'Station entries, shunting signals and a two-track crossing',
  },
  { id: 'example', map: sajo, image: sajoView, description: 'Grain, timber, oil and warehouse shunting' },
  { id: 'district', map: valley, image: valleyView, description: 'Electric freight and passenger services' },
  { id: 'bend', map: bend, image: bendView, description: 'A 90° turn to a fenced elevator' },
  { id: 'fan', map: ladder, image: ladderView, description: 'Four tracks with slip switches' },
]
export function exampleYard(id: string) {
  const item = examples.find((e) => e.id === id)
  return item && readLayout(JSON.stringify(item.map))
}

export function browseExamples(load: (m: Layout) => void, preview: (m: Layout) => void) {
  const panel = dialog(
    'Example yards',
    '<p>Open replaces the current plan. Undo restores it.</p><div class="examples">' +
      examples
        .map(
          ({ id, map, image, description }) =>
            '<section>' +
            btn('show:' + id, '<img alt="" src="' + image + '">', 'examplePhoto', 'Preview ' + map.name) +
            '<div><strong>' +
            esc(map.name) +
            '</strong><span>' +
            esc(description) +
            '</span></div>' +
            btn('show:' + id, 'Preview', 'pale', 'Preview ' + map.name) +
            btn(id, 'Open', '', 'Open ' + map.name) +
            '</section>',
        )
        .join('') +
      '</div>',
  )
  for (const b of panel.querySelectorAll<HTMLButtonElement>('[data-act]')) {
    b.onclick = () => {
      const [cmd, key] = b.dataset.act!.split(':')
      const m = exampleYard(key ?? cmd)!
      panel.close()
      if (cmd === 'show') preview(m)
      else load(m)
    }
  }
}
