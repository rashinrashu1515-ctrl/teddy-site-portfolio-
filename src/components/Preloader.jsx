import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FluidType } from './ui/fluid-type';

/* Load the exact Host Grotesk font used by the FluidType template. */
function ensureFluidTypeFont() {
  if (typeof document === 'undefined' || document.getElementById('fluid-type-fonts')) return;
  const style = document.createElement('style');
  style.id = 'fluid-type-fonts';
  style.textContent =
    "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', sans-serif; }";
  document.head.appendChild(style);
}

function getLinesForViewport() {
  if (typeof window !== 'undefined' && window.innerWidth < 640) {
    return ['TECH BY', 'TEDDY'];
  }
  return ['TECH BY TEDDY'];
}

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [lines, setLines] = useState(getLinesForViewport);

  useEffect(() => {
    ensureFluidTypeFont();

    const onResize = () => {
      const next = getLinesForViewport();
      setLines((prev) => (prev.join('\n') === next.join('\n') ? prev : next));
    };
    window.addEventListener('resize', onResize);

    // Let the full original FluidType 2.6s opening sweep play with a brief linger before entering the site.
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3400);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="tbt-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
          }}
          className="rh-host-grotesk fixed inset-0 z-[100] h-svh w-full overflow-hidden bg-black text-white"
          style={{ fontFamily: "'Host Grotesk', sans-serif" }}
          role="status"
          aria-label="Opening TECH BY TEDDY"
        >
          <FluidType
            lines={lines}
            aberration={50}
            spill={0.16}
            linger={1}
            swirl={1}
            className="font-bold tracking-[-0.04em]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
