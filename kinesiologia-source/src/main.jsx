import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const contenedor = document.getElementById('root')
const yaRenderizado = contenedor.firstElementChild !== null

if (yaRenderizado) {
  // Producción: el HTML ya viene renderizado por scripts/prerender.mjs.
  hydrateRoot(
    contenedor,
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  // Desarrollo (`npm run dev`): render 100% en el cliente.
  contenedor.textContent = ''
  createRoot(contenedor).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

window.__APP_HIDRATADA__ = true
