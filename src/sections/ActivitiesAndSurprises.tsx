import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Lock, LockOpen, Sparkles } from 'lucide-react';
import { ACTIVITIES_CONTENT, SURPRISES_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';

/**
 * Additional Phase — Activities, Games, Entertainment & Mystery Surprises
 * Set on Old Parchment (`.bg-parchment`), pairing an interactive 7-category
 * activity explorer ("MORE THAN JUST A GATHERING") with 3 wax-sealed mystery
 * teaser panels ("NOT EVERYTHING IS MEANT TO BE REVEALED...").
 */
export function ActivitiesAndSurprises() {
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [openedSurprises, setOpenedSurprises] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const categories = ACTIVITIES_CONTENT.categories;
  const activeCategory = categories[activeCatIndex];

  const toggleSurprise = (id: string) => {
    setOpenedSurprises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SectionShell
      id="activities"
      tone="ivory"
      className="py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      <div className="space-y-20 sm:space-y-24">
        {/* ====================================================================
            1. ACTIVITIES, GAMES & ENTERTAINMENT ("MORE THAN JUST A GATHERING")
            ==================================================================== */}
        <div>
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
                  {ACTIVITIES_CONTENT.eyebrow}
                </span>
              </motion.div>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#1c140d]"
              >
                {ACTIVITIES_CONTENT.headline}
              </motion.h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#4a3824]">
              {ACTIVITIES_CONTENT.subline}
            </p>
          </div>

          {/* Interactive Activity Explorer */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Interactive List (7 Broad Categories) */}
            <div className="lg:col-span-6 divide-y divide-[#4a3219]/15 border-b border-[#4a3219]/15">
              {categories.map((cat, idx) => {
                const isActive = idx === activeCatIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveCatIndex(idx)}
                    onFocus={() => setActiveCatIndex(idx)}
                    onClick={() => setActiveCatIndex(idx)}
                    className="group flex w-full items-center justify-between gap-4 py-4 sm:py-4.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif-display text-lg sm:text-xl font-semibold tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#5a1752]'
                            : 'text-[#8a6421]/75 group-hover:text-[#1c140d]'
                        }`}
                      >
                        {cat.number}
                      </span>
                      <span
                        className={`font-serif-display text-xl sm:text-2xl font-semibold transition-transform duration-300 ${
                          isActive
                            ? 'text-[#1c140d] translate-x-1.5'
                            : 'text-[#3a2c1e] group-hover:text-[#1c140d] group-hover:translate-x-1'
                        }`}
                      >
                        {cat.title}
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-0.5 text-[9.5px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'border-[#171226] bg-[#171226] text-[#f7d97e]'
                          : 'border-[#9a742b]/35 text-[#7a5422]'
                      }`}
                    >
                      {cat.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Editorial Activity Spotlight Board */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="bg-parchment-card relative overflow-hidden rounded-3xl border border-[#9a742b]/50 p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#9a742b]/22"
                />

                <div className="relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#9a742b]/45 bg-[#faf2e3]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#7a5422] uppercase">
                          {activeCategory.tag}
                        </span>
                        <span className="font-serif-display text-4xl font-semibold text-[#8a6421]/35">
                          {activeCategory.number}
                        </span>
                      </div>

                      <h3 className="font-serif-display mt-5 text-3xl sm:text-4xl font-semibold text-[#1c140d]">
                        {activeCategory.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-[1.75] text-[#3a2c1e]">
                        {activeCategory.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-7 border-t border-[#4a3219]/15 pt-5">
                    <p className="text-[11px] leading-relaxed text-[#5e4830]">
                      {ACTIVITIES_CONTENT.disclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            2. SURPRISES & MYSTERY TEASERS ("NOT EVERYTHING IS MEANT TO BE REVEALED...")
            ==================================================================== */}
        <div>
          <div className="text-center max-w-2xl mx-auto">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="text-[11px] font-semibold tracking-[0.26em] text-[#8a6421] uppercase"
            >
              {SURPRISES_CONTENT.eyebrow}
            </motion.p>

            <motion.h3
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
              className="font-serif-display mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-[#1c140d]"
            >
              {SURPRISES_CONTENT.headline}
            </motion.h3>

            <p className="mt-3 text-sm sm:text-base text-[#4a3824]">
              {SURPRISES_CONTENT.subline}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SURPRISES_CONTENT.teasers.map((teaser, idx) => {
              const isOpen = Boolean(openedSurprises[teaser.id]);
              return (
                <motion.button
                  key={teaser.id}
                  type="button"
                  onClick={() => toggleSurprise(teaser.id)}
                  aria-expanded={isOpen}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.1,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#e6b84c]/50 bg-gradient-to-br from-[#0b071a] via-[#170c30] to-[#2c0e3f] p-7 text-left text-[#f8f4ec] shadow-[0_24px_56px_-12px_rgba(23,18,38,0.45)] cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
                  />

                  <div className="relative z-10 flex flex-col justify-between min-h-[190px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.24em] text-[#e6b84c] uppercase">
                        Mystery 0{idx + 1}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412]/70 text-[#f7d97e] transition-transform duration-300 group-hover:scale-110">
                        {isOpen ? (
                          <LockOpen className="h-4 w-4" />
                        ) : (
                          <Lock className="h-4 w-4" />
                        )}
                      </span>
                    </div>

                    <div className="my-4">
                      <h4 className="font-serif-display text-2xl sm:text-[26px] font-semibold text-[#f8f4ec]">
                        {teaser.label}
                      </h4>

                      <AnimatePresence mode="wait">
                        {isOpen ? (
                          <motion.p
                            key="revealed"
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, y: 6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#f7d97e]"
                          >
                            {teaser.revealedTeaser}
                          </motion.p>
                        ) : (
                          <motion.p
                            key="sealed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#c7bfd4]"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-[#e6b84c]" />
                            <span>{teaser.sealedPrompt}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#8e83a3] uppercase">
                      {isOpen ? 'Tap to seal again' : 'Unveiled Live'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

