import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Smartphone,
  Layers,
  Receipt,
  Sparkles,
  Megaphone,
  Cpu,
  ArrowUpRight,
  X,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

const iconMap = {
  Globe,
  Smartphone,
  Layers,
  Receipt,
  Sparkles,
  Megaphone,
  Cpu,
};

function ServiceCard({ service, index, onExplore, onContact }) {
  const Icon = iconMap[service.icon] || Globe;
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((p) => ({ ...p, active: false }))}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#12121B]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/45 sm:p-7 ${service.span}`}
    >
      {/* Dynamic spotlight border aura */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(139, 92, 246, 0.16), transparent 60%)`,
        }}
      />
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${service.accent} blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60`}
      />

      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#1B1630] text-[#B58AFF] shadow-[0_0_24px_rgba(139,92,246,0.22)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#B58AFF]/60">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-dim transition-colors group-hover:text-[#B58AFF]">
            {service.number}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mist sm:text-[15px]">
          {service.shortDesc}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-mist/90"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
        <button
          type="button"
          onClick={() => onExplore(service)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#B58AFF]"
        >
          <span>Explore Service</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        <button
          type="button"
          onClick={() => onContact(service.title)}
          className="rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-medium text-mist transition-all hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 hover:text-white"
        >
          Enquire
        </button>
      </div>
    </motion.article>
  );
}

export default function ServicesSection({ onSelectService }) {
  const [activeService, setActiveService] = useState(null);

  const handleContact = (serviceTitle) => {
    setActiveService(null);
    onSelectService?.(serviceTitle);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080C] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[720px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              Our Services
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Everything your business needs to{' '}
              <span className="text-gradient">go digital.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
            From your first brand website to complete billing, POS, and ERP software — every
            capability is tailored around real business workflows.
          </p>
        </div>

        {/* Service Coverage Locations */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#12121B]/75 px-5 py-4 backdrop-blur-md"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B58AFF]">
            <MapPin className="h-4 w-4" />
            <span>Services Available In</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.serviceAreas.map((city) => (
              <span
                key={city}
                className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-3.5 py-1 text-xs font-medium text-white/95"
              >
                {city}
              </span>
            ))}
          </div>
          <span className="ml-auto hidden text-xs text-dim lg:inline">
            &amp; remote projects across India
          </span>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              onExplore={setActiveService}
              onContact={handleContact}
            />
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#12121B] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-mist transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B58AFF]">
                <span>Service {activeService.number}</span>
              </div>
              <h3
                id="service-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {activeService.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
                {activeService.overview}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-dim">
                  What We Deliver
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B58AFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B58AFF]">
                  Ideal For
                </span>
                <p className="mt-1 text-sm text-mist">{activeService.idealFor}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-mist hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleContact(activeService.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:opacity-95"
                >
                  <span>Start This Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
