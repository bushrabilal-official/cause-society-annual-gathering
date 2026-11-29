import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HIGHLIGHTS_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { HighlightPanel } from '../components/highlights/HighlightPanel';

/**
 * Phase 3 + Additional Experiences — Event Highlights ("WHAT'S WAITING FOR YOU")
 * Showcases major attractions & general activity categories on Old Parchment.
 */
export function EventHighlights() {
  const highlightsGridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const spotlightItems = HIGHLIGHTS_CONTENT.items.slice(0, 2);
  const archPillars = HIGHLIGHTS_CONTENT.items.slice(2, 5);

  useEffect(() => {
    if (prefersReducedMotion || !highlightsGridRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from('.highlight-stagger-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: highlightsGridRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, highlightsGridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="highlights" tone="ivory" className="py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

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

      <div ref={highlightsGridRef} className="mt-10 sm:mt-12 space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {spotlightItems.map((item, idx) => (
            <HighlightPanel
              key={item.id}
              item={item}
              variant="spotlight"
              colSpanClass={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {archPillars.map((item, idx) => (
            <HighlightPanel
              key={item.id}
              item={item}
              variant="arch"
              colSpanClass={idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
