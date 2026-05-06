export const HERO_CONTENT = {
  typewriterPhrases: ['Smart Lithium Power', 'For a Smarter Tomorrow'],
  subtitle: 'Experience reliable, long-lasting and maintenance-free power with Lizen Lithium Batteries — built for homes, businesses and modern energy needs.',
  ctaPrimary: 'Explore Products',
  ctaSecondary: 'Contact Us',
}

export const NAV_ITEMS = [
  { label: 'About',      href: '/about' },
  { label: 'Products',   href: '/products' },
  { label: 'Why Lithium', href: '/#why-lithium' },
  { label: 'Contact',    href: '/contact' },
]

export const BRAND_INTRO = {
  heading:       'Power That Works Harder,',
  headingAccent: 'Lasts Longer',
  body:  'At Lizen Energy, we bring advanced lithium battery technology designed to deliver better performance, faster charging and longer life. Our batteries are built for users who want dependable power without the regular hassle of maintenance, water refilling or frequent replacements.',
  body2: 'Whether it is for home backup, commercial use or energy storage, Lizen gives you a smarter way to stay powered.',
}

export const ABOUT_CONTENT = {
  heading:       'Powering the Future',
  headingAccent: 'with Smart Energy',
  body:  'Lizen Energy is built with a clear purpose — to make power backup smarter, cleaner and more dependable. We offer advanced lithium battery solutions designed for modern homes, businesses and energy systems.',
  body2: 'Our focus is not just on storing power, but on improving the way people experience power. With long life, faster charging, intelligent monitoring and zero maintenance, Lizen Lithium Batteries are made for users who expect more from their energy solutions.',
  vision: {
    heading: 'Our Vision',
    body:  'To become a trusted name in smart, sustainable and future-ready energy storage solutions.',
    body2: 'We aim to replace outdated battery systems with efficient lithium technology that delivers better performance, greater reliability and long-term value.',
  },
  mission: {
    heading: 'Our Mission',
    body:  'To provide high-quality lithium battery solutions that are reliable, easy to use and built for the future.',
    body2: 'We are committed to offering products that reduce maintenance, improve efficiency and support a cleaner energy ecosystem.',
  },
  beliefs: [
    'Power should be reliable',
    'Power should be smart',
    'Power should be hassle-free',
    'Power should be future-ready',
  ],
  stats: [
    { value: '10+',   label: 'Years of R&D' },
    { value: '5000+', label: 'Units Deployed' },
    { value: '98%',   label: 'Customer Retention' },
    { value: '0',     label: 'Critical Failures' },
  ],
}

export const PRODUCTS_CONTENT = {
  heading: 'Lithium Battery Solutions Built for Modern Power Needs',
  subtext: 'Lizen Lithium Batteries are designed to deliver high performance, long life and dependable backup across different applications.',
}

export const PRODUCTS = [
  {
    id: 'pro-100',
    name: 'LiZen Pro',
    tagline: 'Ideal for home backup and solar energy storage. Reliable, fast-charging and completely maintenance-free.',
    capacity: '100Ah',
    image: '/images/product-pro.png',
    highlights: [
      'LiFePO₄ technology — safer, cleaner chemistry',
      'Smart Battery Management System (BMS)',
      'Fast charging support',
      'Zero maintenance design',
      'Long service life — 4000+ cycles',
    ],
  },
  {
    id: 'industrial-200',
    name: 'LiZen Industrial',
    tagline: 'Built for commercial power backup and industrial & utility-scale energy demands.',
    capacity: '200Ah',
    image: '/images/product-industrial.png',
    highlights: [
      'High-current discharge for heavy loads',
      'Rack-mountable with parallel expansion',
      'IP65 enclosure for harsh environments',
      'Real-time cell monitoring via cloud dashboard',
      'Ideal for commercial & industrial use',
    ],
  },
  {
    id: 'compact-50',
    name: 'LiZen Compact',
    tagline: 'Portable, lightweight and versatile. A smarter upgrade from traditional battery systems.',
    capacity: '50Ah',
    image: '/images/product-compact.png',
    highlights: [
      'Compact body — lightweight under 6 kg',
      'Drop-in replacement for lead-acid batteries',
      'Smart BMS with overcharge protection',
      'Perfect for automotive, marine & small backup',
      'Zero maintenance — install and forget',
    ],
  },
]

export const WHY_LITHIUM_CONTENT = {
  heading:      'Upgrade from Outdated Power',
  headingAccent: 'to Smarter Energy',
  conventional: 'Lead Acid Battery',
  conventionalSub: 'Tall Tubular',
  lizen:        'Lizen Lithium',
  lizenSub:     'LiFePO₄ Technology',
  differences:  [
    'Less effort, more reliability',
    'Faster readiness, better performance',
    'Built for modern homes and energy needs',
  ],
}

export const COMPARISON = [
  { metric: 'Maintenance',    conventional: 'Requires regular water topping', lithium: 'Zero maintenance' },
  { metric: 'Size & Weight',  conventional: 'Bulky and heavy',                lithium: 'Compact and lightweight' },
  { metric: 'Lifespan',       conventional: 'Shorter lifespan',               lithium: 'Longer life' },
  { metric: 'Charging Speed', conventional: 'Slow charging',                  lithium: 'Fast charging' },
  { metric: 'Efficiency',     conventional: 'Low efficiency',                 lithium: 'High energy efficiency' },
  { metric: 'Smart Features', conventional: 'No smart features',              lithium: 'Smart monitoring' },
]

export const PRODUCT_SERIES = [
  {
    id: '12v',
    name: '12.8V Series',
    badge: 'Home & Small Backup',
    bestFor: 'Homes, small offices, basic backup needs',
    overview: 'Compact and efficient lithium batteries designed for everyday power backup with zero maintenance and long life.',
    image: '/images/product-pro.png',
    variants: [
      { model: 'LEA1280100', capacity: '12.8V 100Ah', mrp: '₹32,990' },
      { model: 'LEA1280150', capacity: '12.8V 150Ah', mrp: '₹49,990' },
      { model: 'LEA1280200', capacity: '12.8V 200Ah', mrp: '₹63,990' },
    ],
  },
  {
    id: '25v',
    name: '25.6V Series',
    badge: 'Commercial & Solar',
    bestFor: 'Shops, offices, solar systems',
    overview: 'Designed for higher load requirements with improved efficiency and reliable performance for commercial and solar setups.',
    image: '/images/product-industrial.png',
    variants: [
      { model: 'LEA2560100', capacity: '25.6V 100Ah', mrp: '₹63,990' },
      { model: 'LEA2560200', capacity: '25.6V 200Ah', mrp: '₹1,08,990' },
    ],
  },
  {
    id: '51v',
    name: '51.2V Series',
    badge: 'High Load & Industrial',
    bestFor: 'Industrial usage, large systems, advanced solar setups',
    overview: 'High-capacity lithium batteries built for demanding applications with maximum efficiency and long lifecycle performance.',
    image: '/images/product-compact.png',
    variants: [
      { model: 'LEA5120100',  capacity: '51.2V 100Ah', mrp: '₹1,21,990' },
      { model: 'LEA5120100i', capacity: '51.2V 100Ah (i)', mrp: '₹1,31,990' },
    ],
  },
]

export const COMPANY_INFO = {
  address:      '1187, Bhagwati, 5th Main, 21st Cross Road, 7th Sector, HSR Layout, Bengaluru, Karnataka – 560102',
  email:        'info@lizenenergy.com',
  phone:        '+91 91816 51819',
  website:      'www.lizenenergy.com',
  googleReview: 'https://g.page/r/Cfgu6YL7ym8aEBM/review',
  tagline:      'Smart lithium battery solutions built for homes, businesses and future-ready power systems.',
}

export const CONTACT_CONTENT = {
  heading:       "Let's Power Your",
  headingAccent: 'Next Upgrade',
  subtext:       'Have a question about our products, dealership opportunities or lithium battery solutions? Get in touch with the Lizen Energy team.',
  submitLabel:   'Send Enquiry',
}

export const PRODUCTS_PAGE_CONTENT = {
  description: 'Lizen Lithium Batteries are built with advanced LiFePO₄ technology to offer a safer, cleaner and more efficient power backup experience. With fast charging, smart monitoring and zero maintenance, they are ideal for users looking to upgrade from traditional battery systems.',
  descriptionLabel: 'Smarter Energy. Stronger Backup. Longer Life.',
}

export const FOOTER_NAV = {
  products: [
    { label: '12.8V Series — Home Backup',     href: '/products' },
    { label: '25.6V Series — Commercial',      href: '/products' },
    { label: '51.2V Series — Industrial',      href: '/products' },
  ],
  company: [
    { label: 'Home',             href: '/' },
    { label: 'About Us',         href: '/about' },
    { label: 'Products',         href: '/products' },
    { label: 'Why Lithium',      href: '/#why-lithium' },
    { label: 'Become a Partner', href: '/contact' },
    { label: 'Contact Us',       href: '/contact' },
  ],
}

export const FEATURES = [
  { id: 'longevity',   icon: 'Shield', title: 'Long Service Life',   description: '4000+ charge cycles. Built to outlast conventional batteries for years without degradation.' },
  { id: 'power',       icon: 'Zap',    title: 'Fast Charging',       description: 'Charge fully in 2–3 hours. Smart BMS monitors every cell for peak efficiency.' },
  { id: 'maintenance', icon: 'Wrench', title: 'Zero Maintenance',    description: 'No water topping, no corrosion checks, no hassle. Install once, rely on it forever.' },
]

export const SPECS = [
  { value: '4000+', label: 'Cycle Life' },
  { value: '98%',   label: 'Energy Efficiency' },
  { value: '0',     label: 'Maintenance Required' },
  { value: '24/7',  label: 'Smart Monitoring' },
]
