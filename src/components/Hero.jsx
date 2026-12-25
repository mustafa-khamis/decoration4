import { BUSINESS, LOCAL_GALLERY_IMAGES, STOCK } from '../business.config'
import { CONSULTATION_URL } from '../lib/site'
import { SmartImage } from './SmartImage'
import { ArrowRight, ArrowUpRight } from './Icons'

export function Hero() {
  const featured = LOCAL_GALLERY_IMAGES[0]

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-media">
        <SmartImage
          src={BUSINESS.heroImage}
          fallback={STOCK.hero}
          alt={`${BUSINESS.name} warm, considered living room interior`}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-watermark" aria-hidden="true">
        {BUSINESS.shortName}
      </div>

      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span aria-hidden="true" />
          {BUSINESS.tagline} · {BUSINESS.location}
        </p>

        <h1 className="hero-title">
          <span className="line">
            <span>Interiors crafted</span>
          </span>
          <span className="line">
            <span>
              around <em>the way</em>
            </span>
          </span>
          <span className="line">
            <span>
              <em>you live.</em>
            </span>
          </span>
        </h1>

        <p className="hero-lede">
          Made-to-measure furniture, fitted kitchens and complete interiors, designed, built and
          installed by one dedicated team.
        </p>

        <div className="hero-actions">
          <a className="button button-brass" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
            Request a free consultation <ArrowRight />
          </a>
          <a className="button button-glass" href="#work">
            View our work
          </a>
        </div>
      </div>

      <a className="hero-feature" href="#work">
        <SmartImage src={featured.src} fallback={STOCK.fallback} alt="" loading="eager" />
        <span className="hero-feature-copy">
          <small>Featured project</small>
          <strong>{featured.title}</strong>
          <span>
            {BUSINESS.location} <ArrowUpRight width={15} height={15} />
          </span>
        </span>
      </a>

      <div className="hero-foot">
        <ul aria-label="Services">
          {BUSINESS.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <a className="hero-scroll" href="#studio">
          <span aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
