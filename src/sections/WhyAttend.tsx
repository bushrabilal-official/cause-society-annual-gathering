import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WHY_ATTEND_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, ScrollTrigger } from '../motion/gsapConfig';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import { SectionShell } from '../components/layout/SectionShell';
import { WhyAttendStage } from '../components/features/WhyAttendStage';

/**
 * Phase 3 — Section 2: Why Attend ("WHY YOU SHOULD BE THERE")
 * Interactive 6-heading scroll-synchronized editorial showcase paired with a
 * genuine CSS sticky arched visual stage on Tablet & Desktop (`overflow-x-clip`),
 * and inline animated image reveals on Mobile.
 */
export function WhyAttend() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const clickLockUntilRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  const items = WHY_ATTEND_CONTENT.items;
  const activeItem = items[activeIndex];

  useEffect(() => {
    ensureGsapRegistered();

    const triggers: ScrollTrigger[] = [];

    items.forEach((_, idx) => {
      const el = rowRefs.current[idx];
      if (!el) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 54%',
        end: 'bottom 46%',
        invalidateOnRefresh: true,
        onEnter: () => {
          if (performance.now() < clickLockUntilRef.current) return;
          setActiveIndex(idx);
        },
        onEnterBack: () => {
          if (performance.now() < clickLockUntilRef.current) return;
          setActiveIndex(idx);
        },
      });
      triggers.push(trigger);
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshId);
      triggers.forEach((t) => t.kill());
    };
  }, [items]);

  const handleHeadingClick = (idx: number) => {
    setActiveIndex(idx);
    clickLockUntilRef.current = performance.now() + 900;

    const target = rowRefs.current[idx];
    if (!target) return;

    const isDesktopOrTablet = window.innerWidth >= 768;
    const offset = isDesktopOrTablet ? -145 : -92;

    if (lenis) {
      lenis.scrollTo(target, {
        offset,
        duration: prefersReducedMotion ? 0 : 0.75,
      });
      return;
    }

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: isDesktopOrTablet ? 'center' : 'nearest',
    });
  };

  return (
    <SectionShell
      id="why-attend"
      tone="dark"
      className="py-20 sm:py-28 overflow-x-clip"
    >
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
        {/* Editorial Header */}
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
                {WHY_ATTEND_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {WHY_ATTEND_CONTENT.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#f7d97e]"
          >
            &ldquo;{WHY_ATTEND_CONTENT.subline}&rdquo;
          </motion.p>
        </div>

        {/* Two-Column Sticky Split Composition (Tablet & Desktop >= md; Stacked on Mobile) */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-14 items-start">
          {/* LEFT COLUMN: 6 Interactive Scroll & Click Synchronized Headings */}
          <div className="md:col-span-7 space-y-3">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={item.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleHeadingClick(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className={`group w-full rounded-2xl border px-4 py-6 sm:px-6 sm:py-8 lg:py-9 text-left transition-all duration-350 cursor-pointer ${
                      isActive
                        ? 'border-[#f7d97e]/55 bg-gradient-to-r from-[#1c0f38]/95 via-[#130c2b]/88 to-[#0e081f]/80 shadow-[0_18px_45px_-12px_rgba(4,2,12,0.85)]'
                        : 'border-[#e6b84c]/14 bg-[#0e091f]/45 hover:border-[#e6b84c]/35 hover:bg-[#130c2b]/60'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`font-serif-display text-2xl sm:text-3xl font-semibold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'text-[#f7d97e]'
                            : 'text-[#8e83a3]/65 group-hover:text-[#e6b84c]'
                        }`}
                      >
                        {item.number}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className={`font-serif-display text-xl sm:text-2xl font-semibold transition-colors duration-300 ${
                              isActive
                                ? 'text-[#f8f4ec]'
                                : 'text-[#dbd3e8] group-hover:text-[#f8f4ec]'
                            }`}
                          >
                            {item.title}
                          </h3>

                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-full border px-3 py-0.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                                isActive
                                  ? 'border-[#f7d97e]/70 bg-[#4a1564]/60 text-[#f7d97e]'
                                  : 'border-[#e6b84c]/22 text-[#8e83a3]'
                              }`}
                            >
                              {item.tag}
                            </span>
                            <ArrowUpRight
                              className={`h-4 w-4 transition-transform duration-300 ${
                                isActive
                                  ? 'text-[#f7d97e] translate-x-0.5 -translate-y-0.5'
                                  : 'text-[#8e83a3] group-hover:text-[#f7d97e]'
                              }`}
                            />
                          </div>
                        </div>

                        <p
                          className={`mt-2.5 text-sm sm:text-[15px] leading-[1.7] transition-colors duration-300 ${
                            isActive ? 'text-[#eae4f2]' : 'text-[#a59bb9]'
                          }`}
                        >
                          {item.description}
                        </p>

                        {/* Mobile Inline Expandable Image Reveal (< md screens) */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 1 }
                                  : { height: 0, opacity: 0, scale: 0.98 }
                              }
                              animate={{ height: 'auto', opacity: 1, scale: 1 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0, scale: 0.98 }
                              }
                              transition={{ duration: 0.4, ease: SILK_EASE }}
                              className="mt-4 overflow-hidden md:hidden"
                            >
                              <div className="overflow-hidden rounded-2xl border border-[#e6b84c]/45 bg-[#070412]">
                                <img
                                  src={item.imageSrc}
                                  alt={item.imageAlt}
                                  loading="lazy"
                                  className="h-48 w-full object-cover"
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Genuine Sticky Visual Stage (Visible Throughout Headings 01 -> 06) */}
          <div className="hidden md:block md:col-span-5 md:sticky md:top-24 lg:top-28">
            <WhyAttendStage
              activeItem={activeItem}
              activeIndex={activeIndex}
              totalItems={items.length}
              onSelectIndex={handleHeadingClick}
            />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
