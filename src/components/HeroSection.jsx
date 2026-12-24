import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import LightPillar from './LightPillar';
import FlipText from './ui/flip-text';
import { siteConfig } from '../data/siteConfig';

const headlineWords = [
  { text: 'WE', grad: false },
  { text: 'BUILD', grad: false },
  { text: 'DIGITAL', grad: true },
  { text: 'EXPERIENCES', grad: true },
  { text: 'THAT', grad: false },
  { text: 'MOVE', grad: false },
  { text: 'BUSINESSES', grad: false },
  { text: 'FORWARD.', grad: false },
];

export default function HeroSection() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-[#030308]"
    >
      {/* Interactive WebGL Light Pillar Background */}
      <LightPillar
        topColor="#5227FF"
        bottomColor="#FF9FFC"
        intensity={1}
        glowAmount={0.002}
        bloom={0.5}
        pillarWidth={3}
        pillarHeight={0.4}
        pillarRotation={25}
        rotationSpeed={0.3}
        interactive
        clickPulse
        intro={!prefersReduced}
        quality="high"
        mixBlendMode="screen"
      />

      {/* Subtle readability scrim (keeps the pillar vivid on the right/center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(8,8,12,0.82) 0%, rgba(8,8,12,0.54) 42%, rgba(8,8,12,0.10) 74%, rgba(8,8,12,0.16) 100%)',
        }}
      />
      {/* Smooth fade into the obsidian Services section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08080C] via-[#08080C]/45 to-transparent"
      />
      {/* Subtle top fade behind Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#08080C]/70 to-transparent"
      />

      {/* Hero Editorial Content Overlay (pointer-events-none so mouse interacts with the pillar) */}
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-center px-5 pt-24 pb-24 sm:px-8 sm:pt-28 sm:pb-24 lg:px-10">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 xl:col-span-7">
              {/* Availability Badge */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="pointer-events-auto mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#8B5CF6]/35 bg-[#0A0A12]/75 px-4 py-1.5 backdrop-blur-md sm:mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-medium tracking-[0.06em] text-white/95">
                  {siteConfig.availability}
                </span>
                <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
                <span className="hidden text-[11px] uppercase tracking-[0.14em] text-[#B58AFF] sm:inline-block">
                  {siteConfig.location}
                </span>
              </motion.div>

              {/* Editorial Headline */}
              <h1
                className="font-display text-[clamp(2.1rem,4.45vw,4.3rem)] font-bold uppercase leading-[1.04] tracking-[-0.035em] text-white"
                style={{ textShadow: '0 4px 28px rgba(3,3,8,0.65)' }}
              >
                {headlineWords.map((word, idx) => (
                  <span
                    key={`${word.text}-${idx}`}
                    className="mr-[0.22em] inline-block align-top pb-[0.06em]"
                  >
                    <FlipText
                      duration={3.8}
                      delay={idx * 0.14}
                      loop={!prefersReduced}
                      charClassName={word.grad ? 'text-gradient' : 'text-white'}
                    >
                      {word.text}
                    </FlipText>
                  </span>
                ))}
              </h1>

              {/* Supporting Copy */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.52 }}
                className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-base lg:text-[17px]"
                style={{ textShadow: '0 2px 16px rgba(3,3,8,0.75)' }}
              >
                From powerful websites and intelligent applications to business automation and
                complete software solutions, we turn your ideas into digital products.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.64 }}
                className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8"
              >
                <MagneticButton
                  onClick={() => scrollTo('contact')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6366F1] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_38px_rgba(139,92,246,0.45)] transition-all hover:shadow-[0_0_52px_rgba(181,138,255,0.65)]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo('work')}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0A0A12]/55 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#B58AFF]/70 hover:bg-[#8B5CF6]/15"
                >
                  <span>Explore Our Work</span>
                  <ArrowDown className="h-4 w-4 text-[#B58AFF]" />
                </MagneticButton>
              </motion.div>

              {/* Capability Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium uppercase tracking-[0.16em] text-white/75 sm:mt-8"
              >
                <span>Websites</span>
                <span className="h-1 w-1 rounded-full bg-[#B58AFF]" />
                <span>Mobile &amp; Web Apps</span>
                <span className="h-1 w-1 rounded-full bg-[#B58AFF]" />
                <span>POS &amp; ERP</span>
                <span className="h-1 w-1 rounded-full bg-[#B58AFF]" />
                <span>UI/UX &amp; Branding</span>
              </motion.div>
            </div>
          </div>

          {/* Bottom-Right Scroll Indicator */}
          <button
            type="button"
            onClick={() => scrollTo('services')}
            className="pointer-events-auto group absolute right-[clamp(16px,3.2vw,40px)] bottom-[clamp(16px,3.2vw,40px)] hidden items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-white/80 transition-colors hover:text-white sm:inline-flex"
            aria-label="Scroll to Services section"
          >
            <span>Scroll to Explore</span>
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 bg-[#0A0A12]/40 p-1 backdrop-blur-sm group-hover:border-[#B58AFF]">
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 12, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1.5 rounded-full bg-[#B58AFF]"
              />
            </span>
          </button>
      </div>
    </section>
  );
}