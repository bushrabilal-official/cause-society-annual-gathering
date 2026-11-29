import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EVENT_DATA } from '../../config/eventData';
import { EDITORIAL_EASE } from '../../motion/variants';
import { CauseLogo } from './CauseLogo';

interface IntroPreloaderProps {
  onComplete: () => void;
}

/**
 * Cinematic curtain intro featuring the official 4-stage animated CAUSE Society logo
 * before lifting smoothly into the main Hero stage. Includes Skip Intro & reduced-motion support.
 */
export function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 3150);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070412] text-[#f8f4ec] overflow-hidden"
        >
          {/* Ambient twilight radial glow + subtle pattern */}
          <div className="bg-royal-pattern absolute inset-0 opacity-65" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-[#4a1564]/35 blur-[120px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            {/* Official Animated CAUSE Society SVG Logo */}
            <div className="w-44 sm:w-52">
              <CauseLogo variant="animated" className="w-full h-auto" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease: EDITORIAL_EASE }}
              className="mt-4 text-[10px] sm:text-[11px] font-semibold tracking-[0.32em] text-[#e6b84c] uppercase"
            >
              {EVENT_DATA.universityShort} • {EVENT_DATA.cohort}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="font-script-accent text-gold-gradient mt-2 text-3xl sm:text-4xl"
            >
              {EVENT_DATA.eventTitle}
            </motion.p>

            {/* Progress sweep bar */}
            <div className="mt-5 h-[1.5px] w-48 overflow-hidden rounded-full bg-[#e6b84c]/20">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 2.95, ease: 'linear' }}
                className="h-full w-full bg-gradient-to-r from-[#c8973a] via-[#f7d97e] to-[#e6b84c]"
              />
            </div>
          </motion.div>

          {/* Skip Intro Action */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-6 sm:right-10 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/35 bg-[#130c2b]/75 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#eae4f2]/85 uppercase transition-colors hover:border-[#f7d97e] hover:text-[#f7d97e] cursor-pointer"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
