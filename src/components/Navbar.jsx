import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MagneticButton from './MagneticButton';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (location.pathname !== '/') return;
      const sections = siteConfig.navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) current = sec.id;
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav-scrolled py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                scrollToSection('home');
              }
            }}
            className="focus:outline-none"
            aria-label="Tech by Teddy Home"
          >
            <BrandLogo />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#12121B]/55 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-mist hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-inset ring-white/15"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Instagram + Let's Talk + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Follow Tech by Teddy on Instagram (${siteConfig.contact.instagramHandle})`}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-mist transition-all hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 hover:text-white sm:inline-flex"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#08080C] transition-all hover:bg-[#B58AFF] hover:text-[#08080C] hover:shadow-[0_0_28px_rgba(139,92,246,0.5)] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-[#8B5CF6]/60 lg:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#08080C]/95 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex h-full max-w-lg flex-col justify-between px-6 pb-10">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {siteConfig.navLinks.map((link, idx) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                    onClick={() => scrollToSection(link.id)}
                    className="flex items-center justify-between border-b border-white/[0.07] py-4 text-left font-display text-2xl font-semibold text-white transition-colors hover:text-[#B58AFF]"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-medium tracking-widest text-dim">
                      0{idx + 1}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-6 py-4 text-sm font-semibold text-white shadow-glow"
                >
                  Start a Project <ArrowUpRight className="h-4 w-4" />
                </button>
                <div className="flex items-center justify-between text-sm text-mist">
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#B58AFF]" />
                    {siteConfig.contact.instagramHandle}
                  </a>
                  <a href={siteConfig.contact.phoneHref} className="hover:text-white">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
