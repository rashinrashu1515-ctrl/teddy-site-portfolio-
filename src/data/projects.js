import businessOsImg from '../assets/project-business-os.jpg';
import saleenaSkincareImg from '../assets/project-saleena-skincare.jpg';
import techByTeddyImg from '../assets/project-tech-by-teddy.jpg';
import skyriseDesignsImg from '../assets/project-skyrise-designs.jpg';

/**
 * Editable Portfolio Projects Data Structure.
 *
 * To add a new project:
 * 1. Import your project screenshot from `../assets/your-image.jpg`
 * 2. Append a new object to the `projects` array below
 * 3. Every filter tab, portfolio card, quick preview modal, and case study
 *    route (`/work/<slug>`) updates automatically.
 *
 * Transparency note: Always label concepts, internal builds, and demos honestly.
 */
export const projectCategories = [
  'All',
  'POS & ERP',
  'Website Development',
  'Agency & Web',
];

export const projects = [
  {
    id: '01',
    slug: 'teddy-business-os',
    title: 'TEDDY BUSINESS OS',
    category: 'POS & ERP',
    displayCategory: 'POS / ERP / Business Management',
    statusLabel: 'Product Concept',
    year: '2026',
    image: businessOsImg,
    imageAlt: 'Teddy Business OS dark-mode restaurant POS, KOT and ERP dashboard concept',
    summary:
      'A business management and billing solution designed for modern businesses, including inventory, billing, kitchen operations and business administration.',
    tags: ['Restaurant POS', 'KOT Workflow', 'Inventory', 'Billing', 'ERP Architecture'],
    liveUrl: null,
    githubUrl: null,
    transparencyNote:
      'Internal product concept and UI/UX system design showcasing our POS, KOT, and ERP software capabilities. Figures shown in the visual preview are illustrative interface placeholders.',
    overview:
      'Small and mid-sized restaurants and retail stores often depend on fragmented tools for order taking, kitchen tickets, inventory logs, and daily billing summaries. Teddy Business OS is designed to unify those core operations inside one fast, dark-mode interface built for clarity during busy hours.',
    challenge:
      'Reduce billing friction, keep kitchen communication accurate without misplaced paper tickets, and give business owners a clean real-time snapshot of orders and stock movements.',
    solution:
      'A modular POS & ERP architecture separating order capture, Kitchen Order Ticket (KOT) status boards, inventory tracking, thermal receipt printing, and management reporting — designed for quick adoption by counter staff.',
    features: [
      'Table map & live dine-in / takeaway order status tracking',
      'Instant Kitchen Order Ticket (KOT) generation and preparation states',
      'Streamlined billing with tax breakdown & thermal printer formatting',
      'Inventory tracking structure with stock alerts & menu linkage',
      'Owner summary view for daily operations and sales trends',
      'Modular ERP design ready to adapt for retail & service businesses',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Database Modeling', 'Thermal Print Layouts'],
    deliverables: ['Product Architecture', 'POS & KOT UI Design', 'Dashboard System', 'Workflow Blueprint'],
  },
  {
    id: '02',
    slug: 'saleena-skincare',
    title: 'SALEENA SKINCARE',
    category: 'Website Development',
    displayCategory: 'Website Development',
    statusLabel: 'Concept & Live Demo',
    year: '2026',
    image: saleenaSkincareImg,
    imageAlt: 'Saleena Skincare modern beauty website concept mockup',
    summary:
      'A beauty and skincare website concept with services, appointment booking and customer engagement features.',
    tags: ['Responsive Web', 'UI/UX Design', 'Appointment Flow', 'Beauty & Wellness'],
    liveUrl: 'https://saleenaskincare.netlify.app/',
    githubUrl: null,
    transparencyNote:
      'Website concept and live interactive demo published on Netlify to demonstrate our design and frontend capabilities for beauty and skincare brands.',
    overview:
      'Saleena Skincare explores how a modern beauty and skincare brand can present its treatments, aesthetic identity, and booking journey online with calm elegance and effortless mobile usability.',
    challenge:
      'Create a refined, trustworthy digital atmosphere that moves beyond generic salon templates while making service discovery and appointment enquiries immediate on both mobile and desktop.',
    solution:
      'An editorial landing experience combining balanced whitespace, warm skincare photography direction, structured service sections, and friction-free customer engagement touchpoints.',
    features: [
      'Editorial skincare brand presentation with cohesive visual tone',
      'Structured treatment and service showcase layout',
      'Streamlined appointment enquiry & customer engagement flow',
      'Fully responsive mobile-first design across modern screen sizes',
      'Fast static deployment hosted live on Netlify',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout', 'Netlify Hosting'],
    deliverables: ['Concept UI Direction', 'Frontend Implementation', 'Responsive Optimization', 'Live Demo Deployment'],
  },
  {
    id: '03',
    slug: 'tech-by-teddy-website',
    title: 'TECH BY TEDDY WEBSITE',
    category: 'Agency & Web',
    displayCategory: 'Agency / Web Development',
    statusLabel: 'Official Studio Site',
    year: '2026',
    image: techByTeddyImg,
    imageAlt: 'Tech by Teddy official digital agency website mockup',
    summary:
      'The official digital presence of Tech by Teddy — showcasing our software solutions, interactive portfolio, working process and direct project enquiry experience.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    liveUrl: null,
    githubUrl: null,
    transparencyNote:
      'This is our official studio platform built in-house to serve as the digital home for Tech by Teddy.',
    overview:
      'Designed as a blend of high-end creative agency and modern software studio, the Tech by Teddy website pairs oversized editorial typography with deep obsidian surfaces, electric violet lighting, purposeful motion, and real working enquiry flows.',
    challenge:
      'Communicate both creative design sensibility and serious software engineering capability — covering everything from custom websites to POS, ERP, and automation — without clutter or fabricated claims.',
    solution:
      'A modular React application featuring an interactive particle hero, bento-grid services with deep-dive drawers, filterable portfolio with dedicated case-study routes, GSAP scroll-driven process timeline, and validated backend + WhatsApp enquiry integration.',
    features: [
      'Editorial dark-mode visual system with electric purple & violet accents',
      'Interactive canvas particle field, mouse-follow spotlight & 3D sculpture hero',
      'Data-driven portfolio supporting live filtering, quick preview & case studies',
      'GSAP ScrollTrigger process timeline & Framer Motion micro-interactions',
      'Full enquiry validation, duplicate prevention, serverless API & WhatsApp builder',
      'Accessible keyboard navigation & reduced-motion support',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Lenis', 'Serverless Functions'],
    deliverables: ['Brand Identity', 'UI/UX Architecture', 'Interactive Frontend', 'Serverless Enquiry API'],
  },
  {
    id: '04',
    slug: 'skyrise-build-interiors',
    title: 'SKYRISE BUILD & INTERIORS',
    category: 'Website Development',
    displayCategory: 'Architecture / Construction / Interiors',
    statusLabel: 'Live Website',
    year: '2026',
    image: skyriseDesignsImg,
    imageAlt: 'Skyrise Build & Interiors architecture, construction and luxury interior website showcase',
    summary:
      'A refined digital presence for Skyrise Build & Interiors in Chennai — showcasing architectural design & planning, 3D elevations, turnkey construction, and luxury modular interiors.',
    tags: ['Architecture', 'Luxury Interiors', 'Responsive Web', 'Live Website'],
    liveUrl: 'https://www.skyrisedesigns.in/',
    githubUrl: null,
    transparencyNote:
      'Live website project accessible at skyrisedesigns.in. Visual preview shown is a studio presentation mockup framing the brand direction.',
    overview:
      'Skyrise Build & Interiors required a credible, visually elevated website reflecting the precision and luxury behind its residential and commercial construction, architectural planning, and modular interior services in Chennai.',
    challenge:
      'Present technical services like building plan approvals, structural planning, 3D elevations, and turnkey construction alongside aesthetic interior design in a layout that feels calm, authoritative, and effortless to navigate on mobile and desktop.',
    solution:
      'A modern responsive web experience structured around clear service discovery, refined architectural visual presentation, and streamlined enquiry pathways for prospective homeowners and commercial clients.',
    features: [
      'Showcase for architectural design, spatial layouts & 3D elevation services',
      'Structured presentation of turnkey residential & commercial construction',
      'Dedicated sections for luxury & modular interiors (kitchens, wardrobes & spaces)',
      'Building plan approval & consultation enquiry flow',
      'Responsive mobile-first design deployed on custom domain skyrisedesigns.in',
    ],
    techStack: ['Modern Web Stack', 'Responsive Layout', 'UI/UX Direction', 'SEO Metadata', 'Custom Domain Deployment'],
    deliverables: ['Website Design', 'Responsive Development', 'Service Architecture', 'Live Deployment'],
  },
];
