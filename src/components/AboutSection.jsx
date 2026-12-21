import React from 'react';
import { motion } from 'framer-motion';
import { Target, Cpu, Lightbulb, MessageSquare, SlidersHorizontal, MapPin } from 'lucide-react';
import aboutWorkspace from '../assets/about-workspace.jpg';
import { siteConfig } from '../data/siteConfig';

const highlights = [
  { icon: Target, label: 'Business-focused solutions' },
  { icon: Cpu, label: 'Modern technology' },
  { icon: Lightbulb, label: 'Creative problem-solving' },
  { icon: MessageSquare, label: 'Reliable communication' },
  { icon: SlidersHorizontal, label: 'Custom-built experiences' },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080C] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-indigo-600/12 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Visual Column */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#12121B] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <img
                src={aboutWorkspace}
                alt="Minimalist dark software studio workspace"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080C]/80 via-transparent to-transparent" />
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#08080C]/75 px-5 py-3.5 backdrop-blur-xl">
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {siteConfig.brand}
                </div>
                <div className="text-xs text-mist">{siteConfig.tagline}</div>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-xs font-medium text-[#D8C5FF]">
                <MapPin className="h-3.5 w-3.5" />
                Ambur, TN
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            About the Agency
          </div>

          <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            We believe every business deserves{' '}
            <span className="text-gradient">better technology.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-mist sm:text-[17px]">
            Tech by Teddy is a digital solutions brand focused on helping businesses grow through
            modern websites, software development, business automation and creative digital
            experiences. Our mission is to simplify technology and make powerful solutions
            accessible to businesses of every size across{' '}
            <span className="font-medium text-white">
              {siteConfig.serviceAreas.slice(0, -1).join(', ')} and{' '}
              {siteConfig.serviceAreas[siteConfig.serviceAreas.length - 1]}
            </span>
            .
          </p>

          <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx, duration: 0.45 }}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#12121B]/70 px-4 py-3.5 transition-colors hover:border-[#8B5CF6]/45"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#B58AFF]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-white/95">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
