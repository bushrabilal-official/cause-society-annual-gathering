import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  GraduationCap,
  Landmark,
  MapPin,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  ALUMNI_PAGE_CONTENT,
  EVENT_DATA,
} from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { CauseLogo } from '../ui/CauseLogo';
import { MagneticButton } from '../ui/MagneticButton';
import { MughalArchFrame } from '../ui/MughalArchFrame';

interface AlumniPageProps {
  onClose: () => void;
  onRegisterClick: () => void;
}

/**
 * Dedicated Alumni Welcome Page:
 * Styled in the Royal Indigo + Old Parchment + Antique Gold theme with Mughal arch motifs,
 * heartfelt homecoming message, PKR 3,500 Alumni Privilege Ticket, copyable payment accounts,
 * and direct Tally registration link (https://tally.so/r/2jalWj).
 */
export function AlumniPage({ onClose, onRegisterClick }: AlumniPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, lenis]);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Special Alumni Welcome Page"
      data-lenis-prevent
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="fixed inset-0 z-[96] overflow-y-auto overscroll-contain bg-[#070412] text-[#f8f4ec]"
    >
      {/* Top Sticky Return Bar */}
      <header className="sticky top-0 z-30 border-b border-[#e6b84c]/25 bg-[#070412]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#130c2b]/85 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#f7d97e] uppercase transition-colors hover:border-[#f7d97e] hover:bg-[#1e1240] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Gathering</span>
          </button>

          <div className="hidden sm:flex items-center gap-2.5">
            <CauseLogo variant="mark" className="h-6 w-6" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#dbd3e8] uppercase">
              CUST Alumni Edition • {EVENT_DATA.editionLabel}
            </span>
          </div>

          <MagneticButton
            variant="royal-plum"
            size="md"
            onClick={onRegisterClick}
          >
            {ALUMNI_PAGE_CONTENT.ctaLabel}
          </MagneticButton>
        </div>
      </header>

      {/* Hero Homecoming Banner */}
      <section className="relative overflow-hidden border-b border-[#e6b84c]/25 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={EVENT_DATA.media.heroMarqueeReal}
            alt="AVIOR Marquee welcoming CUST Alumni"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070412]/90 via-[#0b071a]/82 to-[#070412]" />
        </div>
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto max-w-[900px] opacity-30">
          <MughalArchFrame className="mx-auto w-[92%]" animateDraw={false} />
        </div>

        <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#e6b84c]/55 bg-[#130c2b]/85 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase backdrop-blur-sm"
          >
            <GraduationCap className="h-4 w-4" />
            <span>{ALUMNI_PAGE_CONTENT.badgeLabel}</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="font-serif-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.03] tracking-tight text-[#f8f4ec]"
          >
            {ALUMNI_PAGE_CONTENT.headlineTop}
            <span className="block text-[#f7d97e]">
              {ALUMNI_PAGE_CONTENT.headlineBottom}
            </span>
          </motion.h1>

          <p className="font-script-accent text-gold-gradient mt-3 text-[clamp(2.2rem,4vw,3.3rem)]">
            {ALUMNI_PAGE_CONTENT.scriptLine}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-lg leading-[1.75] text-[#dbd3e8]">
            {ALUMNI_PAGE_CONTENT.heroQuote}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-[#f8f4ec]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/40 bg-[#130c2b]/80 px-4 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#f7d97e]" />
              {EVENT_DATA.schedule.dateDisplay}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/40 bg-[#130c2b]/80 px-4 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#f7d97e]" />
              {EVENT_DATA.schedule.timeDisplay} Onwards
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/40 bg-[#130c2b]/80 px-4 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#f7d97e]" />
              {EVENT_DATA.venue.name}, {EVENT_DATA.venue.city}
            </span>
          </div>
        </div>
      </section>

      {/* Old Parchment Heartfelt Tribute + Highlights */}
      <section className="bg-parchment relative py-14 sm:py-20 text-[#1c140d]">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: SILK_EASE }}
              className="bg-parchment-card rounded-3xl border border-[#9a742b]/60 p-7 sm:p-10 lg:col-span-7"
            >
              <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#7a5422] uppercase">
                From Your Department &amp; CAUSE Society
              </span>
              <h2 className="font-serif-display mt-2 text-2xl sm:text-4xl font-semibold text-[#1c140d]">
                {ALUMNI_PAGE_CONTENT.messageTitle}
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-base leading-[1.78] text-[#3a2c1e]">
                {ALUMNI_PAGE_CONTENT.messageParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <p className="font-script-accent mt-6 text-3xl text-[#5a1752]">
                With warmth, CAUSE Society • CUST
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {ALUMNI_PAGE_CONTENT.highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-parchment-card rounded-2xl border border-[#9a742b]/45 p-5"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#8a6421] shrink-0" />
                    <h3 className="font-serif-display text-lg font-semibold text-[#1c140d]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4a3824]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Pass (PKR 3,500) + Payment Methods + Register Button */}
      <section className="relative py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="rounded-3xl border border-[#e6b84c]/55 bg-gradient-to-br from-[#190e35] via-[#120928] to-[#0a0518] p-7 sm:p-10 shadow-[0_30px_80px_rgba(4,2,12,0.85)]">
            <div className="flex flex-col gap-6 border-b border-[#e6b84c]/25 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#070412]/70 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase">
                  Alumni Ticket • {EVENT_DATA.editionLabel}
                </span>
                <h2 className="font-serif-display mt-3 text-3xl sm:text-4xl font-semibold text-[#f8f4ec]">
                  Alumni Privilege Pass
                </h2>
                <p className="mt-1.5 text-sm text-[#c7bfd4]">
                  {ALUMNI_PAGE_CONTENT.closingNote}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-[#e6b84c]/55 bg-[#070412]/80 px-6 py-4 text-left sm:text-right">
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#e6b84c] uppercase">
                  Alumni Ticket Price
                </span>
                <span className="font-serif-display mt-1 block text-3xl sm:text-4xl font-semibold text-[#f7d97e]">
                  PKR {ALUMNI_PAGE_CONTENT.ticketPrice.toLocaleString('en-US')}
                </span>
              </div>
            </div>

            {/* Official Payment Methods from Tally */}
            <div className="mt-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#f7d97e] uppercase">
                <Landmark className="h-4 w-4" />
                <span>Official Payment Methods</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {EVENT_DATA.payment.methods.map((method) => {
                  const isCopied = copiedId === method.id;
                  return (
                    <div
                      key={method.id}
                      className="rounded-2xl border border-[#e6b84c]/30 bg-[#070412]/65 p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-[#f7d97e] uppercase">
                          {method.provider}
                        </p>
                        <p className="mt-1.5 text-xs text-[#c7bfd4]">
                          Account Title:{' '}
                          <span className="font-medium text-[#f8f4ec]">
                            {method.accountTitle}
                          </span>
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#f8f4ec] tracking-wide">
                          {method.accountNumber}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(method.id, method.accountNumber)}
                        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#e6b84c]/40 bg-[#130c2b] px-3 py-1 text-[10.5px] font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy Account No.</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#e6b84c]/25 bg-[#070412]/55 p-3.5 text-xs text-[#dbd3e8]">
                <Upload className="mt-0.5 h-4 w-4 shrink-0 text-[#f7d97e]" />
                <span>{EVENT_DATA.payment.screenshotRequirement}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6b84c]/20 pt-6">
              <p className="text-xs text-[#c7bfd4]">
                Need help? Contact{' '}
                <strong className="text-[#f8f4ec]">{EVENT_DATA.contact.name}</strong> (
                <a
                  href={EVENT_DATA.contact.phoneHref}
                  className="text-[#f7d97e] underline underline-offset-2"
                >
                  {EVENT_DATA.contact.phoneDisplay}
                </a>
                ) •{' '}
                <a
                  href={EVENT_DATA.contact.emailHref}
                  className="text-[#f7d97e] underline underline-offset-2"
                >
                  {EVENT_DATA.contact.email}
                </a>
              </p>

              <MagneticButton
                variant="ivory"
                size="lg"
                onClick={onRegisterClick}
              >
                {ALUMNI_PAGE_CONTENT.ctaLabel}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

