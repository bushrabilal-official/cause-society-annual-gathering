import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { EDITORIAL_EASE } from '../../motion/variants';

/**
 * Global campaign scroll progress filament (top edge) + subtle Back-to-Top medallion
 * synchronized with Lenis smooth scrolling.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setShowBackToTop(window.scrollY > window.innerHeight * 0.9);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top 2px Antique Gold Progress Filament */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#c8973a] via-[#f7d97e] to-[#e6b84c]"
      />

      {/* Floating Back-to-Top Medallion */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => scrollToTarget('#hero')}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#070412]/88 text-[#f7d97e] backdrop-blur-md shadow-[0_14px_34px_rgba(7,4,18,0.65)] transition-colors hover:border-[#f7d97e] hover:bg-[#130c2b] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

