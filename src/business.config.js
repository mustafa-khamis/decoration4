// ==================================================
// EDIT ONLY THIS FILE FOR EACH NEW BUSINESS
// Every name, number, image and service on the site reads from here.
// ==================================================

export const BUSINESS_NAME = 'Dynamic Interior Design Ltd'

export const BUSINESS = {
  name: BUSINESS_NAME,
  // Short brand word used for the logo, hero watermark and footer wordmark.
  shortName: 'Dynamic',
  // Small line shown under the short name in the logo.
  descriptor: 'Interior Design',
  tagline: 'Interiors, furniture & fitted kitchens',
  phoneDisplay: '+250 7XX XXX XXX',
  phoneLink: '+2507XXXXXXXX',
  whatsappNumber: '2507XXXXXXXX',
  location: 'Kigali, Rwanda',
  serviceArea: 'Homes, apartments & commercial spaces across Kigali',
  hours: 'Mon – Sat · 8:00 – 18:00',
  email: '',
  // Add public/hero.jpg to use your own photo; the stock image below is the fallback.
  heroImage: '/hero.jpg',
  instagram: '',
  facebook: '',
  services: ['Interior Design', 'Custom Furniture', 'Kitchen Cabinets', 'Space Planning', 'Installation'],
  // Optional: plain paths like '/gallery/project-1.jpg' or objects shaped like LOCAL_GALLERY_IMAGES.
  galleryImages: [],
}

// The client's own project photos (shown in the hero card, studio section and portfolio).
export const LOCAL_GALLERY_IMAGES = [
  {
    src: '/1.webp',
    title: 'Curved lounge suite',
    category: 'Living',
    alt: `Curved bouclé lounge suite with marble and brass tables by ${BUSINESS_NAME}`,
  },
  {
    src: '/2.webp',
    title: 'Wood & black fitted kitchen',
    category: 'Kitchens',
    alt: `Fitted wood-grain and black kitchen with breakfast bar by ${BUSINESS_NAME}`,
  },
  {
    src: '/3.webp',
    title: 'Channel-tufted lounge chair',
    category: 'Furniture',
    alt: `Cream channel-tufted lounge chair with arc floor lamp by ${BUSINESS_NAME}`,
  },
  {
    src: '/4.webp',
    title: 'Fluted media wall',
    category: 'Feature walls',
    alt: `Backlit fluted media wall with marble panel and floating console by ${BUSINESS_NAME}`,
  },
  {
    src: '/5.webp',
    title: 'Marble & brass tables',
    category: 'Furniture',
    alt: `Oval marble coffee tables on polished brass bases by ${BUSINESS_NAME}`,
  },
]

// Short, truthful credentials. Replace with real figures (projects completed, years) once confirmed.
export const HIGHLIGHTS = [
  { value: '100%', label: 'Made to measure' },
  { value: '4', label: 'Clear project stages' },
  { value: '1', label: 'Team, design to install' },
]

// Optional client words. The testimonials section only appears when this list has entries.
// Example: { quote: '...', name: 'Client name', detail: 'Apartment, Kigali' }
export const TESTIMONIALS = []

// ==================================================
// END OF EDITABLE BUSINESS SECTION
// ==================================================

const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const STOCK = {
  hero: unsplash('photo-1618221195710-dd6b41faaea6', 2400),
  interiors: unsplash('photo-1615529182904-14819c35db37', 1200),
  planning: unsplash('photo-1600210492486-724fe5c67fb0', 1200),
  band: unsplash('photo-1600210491892-03d54c0aaf87', 2000),
  fallback: unsplash('photo-1586023492125-27b2c045efd7', 1200),
}
