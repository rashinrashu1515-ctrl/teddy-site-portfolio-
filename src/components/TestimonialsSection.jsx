import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function TestimonialsSection() {
  const hasVerifiedReviews = Array.isArray(testimonials) && testimonials.length > 0;

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B11] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
              <span className="h-[1px] w-7 bg-[#8B5CF6]" />
              Client Feedback
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Verified reviews, <span className="text-gradient">never fabricated.</span>
            </h2>
          </div>
        </div>

        {hasVerifiedReviews ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review, idx) => (
              <motion.blockquote
                key={review.id || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#12121B]/85 p-7"
              >
                <div>
                  <Quote className="mb-4 h-7 w-7 text-[#B58AFF]/70" />
                  <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <div>
                    <div className="font-display text-sm font-semibold text-white">
                      {review.name}
                    </div>
                    <div className="text-xs text-mist">
                      {review.role}
                      {review.company ? ` • ${review.company}` : ''}
                    </div>
                  </div>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-500/25">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  )}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-dashed border-white/15 bg-[#12121B]/55 p-8 sm:flex-row sm:items-center sm:p-10"
          >
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8C5FF]">
                <ShieldCheck className="h-3.5 w-3.5" /> 100% Authentic Policy
              </div>
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Verified client testimonials appear here after project delivery.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mist">
                We never publish generated names or placeholder reviews. Worked with Tech by
                Teddy on a website, app, or software build? Share your verified feedback and
                we will feature it here.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Tech by Teddy! I would like to share feedback about my experience working with you.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#B58AFF] hover:bg-[#8B5CF6]/15"
            >
              <span>Share Feedback</span>
              <ArrowUpRight className="h-4 w-4 text-[#B58AFF]" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
