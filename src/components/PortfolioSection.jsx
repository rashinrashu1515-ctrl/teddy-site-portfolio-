import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Maximize2, X, Info } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B11] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-1/4 top-0 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header & Filter Bar */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              Featured Projects &amp; Live Portfolio
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
              Not just ideas.{' '}
              <span className="text-gradient">We build them.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              Selected studio builds, product concepts, and live demos. Concepts and internal
              platforms are clearly labeled for full transparency.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 rounded-full border border-white/[0.08] bg-[#12121B]/80 p-1.5 backdrop-blur-md"
          >
            {projectCategories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                    isActive ? 'text-[#08080C]' : 'text-mist hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_24px_rgba(181,138,255,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#12121B]/85 backdrop-blur-xl transition-all duration-500 hover:border-[#8B5CF6]/45 lg:grid-cols-12"
              >
                {/* Thumbnail Preview */}
                <div
                  className={`relative overflow-hidden bg-[#08080C] lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    aria-label={`Open full-screen preview of ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden text-left focus:outline-none lg:h-full lg:aspect-auto lg:min-h-[380px]"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080C]/75 via-transparent to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#08080C]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8C5FF] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B58AFF]" />
                      {project.statusLabel}
                    </div>

                    {/* Fullscreen Preview Hint */}
                    <div className="absolute bottom-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#08080C]/75 text-white opacity-80 backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-[#B58AFF] group-hover:bg-[#8B5CF6]/30 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </button>
                </div>

                {/* Details Panel */}
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-xs font-bold tracking-[0.22em] text-[#B58AFF]">
                        PROJECT {project.id}
                      </span>
                      <span className="text-xs font-medium text-dim">{project.year}</span>
                    </div>

                    <div className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-mist/75">
                      {project.displayCategory}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-mist sm:text-[15px]">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#08080C] transition-all hover:bg-[#B58AFF] hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 px-4 py-2.5 text-sm font-medium text-white transition-all hover:border-[#B58AFF] hover:bg-[#8B5CF6]/25"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-mist transition-colors hover:border-white/35 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                        <span>Code</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      className="ml-auto hidden text-xs font-medium text-dim transition-colors hover:text-[#B58AFF] sm:inline-block"
                    >
                      Quick Preview
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Project Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08080C]/92 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#12121B] shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58AFF]">
                    PROJECT {previewProject.id} • {previewProject.statusLabel}
                  </span>
                  <h3 id="preview-modal-title" className="font-display text-lg font-bold text-white sm:text-xl">
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close project preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-mist transition-colors hover:border-[#8B5CF6] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="overflow-y-auto bg-[#08080C]">
                <img
                  src={previewProject.image}
                  alt={previewProject.imageAlt}
                  className="max-h-[60vh] w-full object-contain"
                />
                <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] bg-[#12121B] px-6 py-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2.5 text-xs text-mist max-w-xl">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B58AFF]" />
                    <span>{previewProject.transparencyNote}</span>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    {previewProject.liveUrl && (
                      <a
                        href={previewProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/50 px-4 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]/20"
                      >
                        Live Demo <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <Link
                      to={`/work/${previewProject.slug}`}
                      onClick={() => setPreviewProject(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#08080C] hover:bg-[#B58AFF]"
                    >
                      Open Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
