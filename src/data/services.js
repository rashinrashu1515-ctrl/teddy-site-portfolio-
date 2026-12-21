/**
 * Editable Services Catalog for Tech by Teddy.
 * Icon keys map directly to Lucide icons in ServicesSection.jsx.
 */
export const services = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDesc:
      'Business websites, landing pages, portfolios, e-commerce and responsive websites engineered for speed and conversion.',
    icon: 'Globe',
    span: 'lg:col-span-2',
    accent: 'from-violet-500/25 via-indigo-500/15 to-transparent',
    tags: ['Business Sites', 'Landing Pages', 'E-Commerce', 'SEO Ready'],
    overview:
      'We design and build modern, responsive websites that represent your brand clearly and convert visitors into real enquiries. Every site is optimized for mobile devices, clean performance, and straightforward maintenance.',
    deliverables: [
      'Custom responsive UI design for desktop, tablet & mobile',
      'Performance-optimized frontend architecture (React / Vite)',
      'SEO foundations, Open Graph tags & structured metadata',
      'Contact forms, WhatsApp integration & analytics readiness',
    ],
    idealFor: 'Local businesses, startups, creators, studios, and growing retail brands.',
  },
  {
    id: 'mobile-web-apps',
    number: '02',
    title: 'Mobile & Web Applications',
    shortDesc:
      'Custom applications, dashboards and business management platforms built around real operational workflows.',
    icon: 'Smartphone',
    span: 'lg:col-span-1',
    accent: 'from-blue-500/25 via-violet-500/10 to-transparent',
    tags: ['Web Apps', 'Admin Dashboards', 'SaaS MVPs'],
    overview:
      'From internal tools to customer-facing platforms, we build interactive web and mobile-ready applications with reliable data handling, intuitive interfaces, and role-based workflows.',
    deliverables: [
      'Interactive dashboards & role-based access views',
      'API integration & secure database architecture',
      'Progressive web app (PWA) & mobile-first responsiveness',
      'Testing, deployment & handover documentation',
    ],
    idealFor: 'Founders launching digital products and teams replacing spreadsheet workflows.',
  },
  {
    id: 'erp-business-management',
    number: '03',
    title: 'ERP & Business Management',
    shortDesc:
      'Inventory, billing, employee management, reporting and business automation unified in one clean platform.',
    icon: 'Layers',
    span: 'lg:col-span-1',
    accent: 'from-fuchsia-500/20 via-purple-500/10 to-transparent',
    tags: ['Inventory', 'Billing', 'HR & Staff', 'Reports'],
    overview:
      'Stop juggling disconnected registers and manual sheets. We architect tailored business management systems that bring stock tracking, invoicing, staff schedules, and decision-ready reports together.',
    deliverables: [
      'Inventory & stock movement tracking with low-stock alerts',
      'Invoicing, GST-friendly billing & payment records',
      'Employee roles, attendance & operational logs',
      'Daily, monthly & exportable summary reports',
    ],
    idealFor: 'Wholesale distributors, retail stores, workshops, and multi-branch operations.',
  },
  {
    id: 'pos-billing',
    number: '04',
    title: 'POS & Billing Solutions',
    shortDesc:
      'Restaurant POS, KOT management, billing, inventory and thermal printer integration designed for fast service.',
    icon: 'Receipt',
    span: 'lg:col-span-2',
    accent: 'from-purple-500/25 via-pink-500/12 to-transparent',
    tags: ['Restaurant POS', 'KOT System', 'Thermal Printing', 'Table Map'],
    overview:
      'Built for speed under rush-hour pressure. Our POS & billing solutions connect order taking, Kitchen Order Tickets (KOT), table status, inventory deduction, and thermal receipt printing seamlessly.',
    deliverables: [
      'Fast touch-friendly order & table billing interface',
      'Kitchen Order Ticket (KOT) routing & status tracking',
      'Thermal printer formatting & receipt templates',
      'Menu management, tax calculation & day-end closing reports',
    ],
    idealFor: 'Restaurants, cafés, bakeries, takeaway counters, and retail billing desks.',
  },
  {
    id: 'ui-ux-branding',
    number: '05',
    title: 'UI/UX & Branding',
    shortDesc:
      'Modern interfaces, user experiences, brand identity and creative design that make your business unmistakable.',
    icon: 'Sparkles',
    span: 'lg:col-span-1',
    accent: 'from-violet-400/25 via-pink-500/10 to-transparent',
    tags: ['Brand Identity', 'Design Systems', 'Prototyping'],
    overview:
      'Great software starts with clarity. We craft cohesive visual identities, clean component systems, and intuitive screen flows so your product looks credible from the very first glance.',
    deliverables: [
      'Visual identity direction, color & typography systems',
      'Wireframes, interactive prototypes & user flows',
      'Reusable UI design systems ready for development',
      'Social & digital brand collateral guidance',
    ],
    idealFor: 'New ventures shaping their first impression and brands refreshing legacy products.',
  },
  {
    id: 'digital-marketing',
    number: '06',
    title: 'Digital Marketing',
    shortDesc:
      'Social media management, digital presence, SEO and marketing solutions that help customers discover you.',
    icon: 'Megaphone',
    span: 'lg:col-span-1',
    accent: 'from-indigo-500/25 via-blue-500/10 to-transparent',
    tags: ['Social Media', 'SEO', 'Content Direction'],
    overview:
      'A strong website deserves visibility. We strengthen your online footprint through structured SEO foundations, social media presence, creative campaign assets, and clear digital positioning.',
    deliverables: [
      'On-page SEO optimization & search discoverability',
      'Social media strategy & visual post direction',
      'Local search visibility setup for regional businesses',
      'Conversion-focused landing page copy alignment',
    ],
    idealFor: 'Businesses growing their local and online customer base consistently.',
  },
  {
    id: 'custom-software',
    number: '07',
    title: 'Custom Software Solutions',
    shortDesc:
      'Tailor-made software engineered strictly around your unique business requirements and growth roadmap.',
    icon: 'Cpu',
    span: 'lg:col-span-1',
    accent: 'from-purple-600/25 via-indigo-500/15 to-transparent',
    tags: ['Automation', 'Tailored Tools', 'Integrations'],
    overview:
      'When off-the-shelf software forces awkward compromises, we build custom systems tailored precisely to how your business operates — clean, maintainable, and ready to evolve with you.',
    deliverables: [
      'Requirement discovery & technical architecture blueprint',
      'Custom workflow automation & third-party API integrations',
      'Clean, scalable codebase built for future expansion',
      'Post-launch refinements & technical assistance',
    ],
    idealFor: 'Businesses with specialized processes requiring purpose-built tools.',
  },
];
