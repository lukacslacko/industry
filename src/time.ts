// Local civil seconds, including the day, so a service can span midnight.
// Physics still advances in short, fixed steps even after a pause.
export const day = 86400
export function wallTime(date = new Date()) {
  return date.getTime() / 1000 - date.getTimezoneOffset() * 60
}
export function localTime(date = new Date()) {
  return Math.floor(wallTime(date))
}
export function clockText(time = localTime()) {
  const t = ((Math.floor(time) % day) + day) % day
  return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

// Used in dialogs where the simulation is paused.
export function liveClock(el: HTMLElement) {
  const update = () => (el.textContent = clockText())
  update()
  const timer = window.setInterval(update, 500)
  return () => clearInterval(timer)
}
