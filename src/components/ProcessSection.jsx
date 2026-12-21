import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    number: '01',
    title: 'Discover',
    desc: 'Understand your business, requirements and goals.',
    detail: 'We listen closely, map your daily workflows, clarify target users, and define what success looks like before writing a single line of code.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Plan & Design',
    desc: 'Create the strategy, structure and visual experience.',
    detail: 'Information architecture, screen layouts, modern typography, and interactive direction come together into a blueprint you approve early.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Develop',
    desc: 'Build, test and refine your digital solution.',
    detail: 'Clean frontend engineering, reliable backend logic, responsive testing across devices, and thoughtful motion bring the approved concept to life.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Launch & Support',
    desc: 'Deploy your project and provide ongoing assistance.',
    detail: 'We handle deployment, verify live enquiry and contact flows, provide handover clarity, and stay available for updates as you grow.',
    icon: Rocket,
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current || !progressRef.current) return;
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B11] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#8B5CF6]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            Our Working Process
          </div>
          <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            From your idea to <span className="text-gradient">reality.</span>
          </h2>
        </div>

        {/* Animated Horizontal Timeline Rail (Desktop) */}
        <div className="relative mb-8 hidden lg:block">
          <div className="h-[2px] w-full rounded-full bg-white/[0.09]" />
          <div
            ref={progressRef}
            style={{ transformOrigin: 'left center' }}
            className="absolute inset-y-0 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#B58AFF] to-[#60A5FA] shadow-[0_0_16px_rgba(139,92,246,0.65)]"
          />
        </div>

        {/* Four Stages */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative flex flex-col rounded-3xl border border-white/[0.08] bg-[#12121B]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/45"
              >
                {/* Node dot connecting to desktop rail */}
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#19152B] text-[#B58AFF] transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-white/10 transition-colors group-hover:text-[#B58AFF]/35">
                    {stage.number}
                  </span>
                </div>

                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58AFF]">
                  Stage {stage.number}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm font-medium text-white/90">{stage.desc}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{stage.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
