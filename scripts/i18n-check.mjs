/* npm run i18n:check — what is still missing or untranslated in German.

   1. UI text: src/i18n/de.json against src/i18n/en.json
      - keys missing in de.json (the page would fall back to English)
      - keys in de.json that en.json doesn't have (left over, unused)
      - values still identical to English: the list of what to translate.
        Keys in src/i18n/same-in-german.json ("keys": names, brands) are
        left out.
   2. Content: src/data/projects.de.json and src/data/case-studies/de/
      against their English versions: the same structure, then how many
      texts are still identical (image paths, links and ids are skipped).
      For projects only the texts the site shows count (SHOWN_PROJECT_TEXT
      below: the cards, the case-study page descriptions and the flow
      videos; e.g. BraceKit's shortDescription has no page yet).
      Texts meant to stay the same are in src/i18n/same-in-german.json
      ("content": per file, key patterns) and left out. The rest are listed;
      add --all to also list the ones meant to stay the same.
   A pattern in same-in-german.json that matches nothing is reported, so the
   list doesn't keep entries that no longer exist.

   Exits with 1 when the structure differs (missing keys), 0 otherwise:
   untranslated text is expected while the translation is in progress. */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = new URL('..', import.meta.url).pathname
const readJson = file => JSON.parse(readFileSync(join(root, file), 'utf8'))
const listAll = process.argv.includes('--all')

/* { a: { b: ['x'] } } → [['a.b.0', 'x']] (leaves only) */
function flatten(value, prefix = '', out = new Map()) {
  if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out)
  } else {
    out.set(prefix, value)
  }
  return out
}

const keyPattern = p => new RegExp('^' + p.split('.').map(part => (part === '*' ? '[^.]+' : part.replace(/[-/\\^$+?()|[\]{}]/g, '\\$&'))).join('\\.') + '$')

let structureOk = true
const line = (s = '') => console.log(s)
const show = v => JSON.stringify(v)

/* ── 1. UI text ── */
const en = flatten(readJson('src/i18n/en.json'))
const de = flatten(readJson('src/i18n/de.json'))
const sameFile = readJson('src/i18n/same-in-german.json')
const same = sameFile.keys.map(keyPattern)
const unused = []  // patterns that match no key
sameFile.keys.forEach((p, i) => { if (![...en.keys()].some(k => same[i].test(k))) unused.push(`keys: ${p}`) })

const missing = [...en.keys()].filter(k => !de.has(k))
const extra = [...de.keys()].filter(k => !en.has(k))
const keep = [...en.keys()].filter(k => de.has(k) && same.some(re => re.test(k)))
const untranslated = [...en.keys()].filter(k => de.has(k) && de.get(k) === en.get(k) && !same.some(re => re.test(k)))

line('UI TEXT (src/i18n/de.json)')
line(`  ${en.size} keys in en.json`)
line()
line(`  Missing in de.json: ${missing.length}`)
missing.forEach(k => line(`    ${k}`))
if (extra.length) {
  line()
  line(`  In de.json but not in en.json: ${extra.length}`)
  extra.forEach(k => line(`    ${k}`))
}
line()
line(`  Still identical to English: ${untranslated.length}`)
untranslated.forEach(k => line(`    ${k}  ${show(en.get(k))}`))
line()
line(`  Meant to stay the same (src/i18n/same-in-german.json): ${keep.length}`)
if (missing.length) structureOk = false

/* ── 2. Content ── */
// fields that are never text, and values that are paths, links or numbers
const NOT_TEXT_KEYS = new Set(['id', 'type', 'kind', 'fit', 'status', 'next', 'nextProjectId', 'resultsGap', 'layout', 'variant', 'src', 'href', 'poster', 'image', 'url', 'added', 'dark', 'wide'])
const notText = (key, value) => {
  if (typeof value !== 'string') return true
  const last = key.split('.').at(-1)
  if (NOT_TEXT_KEYS.has(last) || /(Image|Images|Url|Src|Video|Videos|Id)$/.test(last)) return true
  return /^(\/|https?:|mailto:|#)/.test(value) || /^[\d\s.,:/%–-]*$/.test(value)
}

/* Project texts the site shows: the work cards (Home, Work; WorkCard.jsx),
   the description in the head of a case study (src/seo/pages.js) and the
   flow videos' captions (Side By Side). Projects: the ones on the Work page. */
const SHOWN_PROJECTS = ['tierheim-helenenhof', 'pentis', 'side-by-side', 'bracekit']
const SHOWN_PROJECT_TEXT = /^\d+\.(title|homeTitle|homeMeta\.\d+|homeSummary|cardImageAlt|shortDescription|resultVideos\.\d+\.(caption|alt))$/

/* file: its path under src/data/, as in same-in-german.json "content" */
function compareContent(name, file, enValue, deValue, shown = () => true) {
  const a = flatten(enValue)
  const b = flatten(deValue)
  const keepPatterns = (sameFile.content?.[file] ?? []).map(p => [p, keyPattern(p)])
  const isKept = k => keepPatterns.some(([, re]) => re.test(k))
  const gone = [...a.keys()].filter(k => !b.has(k))
  const added = [...b.keys()].filter(k => !a.has(k))
  const texts = [...a.keys()].filter(k => !notText(k, a.get(k)) && shown(k))
  const identical = texts.filter(k => b.get(k) === a.get(k))
  const sameText = identical.filter(k => !isKept(k))
  const kept = identical.filter(isKept)
  keepPatterns.forEach(([p, re]) => { if (![...a.keys()].some(k => re.test(k))) unused.push(`content ${file}: ${p}`) })
  line(`  ${name}: ${sameText.length} of ${texts.length} texts still identical, ${kept.length} meant to stay the same${gone.length || added.length ? `, STRUCTURE DIFFERS (${gone.length} missing, ${added.length} extra)` : ''}`)
  gone.forEach(k => line(`      missing in German: ${k}`))
  added.forEach(k => line(`      only in German: ${k}`))
  sameText.forEach(k => line(`      ${k}  ${show(a.get(k))}`))
  if (listAll) kept.forEach(k => line(`      (same on purpose) ${k}  ${show(a.get(k))}`))
  if (gone.length || added.length) structureOk = false
  return sameText.length
}

line()
line('CONTENT (projects and case studies)')
const projectsEn = readJson('src/data/projects.en.json')
const shownIndexes = new Set(projectsEn.flatMap((p, i) => (SHOWN_PROJECTS.includes(p.id) ? [String(i)] : [])))
let contentSame = compareContent('src/data/projects.de.json (texts the site shows)', 'projects.de.json', projectsEn, readJson('src/data/projects.de.json'),
  k => shownIndexes.has(k.split('.')[0]) && SHOWN_PROJECT_TEXT.test(k))
const caseDir = join(root, 'src/data/case-studies')
const load = async (lang, file) => (await import(pathToFileURL(join(caseDir, lang, file)).href)).default
for (const file of readdirSync(join(caseDir, 'en')).filter(f => f.endsWith('.js')).sort()) {
  const deFiles = readdirSync(join(caseDir, 'de'))
  if (!deFiles.includes(file)) {
    line(`  src/data/case-studies/de/${file}: MISSING`)
    structureOk = false
    continue
  }
  contentSame += compareContent(`src/data/case-studies/de/${file}`, `case-studies/de/${file}`, await load('en', file), await load('de', file))
}
for (const file of Object.keys(sameFile.content ?? {})) {
  if (!existsSync(join(root, 'src/data', file))) unused.push(`content ${file}: no such file`)
}
if (unused.length) {
  line()
  line(`  In same-in-german.json but matching nothing: ${unused.length}`)
  unused.forEach(u => line(`    ${u}`))
}

line()
line(structureOk
  ? `OK: same structure everywhere. To translate: ${untranslated.length} UI texts, ${contentSame} content texts.`
  : 'PROBLEM: de and en differ in structure (see above).')
process.exitCode = structureOk ? 0 : 1
