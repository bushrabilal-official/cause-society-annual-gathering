import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Info,
  Landmark,
  MapPin,
  Tag,
  Ticket,
  Upload,
} from 'lucide-react';
import {
  EVENT_DATA,
  REGISTRATION_EXPERIENCE,
} from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { MagneticButton } from '../components/ui/MagneticButton';
import { EventTicket } from '../components/registration/EventTicket';

interface DiscountRegistrationProps {
  onRegisterClick: () => void;
}

/**
 * Phase 4 — Discount & Registration Experience ("YOUR PLACE IS WAITING")
 * Placed cleanly after FAQ at the end of the page flow so the Navbar scrolls
 * sequentially from Home -> About -> Highlights -> Venue -> Memories -> Videos -> Register.
 * Styled on Dark Royal Indigo (`#0b071a`) contrasting against Old Parchment FAQ above.
 */
export function DiscountRegistration({
  onRegisterClick,
}: DiscountRegistrationProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { pricing, instructions, instructionsTitle } = REGISTRATION_EXPERIENCE;

  const handleCopyAccount = (id: string, accountNumber: string) => {
    navigator.clipboard?.writeText(accountNumber);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const hasLivePrice =
    pricing.isPricingPublished &&
    pricing.originalPrice !== null &&
    pricing.discountedPrice !== null;

  return (
    <SectionShell id="register" tone="dark" className="py-20 sm:py-28 overflow-hidden">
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
                {REGISTRATION_EXPERIENCE.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {REGISTRATION_EXPERIENCE.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#f7d97e]"
          >
            &ldquo;{REGISTRATION_EXPERIENCE.subline}&rdquo;
          </motion.p>
        </div>

        {/* Main 12-Column Ticketing & Registration Split */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* LEFT COLUMN (7 cols): Event Ticket + Discount Ledger */}
          <div className="lg:col-span-7 space-y-6">
            <EventTicket pricing={pricing} />

            {/* Discount & Deadline Ledger */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
              className="rounded-2xl border border-[#e6b84c]/35 bg-[#130c2b]/80 p-5 sm:p-6 backdrop-blur-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6b84c]/20 pb-3.5">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#f7d97e]" />
                  <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#f8f4ec]">
                    {pricing.discountHeadline}
                  </h3>
                </div>
                <span className="rounded-full border border-[#e6b84c]/45 bg-[#070412]/70 px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
                  {hasLivePrice ? 'Official Rates Live' : 'Registration Open'}
                </span>
              </div>

              {/* 4 Confirmed Pass Categories */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pricing.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-xl border border-[#e6b84c]/25 bg-[#070412]/65 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#e6b84c] uppercase">
                        {tier.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#c7bfd4]">
                        {tier.note}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif-display block text-lg sm:text-xl font-semibold text-[#f7d97e]">
                        {pricing.currency} {tier.price.toLocaleString('en-US')}
                      </span>
                      <span className="inline-block rounded-full border border-[#e6b84c]/30 bg-[#130c2b] px-2 py-0.5 text-[9px] font-medium tracking-[0.1em] text-[#eae4f2] uppercase">
                        {tier.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#e6b84c]/20 bg-[#070412]/55 p-3.5">
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                    Who Can Attend
                  </span>
                  <p className="mt-1 text-xs sm:text-sm font-medium leading-relaxed text-[#dbd3e8]">
                    {pricing.eligibility}
                  </p>
                </div>

                <div className="rounded-xl border border-[#e6b84c]/20 bg-[#070412]/55 p-3.5">
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                    Entry Policy
                  </span>
                  <p className="mt-1 text-xs sm:text-sm font-medium leading-relaxed text-[#dbd3e8]">
                    {pricing.entryPolicy}
                  </p>
                </div>
              </div>

              {/* Official Payment Methods from Tally */}
              <div className="mt-5 border-t border-[#e6b84c]/20 pt-5">
                <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase">
                  <Landmark className="h-3.5 w-3.5" />
                  <span>Official Payment Methods</span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {EVENT_DATA.payment.methods.map((method) => {
                    const isCopied = copiedId === method.id;
                    return (
                      <div
                        key={method.id}
                        className="rounded-xl border border-[#e6b84c]/25 bg-[#070412]/70 p-3 flex flex-col justify-between gap-2.5"
                      >
                        <div>
                          <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#f7d97e] uppercase">
                            {method.provider}
                          </span>
                          <span className="mt-1 block text-[11px] text-[#c7bfd4]">
                            {method.accountTitle}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs font-semibold text-[#f8f4ec]">
                            {method.accountNumber}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyAccount(method.id, method.accountNumber)
                          }
                          className="inline-flex w-fit items-center gap-1 rounded-full border border-[#e6b84c]/35 bg-[#130c2b] px-2.5 py-0.5 text-[10px] font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-2.5 w-2.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-2.5 w-2.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-[#dbd3e8]">
                  <Upload className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e6b84c]" />
                  <span>{EVENT_DATA.payment.screenshotRequirement}</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (5 cols): Tactile Old Parchment Registration Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="bg-parchment-card overflow-hidden rounded-3xl border border-[#9a742b]/65 text-[#1c140d]">
              <div className="bg-gradient-to-r from-[#1c0c34] via-[#2c0f44] to-[#170929] px-6 py-5 text-[#f8f4ec] border-b border-[#e6b84c]/40">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase">
                    <Ticket className="h-3.5 w-3.5" />
                    Official Registration
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.14em] text-[#c7bfd4] uppercase">
                    Tally Form
                  </span>
                </div>
                <h3 className="font-serif-display mt-2 text-2xl font-semibold text-[#f8f4ec]">
                  {EVENT_DATA.eventTitle}
                </h3>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <div className="space-y-3 border-b border-[#4a3219]/15 pb-5 text-sm text-[#2b1f13]">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6421]" />
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#7a5422] uppercase">
                        Confirmed Date
                      </span>
                      <span className="font-medium text-[#1c140d]">
                        {EVENT_DATA.schedule.dateDisplay}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6421]" />
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#7a5422] uppercase">
                        Confirmed Time
                      </span>
                      <span className="font-medium text-[#1c140d]">
                        {EVENT_DATA.schedule.timeDisplay}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6421]" />
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#7a5422] uppercase">
                        Confirmed Venue
                      </span>
                      <span className="font-medium text-[#1c140d]">
                        {EVENT_DATA.venue.name} ({EVENT_DATA.venue.address})
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#7a5422] uppercase">
                    {instructionsTitle}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {instructions.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#3a2c1e]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#171226] text-[#f7d97e]">
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <MagneticButton
                    variant="royal-plum"
                    size="lg"
                    fullWidth
                    onClick={onRegisterClick}
                  >
                    {EVENT_DATA.registration.primaryCtaLabel}
                  </MagneticButton>

                  <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-[#5e4830]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6421]" />
                    <span>
                      {EVENT_DATA.registration.isFormLive &&
                        EVENT_DATA.registration.googleFormUrl
                        ? REGISTRATION_EXPERIENCE.ctaNoteLive
                        : REGISTRATION_EXPERIENCE.ctaNotePending}
                    </span>
                  </p>

                  <p className="mt-3 border-t border-[#4a3219]/15 pt-3 text-xs text-[#3a2c1e]">
                    For queries, contact{' '}
                    <strong className="font-semibold text-[#1c140d]">
                      {EVENT_DATA.contact.name}
                    </strong>
                    :{' '}
                    <a
                      href={EVENT_DATA.contact.phoneHref}
                      className="font-semibold text-[#5a1752] underline underline-offset-2 hover:text-[#8a6421]"
                    >
                      {EVENT_DATA.contact.phoneDisplay}
                    </a>{' '}
                    or email{' '}
                    <a
                      href={EVENT_DATA.contact.emailHref}
                      className="font-semibold text-[#5a1752] underline underline-offset-2 hover:text-[#8a6421]"
                    >
                      {EVENT_DATA.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
