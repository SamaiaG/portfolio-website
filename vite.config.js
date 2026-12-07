import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // No CORS on the local servers: the site only loads its own files. With it on,
  // every response carries "Vary: Origin", and Safari then doesn't reuse a
  // preloaded font for the stylesheet's request: it downloads it again and
  // warns "preloaded but not used". (GitHub Pages doesn't send that header.)
  server: { cors: false },
  preview: { cors: false },
})
