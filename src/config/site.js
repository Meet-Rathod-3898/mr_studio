export const SITE = {
  name: 'MR Studio',
  tagline: 'We Build Websites That Build Businesses',
  logoPath: './logo.jpg',
  phone: {
    display: '+91 9998528511',
    short: '9998528511',
    href: 'tel:+919998528511',
    copyValue: '9998528511',
  },
  whatsapp: {
    display: '+91 8758068393',
    short: '8758068393',
    number: '918758068393',
    copyValue: '8758068393',
  },
  email: {
    display: 'mrstudio.officialcontact@gmail.com',
    href: 'mailto:mrstudio.officialcontact@gmail.com',
    copyValue: 'mrstudio.officialcontact@gmail.com',
  },
  instagram: {
    handle: '@mrstudio_tech',
    href: 'https://instagram.com/mrstudio_tech',
    copyValue: '@mrstudio_tech',
  },
  location: 'India · Serving Local & Remote Brands',
  adminPassphrase: import.meta.env.VITE_ADMIN_PASSPHRASE || 'mrstudio2026',
}

export function buildWhatsAppUrl(message) {
  const defaultMsg =
    'Hi MR Studio! I would like to discuss a website project for my business.'
  const encoded = encodeURIComponent(message || defaultMsg)
  return `https://wa.me/${SITE.whatsapp.number}?text=${encoded}`
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
