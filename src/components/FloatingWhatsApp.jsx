import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Always show on mobile after slight scroll, or immediately if user scrolls down past hero edge
      setVisible(window.scrollY > 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = buildWhatsAppUrl(
    'Hello Tech by Teddy! I would like to discuss a website or software project for my business.'
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22 }}
          aria-label="Chat with Tech by Teddy on WhatsApp"
          title="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-[#0F1B16]/95 text-emerald-300 shadow-[0_8px_28px_rgba(16,185,129,0.3)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-emerald-300 hover:bg-emerald-600 hover:text-white md:bottom-6 md:right-6 md:h-auto md:w-auto md:gap-2 md:px-4 md:py-3"
        >
          <span className="absolute right-1 top-1 flex h-2.5 w-2.5 md:static">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 md:h-2.5 md:w-2.5" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <MessageCircle className="h-5 w-5" />
          <span className="hidden text-sm font-semibold text-white md:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
