import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INTRO_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { MughalArchShowcase } from '../components/storytelling/MughalArchShowcase';

/**
 * Phase 3 — Section 1: Event Introduction ("BEYOND CLASSROOMS. BEYOND CODE.")
 * Connects smoothly from the Hero via a delicate gold eyebrow divider,
 * pairing MughalArchShowcase (cusped arch cutout + tilted archival card) with
 * staggered editorial storytelling copy.
 */
export function EventIntroduction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const tiltedCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      !archFrameRef.current ||
      !tiltedCardRef.current
    ) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        archFrameRef.current,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        tiltedCardRef.current,
        { y: 44, rotate: -5 },
        {
          y: -24,
          rotate: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="about" tone="ivory" className="py-20 sm:py-28 overflow-hidden">
      <div ref={sectionRef} className="relative">
        {/* Continuous Editorial Rule from Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="mb-12 sm:mb-16 flex items-center gap-4"
        >
          <span className="h-[1px] w-10 bg-[#8a6421]" />
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#7a5422] uppercase">
            {INTRO_CONTENT.eyebrow}
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#8a6421]/45 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <MughalArchShowcase
              primarySrc={INTRO_CONTENT.primaryImage.src}
              primaryAlt={INTRO_CONTENT.primaryImage.alt}
              secondarySrc={INTRO_CONTENT.secondaryImage.src}
              secondaryAlt={INTRO_CONTENT.secondaryImage.alt}
              secondaryCaption={INTRO_CONTENT.secondaryImage.caption}
              archFrameRef={archFrameRef}
              tiltedCardRef={tiltedCardRef}
            />
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden">
              <motion.h2
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="font-serif-display text-[clamp(2.1rem,3.9vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.015em] text-[#1c140d]"
              >
                {INTRO_CONTENT.headlineTop}
                <span className="block text-[#5a1752]">{INTRO_CONTENT.headlineBottom}</span>
              </motion.h2>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE }}
              className="font-script-accent mt-3 text-[clamp(1.95rem,3vw,2.7rem)] text-[#7a4b1b]"
            >
              {INTRO_CONTENT.scriptLine}
            </motion.p>

            <div className="mt-6 space-y-4">
              {INTRO_CONTENT.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.2 + idx * 0.12,
                    ease: EDITORIAL_EASE,
                  }}
                  className="text-[15px] sm:text-[16.5px] leading-[1.78] text-[#3a2c1e]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.38, ease: EDITORIAL_EASE }}
              className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#4a3219]/20 pt-6"
            >
              {INTRO_CONTENT.signatureStats.map((stat) => (
                <div key={stat.label}>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#7a5422] uppercase">
                    {stat.label}
                  </span>
                  <span className="font-serif-display mt-1 block text-lg sm:text-xl font-semibold text-[#1c140d]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
