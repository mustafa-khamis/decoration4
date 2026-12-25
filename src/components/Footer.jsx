import { BUSINESS } from '../business.config'
import { CONSULTATION_URL, NAV_LINKS } from '../lib/site'
import { Brand } from './Header'
import { ArrowRight, ArrowUp } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    ['Instagram', BUSINESS.instagram],
    ['Facebook', BUSINESS.facebook],
  ].filter(([, href]) => href)

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <h2 className="display">
          Have a space in mind? <em>Let’s talk.</em>
        </h2>
        <a className="button button-brass" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
          Book a free consultation <ArrowRight />
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>
            {BUSINESS.tagline}. {BUSINESS.serviceArea}.
          </p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            {BUSINESS.services.map((service) => (
              <li key={service}>
                <a href="#services">{service}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            {NAV_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Visit & contact</h3>
          <ul>
            <li>{BUSINESS.location}</li>
            <li>
              <a href={`tel:${BUSINESS.phoneLink}`}>{BUSINESS.phoneDisplay}</a>
            </li>
            {BUSINESS.email && (
              <li>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
            )}
            <li>{BUSINESS.hours}</li>
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        {BUSINESS.shortName}
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {BUSINESS.name}. All rights reserved.
        </p>
        <a href="#home" className="back-top">
          Back to top <ArrowUp width={16} height={16} />
        </a>
      </div>
    </footer>
  )
}
