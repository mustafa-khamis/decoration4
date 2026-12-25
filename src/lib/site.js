import { BUSINESS } from '../business.config'

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const CONSULTATION_URL = buildWhatsAppUrl(
  `Hello ${BUSINESS.name}, I would like a free consultation for an interior, furniture or kitchen project in ${BUSINESS.location}.`,
)

export function pad(number) {
  return String(number).padStart(2, '0')
}

export function setMeta(name, content) {
  const attr = name.startsWith('og:') ? 'property' : 'name'
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function setJsonLd(data) {
  let script = document.getElementById('business-json-ld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'business-json-ld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

export const NAV_LINKS = [
  ['Studio', '#studio'],
  ['Services', '#services'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
]
