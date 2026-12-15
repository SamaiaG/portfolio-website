// Accessibility check: axe (WCAG 2.2 A/AA + best practice) on every page,
// at 1440 px and 390 px, in day and night, plus reflow at 320 px.
// Run with `npm run a11y` (builds first). Results: a11y-report/ (not committed).
// Exits with 1 when axe finds anything critical or serious.
import { preview } from 'vite'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import { mkdirSync, writeFileSync } from 'node:fs'

const OUT = 'a11y-report'
const PAGES = {
  home: '/',
  work: '/work',
  tierheim: '/work/tierheim-helenenhof',
  pentis: '/work/pentis',
  sidebyside: '/work/side-by-side',
  explorations: '/explorations',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  datenschutz: '/de/datenschutz',
  legalnotice: '/legal-notice',
  impressum: '/de/impressum',
  notfound: '/this-page-does-not-exist',
}
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
const THEMES = ['day', 'night']

// scroll through the page so every fade-in section is shown before testing
async function revealAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y)
      await new Promise(r => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(900)
}

mkdirSync(OUT, { recursive: true })
const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: 'silent' })
const BASE = 'http://localhost:4174'
// the Chrome installed on this machine; falls back to Playwright's own browser
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())

const rows = []
let blocking = 0
for (const [vp, size] of Object.entries(VIEWPORTS)) {
  for (const theme of THEMES) {
    const ctx = await browser.newContext({ viewport: size, isMobile: vp === 'mobile', hasTouch: vp === 'mobile' })
    await ctx.addInitScript(t => {
      try { localStorage.setItem('room-theme', t); localStorage.setItem('roomIntroSeen', '1') } catch { /* ignore */ }
    }, theme)
    for (const [name, path] of Object.entries(PAGES)) {
      const page = await ctx.newPage()
      const errors = []
      page.on('pageerror', e => errors.push(String(e)))
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
      await page.goto(BASE + path, { waitUntil: 'networkidle' })
      await revealAll(page)
      const res = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze()
      writeFileSync(`${OUT}/axe-${name}-${vp}-${theme}.json`, JSON.stringify(res, null, 1))
      const found = res.violations.map(v => `${v.id} (${v.impact}, ${v.nodes.length})`)
      blocking += res.violations.filter(v => v.impact === 'critical' || v.impact === 'serious').length
      rows.push({ name, vp, theme, found, errors })
      console.log(`${name.padEnd(13)} ${vp.padEnd(8)} ${theme.padEnd(6)} ${found.join(', ') || '✓'}${errors.length ? `  [${errors.length} console error(s)]` : ''}`)
      await page.close()
    }
    await ctx.close()
  }
}

// Reflow (WCAG 1.4.10): nothing scrolls sideways at 320 CSS px
const reflow = []
const rctx = await browser.newContext({ viewport: { width: 320, height: 640 } })
for (const [name, path] of Object.entries(PAGES)) {
  const page = await rctx.newPage()
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await revealAll(page)
  const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
  if (wide) reflow.push(name)
  await page.close()
}
await rctx.close()
await browser.close()
await server.close()

writeFileSync(`${OUT}/axe-summary.json`, JSON.stringify({ rows, reflow }, null, 1))
console.log(`\nReflow at 320 px: ${reflow.length ? 'sideways scrolling on ' + reflow.join(', ') : '✓ all pages'}`)
console.log(blocking ? `\n✗ ${blocking} critical/serious axe finding(s)` : '\n✓ no critical or serious axe findings')
process.exit(blocking || reflow.length ? 1 : 0)
