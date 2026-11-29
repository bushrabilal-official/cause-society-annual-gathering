import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WHY_ATTEND_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { WhyAttendStage } from '../components/features/WhyAttendStage';

/**
 * Phase 3 — Section 2: Why Attend ("WHY YOU SHOULD BE THERE")
 * Dark Royal Indigo alternating surface with a 6-row numbered editorial showcase
 * paired with WhyAttendStage (sticky 3D-tilt arched visual frame on desktop).
 */
export function WhyAttend() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const items = WHY_ATTEND_CONTENT.items;
  const activeItem = items[activeIndex];

  return (
    <SectionShell id="why-attend" tone="dark" className="py-20 sm:py-28 overflow-hidden">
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

        {/* Interactive Split Composition */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-7 divide-y divide-[#e6b84c]/18 border-b border-[#e6b84c]/18">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="group w-full py-6 sm:py-7 text-left transition-colors duration-300 cursor-pointer"
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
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

                          <div className="flex items-center gap-2.5">
                            <span
                              className={`rounded-full border px-3 py-0.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                                isActive
                                  ? 'border-[#f7d97e]/60 bg-[#4a1564]/45 text-[#f7d97e]'
                                  : 'border-[#e6b84c]/20 text-[#8e83a3]'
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
                            isActive ? 'text-[#e3dcef]' : 'text-[#a59bb9]'
                          }`}
                        >
                          {item.description}
                        </p>

                        {isActive && (
                          <div className="mt-4 overflow-hidden rounded-2xl border border-[#e6b84c]/35 lg:hidden">
                            <img
                              src={item.imageSrc}
                              alt={item.imageAlt}
                              loading="lazy"
                              className="h-44 w-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <WhyAttendStage
              activeItem={activeItem}
              activeIndex={activeIndex}
              totalItems={items.length}
            />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
