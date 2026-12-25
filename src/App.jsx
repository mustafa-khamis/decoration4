import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { BUSINESS, LOCAL_GALLERY_IMAGES, STOCK } from './business.config'
import { useScrollReveal } from './hooks/useScrollReveal'
import { CONSULTATION_URL, setJsonLd, setMeta } from './lib/site'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Studio } from './components/Studio'
import { Services } from './components/Services'
import { Portfolio, Lightbox } from './components/Portfolio'
import { Process } from './components/Process'
import { Band } from './components/Band'
import { Testimonials, Values } from './components/Values'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { WhatsApp } from './components/Icons'

function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [showFab, setShowFab] = useState(false)
  useScrollReveal()

  const gallery = useMemo(() => {
    const configured = BUSINESS.galleryImages.length ? BUSINESS.galleryImages : LOCAL_GALLERY_IMAGES
    return configured.map((item, index) =>
      typeof item === 'string'
        ? { src: item, title: `Project ${index + 1}`, category: 'Interiors', alt: `${BUSINESS.name} project ${index + 1}` }
        : item,
    )
  }, [])

  useEffect(() => {
    const description = `${BUSINESS.name}: interior design, custom furniture, fitted kitchens and cabinets for homes and businesses in ${BUSINESS.location}.`
    document.title = `${BUSINESS.name} | Interior Design & Custom Furniture in ${BUSINESS.location.split(',')[0]}`
    setMeta('description', description)
    setMeta('og:title', `${BUSINESS.name} | Interior Design & Custom Furniture`)
    setMeta('og:description', description)
    setJsonLd({
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: BUSINESS.name,
      telephone: BUSINESS.phoneDisplay,
      email: BUSINESS.email || undefined,
      address: { '@type': 'PostalAddress', addressLocality: BUSINESS.location },
      areaServed: BUSINESS.location,
      openingHours: BUSINESS.hours,
      url: window.location.origin,
      image: STOCK.hero,
      makesOffer: BUSINESS.services.map((service) => ({ '@type': 'Offer', itemOffered: service })),
    })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const fromBottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight
      setShowFab(window.scrollY > window.innerHeight * 0.8 && fromBottom > 160)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="intro" aria-hidden="true">
        <span className="intro-mark">{BUSINESS.shortName.charAt(0)}</span>
        <span className="intro-name">{BUSINESS.name}</span>
      </div>

      <a className="skip-link" href="#studio">
        Skip to content
      </a>

      <Header />

      <main id="home">
        <Hero />
        <Studio />
        <Services />
        <Portfolio images={gallery} onOpen={setLightboxIndex} />
        <Process />
        <Band />
        <Values />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />

      <a
        className={`fab ${showFab ? 'is-visible' : ''}`}
        href={CONSULTATION_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        tabIndex={showFab ? 0 : -1}
      >
        <WhatsApp width={26} height={26} />
        <span>Chat with us</span>
      </a>

      {lightboxIndex !== null && (
        <Lightbox images={gallery} index={lightboxIndex} onChange={setLightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </>
  )
}

export default App
