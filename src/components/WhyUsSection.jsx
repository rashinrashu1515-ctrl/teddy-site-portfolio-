import React from 'react';
import { motion } from 'framer-motion';
import {
  Wrench,
  LayoutGrid,
  Briefcase,
  MessagesSquare,
  TrendingUp,
  Headphones,
} from 'lucide-react';

const reasons = [
  {
    icon: Wrench,
    title: 'Solutions tailored to your business',
    desc: 'Every screen, workflow, and feature is shaped around your actual operations instead of rigid templates.',
  },
  {
    icon: LayoutGrid,
    title: 'Modern and responsive design',
    desc: 'Crisp interfaces engineered to feel effortless across desktop displays, tablets, and mobile phones.',
  },
  {
    icon: Briefcase,
    title: 'Business-focused development',
    desc: 'We prioritize practical outcomes — clearer enquiries, smoother billing, better visibility, and less manual work.',
  },
  {
    icon: MessagesSquare,
    title: 'Clear communication',
    desc: 'Straightforward updates, transparent scopes, and direct conversations without confusing technical jargon.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable technology',
    desc: 'Clean, modular foundations that let your website or software expand as your products and team grow.',
  },
  {
    icon: Headphones,
    title: 'Dedicated project support',
    desc: 'Reliable assistance during development, launch handover, and ongoing improvements whenever you need help.',
  },
];

export default function WhyUsSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080C] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              Why Tech by Teddy?
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Built with clarity, craft &amp;{' '}
              <span className="text-gradient">purpose.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
            No inflated claims or generic agency promises — just thoughtful design, dependable
            engineering, and honest collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group rounded-3xl border border-white/[0.07] bg-gradient-to-b from-[#141420]/80 to-[#0C0C13]/90 p-7 transition-all duration-300 hover:border-[#8B5CF6]/45"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B58AFF] transition-colors group-hover:border-[#8B5CF6]/50 group-hover:bg-[#8B5CF6]/15">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
