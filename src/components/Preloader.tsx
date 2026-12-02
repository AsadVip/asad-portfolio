import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { siteData } from '../data/site';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem('asad-preloader-seen') !== '1';
  });

  const shouldShow = visible && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldShow) return;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem('asad-preloader-seen', '1');
      setVisible(false);
    }, 420);

    return () => window.clearTimeout(timer);
  }, [shouldShow]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#080808]"
        >
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#141414] font-display text-sm font-bold tracking-wider text-white">
              {siteData.monogram}
            </span>
            <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#A5A5A5] uppercase">
              {siteData.name} — {siteData.brand}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
