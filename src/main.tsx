import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'

const contenedor = document.getElementById('root')!

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// En producción el HTML llega prerenderizado y solo hay que hidratarlo; en dev
// el contenedor viene vacío y montamos desde cero.
if (contenedor.hasChildNodes()) {
  hydrateRoot(contenedor, app)
} else {
  createRoot(contenedor).render(app)
}
