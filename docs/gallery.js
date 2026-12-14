'use strict'

const one = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const two = number => String(number).padStart(2, '0')
const buttons = all('.choices button')
const chapters = all('.chapters button')
const boards = all('.board')
const viewer = one('#viewer')
const scene = one('#scene')
const views = buttons.map(button => ({
  title: button.textContent.trim(),
  caption: button.dataset.description,
  image: one('img', button).getAttribute('src'),
  alt: button.dataset.alt,
  link: button.dataset.link
}))
const sheets = boards.map(board => ({
  title: board.getAttribute('aria-label'),
  caption: all('strong', board).map(b => b.textContent).join(' · '),
  image: one('img', board).getAttribute('src'),
  alt: one('img', board).alt
}))
const frames = boards.flatMap((board, b) => all('li', board).map((li, q) => ({
  title: one('strong', li).textContent,
  caption: one('.caption', li).textContent,
  image: sheets[b].image,
  alt: one('strong', li).textContent,
  quadrant: q
})))

let sceneIndex = 0
let collection = views
let current = 0

function selectScene(index) {
  const data = views[index]
  sceneIndex = index
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
  const image = one('img', scene)
  image.src = data.image
  image.alt = data.alt
  one('#scene-name').textContent = data.title
  one('p', scene).textContent = data.caption
  one('a', scene).href = data.link
  one('#view-count').textContent = two(index + 1) + ' / ' + two(views.length)
}

function selectChapter(index) {
  chapters.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index)
    boards[i].hidden = i !== index
  })
}

function bindGroup(items, choose) {
  items.forEach((button, index) => {
    button.addEventListener('click', () => choose(index))
    button.addEventListener('keydown', event => {
      const forward = ['ArrowDown', 'ArrowRight'].includes(event.key)
      if (!forward && !['ArrowUp', 'ArrowLeft'].includes(event.key)) return
      event.preventDefault()
      const next = (index + (forward ? 1 : -1) + items.length) % items.length
      choose(next)
      items[next].focus()
    })
  })
}
bindGroup(buttons, selectScene)
bindGroup(chapters, selectChapter)

function show(data, index) {
  collection = data
  current = (index + data.length) % data.length
  const item = data[current]
  const frame = one('.frame', viewer)
  const img = one('img', frame)
  img.src = item.image
  img.alt = item.alt
  const q = item.quadrant
  frame.classList.toggle('cropped', q !== undefined)
  img.className = q === undefined ? '' : (q < 2 ? 'top ' : 'bottom ') + (q % 2 ? 'right' : 'left')
  one('#focus-title').textContent = item.title
  one('#focus-text').textContent = item.caption
  one('#position').textContent = two(current + 1) + ' / ' + two(data.length)
  if (!viewer.open) viewer.showModal()
}

one('.visual').onclick = () => show(views, sceneIndex)
boards.forEach((board, i) => {
  one('.whole', board).onclick = () => show(sheets, i)
  for (const selector of ['.quadrants button', '.notes button']) {
    all(selector, board).forEach((button, j) => {
      button.onclick = () => show(frames, 4 * i + j)
    })
  }
})
one('.prev', viewer).onclick = () => show(collection, current - 1)
one('.next', viewer).onclick = () => show(collection, current + 1)
one('.exit', viewer).onclick = () => viewer.close()
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(collection, current - 1)
  if (event.key === 'ArrowRight') show(collection, current + 1)
})
viewer.addEventListener('close', () => {
  if (collection === views) selectScene(current)
  else selectChapter(collection === frames ? Math.floor(current / 4) : current)
})

const sections = all('main section')
const nav = all('nav a')
function markSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
  let active = 0
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.35) active = i
  })
  nav.forEach((link, i) => {
    if (i === (bottom ? sections.length - 1 : active)) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', markSection, { passive: true })
window.addEventListener('resize', markSection)
markSection()
