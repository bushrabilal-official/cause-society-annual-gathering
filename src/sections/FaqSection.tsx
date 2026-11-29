import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { EVENT_DATA, FAQ_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { MagneticButton } from '../components/ui/MagneticButton';

interface FaqSectionProps {
  onRegisterClick: () => void;
}

/**
 * Phase 8 — Frequently Asked Questions ("GOOD TO KNOW")
 * Two-column editorial split on Old Parchment (`.bg-parchment`)
 * pairing a sticky context panel with an accessible animated accordion.
 */
export function FaqSection({ onRegisterClick }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionShell id="faq" tone="ivory" className="py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
        {/* LEFT COLUMN (4 cols): Sticky Header & Verified Quick Summary */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mb-3 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#8a6421]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#7a5422] uppercase">
              {FAQ_CONTENT.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="font-serif-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.06] text-[#1c140d]"
          >
            {FAQ_CONTENT.headline}
          </motion.h2>

          <p className="mt-3 text-sm leading-[1.7] text-[#4a3824]">
            {FAQ_CONTENT.subline}
          </p>

          <div className="bg-parchment-card mt-7 rounded-2xl border border-[#9a742b]/40 p-5">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#7a5422] uppercase">
              Confirmed Snapshot
            </p>
            <p className="font-serif-display mt-1.5 text-lg font-semibold text-[#1c140d]">
              {EVENT_DATA.schedule.dateDisplay}
            </p>
            <p className="text-xs text-[#4a3824]">
              {EVENT_DATA.schedule.timeDisplay} • {EVENT_DATA.venue.name},{' '}
              {EVENT_DATA.venue.city}
            </p>

            <div className="mt-4">
              <MagneticButton
                variant="royal-plum"
                size="md"
                onClick={onRegisterClick}
              >
                {EVENT_DATA.registration.primaryCtaLabel}
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (8 cols): Accessible Animated Accordion */}
        <div className="lg:col-span-8 space-y-3.5">
          {FAQ_CONTENT.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className={`rounded-2xl border transition-all duration-300 ${isOpen
                    ? 'bg-parchment-card border-[#9a742b]/55 shadow-[0_18px_42px_-12px_rgba(23,18,38,0.18)]'
                    : 'border-[#4a3219]/15 bg-[#faf2e3]/60 hover:border-[#9a742b]/40'
                  }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-serif-display text-sm font-semibold text-[#8a6421] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif-display text-lg sm:text-xl font-semibold text-[#1c140d]">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-250 ${isOpen
                          ? 'border-[#171226] bg-[#171226] text-[#f7d97e]'
                          : 'border-[#9a742b]/40 bg-[#faf2e3] text-[#7a5422]'
                        }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#4a3219]/12 px-5 pt-3.5 pb-5 sm:px-6 sm:pl-14">
                        <p className="text-sm sm:text-[15px] leading-[1.72] text-[#3a2c1e]">
                          {item.answer}
                        </p>
                        {(item.registrationUrl || item.contactPhone || item.contactEmail) && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.registrationUrl && (
                              <a
                                href={item.registrationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-[#5a1752] bg-[#5a1752] px-4 py-1.5 text-xs font-semibold text-[#f8f4ec] transition-colors hover:bg-[#171226] hover:text-[#f7d97e]"
                              >
                                Open Registration Form (tally.so)
                              </a>
                            )}
                            {item.contactHref && item.contactPhone && (
                              <a
                                href={item.contactHref}
                                className="inline-flex items-center gap-2 rounded-full border border-[#9a742b]/45 bg-[#faf2e3] px-3.5 py-1.5 text-xs font-semibold text-[#5a1752] transition-colors hover:bg-[#171226] hover:text-[#f7d97e]"
                              >
                                Call {EVENT_DATA.contact.name}: {item.contactPhone}
                              </a>
                            )}
                            {item.contactEmailHref && item.contactEmail && (
                              <a
                                href={item.contactEmailHref}
                                className="inline-flex items-center gap-2 rounded-full border border-[#9a742b]/45 bg-[#faf2e3] px-3.5 py-1.5 text-xs font-semibold text-[#5a1752] transition-colors hover:bg-[#171226] hover:text-[#f7d97e]"
                              >
                                {item.contactEmail}
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
