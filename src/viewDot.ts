// One preference across the orders, open shifts and engine handovers.
export function viewDot(root: HTMLElement) {
  const key = 'industry/hide-view-dot'
  try {
    root.classList.toggle('hideViewDot', localStorage.getItem(key) === '1')
  } catch {
    // Storage can be disabled in an embedded browser.
  }
  return () => {
    const hidden = root.classList.toggle('hideViewDot')
    try {
      localStorage.setItem(key, hidden ? '1' : '0')
    } catch {
      // The control still works for the current shift.
    }
  }
}
