import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The contact form posts to Formspree. Without VITE_FORMSPREE_ID the page
// shows an "Email me instead" link instead of the send button: say so in the
// build log, so a missing .env or CI secret doesn't go unnoticed.
const formspreeCheck = {
  name: 'formspree-id-check',
  apply: 'build',
  configResolved(config) {
    if (!config.env.VITE_FORMSPREE_ID) {
      config.logger.warn('\n⚠ VITE_FORMSPREE_ID is not set: the contact form will show "Email me instead" (mailto) instead of sending.\n')
    }
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), formspreeCheck],
  // No CORS on the local servers: the site only loads its own files. With it on,
  // every response carries "Vary: Origin", and Safari then doesn't reuse a
  // preloaded font for the stylesheet's request: it downloads it again and
  // warns "preloaded but not used". (GitHub Pages doesn't send that header.)
  server: { cors: false },
  preview: { cors: false },
})
