export function editingField(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))
}

// Move in screen pixels so one key press feels the same at every zoom.
// Only run the animation loop while a navigation key is down.
export function keyboardPan(active: () => boolean, move: (dx: number, dy: number) => void) {
  const held = new Set<string>()
  let frame = 0
  let previous = 0

  function stop() {
    held.clear()
    cancelAnimationFrame(frame)
    window.removeEventListener('keyup', release, true)
    window.removeEventListener('blur', stop)
    document.removeEventListener('visibilitychange', stop)
  }
  function release(e: KeyboardEvent) {
    if (held.delete(e.code) && !held.size) stop()
  }
  function step(now: number) {
    if (!active() || editingField(document.activeElement)) return stop()
    const dx = Number(held.has('KeyD')) - Number(held.has('KeyA'))
    const dy = Number(held.has('KeyS')) - Number(held.has('KeyW'))
    const elapsed = Math.min(50, Math.max(0, now - previous))
    previous = now
    if ((dx || dy) && elapsed) {
      const pixels = (600 * elapsed) / 1000 / Math.hypot(dx, dy)
      move(dx * pixels, dy * pixels)
    }
    frame = requestAnimationFrame(step)
  }
  function keydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.code === 'Escape') {
      if (held.size) stop()
      return false
    }
    if (!/^Key[WASD]$/.test(e.code) || e.defaultPrevented || editingField(e.target) || !active()) return false
    e.preventDefault()
    if (e.repeat || held.has(e.code)) return true
    held.add(e.code)
    if (held.size === 1) {
      window.addEventListener('keyup', release, true)
      window.addEventListener('blur', stop)
      document.addEventListener('visibilitychange', stop)
      // Give a tap a small nudge even if it ends before the next frame.
      const now = performance.now()
      previous = now - 1000 / 60
      step(now)
    }
    return true
  }
  return { keydown, stop }
}

type TouchPair = { clientX: number; clientY: number; span: number }

// A second finger turns a pending click or drag into a camera gesture.
// Consume both releases so neither can drop a piece or complete a road.
export function twoFingers(
  node: SVGSVGElement | HTMLCanvasElement,
  cancel: () => void,
  move: (before: TouchPair, after: TouchPair) => void,
) {
  const touches = new Map<number, PointerEvent>()
  let navigating = false
  const pair = () => {
    const [a, b] = touches.values()
    return {
      clientX: (a.clientX + b.clientX) / 2,
      clientY: (a.clientY + b.clientY) / 2,
      span: Math.max(12, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    }
  }
  function handle(event: Event) {
    const e = event as PointerEvent
    if (e.pointerType !== 'touch') return
    if (e.type === 'pointerdown') {
      touches.set(e.pointerId, e)
      if (touches.size > 1 && !navigating) {
        navigating = true
        cancel()
      }
      if (navigating) node.setPointerCapture(e.pointerId)
    } else if (e.type === 'pointermove') {
      if (!touches.has(e.pointerId)) return
      const previous = touches.size === 2 ? pair() : undefined
      touches.set(e.pointerId, e)
      if (previous) move(previous, pair())
    } else touches.delete(e.pointerId)
    if (navigating) {
      e.stopImmediatePropagation()
      if (!touches.size) navigating = false
    }
  }
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'])
    node.addEventListener(type, handle, true)
}
