import { orders } from './main'
import { editor } from './yard/editor'
import './yard/yard.css'

if (new URLSearchParams(location.search).has('yard')) {
  document.body.replaceChildren()
  document.body.className = 'yards'
  editor()
} else {
  orders()
  document.getElementById('yards')!.onclick = () => {
    location.search = '?yard'
  }
}
