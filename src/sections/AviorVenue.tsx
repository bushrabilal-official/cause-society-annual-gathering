import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { VENUE_EXPERIENCE } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { VenueLocationMap } from '../components/venue/VenueLocationMap';

interface AviorVenueProps {
  onRegisterClick: () => void;
}

/**
 * Phase 5 — AVIOR Marquee Cinematic Venue Experience ("AN EVENING IN A SETTING TO REMEMBER")
 * Streamlined to showcase a single AVIOR Marquee hero photograph alongside
 * verified venue details, registration action, and an interactive Google Map.
 */
export function AviorVenue({ onRegisterClick }: AviorVenueProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerImgRef = useRef<HTMLImageElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !bannerRef.current || !bannerImgRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerImgRef.current,
        { yPercent: -5 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="venue" tone="dark" className="py-20 sm:py-28 overflow-hidden">
      {/* Top Antique Gold Divider & Subtle Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#e6b84c]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="bg-paper-patina-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 space-y-14 sm:space-y-18">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#e6b84c]/22 pb-8">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mb-3 inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#e6b84c]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                {VENUE_EXPERIENCE.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {VENUE_EXPERIENCE.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#f7d97e]"
          >
            &ldquo;{VENUE_EXPERIENCE.subline}&rdquo;
          </motion.p>
        </div>

        {/* 1. Cinematic Venue Showcase Banner + Storytelling Overlay */}
        <motion.div
          ref={bannerRef}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 1.5rem)' }
          }
          whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: SILK_EASE }}
          className="relative overflow-hidden rounded-3xl border border-[#e6b84c]/45 bg-[#070412] shadow-[0_30px_80px_rgba(7,4,18,0.8)]"
        >
          <div className="relative h-[320px] sm:h-[440px] lg:h-[500px] overflow-hidden">
            <img
              ref={bannerImgRef}
              src={VENUE_EXPERIENCE.heroBannerImage.src}
              alt={VENUE_EXPERIENCE.heroBannerImage.alt}
              className="absolute -top-[8%] h-[116%] w-full object-cover object-center will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070412]/90 via-[#070412]/40 to-transparent" />

            {/* Top Right Venue Emblem Tag */}
            <div className="absolute top-5 right-5 sm:top-7 sm:right-7 inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/50 bg-[#070412]/80 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              <span>AVIOR Marquee • Islamabad</span>
            </div>

            {/* Bottom Left Storytelling Overlay */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 max-w-2xl">
              <h3 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#f8f4ec]">
                {VENUE_EXPERIENCE.storyTitle}
              </h3>
              <div className="mt-3 space-y-2.5 text-xs sm:text-[15px] leading-[1.7] text-[#eae4f2]">
                {VENUE_EXPERIENCE.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Location, Venue Information, Registration & Google Maps */}
        <VenueLocationMap onRegisterClick={onRegisterClick} />
      </div>
    </SectionShell>
  );
}
