import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HIGHLIGHTS_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { ScrollTrigger } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { MainGatheringPortalCard } from '../components/highlights/MainGatheringPortalCard';
import { ExperienceUniverseOrbit } from '../components/highlights/ExperienceUniverseOrbit';

/**
 * Interactive 3D Event Highlights Universe ("WHAT'S WAITING FOR YOU"):
 * 1. Initial State: Prominent 3D glassmorphic/skeuomorphic "The 2nd Annual Gathering" card
 * 2. Expanded State: 7 interactive experiences orbiting a central Gathering medallion
 */
export function EventHighlights() {
  const [universeOpen, setUniverseOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);
    return () => window.clearTimeout(id);
  }, [universeOpen]);

  return (
    <SectionShell
      id="highlights"
      tone="ivory"
      className="py-20 sm:py-28 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      {/* Editorial Section Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#4a3219]/20 pb-8">
        <div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mb-3 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#8a6421]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#7a5422] uppercase">
              {HIGHLIGHTS_CONTENT.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#1c140d]"
          >
            {HIGHLIGHTS_CONTENT.headline}
          </motion.h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[#4a3824]">
          {HIGHLIGHTS_CONTENT.note}
        </p>
      </div>

      {/* State Switcher: Main Portal Card <-> 3D Interactive 7-Experience Universe */}
      <div className="mt-10 sm:mt-14">
        <AnimatePresence mode="wait">
          {!universeOpen ? (
            <MainGatheringPortalCard
              key="portal-card"
              onExplore={() => setUniverseOpen(true)}
            />
          ) : (
            <ExperienceUniverseOrbit
              key="orbit-universe"
              onBack={() => setUniverseOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}
