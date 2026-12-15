// Reads the pixel size of every image in public/assets and writes
// src/data/image-sizes.json ({ "/assets/…/file.webp": [width, height] }).
// Images then get width/height attributes, so the page doesn't jump while
// they load. The smaller srcset copies (file-800w.webp, made by
// scripts/optimize-images.mjs) go to src/data/image-variants.json instead
// ({ "/assets/…/file.webp": [480, 800] }).
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, relative, extname } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const PUBLIC = join(ROOT, 'public')
const OUT = join(ROOT, 'src/data/image-sizes.json')
const OUT_VARIANTS = join(ROOT, 'src/data/image-variants.json')

function size(buf, ext) {
  // AVIF (sometimes saved with another extension): width/height in the 'ispe' box
  if (buf.toString('ascii', 4, 12).startsWith('ftypavi')) {
    const i = buf.indexOf('ispe')
    return i > 0 ? [buf.readUInt32BE(i + 8), buf.readUInt32BE(i + 12)] : null
  }
  if (ext === '.png' && buf.toString('ascii', 1, 4) === 'PNG') {
    return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    let i = 2
    while (i < buf.length) {
      if (buf[i] !== 0xff) return null
      const marker = buf[i + 1]
      const len = buf.readUInt16BE(i + 2)
      // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
      }
      i += 2 + len
    }
  }
  if (ext === '.webp' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16)
    if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff]
    if (chunk === 'VP8L') {
      const b = buf.readUInt32LE(21)
      return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]
    }
    if (chunk === 'VP8X') return [buf.readUIntLE(24, 3) + 1, buf.readUIntLE(27, 3) + 1]
  }
  return null
}

const sizes = {}
const variants = {}
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) { walk(path); continue }
    const ext = extname(name).toLowerCase()
    if (!['.png', '.jpg', '.jpeg', '.webp', '.avif'].includes(ext)) continue
    const url = '/' + relative(PUBLIC, path).split('\\').join('/')
    const variant = url.match(/^(.*)-(\d+)w\.webp$/)
    if (variant) { (variants[variant[1] + '.webp'] ??= []).push(Number(variant[2])); continue }
    const s = size(readFileSync(path), ext)
    if (s) sizes[url] = s
  }
}
walk(join(PUBLIC, 'assets'))
const sorted = obj => Object.fromEntries(Object.keys(obj).sort().map(k => [k, obj[k]]))
for (const list of Object.values(variants)) list.sort((a, b) => a - b)
writeFileSync(OUT, JSON.stringify(sorted(sizes), null, 0).replace(/],/g, '],\n') + '\n')
writeFileSync(OUT_VARIANTS, JSON.stringify(sorted(variants), null, 0).replace(/],/g, '],\n') + '\n')
console.log(`image-sizes: ${Object.keys(sizes).length} images, ${Object.keys(variants).length} with srcset copies`)
