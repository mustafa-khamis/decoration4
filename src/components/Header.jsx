import { useEffect, useRef, useState } from 'react'
import { BUSINESS } from '../business.config'
import { CONSULTATION_URL, NAV_LINKS } from '../lib/site'
import { ArrowUpRight } from './Icons'

export function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label={`${BUSINESS.name}, back to top`}>
      <span className="brand-mark" aria-hidden="true">
        {BUSINESS.shortName.charAt(0)}
      </span>
      <span className="brand-text">
        <strong>{BUSINESS.shortName}</strong>
        <small>{BUSINESS.descriptor}</small>
      </span>
    </a>
  )
}

export function Header() {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef(null)

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setSolid(y > 40)
      setHidden(y > 520 && y > lastY + 4)
      if (y < lastY - 4 || y < 520) setHidden(false)
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      lastY = y
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(([, href]) => document.querySelector(href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const classes = ['site-header', solid && 'is-solid', hidden && !open && 'is-hidden', open && 'is-open']

  return (
    <header className={classes.filter(Boolean).join(' ')}>
      <div className="header-inner">
        <Brand onClick={close} />

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'is-active' : ''}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-cta" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
            Book a consultation <ArrowUpRight width={16} height={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={open ? undefined : true}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map(([label, href], index) => (
            <a key={href} href={href} onClick={close} style={{ '--i': index }}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="button button-brass" href={CONSULTATION_URL} target="_blank" rel="noreferrer" onClick={close}>
            Book a free consultation
          </a>
          <p>
            {BUSINESS.location} · {BUSINESS.phoneDisplay}
          </p>
        </div>
      </div>
    </header>
  )
}
