/**
 * Central editable brand & contact configuration for TECH BY TEDDY.
 * Update any contact link, email, social handle, or location here once
 * and it automatically updates across the entire website.
 */
export const siteConfig = {
  brand: 'TECH BY TEDDY',
  tagline: 'The Complete Software Solution',
  businessType: 'Digital Agency & Software Development Studio',
  location: 'Ambur, Tamil Nadu, India',
  serviceAreas: ['Bengaluru', 'Chennai', 'Ambur', 'Vaniyambadi'],
  availability: 'Available for New Projects',
  copyrightYear: 2026,

  contact: {
    phoneDisplay: '+91 76390 61086',
    phoneHref: 'tel:+917639061086',
    whatsappNumber: '917639061086',
    whatsappHref: 'https://wa.me/917639061086',
    email: 'rashinrashu1515@gmail.com',
    emailHref: 'mailto:rashinrashu1515@gmail.com',
    instagramHandle: '@igtech_by_teddy',
    instagramUrl: 'https://www.instagram.com/igtech_by_teddy/',
  },

  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/send-enquiry',

  // Public EmailJS client configuration (Public Key only — never store private keys or Gmail passwords here)
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_j95t2a4',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_2pk8b7c',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'hHMMxBYzeQMT_7Oh7',
    destinationEmail: 'rashinrashu1515@gmail.com',
  },

  navLinks: [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Our Work', id: 'work' },
    { label: 'About', id: 'about' },
    { label: 'Process', id: 'process' },
    { label: 'Contact', id: 'contact' },
  ],

  enquiryServices: [
    'Website Development',
    'Mobile App Development',
    'ERP Software',
    'POS & Billing Software',
    'Custom Software Development',
    'UI/UX Design',
    'Digital Marketing',
    'Other',
  ],

  budgets: [
    'Below ₹5,000',
    '₹5,000 – ₹10,000',
    '₹10,000 – ₹25,000',
    '₹25,000 – ₹50,000',
    '₹50,000 – ₹1,00,000',
    'Above ₹1,00,000',
    'Discuss Later',
  ],

  contactMethods: [
    'WhatsApp',
    'Phone Call',
    'Email',
    'Video Call / Google Meet',
  ],

  contactTimes: [
    'Morning (9 AM – 12 PM)',
    'Afternoon (12 PM – 4 PM)',
    'Evening (4 PM – 8 PM)',
    'Anytime',
    'WhatsApp Message Only',
  ],
};

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
