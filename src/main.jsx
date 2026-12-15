/* In the browser. Every page's HTML is prerendered at build time
   (src/entry-server.jsx, scripts/prerender.mjs): React takes over that HTML
   (hydrateRoot) instead of building the page again.
   Rendered from scratch instead (createRoot) when there is no prerendered
   HTML for this address: in `npm run dev`, and when GitHub Pages' 404.html
   sent an unknown address to the home page's HTML (index.html then hides
   that HTML until the right page is there). */
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { normalizePath } from './i18n/languages'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (root.dataset.route && root.dataset.route === normalizePath(location.pathname)) {
  hydrateRoot(root, app, {
    // a page that renders differently in the browser than at build time
    onRecoverableError: (error, info) => console.error('Hydration:', error, info?.componentStack ?? ''),
  })
} else {
  root.textContent = ''
  flushSync(() => createRoot(root).render(app))
  document.documentElement.classList.remove('spa-redirect')
}
