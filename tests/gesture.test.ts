import assert from 'node:assert/strict'
import { test } from 'node:test'
import { gameFullscreen, keyboardPan } from '../src/yard/gesture'

function fullscreen() {
  const calls: string[] = []
  const page = Object.assign(new EventTarget(), {
    fullscreenElement: null as Element | null,
    fullscreenEnabled: true,
    documentElement: {
      async requestFullscreen() {
        calls.push('enter')
      },
    },
    async exitFullscreen() {
      calls.push('leave')
    },
  })
  const keyboard = {
    async lock(keys: string[]) {
      calls.push(keys.join(','))
    },
    unlock() {
      calls.push('unlock')
    },
  }
  const session = gameFullscreen(page as Document, keyboard)
  session.onExit = () => calls.push('restore')
  function change(active: boolean) {
    page.fullscreenElement = active ? ({} as Element) : null
    page.dispatchEvent(new Event('fullscreenchange'))
  }
  return { page, keyboard, change, calls, session }
}

test('fullscreen locks only Escape, once across station desks and engine changes', () => {
  const { page, change, calls, session } = fullscreen()
  session.enter()
  assert.deepEqual(calls, ['enter'])
  change(true)
  page.dispatchEvent(new Event('close'))
  page.dispatchEvent(new Event('keyup'))
  session.onExit = () => calls.push('new driver')
  session.enter()
  change(true)
  assert.deepEqual(calls, ['enter', 'Escape'])
  change(false)
  assert.deepEqual(calls, ['enter', 'Escape', 'unlock', 'new driver'])
})

test('a delayed fullscreen exit cannot cancel the next Escape lock', () => {
  const { page, change, calls, session } = fullscreen()
  session.enter()
  change(true)
  session.leave()
  page.fullscreenElement = null
  session.enter()
  change(false) // Previous exit delivered after the next request.
  change(true)
  session.leave()
  change(false)
  assert.deepEqual(calls, ['enter', 'Escape', 'leave', 'unlock', 'enter', 'Escape', 'leave', 'unlock'])
})

test('exiting during a pending keyboard request releases it without unlocking the next session', async () => {
  const { keyboard, change, calls, session } = fullscreen()
  const original = keyboard.lock
  let settle!: () => void
  keyboard.lock = () => new Promise<void>((resolve) => (settle = resolve))
  session.enter()
  change(true)
  change(false)
  keyboard.lock = original
  session.enter()
  change(true)
  settle()
  await Promise.resolve()
  assert.deepEqual(calls, ['enter', 'unlock', 'restore', 'enter', 'Escape'])
})

test('refusing keyboard lock still lets the game leave fullscreen and retry on re-entry', () => {
  const { keyboard, change, calls, session } = fullscreen()
  const original = keyboard.lock
  keyboard.lock = async () => {
    throw new DOMException('Denied', 'NotAllowedError')
  }
  session.enter()
  change(true)
  session.leave()
  change(false)
  keyboard.lock = original
  session.enter()
  change(true)
  assert.deepEqual(calls, ['enter', 'leave', 'unlock', 'enter', 'Escape'])
})

// Drive one animation frame at a time without depending on keyboard repeat.
function plan() {
  const win = new EventTarget()
  class Field extends EventTarget {
    matches(selector: string) {
      return selector.includes('input')
    }
  }
  const doc = Object.assign(new EventTarget(), { activeElement: null as Field | null })
  let next: FrameRequestCallback | undefined
  let time = performance.now() + 1000
  Object.assign(globalThis, {
    window: win,
    document: doc,
    HTMLElement: Field,
    requestAnimationFrame: (fn: FrameRequestCallback) => {
      assert.equal(next, undefined)
      next = fn
      return 1
    },
    cancelAnimationFrame: () => (next = undefined),
  })
  const motion: number[][] = []
  let active = true
  const keys = keyboardPan(
    () => active,
    (x, y) => motion.push([x, y]),
  )
  function down(code: string, options = {}) {
    const e = Object.assign(new Event('keydown', { cancelable: true }), { code }, options)
    keys.keydown(e as KeyboardEvent)
    return e.defaultPrevented
  }
  function tick(ms = 20) {
    const frame = next
    next = undefined
    frame?.((time += ms))
  }
  return {
    win,
    doc,
    motion,
    down,
    tick,
    up: (code: string) => win.dispatchEvent(Object.assign(new Event('keyup'), { code })),
    running: () => !!next,
    hide: () => (active = false),
    focusInput: () => (doc.activeElement = new Field()),
  }
}

test('WASD pans continuously at the same speed on either axis and diagonally', () => {
  const p = plan()
  assert.ok(p.down('KeyW'))
  assert.ok(p.motion[0][1] < 0)
  p.down('KeyW', { repeat: true })
  assert.equal(p.motion.length, 1)
  p.tick() // A long interruption never makes the map jump a whole screen.
  assert.deepEqual(p.motion.at(-1), [0, -30])
  p.tick()
  assert.deepEqual(p.motion.at(-1), [0, -12])
  p.down('KeyD')
  p.tick()
  const [x, y] = p.motion.at(-1)!
  assert.ok(x > 0 && x === -y && Math.abs(Math.hypot(x, y) - 12) < 1e-6)
  p.up('KeyW')
  p.tick(30)
  assert.deepEqual(p.motion.at(-1), [18, 0])
  p.down('KeyA')
  const count = p.motion.length
  p.tick()
  assert.equal(p.motion.length, count)
  p.up('KeyD')
  p.tick()
  assert.deepEqual(p.motion.at(-1), [-12, 0])
  p.up('KeyA')
  assert.equal(p.running(), false)
  p.down('KeyS')
  p.up('KeyS')
  assert.ok(p.motion.at(-1)![1] > 0)
  assert.equal(p.running(), false)
})

test('map keys yield to shortcuts and stop between the plan, forms, dialogs and play', () => {
  for (const stop of ['blur', 'hidden', 'input', 'modal', 'escape']) {
    const p = plan()
    assert.equal(p.down('KeyF'), false)
    for (const flag of ['ctrlKey', 'metaKey', 'altKey', 'isComposing'])
      assert.equal(p.down('KeyA', { [flag]: true }), false)
    assert.equal(p.running(), false)
    p.down('KeyA')
    assert.ok(p.running())
    if (stop === 'blur') p.win.dispatchEvent(new Event('blur'))
    if (stop === 'hidden') p.doc.dispatchEvent(new Event('visibilitychange'))
    if (stop === 'input') p.focusInput()
    if (stop === 'modal') p.hide()
    if (stop === 'escape') p.down('Escape')
    p.tick()
    p.down('KeyA', { repeat: true })
    assert.equal(p.running(), false, stop)
    assert.equal(p.motion.length, 1)
  }
})
