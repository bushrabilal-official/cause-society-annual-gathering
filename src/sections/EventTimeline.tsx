import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock3 } from 'lucide-react';
import { TIMELINE_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';

/**
 * Phase 8 — Event Timeline ("THE EVENING AWAITS")
 * Interactive numbered milestone track on Dark Royal Indigo (`#0b071a`)
 * with GSAP animated progress rail and mobile vertical timeline spine.
 */
export function EventTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const milestones = TIMELINE_CONTENT.milestones;

  useEffect(() => {
    if (prefersReducedMotion || !trackRef.current || !lineFillRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFillRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'power2.out',
          duration: 1.0,
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      /* Right-side 3D perspective & deep-shadow staggered arrival on scroll */
      gsap.fromTo(
        '.timeline-milestone-card',
        {
          opacity: 0,
          x: 150,
          y: 18,
          z: -110,
          rotateY: -28,
          rotateZ: 3,
          scale: 0.9,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          z: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="timeline" tone="dark" className="py-20 sm:py-28 overflow-hidden">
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

      <div className="relative z-10">
        {/* Header */}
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
                {TIMELINE_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {TIMELINE_CONTENT.headline}
            </motion.h2>
          </div>

          <div className="max-w-md">
            <p className="font-serif-display italic text-xl text-[#f7d97e]">
              &ldquo;{TIMELINE_CONTENT.subline}&rdquo;
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#c7bfd4]">
              {TIMELINE_CONTENT.note}
            </p>
          </div>
        </div>

        {/* Interactive Milestone Track */}
        <div ref={trackRef} className="relative mt-12 sm:mt-16">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[#e6b84c]/20"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#e6b84c] via-[#f7d97e] to-[#c8973a]"
            />
          </div>

          {/* Mobile Vertical Connecting Spine */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-4 bottom-4 left-[19px] w-[1px] bg-gradient-to-b from-[#e6b84c]/60 via-[#e6b84c]/30 to-transparent"
          />

          <div
            className="grid grid-cols-1 gap-6 lg:grid-cols-6 lg:gap-4"
            style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
          >
            {milestones.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isConfirmed = item.status === 'confirmed';

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="timeline-milestone-card group relative flex lg:flex-col items-start gap-4 lg:gap-5 text-left cursor-pointer will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Milestone Node */}
                  <div className="relative z-10 flex h-10 w-10 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 bg-[#070412] border-[#e6b84c]/55 group-hover:border-[#f7d97e] shadow-[0_12px_30px_rgba(230,184,76,0.22)]">
                    <span
                      className={`font-serif-display text-sm lg:text-base font-semibold transition-colors ${
                        isActive ? 'text-[#f7d97e]' : 'text-[#eae4f2]'
                      }`}
                    >
                      {item.step}
                    </span>
                    {isActive && !prefersReducedMotion && (
                      <span className="absolute -inset-1 rounded-full border border-[#f7d97e]/45 animate-pulse" />
                    )}
                  </div>

                  {/* Milestone Content Card with 3D Depth & Shadow */}
                  <div
                    className={`flex-1 w-full rounded-2xl border p-4 sm:p-5 transition-all duration-300 group-hover:-translate-y-1.5 ${
                      isActive
                        ? 'border-[#f7d97e]/65 bg-[#130c2b]/95 shadow-[0_28px_65px_-10px_rgba(3,1,12,0.95),0_10px_28px_-8px_rgba(230,184,76,0.22)]'
                        : 'border-[#e6b84c]/25 bg-[#130c2b]/60 shadow-[0_22px_50px_-12px_rgba(3,1,12,0.88)] hover:border-[#e6b84c]/55 hover:shadow-[0_28px_65px_-10px_rgba(3,1,12,0.95)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif-display text-sm font-semibold text-[#f7d97e]">
                        {item.timeLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.14em] uppercase ${
                          isConfirmed ? 'text-[#f7d97e]' : 'text-[#c7bfd4]/80'
                        }`}
                      >
                        {isConfirmed ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock3 className="h-3 w-3" />
                        )}
                        {isConfirmed ? 'Confirmed' : 'Planned'}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-2 text-lg sm:text-xl font-semibold text-[#f8f4ec]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#dbd3e8]">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

