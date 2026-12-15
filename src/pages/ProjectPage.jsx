import { useMemo } from 'react'
import ReadingProgress from '../components/ReadingProgress'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import FadeIn from '../components/FadeIn'
import ComparisonCard from '../components/ComparisonCard'
import projects from '../data/projects.en.json'
import { useCaseStudies, useProjects } from '../i18n'
import DecisionLed from '../components/case-study/DecisionLed'
import {
  CsHero, ProjectSummary, Toc, CsSection, Prose, Callout,
  OverviewWithGoal, ImageFull, ImageGrid, CardGrid, PersonaCard, MetricTiles,
  RefinementsTable, ReflectionPanel, LinkButtons, VideoCard, NextProject,
  CompetitorTable, HmwCard, FeatureSpotlight, PhoneFlows,
} from '../components/case-study/parts'

/* Case study template: one layout for every project in projects.<lang>.json.
   A section only appears when the project has content for it
   (null or empty keys are skipped, no empty headings). */

const slugify = text =>
  text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const list = v => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean)
const joined = v => list(v).join(', ')
/* unfinished copy like "[X/5]" or "[One sentence on …]" stays hidden until it's filled in */
const isPlaceholder = v => typeof v === 'string' && v.includes('[X')

/* Next project: nextProjectId if it is live, otherwise the next live
   case study (newest first, looping back to the first) */
const liveOrder = projects
  .filter(p => p.status === 'live')
  .sort((a, b) => (b.added ?? 0) - (a.added ?? 0))
function nextOf(project) {
  const named = liveOrder.find(p => p.id === project.nextProjectId && p.id !== project.id)
  if (named) return named
  const i = liveOrder.findIndex(p => p.id === project.id)
  if (liveOrder.length < 2) return null
  return liveOrder[(i + 1) % liveOrder.length]
}

/* chapters, in order (a chapter without content is skipped) */
const CHAPTERS = {
  overview: 'Overview',
  research: 'Research',
  define: 'Define',
  ideate: 'Ideate',
  design: 'Design',
  test: 'Test',
  outcome: 'Outcome',
}

function buildSections(p) {
  const s = []
  const add = (chapter, title, render) => s.push({ chapter, title, id: slugify(title), render })
  const name = p.title

  /* ── OVERVIEW ── */
  if (p.overviewText) add('overview', 'Where it started', () => (
    <>
      <OverviewWithGoal goal={p.goal} responsibilities={list(p.responsibilities)}>
        <Prose>
          <p>{p.overviewText}</p>
          {p.overviewText2 && <p>{p.overviewText2}</p>}
        </Prose>
        {p.problemText && <Callout>{p.problemText}</Callout>}
      </OverviewWithGoal>
    </>
  ))

  /* ── RESEARCH ── */
  if (list(p.researchInsights).length > 0) add('research', 'Understanding the problem', () => (
    <>
      {p.researchIntro && <Prose><p>{p.researchIntro}</p></Prose>}
      <CardGrid
        className="cs-cards--insights"
        items={p.researchInsights.map(f => ({ title: f.label, text: f.text }))}
      />
    </>
  ))
  // competitorTable: { features, apps: [{ name, values, highlight? }] }, shown instead of the audit image
  if (p.auditIntro || p.auditImages || p.competitorTable) add('research', 'Competitive audit', () => (
    <>
      {p.auditIntro && <Prose><p>{p.auditIntro}</p></Prose>}
      {p.competitorTable
        ? <CompetitorTable table={p.competitorTable} caption={`Competitive audit: which features ${name} and similar apps offer`} />
        : <ImageFull src={p.auditImages} alt={`Competitive audit for ${name}: comparison of similar products`} />}
    </>
  ))
  const personas = [p.persona1, p.persona2, p.persona3].filter(Boolean)
  if (personas.length) add('research', 'User personas', () => (
    <>
      {p.personasIntro && <Prose><p>{p.personasIntro}</p></Prose>}
      <ul className="cs-cards cs-cards--personas">
        {personas.map((x, i) => <PersonaCard key={i} persona={x} />)}
      </ul>
    </>
  ))

  /* ── DEFINE ── */
  // optional fields: problemStatement (text), hmwQuestions (list of "How might we…" questions)
  const hmw = list(p.hmwQuestions)
  if (p.problemStatement || hmw.length) add('define',
    hmw.length && !p.problemStatement ? 'How might we' : 'Problem statement',
    () => (
      <>
        {p.problemStatement && <Callout>{p.problemStatement}</Callout>}
        {hmw.length > 0 && <CardGrid items={hmw.map(q => ({ text: q }))} />}
      </>
    ))
  // hmw: one "How might we" question, shown above the information architecture
  if (p.sitemapImage || p.hmw) add('define', p.sitemapImage ? 'Information architecture' : 'How might we', () => (
    <>
      <HmwCard text={p.hmw} />
      {p.sitemapDescription && <Prose><p>{p.sitemapDescription}</p></Prose>}
      <ImageFull src={p.sitemapImage} alt={`Sitemap of ${name}`} />
    </>
  ))

  /* ── IDEATE ── */
  if (list(p.sketchImages).length > 0) add('ideate', 'Sketching the structure', () => (
    <>
      {p.ideateIntro && <Prose><p>{p.ideateIntro}</p></Prose>}
      <ImageGrid items={p.sketchImages.map((x, i) => ({
        src: x.image,
        alt: x.caption ? `Sketch: ${x.caption}` : `Sketch ${i + 1} of ${name}`,
        caption: x.caption,
      }))} className="cs-grid--sketches" />
    </>
  ))

  /* ── DESIGN ── */
  if (p.visualDirectionText || p.designIntro || p.moodboardImage || p.uiKitImage) add('design', 'Visual direction', () => (
    <>
      {(p.visualDirectionText || p.designIntro) && <Prose><p>{p.visualDirectionText || p.designIntro}</p></Prose>}
      <ImageGrid
        layout={p.moodboardImage && p.uiKitImage ? 'mood' : 'one'}
        items={[
          { src: p.moodboardImage, alt: `Moodboard for ${name}` },
          { src: p.uiKitImage, alt: `UI elements and design system of ${name}: colours, type and components`, className: 'cs-figure--ds' },
        ]}
      />
    </>
  ))
  // sido (or any feature spotlight): { title, text, points, images, alt }
  if (p.sido) add('design', p.sido.title || 'Key feature', () => (
    <FeatureSpotlight feature={p.sido} showTitle={false} />
  ))
  // Without sketches, the lo-fi wireframes are the Ideate step: they move there,
  // with ideateIntro, as one row of phone screens
  const lofiIdeate = list(p.sketchImages).length === 0
  if (list(p.lofiImages).length) add(lofiIdeate ? 'ideate' : 'design', 'Lo-fi wireframes', () => (
    <>
      {lofiIdeate && p.ideateIntro && <Prose><p>{p.ideateIntro}</p></Prose>}
      {p.lofiDescription && <Prose><p>{p.lofiDescription}</p></Prose>}
      <ImageGrid layout={lofiIdeate ? 'mobile' : 'lofi'} items={list(p.lofiImages).map((src, i, a) => ({
        src, alt: `Lo-fi wireframe of ${name}${a.length > 1 ? `, ${i + 1} of ${a.length}` : ''}`,
      }))} />
    </>
  ))
  if (list(p.hifiImages).length) add('design', 'Hi-fi designs', () => (
    <>
      {p.hifiDescription && <Prose><p>{p.hifiDescription}</p></Prose>}
      <ImageGrid items={list(p.hifiImages).map((src, i, a) => ({
        src, alt: `Hi-fi design of ${name}${a.length > 1 ? `, version ${i + 1} of ${a.length}` : ''}`,
      }))} />
    </>
  ))

  /* ── TEST ── */
  const metrics = list(p.metrics).filter(m => !isPlaceholder(m.value) && !isPlaceholder(m.label))
  const testingOverall = p.testingOverall?.startsWith('[') ? null : p.testingOverall
  if (metrics.length || p.testingIntro) add('test', 'Validating with real users', () => (
    <>
      {p.testingIntro && <Prose><p>{p.testingIntro}</p></Prose>}
      {metrics.length > 0 && <MetricTiles items={metrics} />}
      {testingOverall && <Callout>{testingOverall}</Callout>}
    </>
  ))
  if (list(p.refinements).length) add('test', 'Iterating on feedback', () => (
    <>
      {p.refinementsIntro && <Prose><p>{p.refinementsIntro}</p></Prose>}
      <RefinementsTable items={p.refinements} />
    </>
  ))

  /* ── OUTCOME ── */
  // resultsIntro: the outcome summary, as the intro to Before & after
  if (list(p.comparisons).length) add('outcome', 'Before & after', () => (
    <>
      {(p.comparisonsDescription || p.resultsIntro) && <Prose><p>{p.comparisonsDescription || p.resultsIntro}</p></Prose>}
      {/* the live site, same button as in the facts row */}
      {p.comparisonsDescription && p.liveUrl && (
        <LinkButtons className="cs-buttons--outcome" links={[{ href: p.liveUrl, label: p.liveLabel ?? 'Live website' }]} />
      )}
      <div className="ccard-grid">
        {p.comparisons.map((c, i) => <ComparisonCard key={i} {...c} />)}
      </div>
    </>
  ))
  const links = [
    p.prototypeUrlMobile && { href: p.prototypeUrlMobile, label: 'App prototype' },
    p.prototypeUrlWeb && { href: p.prototypeUrlWeb, label: 'Web prototype', variant: 'secondary' },
  ].filter(Boolean)
  // resultVideos: plain paths (video cards, two per row) or
  // { src, caption, alt } phone recordings, shown in phone frames under "The new flows"
  const videos = list(p.resultVideos).filter(v => typeof v === 'string')
  const flows = list(p.resultVideos).filter(v => typeof v === 'object' && v.src)
  const hasResults = list(p.resultImages).length || p.resultsDescription || p.resultsText || videos.length
  // the prototype link goes under the flows when there's nothing else for "The final outcome"
  const linksWithFlows = flows.length > 0 && !hasResults
  // flowsTitle / flowsDescription: optional heading and intro for the flows
  if (flows.length) add('outcome', p.flowsTitle || 'The new flows', () => (
    <>
      {p.flowsDescription && <Prose><p>{p.flowsDescription}</p></Prose>}
      {linksWithFlows && <LinkButtons className="cs-buttons--flows" links={links} />}
      <PhoneFlows flows={flows} />
    </>
  ))
  if (hasResults || (links.length && !linksWithFlows)) {
    // resultsTitle: optional heading, e.g. "Before & after" when the images compare old and new
    add('outcome', p.resultsTitle || 'The final outcome', () => (
      <>
        {(p.resultsDescription || p.resultsText) && <Prose><p>{p.resultsDescription || p.resultsText}</p></Prose>}
        <LinkButtons links={links} />
        {list(p.resultImages).map((r, i) => (
          <ImageFull key={i} src={r.image} caption={r.caption}
            alt={r.caption ? `${name}, final design. ${r.caption}` : `${name}, final design ${i + 1}`} />
        ))}
        {videos.length > 0 && (
          <div className="cs-grid cs-grid--two">
            {videos.map((src, i) => <VideoCard key={i} src={src} />)}
          </div>
        )}
      </>
    ))
  }
  if (p.mobileDescription || list(p.mobileImages).length) add('outcome', 'Mobile version', () => (
    <>
      {p.mobileDescription && <Prose><p>{p.mobileDescription}</p></Prose>}
      <ImageGrid layout="mobile" items={list(p.mobileImages).map((src, i, a) => ({
        src, alt: `${name} on a phone, screen ${i + 1} of ${a.length}`,
      }))} />
    </>
  ))
  if (p.newScreensDescription) add('outcome', 'New screens', () => (
    <>
      <Prose><p>{p.newScreensDescription}</p></Prose>
      <ImageGrid items={list(p.newScreensImages).map((x, i) => ({
        src: x.image, caption: x.caption,
        alt: x.caption ? `New screen: ${x.caption.split('. ')[0]}` : `New screen ${i + 1} of ${name}`,
      }))} />
    </>
  ))
  if (list(p.reflections).length) add('outcome', 'What I learned', () => (
    <ReflectionPanel items={p.reflections} />
  ))

  // sort into chapter order; the first section of each chapter opens it
  const order = Object.keys(CHAPTERS)
  const sorted = s
    .map((x, i) => ({ ...x, i }))
    .sort((a, b) => order.indexOf(a.chapter) - order.indexOf(b.chapter) || a.i - b.i)
  return sorted.map((x, i) => ({ ...x, chapterStart: i === 0 || sorted[i - 1].chapter !== x.chapter }))
}

export default function ProjectPage({ project: p }) {
  const content = useCaseStudies()[p.id]
  if (content) return <DecisionLedPage project={p} content={content} />
  return <ClassicPage project={p} />
}

/* The decision-led case studies (content in src/data/case-studies/<lang>/) */
function DecisionLedPage({ project: p, content }) {
  const projects = useProjects()
  const next = projects.find(x => x.id === content.next && x.status === 'live')
  // phone recordings of the new flows (Side By Side), shown under Before & after
  const flows = list(p.resultVideos).filter(v => typeof v === 'object' && v.src)
  return (
    <div className="cs-page">
      <ReadingProgress />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <DecisionLed content={content} next={next} flows={flows} />
      </main>
      <CompactFooter action="message" />
    </div>
  )
}

/* The older template: for a live project without decision-led content.
   No live project uses it now (all three have decision-led content), and
   projects.<lang>.json no longer has its fields (overviewText, personas,
   metrics, …; removed to keep the bundle small, still in git history:
   src/data/projects.json before the German version). Its labels were not
   moved to src/i18n either. Kept as code only; it would render a near-empty
   page for a project without decision-led content. */
function ClassicPage({ project: p }) {

  /* Hero and summary. The new fields (heroMeta, heroTitle, heroIntro,
     ctaLabel / ctaUrl, facts, summaryTakeaway, summaryCards) win; projects
     without them fall back to their older fields. */
  const meta = list(p.heroMeta).length ? p.heroMeta : [...list(p.tags), p.year].filter(Boolean)

  /* main link: ctaLabel + ctaUrl; otherwise the first of heroButtons, the
     live site or a prototype (a label's trailing ↗ is dropped: the button
     draws its own) */
  const cta = p.ctaUrl
    ? { href: p.ctaUrl, label: p.ctaLabel || 'Open the project' }
    : [
        ...list(p.heroButtons).filter(b => b?.href).map(b => ({ href: b.href, label: b.label.replace(/\s*↗\s*$/, '') })),
        p.liveUrl && { href: p.liveUrl, label: p.liveLabel ?? 'Live website' },
        p.prototypeUrlMobile && { href: p.prototypeUrlMobile, label: 'App prototype' },
        p.prototypeUrlWeb && { href: p.prototypeUrlWeb, label: 'Web prototype' },
      ].filter(Boolean)[0] ?? null

  const facts = list(p.facts).length ? p.facts : [
    list(p.roles).length && { label: 'Role', value: joined(p.roles) },
    list(p.duration).length && { label: 'Duration', value: joined(p.duration) },
    list(p.tools).length && { label: 'Tools', value: joined(p.tools) },
    // clientLabel: optional label instead of "Client" (e.g. "Type", "Owner"); clientUrl: optional link
    p.client && { label: p.clientLabel || 'Client', value: p.client, href: p.clientUrl || undefined },
    p.team && { label: 'Team', value: p.team },
  ].filter(Boolean)

  // summaryCards (or the older summary): { problem, whatIDid, solution, result }
  const sum = p.summaryCards || p.summary
  const summary = sum ? [
    { label: 'The problem', text: sum.problem },
    { label: 'What I did', text: sum.whatIDid },
    { label: 'The solution', text: sum.solution },
    { label: 'The result', text: sum.result },
  ] : []

  const sections = useMemo(() => buildSections(p), [p])
  const chapters = useMemo(() => sections
    .filter(x => x.chapterStart)
    .map(x => ({ id: `chapter-${x.chapter}`, label: CHAPTERS[x.chapter] })), [sections])

  return (
    <div className="cs-page">
      <ReadingProgress />
      <Navbar />

      <main id="main" tabIndex={-1}>
        <CsHero
          meta={meta}
          title={p.heroTitle || p.title}
          intro={p.heroIntro || p.shortDescription}
          cta={cta}
          facts={facts}
          image={p.heroImage || p.cardImage}
          imageAlt={`${p.title}: final design shown on screen`}
        />

        {/* second screen: the summary */}
        <ProjectSummary takeaway={p.summaryTakeaway} items={summary} />

        {/* Table of contents + article */}
        <div className="container cs-body">
          <Toc chapters={chapters} />
          <article className="cs-article" aria-label={`${p.title} case study`}>
            {sections.map(sec => (
              <FadeIn key={sec.id}>
                <CsSection
                  id={sec.id}
                  chapter={sec.chapterStart ? CHAPTERS[sec.chapter] : null}
                  chapterId={`chapter-${sec.chapter}`}
                  title={sec.title}
                >
                  {sec.render()}
                </CsSection>
              </FadeIn>
            ))}
          </article>
        </div>

        <div className="container cs-next-wrap">
          <NextProject project={nextOf(p)} />
        </div>
      </main>

      <CompactFooter />
    </div>
  )
}
