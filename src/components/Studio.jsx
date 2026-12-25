import { BUSINESS, HIGHLIGHTS, LOCAL_GALLERY_IMAGES, STOCK } from '../business.config'
import { SmartImage } from './SmartImage'
import { ArrowRight } from './Icons'

export function Studio() {
  const [main, , detail] = LOCAL_GALLERY_IMAGES
  const badge = `Made to measure · ${BUSINESS.location.split(',')[0]} · Designed & installed · `

  return (
    <section id="studio" className="section studio">
      <div className="studio-copy">
        <p className="kicker reveal">The studio</p>
        <h2 className="display reveal">
          Rooms that look refined and <em>work beautifully</em> every single day.
        </h2>
        <p className="lead reveal">
          {BUSINESS.name} turns early ideas into spaces with better flow, smarter storage and
          furniture that truly belongs to the room. Every project starts with how you live or work,
          then moves into proportions, materials and the small details you feel every day.
        </p>

        <dl className="highlights reveal">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <a className="text-link reveal" href="#services">
          Explore our services <ArrowRight width={18} height={18} />
        </a>
      </div>

      <div className="studio-visual reveal">
        <figure className="studio-main">
          <SmartImage src={main.src} fallback={STOCK.fallback} alt={main.alt} />
          <figcaption>{main.title}</figcaption>
        </figure>
        <figure className="studio-detail">
          <SmartImage src={detail.src} fallback={STOCK.fallback} alt={detail.alt} />
        </figure>
        <svg className="studio-badge" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="badge-circle" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
          </defs>
          <circle cx="100" cy="100" r="99" className="badge-bg" />
          <g className="badge-ring">
            <text>
              <textPath href="#badge-circle" textLength="488">
                {badge.toUpperCase()}
              </textPath>
            </text>
          </g>
          <text className="badge-mark" x="100" y="117" textAnchor="middle">
            {BUSINESS.shortName.charAt(0)}
          </text>
        </svg>
      </div>
    </section>
  )
}
