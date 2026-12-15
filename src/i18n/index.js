/* Text and content for the current language.

   - useLang(): "en" or "de", from the URL (German under /de).
   - useT(): t(key, vars) returns the text for the current language from
     src/i18n/<lang>.json, e.g. t('nav.work') or t('caseStudy.decision',
     { number: 2 }) for "Decision {number}". A key that points at a list or
     a group returns it as it is. A key missing in de.json falls back to
     English (and warns in development).
   - useLocalePath(): lp('/work') → "/work" or "/de/work".
   - useSwitchTarget(): where the EN / DE switch goes: the same page in the
     other language.
   - useProjects(), useCaseStudies(): src/data/projects.<lang>.json and
     src/data/case-studies/<lang>/.

   Components never hold copy themselves: every visible text, aria-label
   and alt text comes from here. `npm run i18n:check` lists what still
   needs translating. */
import { useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import en from './en.json'
import de from './de.json'
import projectsEn from '../data/projects.en.json'
import projectsDe from '../data/projects.de.json'
import caseStudies from '../data/case-studies'
import { LANGS, DEFAULT_LANG, langOfPath, stripLang, localePath } from './languages'

export const DICTS = { en, de }
export const PROJECTS = { en: projectsEn, de: projectsDe }
export const CASE_STUDIES = caseStudies

const lookup = (dict, key) => key.split('.').reduce((v, k) => (v == null ? undefined : v[k]), dict)

/* t() for one language, without React (Seo and other non-component code) */
export function translator(lang) {
  return (key, vars) => {
    let value = lookup(DICTS[lang], key)
    if (value === undefined) {
      if (import.meta.env?.DEV) console.warn(`i18n: no "${key}" in ${lang}.json`)
      value = lookup(DICTS[DEFAULT_LANG], key)
    }
    if (value === undefined) return key
    if (typeof value !== 'string' || !vars) return value
    return value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m))
  }
}
const T = Object.fromEntries(LANGS.map(l => [l, translator(l)]))

export function useLang() {
  return langOfPath(useLocation().pathname)
}

export function useT() {
  return T[useLang()]
}

export function useLocalePath() {
  const lang = useLang()
  return useCallback(to => localePath(to, lang), [lang])
}

/* The same page in the other language: { lang, to } for a <Link>
   (/privacy ↔ /de/datenschutz, /work ↔ /de/work) */
export function useSwitchTarget() {
  const { pathname } = useLocation()
  const lang = langOfPath(pathname) === 'de' ? 'en' : 'de'
  return { lang, to: localePath(stripLang(pathname), lang) }
}

export function useProjects() {
  return PROJECTS[useLang()]
}

export function useCaseStudies() {
  return CASE_STUDIES[useLang()]
}
