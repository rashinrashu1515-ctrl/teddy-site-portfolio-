import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, MessageCircle, Mail, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goTo = (id) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#08080C] pt-20 pb-10">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#8B5CF6]/10 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Four-Column Grid */}
        <div className="grid grid-cols-1 gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" onClick={() => goTo('home')}>
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              {siteConfig.tagline}. Modern websites, applications, POS &amp; ERP systems crafted
              in {siteConfig.location}.
            </p>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-[#B58AFF]"
            >
              <Phone className="h-4 w-4 text-[#B58AFF]" />
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-mist">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Services', id: 'services' },
                { label: 'Portfolio', id: 'work' },
                { label: 'About', id: 'about' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => goTo(item.id)}
                    className="transition-colors hover:text-[#B58AFF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm text-mist">
              {['Web Development', 'Applications', 'ERP', 'POS', 'Branding'].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => goTo('services')}
                    className="transition-colors hover:text-[#B58AFF]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-mist">
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#B58AFF]" />
                  <span>Instagram ({siteConfig.contact.instagramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-dim" />
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('Hello Tech by Teddy! I would like to connect about a project.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-dim" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B58AFF]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Large subtle editorial wordmark */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-white/[0.06] py-6 text-center font-display text-[clamp(2.4rem,10.5vw,8.6rem)] font-bold leading-none tracking-[-0.04em] text-white/[0.04]"
        >
          TECH BY TEDDY
        </div>

        {/* Copyright bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 pb-10 text-xs text-dim sm:flex-row sm:pr-32 md:pb-2 md:pr-36">
          <p>&copy; {siteConfig.copyrightYear} Tech by Teddy. All Rights Reserved.</p>
          <p>
            Founder –{' '}
            <a
              href="https://rashinportfolio.figma.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mist transition-colors hover:text-white"
            >
              Rashin
            </a>
          </p>
          <p>Serving {siteConfig.serviceAreas.join(' • ')}</p>
        </div>
      </div>
    </footer>
  );
}