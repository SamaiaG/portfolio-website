/* Build time only: the HTML of one page, for scripts/prerender.mjs.
   The same <App> as in the browser (src/main.jsx), in a StaticRouter at the
   page's address, so the text, headings and links are in the HTML before
   any JavaScript runs. */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
