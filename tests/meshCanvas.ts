// Build the actual Three meshes in Node. Only the painting of label and
// lamp textures needs a canvas. All instance matrices and solids are real.
const noop = () => {}
const ctx = {
  fillRect: noop,
  strokeRect: noop,
  fillText: noop,
  translate: noop,
  arc: noop,
  roundRect: noop,
  fill: noop,
  beginPath: noop,
  lineTo: noop,
  moveTo: noop,
  stroke: noop,
  createRadialGradient: () => ({ addColorStop: noop }),
}
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ctx }) } })
