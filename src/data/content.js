export const MARQUEE_ITEMS = [
  'Coaching Institutes',
  'Dental & Health Clinics',
  'Cafes & Bakeries',
  'Salons & Studios',
  'Footwear & Retail',
  'Creators & Personal Brands',
  'Full-Stack Web Apps',
  'WhatsApp Lead Automation',
  'Fast Turnaround Delivery',
]

export const BUSINESS_TYPES = [
  {
    id: 'coaching',
    label: 'Coaching',
    headline: 'Turn student visits into admission inquiries',
    summary:
      'Course breakdowns, topper highlights, batch schedules, and instant WhatsApp counseling callbacks.',
    suggestedPlan: 'Business Pro — ₹15,000',
    message:
      'Hi MR Studio! I run a Coaching Institute and want a website with course details and WhatsApp admissions inquiry.',
  },
  {
    id: 'clinic',
    label: 'Clinic',
    headline: 'Make booking an appointment effortless',
    summary:
      'Clean treatment pages, doctor credibility, Google Maps integration, and one-tap WhatsApp slot booking.',
    suggestedPlan: 'Business Pro — ₹15,000',
    message:
      'Hi MR Studio! I run a Clinic and need a modern website with treatments and instant WhatsApp appointment booking.',
  },
  {
    id: 'footwear',
    label: 'Footwear / Retail',
    headline: 'Showcase products and take orders on WhatsApp',
    summary:
      'Fast mobile catalog grid with sizes, variants, and pre-filled WhatsApp ordering so buyers never drop off.',
    suggestedPlan: 'Business Pro — ₹15,000',
    message:
      'Hi MR Studio! I have a Footwear / Retail store and want a product catalog storefront with WhatsApp ordering.',
  },
  {
    id: 'cafe',
    label: 'Cafe',
    headline: 'Look irresistible before customers walk in',
    summary:
      'Digital menu showcase, ambience gallery, Google Maps directions, Instagram feed link, and table/event inquiries.',
    suggestedPlan: 'Starter One-Page — ₹3,500',
    message:
      'Hi MR Studio! I run a Cafe and want a crisp mobile-first website with menu, location, and WhatsApp inquiries.',
  },
  {
    id: 'salon',
    label: 'Salon',
    headline: 'Fill chairs with instant WhatsApp bookings',
    summary:
      'Service & pricing menu, makeover gallery, stylist highlights, Google Maps directions, and one-tap appointment slots.',
    suggestedPlan: 'Business Pro — ₹15,000',
    message:
      'Hi MR Studio! I run a Salon and want a stylish website with services, gallery, and WhatsApp appointment booking.',
  },
  {
    id: 'creator',
    label: 'Creator / Startup',
    headline: 'Launch sharp, look funded from day one',
    summary:
      'High-converting landing page or custom full-stack MVP with clean motion, booking flows, and zero template bloat.',
    suggestedPlan: 'Custom Full-Stack — ₹25,000+',
    message:
      'Hi MR Studio! I am a Creator / Startup founder looking to launch a modern website or web app.',
  },
]

export const SERVICE_CATEGORIES = [
  'All',
  'Websites',
  'Commerce',
  'Apps & Automation',
]

export const SERVICES = [
  {
    id: 'landing-sites',
    category: 'Websites',
    icon: 'Zap',
    title: 'Animated One-Page Landing Sites',
    description:
      'Single high-impact scrolling page crafted to convert local searches, Instagram traffic, and ad clicks into WhatsApp inquiries.',
    turnaround: '2–3 Days',
    startingAt: 'Starter · ₹3,500',
    deliverables: [
      'Responsive mobile-first layout',
      'Smooth scroll & tactile animations',
      'Direct WhatsApp & Call CTAs',
      'Free subdomain launch + free SSL',
    ],
    whatsappMessage:
      'Hi MR Studio! I want to book the Starter One-Page Website (₹3,500).',
  },
  {
    id: 'multi-page',
    category: 'Websites',
    icon: 'Layers',
    title: 'Multi-Page Business Websites (5–6 Pages)',
    description:
      'Structured agency-grade presence with Home, Services, Pricing, Work, About, and Contact pages built to earn lasting trust.',
    turnaround: '5–7 Days',
    startingAt: 'Business Pro · ₹15,000',
    deliverables: [
      '5–6 custom animated pages',
      '1st-year .in domain included; renewal billed separately',
      'Basic on-page SEO, Maps & Instagram setup',
      'Lead capture wired directly to WhatsApp',
    ],
    whatsappMessage:
      'Hi MR Studio! I want to book the Business Pro Website (₹15,000).',
  },
  {
    id: 'full-stack-apps',
    category: 'Apps & Automation',
    icon: 'Code2',
    title: 'Full-Stack Web Applications',
    description:
      'Custom React frontends backed by scalable APIs, databases, authentication, admin dashboards, and interactive business workflows.',
    turnaround: '2–4 Weeks',
    startingAt: 'Custom Full-Stack · ₹25,000+',
    deliverables: [
      'React frontend + backend & database',
      'Admin panel & role-based login',
      'Booking, CRM, or order dashboards',
      'Custom domain & cloud deployment',
    ],
    whatsappMessage:
      'Hi MR Studio! I need a quote for a Custom Full-Stack App (₹25,000+).',
  },
  {
    id: 'whatsapp-automation',
    category: 'Apps & Automation',
    icon: 'MessageCircle',
    title: 'WhatsApp Ordering & Lead Automation',
    description:
      'Turn every website button and form into structured, pre-filled WhatsApp conversations so you reply faster and close more deals.',
    turnaround: '1–2 Days',
    startingAt: 'Included in ₹3,500+',
    deliverables: [
      'Dynamic pre-filled inquiry messages',
      'Lead form → WhatsApp instant router',
      'Floating chat widget & quick selectors',
      'Package & product context tagging',
    ],
    whatsappMessage:
      'Hi MR Studio! I want WhatsApp Ordering & Lead Automation set up on my website.',
  },
  {
    id: 'ecommerce-catalog',
    category: 'Commerce',
    icon: 'ShoppingBag',
    title: 'E-Commerce / Product Catalog Storefronts',
    description:
      'Clean visual product grids tailored for Indian retail brands, footwear shops, and boutiques with effortless one-tap ordering.',
    turnaround: '6–10 Days',
    startingAt: 'Business Pro · ₹15,000+',
    deliverables: [
      'Filterable product & category catalog',
      'Size/variant previews & price tags',
      'One-tap WhatsApp order checkout',
      'Optional payment gateway (₹25,000+ Custom)',
    ],
    whatsappMessage:
      'Hi MR Studio! I want to build an E-Commerce / Product Catalog Storefront (starting Business Pro ₹15,000).',
  },
  {
    id: 'domain-hosting',
    category: 'Websites',
    icon: 'Globe',
    title: 'Domain, SSL & Fast Edge Hosting Setup',
    description:
      'Zero-headache deployment with global CDN speeds, HTTPS security, clean routing, and custom domain DNS wired end-to-end.',
    turnaround: 'Same Day',
    startingAt: 'Free Subdomain / .in Included',
    deliverables: [
      'Netlify or Cloudflare Pages edge deploy',
      'Automatic HTTPS / SSL certificate',
      '1st-year .in domain in Business Pro (₹15,000)',
      'Annual domain renewal billed separately',
    ],
    whatsappMessage:
      'Hi MR Studio! I need help with Domain, SSL & Fast Edge Hosting setup.',
  },
]

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter One-Page',
    price: '₹3,500',
    subtitle: 'Best for fast launches, cafes, creators & local offers',
    popular: false,
    features: [
      'Animated single-page website',
      'Mobile-first responsive layout',
      'Free subdomain launch (Netlify / Cloudflare Pages) + free SSL',
      'Direct WhatsApp & Call integration',
      'Fast turnaround delivery',
    ],
    note: null,
    ctaLabel: 'Book Starter on WhatsApp',
    whatsappMessage:
      'Hi MR Studio! I want to book the Starter One-Page Website (₹3,500).',
  },
  {
    id: 'business-pro',
    name: 'Business Pro (Custom Domain)',
    price: '₹15,000',
    badge: 'MOST POPULAR',
    subtitle: 'Built for coaching institutes, clinics & growing retail brands',
    popular: true,
    features: [
      '5–6 animated pages with smooth route transitions',
      'Custom .in / .com domain setup with SSL',
      'Custom brand styling & typography system',
      'Lead form wired directly to WhatsApp',
      'Basic on-page SEO setup',
      'Google Maps & Instagram integration',
    ],
    note: '1st-year .in domain included; annual renewal billed separately.',
    ctaLabel: 'Book Business Pro on WhatsApp',
    whatsappMessage:
      'Hi MR Studio! I want to book the Business Pro Website (₹15,000).',
  },
  {
    id: 'full-stack',
    name: 'Custom Full-Stack App',
    price: '₹25,000+',
    priceSuffix: 'Custom Quote',
    subtitle: 'Tailored web apps with dashboards, auth & live databases',
    popular: false,
    features: [
      'React + backend & database architecture',
      'Custom admin panel for managing data',
      'Login, booking & custom workflow systems',
      'Custom domain & cloud deployment',
      'Scalable performance & clean handover',
    ],
    note: 'Final scope & timeline quoted after a brief WhatsApp discovery call.',
    ctaLabel: 'Request Custom Quote',
    whatsappMessage:
      'Hi MR Studio! I need a quote for a Custom Full-Stack App (₹25,000+).',
  },
]

export const PRICING_FAQS = [
  {
    question: 'How fast will my website go live?',
    answer:
      'Starter One-Page websites typically launch in 2–3 days after we receive your content. Business Pro (5–6 pages) takes 5–7 days, and Custom Full-Stack Apps generally ship in 2–4 weeks depending on features.',
  },
  {
    question: 'How do UPI payment terms work?',
    answer:
      'We keep it simple and transparent: 50% advance via UPI/bank transfer to kick off design & development, and the remaining 50% only after you review and approve the live preview link before final domain connection.',
  },
  {
    question: 'Are revisions included?',
    answer:
      'Yes. Every package includes two focused revision rounds during the interactive live preview stage so text, colors, images, and sections feel completely right before launch.',
  },
  {
    question: 'What happens with domain renewals after year one?',
    answer:
      'On Business Pro, your 1st-year .in domain is included at zero extra cost. Annual domain renewal from year two onwards is billed separately at standard registrar cost — and you always keep full ownership.',
  },
  {
    question: 'Can I start on a free subdomain and upgrade later?',
    answer:
      'Absolutely. Many local businesses launch quickly on our Starter plan using a free Netlify/Cloudflare subdomain with SSL, then seamlessly connect a custom .in or .com domain whenever they are ready to scale.',
  },
]

export { DEFAULT_PROJECTS as PROJECTS, getProjectCategories } from './projects'

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief on WhatsApp',
    description:
      'Send your business name, what you offer, and any inspiration on WhatsApp. No endless discovery decks or corporate email chains — just a crisp 10-minute alignment.',
  },
  {
    step: '02',
    title: 'Interactive Live Preview',
    description:
      'We build your site with real copy, animations, and mobile responsiveness, then share a live preview URL so you can test every click on your own phone.',
  },
  {
    step: '03',
    title: 'Launch & Go Live',
    description:
      'Once you approve the preview, we connect your free subdomain or custom .in/.com domain with SSL, verify mobile performance, and hand over a conversion-ready site.',
  },
]

export const ABOUT_VALUES = [
  {
    icon: 'Rocket',
    title: 'Speed without shortcuts',
    description:
      'Modern React & Vite builds deployed on global edge networks so your customers never bounce waiting for a slow page.',
  },
  {
    icon: 'Smartphone',
    title: 'Built for Indian mobile buyers',
    description:
      'Most local traffic arrives from Instagram, Google Maps, and WhatsApp. Every layout is tuned thumb-first for conversion.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Zero agency bloat',
    description:
      'Direct founder communication, transparent INR pricing, and no hidden retainers. You talk directly to the builder.',
  },
]
