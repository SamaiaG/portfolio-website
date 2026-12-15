/* srcset for the images in public/assets that have smaller copies
   (file-480w.webp, file-800w.webp, …, made by scripts/optimize-images.mjs,
   listed in src/data/image-variants.json).

   responsive(src, sizes, lazy) → { srcSet, sizes } for an <img>, or {} when
   the image has no copies. sizes: how wide the image is shown, e.g.
   "(min-width: 1440px) 540px, 80vw". Lazy images get sizes="auto, …":
   browsers that know "auto" use the image's laid-out width, the others the
   given sizes. */
import imageSizes from '../data/image-sizes.json'
import imageVariants from '../data/image-variants.json'

export const sizeOf = src => imageSizes[src] ?? null

export function srcSetOf(src) {
  const widths = imageVariants[src]
  const size = imageSizes[src]
  if (!widths || !size) return undefined
  const copies = widths.map(w => `${src.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`)
  return [...copies, `${src} ${size[0]}w`].join(', ')
}

export function responsive(src, sizes, lazy) {
  const srcSet = srcSetOf(src)
  if (!srcSet) return {}
  return { srcSet, sizes: lazy ? `auto, ${sizes}` : sizes }
}
