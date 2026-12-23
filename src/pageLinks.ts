// Vite serves the repository in development and just the game in preview.
// On Pages the game sits one level below the gallery and the rulebook.
export function pageLink(file: 'gallery.html' | 'yard-rulebook.pdf', label: string) {
  const link = document.createElement('a')
  const base = import.meta.env.DEV
    ? './docs/'
    : location.pathname.endsWith('/play/') || location.pathname.endsWith('/play/index.html')
      ? '../'
      : 'https://lukacslacko.github.io/industry/'
  link.href = base + file
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = label
  return link
}
