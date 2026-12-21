import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const INITIAL_FORM = {
  name: '',
  contact: '',
  message: '',
  website: '', // honeypot spam field
};

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
}

function isValidPhone(val) {
  const digits = val.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+\d\s\-()]+$/.test(val);
}

export default function EnquirySection({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [lastSubmitted, setLastSubmitted] = useState({ key: '', time: 0 });
  const submittingRef = useRef(false);
  const mountedAtRef = useRef(Date.now());

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) =>
        prev.message.trim()
          ? prev
          : { ...prev, message: `Hi, I'm interested in ${preselectedService}.` }
      );
    }
  }, [preselectedService]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const validate = () => {
    const next = {};
    const name = form.name.trim();
    const contact = form.contact.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!isValidEmail(contact) && !isValidPhone(contact)) {
      next.contact = 'Enter a valid email address or WhatsApp number.';
    }
    if (message.length < 5) {
      next.message = 'Please tell us briefly how we can help you.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status.type === 'loading') return;

    // Honeypot anti-spam trap: silently ignore bot submissions without calling EmailJS.
    if (form.website.trim() !== '') {
      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you! Your enquiry has been sent successfully',
      });
      return;
    }

    // Basic bot timing check (submissions in under 800ms after load are likely automated).
    if (Date.now() - mountedAtRef.current < 800) {
      setStatus({
        type: 'error',
        message: 'Please wait a moment before submitting your enquiry.',
      });
      return;
    }

    if (!validate()) return;

    const name = form.name.trim();
    const contact = form.contact.trim();
    const message = form.message.trim();
    const isEmail = isValidEmail(contact);

    const fingerprint = `${name.toLowerCase()}|${contact.toLowerCase()}|${message.toLowerCase()}`;
    if (lastSubmitted.key === fingerprint && Date.now() - lastSubmitted.time < 5 * 60 * 1000) {
      setStatus({
        type: 'error',
        message: 'We already received this exact message moments ago. Thank you!',
      });
      return;
    }

    submittingRef.current = true;
    setStatus({ type: 'loading', message: '' });

    const submittedAt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    // EmailJS template parameters mapped across standard Contact Us & custom variable names.
    const templateParams = {
      title: `New Enquiry from ${name}`,
      name,
      from_name: name,
      user_name: name,
      contact,
      email: isEmail ? contact.toLowerCase() : siteConfig.emailjs.destinationEmail,
      from_email: isEmail ? contact.toLowerCase() : '',
      user_email: isEmail ? contact.toLowerCase() : '',
      reply_to: isEmail ? contact.toLowerCase() : siteConfig.emailjs.destinationEmail,
      phone: isEmail ? '' : contact,
      whatsapp: isEmail ? '' : contact,
      message,
      user_message: message,
      time: `${submittedAt} IST`,
      submitted_at: `${submittedAt} IST`,
      source_page: typeof window !== 'undefined' ? window.location.href : '/',
      to_email: siteConfig.emailjs.destinationEmail,
      to_name: siteConfig.brand,
    };

    try {
      const response = await emailjs.send(
        siteConfig.emailjs.serviceId,
        siteConfig.emailjs.templateId,
        templateParams,
        { publicKey: siteConfig.emailjs.publicKey }
      );

      if (!response || response.status !== 200) {
        throw new Error('Unexpected EmailJS response status.');
      }

      setLastSubmitted({ key: fingerprint, time: Date.now() });
      setStatus({
        type: 'success',
        message: 'Thank you! Your enquiry has been sent successfully',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      const detail = err?.text || err?.message || '';
      console.error('EmailJS submission failed:', detail);
      setStatus({
        type: 'error',
        message: `Could not send your enquiry right now. Please try again or reach us directly on WhatsApp or ${siteConfig.contact.email}.`,
      });
    } finally {
      submittingRef.current = false;
    }
  };

  const contactCards = [
    {
      icon: Phone,
      label: 'Call Us',
      value: siteConfig.contact.phoneDisplay,
      href: siteConfig.contact.phoneHref,
      external: false,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat directly on WhatsApp',
      href: siteConfig.contact.whatsappHref,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.contact.email,
      href: siteConfig.contact.emailHref,
      external: false,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: siteConfig.contact.instagramHandle,
      href: siteConfig.contact.instagramUrl,
      external: true,
    },
  ];

  const inputCls = (err) =>
    `w-full rounded-xl border bg-[#0A0A10] px-4 py-3.5 text-sm text-white placeholder:text-dim/80 transition-colors focus:outline-none sm:text-[15px] ${
      err
        ? 'border-rose-500/70 focus:border-rose-400'
        : 'border-white/10 hover:border-white/20 focus:border-[#8B5CF6]'
    }`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B11] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-12 h-[360px] w-[360px] rounded-full bg-indigo-500/12 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B58AFF]">
            <span className="h-[1px] w-7 bg-[#8B5CF6]" />
            Quick Enquiry
          </div>
          <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
            Have a project in mind?{' '}
            <span className="text-gradient">Say hello.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
            Send us a quick note in under 30 seconds — we&apos;ll get back to you right away.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Contact Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-3.5">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#12121B]/85 p-5 transition-all hover:border-[#8B5CF6]/50 hover:bg-[#171525]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#B58AFF] ring-1 ring-[#8B5CF6]/25">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dim">
                          {card.label}
                        </div>
                        <div className="truncate text-sm font-medium text-white group-hover:text-[#D8C5FF]">
                          {card.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B58AFF]" />
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#181429] to-[#101018] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#B58AFF]">
                <MapPin className="h-4 w-4" /> Studio Base &amp; Service Areas
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-white">
                {siteConfig.location}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {siteConfig.serviceAreas.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2.5 py-1 text-[11px] font-medium text-[#D8C5FF]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Simple 3-Field Quick Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-white/[0.1] bg-[#12121B]/90 p-6 backdrop-blur-xl sm:p-9 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {status.type === 'success' ? (
                <motion.div
                  key="enquiry-success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.06 }}
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 shadow-[0_0_40px_rgba(16,185,129,0.28)]"
                  >
                    <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                  </motion.div>

                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {status.message}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
                    Our team will get back to you shortly.
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatus({ type: 'idle', message: '' })}
                    className="mt-7 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setField('website', e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-medium text-mist">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setField('name', e.target.value)}
                      className={inputCls(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-contact" className="mb-2 block text-xs font-medium text-mist">
                      Email or WhatsApp Number
                    </label>
                    <input
                      id="enquiry-contact"
                      type="text"
                      required
                      autoComplete="email"
                      placeholder="you@email.com or +91 98765 43210"
                      value={form.contact}
                      onChange={(e) => setField('contact', e.target.value)}
                      className={inputCls(errors.contact)}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.contact}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs font-medium text-mist">
                      How can we help you?
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      placeholder="Tell us about your website, app, POS, or software idea..."
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                      className={`${inputCls(errors.message)} resize-y`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  {status.type === 'error' && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{status.message}</span>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6366F1] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white shadow-[0_0_32px_rgba(139,92,246,0.42)] transition-all hover:shadow-[0_0_48px_rgba(181,138,255,0.65)] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status.type === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Enquiry</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
