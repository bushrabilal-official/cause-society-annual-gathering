import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FINAL_CTA_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import { MagneticButton } from '../components/ui/MagneticButton';
import { MughalArchFrame } from '../components/ui/MughalArchFrame';
import { CauseLogo } from '../components/ui/CauseLogo';

interface FinalCTAProps {
  onRegisterClick: () => void;
}

/**
 * Phase 8 — Final Registration CTA ("DON'T JUST HEAR ABOUT IT. BE THERE.")
 * Monumental dark royal-indigo closing campaign section with GSAP background
 * parallax, Mughal arch filigree crown, and direct Register Now + Explore Memories actions.
 */
export function FinalCTA({ onRegisterClick }: FinalCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !bgRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#070412] py-28 sm:py-36 text-[#f8f4ec]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#e6b84c]/55 to-transparent"
      />

      {/* Parallax Atmospheric Twilight Backdrop */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -top-[8%] -bottom-[8%] inset-x-0 will-change-transform"
      >
        <img
          src={FINAL_CTA_CONTENT.backdropImageSrc}
          alt={FINAL_CTA_CONTENT.backdropImageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-50"
        />
      </div>

      {/* Multi-stop Scrims & Radial Twilight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070412]/90 via-[#0b071a]/72 to-[#05030d]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(91, 24, 120, 0.35) 0%, transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0"
      />

      {/* Mughal Arch Crown */}
      <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto max-w-[980px] opacity-35">
        <MughalArchFrame className="mx-auto w-[92%]" animateDraw={false} />
      </div>

      {/* Centered Editorial Closing Composition */}
      <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-8 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#e6b84c]/50 bg-[#0b071a]/80 p-2.5 shadow-[0_0_32px_rgba(230,184,76,0.22)]"
        >
          <CauseLogo variant="mark" className="h-full w-full" />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#f7d97e] uppercase"
        >
          {FINAL_CTA_CONTENT.eyebrow}
        </motion.p>

        <div className="mt-4 overflow-hidden">
          <motion.h2
            initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="font-serif-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.015em] text-[#f8f4ec]"
          >
            {FINAL_CTA_CONTENT.headline}
          </motion.h2>
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE }}
          className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-[1.7] text-[#dbd3e8]"
        >
          {FINAL_CTA_CONTENT.subline}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton variant="ivory" size="lg" onClick={onRegisterClick}>
            {FINAL_CTA_CONTENT.primaryButtonLabel}
          </MagneticButton>

          <MagneticButton
            variant="gold-outline"
            size="lg"
            showArrow={false}
            onClick={() => scrollToTarget('#memories')}
          >
            {FINAL_CTA_CONTENT.secondaryButtonLabel}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

