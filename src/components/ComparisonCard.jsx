import './comparison-card.css'
import ImageLightbox from './ImageLightbox'
import { Img } from './case-study/parts'
import imageSizes from '../data/image-sizes.json'

/* Before / after comparison for redesign case studies.
   Title + description on top, then three aligned columns:
   the old screen, the new screen, and a list of what changed.

   <ComparisonCard
     title="First launch"
     description="What does a new person see first?"
     before={{ image: '/assets/…/before.png', alt: 'Old welcome screen' }}
     after={{ image: '/assets/…/after.png', alt: 'New welcome screen' }}
     mobile={{ image: '/assets/…/after-mobile.png', alt: 'New welcome screen on a phone' }}  // optional
     changes={['Four tabs sat above the welcome…', 'The tagline stays…']}
   />
*/
function Shot({ label, variant, shot }) {
  return (
    <figure className={`ccard__col ccard__shot ccard__shot--${variant}`}>
      <figcaption className="ccard__pill">{label}</figcaption>
      {shot?.image ? (
        <ImageLightbox src={shot.image} alt={shot.alt ?? ''} triggerStyle={{ borderRadius: '14px' }}>
          <span className="ccard__frame">
            <Img className="ccard__img" src={shot.image} alt={shot.alt ?? ''} />
            <span className="cs-img__pill" aria-hidden="true">Click to enlarge</span>
          </span>
        </ImageLightbox>
      ) : (
        <div className="ccard__empty" aria-hidden="true" />
      )}
    </figure>
  )
}

export default function ComparisonCard({
  title,
  description,
  before,
  after,
  changes = [],
  changesTitle = 'What changed',
  beforeLabel = 'Before',
  afterLabel = 'After',
  mobile,
  mobileLabel = 'Mobile',
}) {
  // the Mobile column only shows when there is a mobile image
  const hasMobile = Boolean(mobile?.image)
  // wide: website or desktop screens (a mobile shot, or a landscape after image).
  // One card per row, no frame (these exports have their own transparent margin)
  const size = imageSizes[after?.image]
  const wide = hasMobile || Boolean(size && size[0] > size[1])
  return (
    <article className={`ccard${wide ? ' ccard--wide' : ''}${hasMobile ? ' ccard--mobile' : ''}`}>
      <header className="ccard__head">
        {title && <h3 className="ccard__title">{title}</h3>}
        {description && <p className="ccard__desc">{description}</p>}
      </header>

      <div className="ccard__grid">
        <Shot label={beforeLabel} variant="before" shot={before} />
        <Shot label={afterLabel} variant="after" shot={after} />
        {hasMobile && <Shot label={mobileLabel} variant="mobile" shot={mobile} />}

        {changes.length > 0 && (
          <div className="ccard__col ccard__changes">
            <h4 className="ccard__changes-title">{changesTitle}</h4>
            <ul className="ccard__list">
              {changes.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}
