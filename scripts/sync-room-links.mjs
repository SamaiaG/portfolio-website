/* Runs before `vite` and `vite build` (predev, prebuild).
   The shared links live in src/data/links.json. The room
   (public/assets/girl_current/index.html) is plain HTML and can't import them,
   so this copies each one into the room's <a data-link="<key>" href="…">.
   To change the CV link: edit src/data/links.json only. */
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url).pathname
const links = JSON.parse(readFileSync(root + 'src/data/links.json', 'utf8'))
const file = root + 'public/assets/girl_current/index.html'
const html = readFileSync(file, 'utf8')

const out = html.replace(/(<a\b[^>]*\bdata-link="([^"]+)"[^>]*\bhref=")[^"]*(")/g, (m, start, key, end) => {
  if (!links[key]) throw new Error(`sync-room-links: no "${key}" in src/data/links.json`)
  return start + links[key].replace(/&/g, '&amp;') + end
})
if (out !== html) writeFileSync(file, out)
