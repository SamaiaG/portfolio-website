/* Image sources → the WebP files the site serves. Run with `npm run images`
   after adding or changing an image (needs cwebp and ffmpeg:
   `brew install webp ffmpeg`). The output in public/assets is committed, so
   the build itself (and GitHub Actions) never converts anything.

   image-sources/assets/<path>.<png|webp|jpg>  →  public/assets/<path>.webp
   at quality 80, no wider than MAX_WIDTH below (2× the widest the site shows
   it), never upscaled. Images wider than 1000px also get smaller copies for
   srcset: <path>-480w.webp, -800w, -1200w, -1600w (src/components/images.js
   builds srcset from them).
   Social preview images (src/seo/pages.js): public/assets/og/<name>.jpg,
   1200px wide on the page background, because not every link preview
   reads WebP.

   Images the site no longer shows are not kept here: the old ones are in
   ~/Documents/portfolio-archive/image-sources-unused/ (outside the repo).
   Unchanged sources are skipped (output newer than its source). */
import { readdirSync, statSync, mkdirSync, copyFileSync, existsSync, rmSync } from 'node:fs'
import { join, relative, dirname, extname, basename } from 'node:path'
import { execFileSync } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const SRC = join(ROOT, 'image-sources/assets')
const OUT = join(ROOT, 'public/assets')
const QUALITY = 80
const VARIANTS = [480, 800, 1200, 1600]

/* Widest version needed: 2× the widest the image is shown at (measured at
   390–1920px viewports). Images in a case study's tiles open in the lightbox,
   which shows them as large as the screen: they keep up to 2400px. */
const DEFAULT_MAX = 2400
const MAX_WIDTH = [
  // case-study heroes, also the project cards (601px wide at most)
  [/\/(th-hero|pentis-hero|sbs-hero)\.png$/, 1210],
  [/\/bracekit-cover\.png$/, 660],          // project card, 328px
  [/\/pickperfect\.webp$/, 1260],            // Explorations, 626px
  [/\/about-photo\.webp$/, 680],             // About, 336px
  [/\/explorations\//, 770],                 // Explorations cards, 384px
  [/-poster\.webp$/, 490],                   // phone videos, 245px
  // the room's shelf (scales with the window: sized for 2560px screens)
  [/\/pentis_onhome\.png$/, 350],
  [/\/sidebyside-onhome\.png$/, 220],
  [/\/tierheim-onhome\.png$/, 210],
  // only the source of a social preview image (below), not shown on a page
  [/\/cardImageth\.webp$/, 0],
]
// social preview images, from the case studies' heroImage / cardImage
const OG = ['TierheimHelenenhof/cardImageth.webp', 'Pentis/pentis-hero.png', 'SideBySideRedesign/sbs-hero.png']
const OG_WIDTH = 1200
const OG_BACKGROUND = '0xF7F5F2'

const maxWidthOf = rel => MAX_WIDTH.find(([re]) => re.test('/' + rel))?.[1] ?? DEFAULT_MAX
const widthOf = file => Number(execFileSync('sips', ['-g', 'pixelWidth', file]).toString().match(/pixelWidth: (\d+)/)[1])
const newer = (out, src) => existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs

function webp(src, out, width) {
  mkdirSync(dirname(out), { recursive: true })
  const resize = width ? ['-resize', String(width), '0'] : []
  execFileSync('cwebp', ['-quiet', '-q', String(QUALITY), '-m', '6', '-mt', '-metadata', 'none', ...resize, src, '-o', out])
}

function og(src, out) {
  mkdirSync(dirname(out), { recursive: true })
  // transparent heroes: flattened onto the page background
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-filter_complex',
    `[0:v]scale=${OG_WIDTH}:-2,format=rgba[fg];color=c=${OG_BACKGROUND}[bg];[bg][fg]scale2ref[bg2][fg2];[bg2][fg2]overlay=format=auto,format=yuv420p`,
    '-frames:v', '1', '-q:v', '3', out])
}

const files = []
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(png|jpe?g|webp)$/i.test(name)) files.push(path)
  }
}
walk(SRC)

let made = 0, skipped = 0
for (const src of files) {
  const rel = relative(SRC, src).split('\\').join('/')
  const base = join(OUT, rel.slice(0, -extname(rel).length))
  const out = base + '.webp'
  if (newer(out, src)) { skipped++; continue }

  const natural = widthOf(src)
  const max = maxWidthOf(rel)
  const width = max && natural > max ? max : natural
  // old srcset copies of this image
  for (const name of existsSync(dirname(out)) ? readdirSync(dirname(out)) : []) {
    if (name.startsWith(basename(base) + '-') && /-\d+w\.webp$/.test(name)) rmSync(join(dirname(out), name))
  }
  if (extname(src).toLowerCase() === '.webp' && width === natural) {
    copyFileSync(src, out)  // already WebP at the right size: no second compression
  } else {
    webp(src, out, width === natural ? 0 : width)
  }
  if (max && width > 1000) {
    for (const w of VARIANTS) if (w < width * 0.9) webp(src, `${base}-${w}w.webp`, w)
  }
  made++
}

for (const rel of OG) {
  const src = join(SRC, rel)
  const out = join(OUT, 'og', basename(rel).replace(/\.\w+$/, '.jpg'))
  if (!newer(out, src)) { og(src, out); made++ }
}

console.log(`optimize-images: ${made} written, ${skipped} unchanged`)
