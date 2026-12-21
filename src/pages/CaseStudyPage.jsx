import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Info,
  MessageCircle,
} from 'lucide-react';
import { projects } from '../data/projects';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} — Case Study | TECH BY TEDDY`;
    }
    return () => {
      document.title = 'TECH BY TEDDY — The Complete Software Solution | Digital Agency & Software Studio';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-28 text-center">
        <div className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#B58AFF]">
          Project Not Found
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          We couldn&apos;t find that case study.
        </h1>
        <Link
          to="/#work"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08080C] hover:bg-[#B58AFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main className="relative overflow-hidden bg-[#08080C] pt-28 pb-24 sm:pt-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/14 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Back Nav */}
        <button
          type="button"
          onClick={() => navigate('/#work')}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-mist transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-[#B58AFF]" />
          Back to Portfolio
        </button>

        {/* Case Study Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-display text-xs font-bold tracking-[0.22em] text-[#B58AFF]">
              PROJECT {project.id}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-mist">
              {project.displayCategory}
            </span>
            <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[11px] font-semibold text-[#D8C5FF]">
              {project.statusLabel}
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist sm:text-lg">
            {project.summary}
          </p>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:opacity-95"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:border-[#B58AFF]"
              >
                <Github className="h-4 w-4" />
                <span>View Source</span>
              </a>
            )}
            <a
              href={buildWhatsAppUrl(
                `Hello Tech by Teddy! I saw your ${project.title} project and would like to discuss something similar for my business.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/10"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Discuss a Similar Build</span>
            </a>
          </div>
        </motion.div>

        {/* Full Hero Showcase Visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#12121B] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full rounded-[1.5rem] object-cover"
          />
        </motion.div>

        {/* Transparency Note */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/25 bg-[#12121B]/80 p-4 text-xs leading-relaxed text-mist sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B58AFF]" />
          <span>{project.transparencyNote}</span>
        </div>

        {/* Metadata Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-3xl border border-white/[0.08] bg-[#12121B]/65 p-7 sm:grid-cols-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Category
            </div>
            <div className="mt-1.5 font-display text-sm font-semibold text-white">
              {project.displayCategory}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Deliverables
            </div>
            <div className="mt-1.5 text-sm text-white/90">{project.deliverables.join(' • ')}</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
              Status &amp; Year
            </div>
            <div className="mt-1.5 text-sm text-white/90">
              {project.statusLabel} ({project.year})
            </div>
          </div>
        </div>

        {/* Story Breakdown */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Project Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                {project.overview}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">The Challenge</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Our Solution</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/[0.08] bg-[#12121B]/85 p-7">
              <h3 className="font-display text-lg font-semibold text-white">Key Highlights</h3>
              <ul className="mt-5 space-y-3.5">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B58AFF]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#12121B]/85 p-7">
              <h3 className="font-display text-lg font-semibold text-white">Technology &amp; Tools</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Project CTA */}
        <div className="mt-20 border-t border-white/[0.08] pt-12">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-[#141222] to-[#0E0E16] p-8 sm:flex-row sm:items-center">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58AFF]">
                Next Project • {nextProject.id}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {nextProject.title}
              </h3>
              <p className="mt-1 text-sm text-mist">{nextProject.displayCategory}</p>
            </div>
            <Link
              to={`/work/${nextProject.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08080C] transition-all hover:bg-[#B58AFF]"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
