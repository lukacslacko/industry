async function start() {
  if (new URLSearchParams(location.search).has('yard')) {
    document.getElementById('loading')!.textContent = 'Loading the yard editor…'
    const { editor } = await import('./yard/editor')
    document.body.replaceChildren()
    document.body.className = 'yards'
    editor()
    return
  }
  const { orders } = await import('./main')
  orders()
  document.getElementById('yards')!.onclick = () => {
    location.search = '?yard'
  }
}

start().catch((error) => {
  const loading = document.getElementById('loading')
  if (loading) loading.textContent = 'Could not load the game. Reload to try again.'
  console.error(error)
})
