# TECH BY TEDDY — The Complete Software Solution

Official digital agency & software development studio website for **Tech by Teddy** (Ambur, Tamil Nadu, India).

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS**
- **Framer Motion** + **GSAP / ScrollTrigger** + **Lenis** smooth scroll
- **Lucide React** icons
- **Serverless Enquiry Backend** (`api/enquiry.js` for Vercel, `netlify/functions/enquiry.js` for Netlify, plus built-in local dev middleware in `vite.config.js`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Easy Content Editing
All editable content lives cleanly in `src/data/`:
- `siteConfig.js` — Brand name, phone, WhatsApp, email, Instagram, location, nav links, budget & timeline options.
- `services.js` — All 7 service cards, deliverables, tags, and modal details.
- `projects.js` — Portfolio projects, filter categories, screenshots, live links, and case study breakdowns.
- `testimonials.js` — Verified client reviews only (intentionally empty until real client feedback is added).
- `faq.js` — Frequently asked questions and answers.

## Enquiry Form Backend Setup
- **Local dev (`npm run dev`)**: Submissions go to `POST /api/enquiry` handled by the Vite dev middleware plugin in `vite.config.js`, validating all fields, blocking duplicates for 5 minutes, and saving records locally to `data/enquiries.json` (gitignored).
- **Production (Vercel / Netlify)**:
  1. Copy `.env.example` concepts into your host's Environment Variables dashboard.
  2. Set `RESEND_API_KEY` (never prefix with `VITE_`).
  3. Set `ENQUIRY_TO_EMAIL=rashinrashu1515@gmail.com` (defaulted server-side).
  4. Optionally set `ENQUIRY_FROM_EMAIL` to your verified domain sender.
- **Alternative static endpoint**: You can point `VITE_ENQUIRY_ENDPOINT` to a Formspree or custom API URL if desired.
- **Direct WhatsApp**: The form always includes a working **Enquire via WhatsApp** button that prefills the visitor's project details into `https://wa.me/917639061086`.
