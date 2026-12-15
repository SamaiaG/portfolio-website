/* Decision-led case study: hero, then sections built from structured content
   (src/data/case-studies/<slug>.js). Used by ProjectPage for the projects
   that have such a file; the others keep the older template (parts.jsx).

   Section types: summary, context, content (cards / stats), decisions,
   testing, beforeAfter, process, reflection. Sections alternate between the
   page background and white. Styles: decision-led.css. */
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../i18n'
import LangLink from '../../i18n/LangLink'
import ExternalArrow from '../ExternalArrow'
import MetaParts from '../MetaParts'
import { Img, BackLink, PhoneFlows } from './parts'
import { LightboxProvider } from '../Lightbox'
import { useLightbox } from '../lightboxContext'
import './decision-led.css'

function NewTab() {
  const t = useT()
  return <span className="sr-only">{t('common.newTab')}</span>
}

/* ── Text: **bold** lead words and [placeholders] ──
   Placeholders are copy Samaia still has to fill in: shown highlighted so
   they can't be mistaken for finished text. */
export function Rich({ text }) {
  if (!text) return null
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('[')) return <span key={i} className="dl-placeholder">{part}</span>
    return part
  })
}

/* ── Image tile: a surface-muted tile, a white pill label inside (top
   left). fit: cover (screenshots, aligned to the top) or contain
   (diagrams); kind "phone": a phone screenshot, contained, small padding.
   The tile is a button that opens the lightbox on the block's images
   (group), at this one (index). The pill sits beside the button, so the
   button's name is just "Enlarge: <alt text>". */
/* How wide each kind of tile is shown (measured at 360–1920px), for the
   browsers that don't work out sizes="auto" themselves */
const TILE_SIZES = {
  'dl-tile--hero': '(min-width: 1440px) 540px, (min-width: 768px) 42vw, calc(100vw - 100px)',
  'dl-tile--decision': '(min-width: 1440px) 540px, (min-width: 768px) 42vw, calc(100vw - 100px)',
  'dl-tile--pair': '(min-width: 1440px) 544px, (min-width: 768px) 42vw, calc(100vw - 100px)',
  'dl-tile--shot': '(min-width: 1440px) 592px, (min-width: 768px) 45vw, calc(100vw - 55px)',
  'dl-tile--compare': '(min-width: 1440px) 487px, (min-width: 768px) 37vw, 70vw',
  'dl-tile--process': '(min-width: 1440px) 341px, (min-width: 1024px) 24vw, (min-width: 768px) 36vw, calc(100vw - 100px)',
  phone: '(min-width: 1440px) 270px, (min-width: 1024px) 20vw, (min-width: 768px) 40vw, 37vw',
}

function Tile({ src, alt, label, fit = 'cover', kind, className = '', group, index = 0, eager = false, zoom = true }) {
  const t = useT()
  const { open } = useLightbox()
  const mode = kind === 'phone' ? 'phone' : fit
  const items = group ?? [{ src, alt }]
  const sizes = (kind === 'phone' && TILE_SIZES.phone) || TILE_SIZES[className] || '(min-width: 1440px) 592px, (min-width: 768px) 45vw, 100vw'
  const img = eager
    ? <Img src={src} alt={alt} eager fetchPriority="high" sizes={sizes} />
    : <Img src={src} alt={alt} sizes={sizes} />
  return (
    <figure className={`dl-tile dl-tile--${mode} ${className}`}>
      {zoom ? (
        <button
          type="button"
          className="dl-tile__box dl-tile__zoom"
          aria-label={t('caseStudy.enlarge', { alt })}
          onClick={e => open(items.map(i => ({ src: i.src, alt: i.alt })), index, e.currentTarget)}
        >
          {img}
        </button>
      ) : (
        <div className="dl-tile__box">{img}</div>
      )}
      {label && <figcaption className="dl-pill">{label}</figcaption>}
    </figure>
  )
}

/* ── Section frame: label (accent), h2 with an optional grey second half ── */
function Section({ id, tone, label, title, second, children, className = '' }) {
  return (
    <section id={id} className={`dl-section dl-section--${tone} ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="dl-head">
          {label && <p className="dl-label">{label}</p>}
          <h2 id={`${id}-title`} className="dl-h2">
            {title}
            {second && <span className="dl-h2__second"> {second}</span>}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}

function Paras({ items, className = 'dl-prose' }) {
  if (!items?.length) return null
  return (
    <div className={className}>
      {items.map((t, i) => <p key={i}><Rich text={t} /></p>)}
    </div>
  )
}

/* ── 1. Hero ── */
function Hero({ meta, title, intro, cta, facts, image }) {
  return (
    <header className="dl-hero">
      <div className="container dl-hero__grid">
        <div className="dl-hero__text">
          <div className="dl-hero__back hero-enter"><BackLink /></div>
          <p className="dl-hero__meta meta-row hero-enter"><MetaParts parts={meta} /></p>
          <h1 className="dl-h1 hero-enter">{title}</h1>
          <p className="dl-hero__intro hero-enter">{intro}</p>
          <div className="dl-hero__cta hero-enter">
            <a className="btn btn-primary" href={cta.href} target="_blank" rel="noopener">
              {cta.label}<ExternalArrow /><NewTab />
            </a>
          </div>
          <dl className="dl-facts hero-enter">
            {facts.map(f => (
              <div key={f.label} className="dl-fact">
                <dt>{f.label}</dt>
                <dd><Rich text={f.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="dl-hero__tile hero-enter hero-enter--image">
          <Tile {...image} fit="contain" className="dl-tile--hero" eager zoom={false} />
        </div>
      </div>
    </header>
  )
}

/* ── 2 + 3. Summary cards / stat cards ── */
function StatCards({ items }) {
  return (
    <ul className={`dl-cards dl-cards--${items.length}`}>
      {items.map((s, i) => (
        <li key={i} className={`dl-card dl-stat${s.dark ? ' dl-card--dark' : ''}`}>
          {s.value && <p className="dl-stat__value"><Rich text={s.value} /></p>}
          <p className={s.value ? 'dl-stat__text' : 'dl-summary__text'}><Rich text={s.text} /></p>
        </li>
      ))}
    </ul>
  )
}

function Summary({ s, tone }) {
  return (
    <Section id={s.id} tone={tone} title={s.title} second={s.second}>
      {s.cards && (
        <ul className={`dl-cards dl-cards--${s.cards.length}`}>
          {s.cards.map(c => (
            <li key={c.label} className={`dl-card${c.dark ? ' dl-card--dark' : ''}`}>
              <h3 className="dl-card__label">{c.label}</h3>
              <p className="dl-summary__text"><Rich text={c.text} /></p>
            </li>
          ))}
        </ul>
      )}
      {s.stats && <StatCards items={s.stats} />}
    </Section>
  )
}

/* ── 4. Context: text left (6 cols), a white side card right (8–12) ── */
function Context({ s, tone }) {
  const { side } = s
  return (
    <section id={s.id} className={`dl-section dl-section--${tone}`} aria-labelledby={`${s.id}-title`}>
      <div className="container dl-split">
        <div className="dl-split__main">
          <p className="dl-label">{s.label}</p>
          <h2 id={`${s.id}-title`} className="dl-h2">{s.title}</h2>
          <Paras items={s.paras} />
        </div>
        <aside className="dl-side" aria-labelledby={`${s.id}-side`}>
          <h3 id={`${s.id}-side`} className="dl-card__title">{side.title}</h3>
          {side.list && (
            <ul className="dl-side__list">
              {side.list.map((t, i) => <li key={i}><Rich text={t} /></li>)}
            </ul>
          )}
          <Paras items={side.paras} className="dl-side__paras" />
          {side.note && <p className="dl-side__note"><Rich text={side.note} /></p>}
        </aside>
      </div>
    </section>
  )
}

/* ── 5. Card grid (2, 3 or 4 columns, or one wide card) ── */
function Cards({ items, cols, heading }) {
  const H = heading ? 'h4' : 'h3'
  return (
    <div className="dl-block">
      {heading && <h3 className="dl-block__title">{heading}</h3>}
      <ul className={`dl-cards dl-cards--${cols}`}>
        {items.map(c => (
          <li key={c.title} className="dl-card">
            <H className="dl-card__title">{c.title}</H>
            <p className="dl-card__text"><Rich text={c.text} /></p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Content({ s, tone }) {
  return (
    <Section id={s.id} tone={tone} label={s.label} title={s.title}>
      <Paras items={s.intro} className="dl-prose dl-intro" />
      {s.blocks.map((b, i) => (
        b.type === 'stats'
          ? <div key={i} className="dl-block"><StatCards items={b.items} /></div>
          : <Cards key={i} {...b} />
      ))}
    </Section>
  )
}

/* ── 6. Decisions: rows split by a line; text left (5 cols), images right
   (7–12). Without images, the trade-off card takes the right side. ── */
function Decisions({ s, tone }) {
  const t = useT()
  return (
    <Section id={s.id} tone={tone} label={s.label} title={s.title}>
      <ol className="dl-decisions">
        {s.items.map((d, i) => {
          const tradeoff = d.tradeoff && (
            <div className="dl-note">
              <h4 className="dl-note__title">{d.tradeoff.title}</h4>
              <p><Rich text={d.tradeoff.text} /></p>
            </div>
          )
          const hasImages = d.images.length > 0
          // nothing beside the text (no images, or images placed below
          // it): the text gets 7 columns instead of 5
          const below = hasImages && d.imagesBelow
          const wide = (!hasImages || below) && !tradeoff
          return (
            <li key={d.title} className={`dl-decision${wide ? ' dl-decision--wide' : ''}`}>
              <div className="dl-decision__text">
                <p className="dl-label">{t('caseStudy.decision', { number: i + 1 })}</p>
                <h3 className="dl-h3">{d.title}</h3>
                <Paras items={d.paras} />
                {hasImages && tradeoff}
              </div>
              {!wide && (
                <div className={`dl-decision__media dl-decision__media--${d.images.length || 'none'}`}>
                  {hasImages
                    ? d.images.map((img, k) => <Tile key={img.src} {...img} group={d.images} index={k} className="dl-tile--decision" />)
                    : tradeoff}
                </div>
              )}
              {below && (
                <div className="dl-decision__below">
                  {d.images.map((img, k) => <Tile key={img.src} {...img} group={d.images} index={k} className="dl-tile--shot" />)}
                </div>
              )}
              {d.sitemap && <Sitemap {...d.sitemap} />}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

/* A sitemap under a decision: all 12 columns at its natural height (on
   phones too, as an image); a click opens it in the lightbox to zoom */
function Sitemap({ src, alt }) {
  const t = useT()
  const { open } = useLightbox()
  return (
    <figure className="dl-sitemap">
      <button
        type="button"
        className="dl-sitemap__zoom"
        aria-label={t('caseStudy.enlarge', { alt })}
        onClick={e => open([{ src, alt, wide: true }], 0, e.currentTarget)}
      >
        <Img src={src} alt={alt} sizes="(min-width: 1440px) 1198px, calc(100vw - 55px)" />
      </button>
    </figure>
  )
}

/* ── 7. Testing: intro, result cards, "What I changed" chips ── */
function Testing({ s, tone }) {
  return (
    <Section id={s.id} tone={tone} label={s.label} title={s.title}>
      <Paras items={s.intro} className="dl-prose dl-intro" />
      <ul className={`dl-cards dl-cards--${Math.max(2, s.results.length)}${s.resultsGap === 'tight' ? ' dl-cards--tight' : ''}`}>
        {s.results.map((r, i) => (
          <li key={i} className={`dl-card${r.value ? ' dl-stat' : ''}`}>
            {r.value ? (
              <>
                <p className="dl-stat__value">{r.value}</p>
                <p className="dl-stat__text"><Rich text={r.text} /></p>
              </>
            ) : (
              <>
                <h3 className="dl-card__title">{r.title}</h3>
                <Paras items={r.paras} className="dl-card__paras" />
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="dl-block">
        <h3 className="dl-block__title">{s.changedTitle}</h3>
        <ul className={`dl-chips dl-chips--${s.chips.length > 4 ? 5 : 4}`}>
          {s.chips.map(c => (
            <li key={c.title} className="dl-chip">
              <span className="dl-chip__title">{c.title}</span>
              <span className="dl-chip__text">{c.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/* ── 8a. Comparison block: Before / After / Phone (5fr 5fr 2fr), then the
   title and summary (4 cols) beside the list of changes (cols 6–12).
   Phones: the tiles scroll sideways in their own row. ── */
function Comparison({ c }) {
  return (
    <div className="dl-compare">
      <div className="dl-compare__tiles">
        {c.tiles.map((t, k) => (
          <Tile key={t.src} {...t} group={c.tiles} index={k} className="dl-tile--compare" />
        ))}
      </div>
      <div className="dl-compare__text">
        <div className="dl-compare__head">
          <h3 className="dl-compare__title">{c.title}</h3>
          <p className="dl-compare__summary">{c.summary}</p>
        </div>
        <ul className="dl-compare__changes">
          {c.changes.map(t => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </div>
  )
}

/* ── 8. Before & after: comparison blocks, or tile pairs with pill labels
   and a line under each ── */
function BeforeAfter({ s, tone, flows }) {
  return (
    <Section id={s.id} tone={tone} label={s.label} title={s.title}>
      <Paras items={s.intro} className="dl-prose dl-intro" />
      {/* a short key to the pairs, right under the heading */}
      {s.note && <p className="dl-pairs__note">{s.note}</p>}
      {s.comparisons && (
        <div className="dl-compares">
          {s.comparisons.map(c => <Comparison key={c.title} c={c} />)}
        </div>
      )}
      {s.groups && <div className={`dl-pairs${s.groups.every(g => g.tiles.every(t => t.kind === 'phone')) ? ' dl-pairs--phones' : ''}`}>
        {s.groups.map((g, i) => (
          <div key={i} className="dl-pair">
            {g.heading && <h3 className="dl-block__title">{g.heading}</h3>}
            <div className={`dl-pair__tiles dl-pair__tiles--${g.tiles.map(t => t.kind ?? 'desktop').join('-')}`}>
              {g.tiles.map((t, k) => <Tile key={t.src} {...t} group={g.tiles} index={k} className="dl-tile--pair" />)}
            </div>
            {(g.lead || g.text) && (
              <p className="dl-pair__text">
                {g.lead && <strong className="dl-pair__lead">{g.lead}</strong>}
                <Rich text={g.text} />
              </p>
            )}
          </div>
        ))}
      </div>}
      {s.flows && flows?.length > 0 && <div className="dl-flows"><PhoneFlows flows={flows} /></div>}
    </Section>
  )
}

/* ── 9. Process at a glance: one row of four tiles ── */
function Process({ s, tone }) {
  return (
    <Section id={s.id} tone={tone} title={s.title}>
      <div className="dl-process" style={{ '--cols': s.images.length }}>
        {s.images.map((img, k) => <Tile key={img.src} {...img} fit="contain" group={s.images} index={k} className="dl-tile--process" />)}
      </div>
    </Section>
  )
}

/* ── 10. Reflection + the next case study ── */
function Reflection({ s, tone, next }) {
  const t = useT()
  return (
    <Section id={s.id} tone={tone} label={s.label} title={s.title}>
      <ul className="dl-cards dl-cards--3">
        {s.cards.map(c => (
          <li key={c.title} className="dl-card">
            <h3 className="dl-card__title">{c.title}</h3>
            <p className="dl-card__text"><Rich text={c.text} /></p>
          </li>
        ))}
      </ul>
      {next && (
        <LangLink className="dl-next card-link" to={`/work/${next.id}`}>
          <span className="dl-next__body">
            <span className="dl-next__label">{t('caseStudy.nextProject')}</span>
            <span className="dl-next__name">{next.homeTitle ?? next.title}</span>
          </span>
          <span className="dl-next__arrow" aria-hidden="true">→</span>
        </LangLink>
      )}
    </Section>
  )
}

/* ── "On this page": a sticky bar under the navbar ── */
const TOC_IDS = ['context', 'research', 'decisions', 'testing', 'before-after', 'reflection']

function TocBar({ items }) {
  const t = useT()
  const [active, setActive] = useState(null)
  const listRef = useRef(null)
  // phones: the row scrolls sideways; keep the current section's link in view
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector('.is-active')
    if (!list || !link || list.scrollWidth <= list.clientWidth) return
    list.scrollLeft = link.offsetLeft - list.offsetLeft - 16
  }, [active])
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      let current = null
      for (const c of items) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = c.id
      }
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [items])

  return (
    <nav className="dl-toc" aria-labelledby="dl-toc-label">
      <div className="container dl-toc__inner">
        <p id="dl-toc-label" className="dl-toc__label">{t('caseStudy.onThisPage')}</p>
        <ol ref={listRef} className="dl-toc__list">
          {items.map(c => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={`text-link${c.id === active ? ' is-active' : ''}`}
                aria-current={c.id === active ? 'location' : undefined}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

const RENDER = {
  summary: Summary,
  context: Context,
  content: Content,
  decisions: Decisions,
  testing: Testing,
  beforeAfter: BeforeAfter,
  process: Process,
  reflection: Reflection,
}

export default function DecisionLed({ content, next, flows }) {
  const toc = content.sections
    .filter(s => TOC_IDS.includes(s.id))
    .map(s => ({ id: s.id, label: s.label }))
  // the summary (if any) comes right after the hero; the bar starts after it
  const firstTocIndex = content.sections.findIndex(s => TOC_IDS.includes(s.id))
  const before = content.sections.slice(0, firstTocIndex)
  const after = content.sections.slice(firstTocIndex)
  const tone = i => (i % 2 === 0 ? 'surface' : 'bg')
  const render = (s, i) => {
    const C = RENDER[s.type]
    return <C key={s.id} s={s} tone={tone(i)} next={next} flows={flows} />
  }
  return (
    <LightboxProvider>
      <Hero {...content.hero} />
      {before.map((s, i) => render(s, i))}
      <div className="dl-body">
        <TocBar items={toc} />
        {after.map((s, i) => render(s, i + before.length))}
      </div>
    </LightboxProvider>
  )
}
