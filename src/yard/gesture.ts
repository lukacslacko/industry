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
