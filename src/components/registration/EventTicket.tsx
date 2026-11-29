import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import {
  EVENT_DATA,
  type RegistrationPricingConfig,
} from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { CauseLogo } from '../ui/CauseLogo';

interface EventTicketProps {
  pricing: RegistrationPricingConfig;
}

/**
 * Animates from 0 up to the confirmed numeric price once visible in viewport.
 */
function AnimatedPriceValue({
  target,
  currency,
}: {
  target: number;
  currency: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {currency} {displayValue.toLocaleString('en-US')}
    </span>
  );
}

/**
 * Luxury Two-Part Royal Event Ticket:
 * - Deep midnight-indigo & burnished-gold foil aesthetic contrasting vividly
 *   against the Old Parchment section canvas
 * - Die-cut semicircular notches & perforated tear-off stub (horizontal on desktop, vertical on mobile)
 * - Interactive desktop 3D tilt + specular foil highlight
 */
export function EventTicket({ pricing }: EventTicketProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 200, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 200, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion ||
      !ticketRef.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = ticketRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 7);
    rotateX.set(-(py - 0.5) * 7);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const hasLivePrice =
    pricing.isPricingPublished &&
    pricing.originalPrice !== null &&
    pricing.discountedPrice !== null;

  const savingsAmount =
    hasLivePrice &&
    pricing.originalPrice !== null &&
    pricing.discountedPrice !== null
      ? Math.max(0, pricing.originalPrice - pricing.discountedPrice)
      : 0;

  const savingsPct =
    hasLivePrice && pricing.originalPrice && savingsAmount > 0
      ? Math.round((savingsAmount / pricing.originalPrice) * 100)
      : 0;

  return (
    <div
      ref={ticketRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="w-full"
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 28, scale: 0.97 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: SILK_EASE }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX: smoothRotateX, rotateY: smoothRotateY }
        }
        className="relative flex flex-col md:flex-row rounded-[22px] bg-gradient-to-br from-[#0b071a] via-[#130c2b] to-[#1e0d33] text-[#f8f4ec] border border-[#e6b84c]/55 shadow-[0_28px_70px_-14px_rgba(23,18,38,0.62)] overflow-hidden will-change-transform"
      >
        {/* Subtle Damask Pattern + Old Paper Patina Inside Ticket */}
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-55"
        />
        <div
          aria-hidden="true"
          className="bg-paper-patina-dark pointer-events-none absolute inset-0"
        />

        {/* Inner Double Gold Hairline Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[15px] border border-[#e6b84c]/25"
        />

        {/* MAIN TICKET BODY */}
        <div className="relative z-10 flex-1 p-6 sm:p-8 md:pr-9">
          {/* Ticket Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6b84c]/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/50 bg-[#070412]/70 p-1.5">
                <CauseLogo variant="mark" className="h-full w-full" />
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#e6b84c] uppercase">
                  CUST • {EVENT_DATA.cohort}
                </p>
                <p className="text-[11px] text-[#c7bfd4]">
                  {EVENT_DATA.organizers.join(' × ')}
                </p>
              </div>
            </div>

            {/* Animated Discount / Status Pill */}
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.85, 1, 0.85] }
              }
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f7d97e]/60 bg-gradient-to-r from-[#4a154b]/85 to-[#2c0b33]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase"
            >
              <Sparkles className="h-3 w-3" />
              <span>
                {hasLivePrice && savingsPct > 0
                  ? `${savingsPct}% Early Discount`
                  : pricing.discountBadgeLabel}
              </span>
            </motion.span>
          </div>

          {/* Ticket Event Identity */}
          <div className="mt-5">
            <span className="text-[10px] font-semibold tracking-[0.26em] text-[#c7bfd4] uppercase">
              {pricing.passTierName}
            </span>
            <h3 className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span className="font-script-accent text-gold-gradient text-3xl sm:text-4xl">
                2nd Annual Gathering
              </span>
              <span className="font-serif-display italic text-xl sm:text-2xl font-semibold text-[#f7d97e]">
                × Qawali Evening
              </span>
            </h3>
          </div>

          {/* Verified Poster Event Logistics inside Ticket */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs text-[#eae4f2]">
            <div className="rounded-xl border border-[#e6b84c]/20 bg-[#070412]/50 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                <Calendar className="h-3 w-3" /> Date
              </span>
              <span className="mt-1 block font-medium text-[#f8f4ec]">
                19 Dec 2026
              </span>
            </div>

            <div className="rounded-xl border border-[#e6b84c]/20 bg-[#070412]/50 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                <Clock className="h-3 w-3" /> Doors Open
              </span>
              <span className="mt-1 block font-medium text-[#f8f4ec]">
                {EVENT_DATA.schedule.timeDisplay}
              </span>
            </div>

            <div className="rounded-xl border border-[#e6b84c]/20 bg-[#070412]/50 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                <MapPin className="h-3 w-3" /> Venue
              </span>
              <span className="mt-1 block font-medium text-[#f8f4ec]">
                {EVENT_DATA.venue.name}
              </span>
            </div>
          </div>

          {/* Animated Pricing Readout Strip */}
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#e6b84c]/20 pt-5">
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#c7bfd4] uppercase">
                {hasLivePrice ? 'Discounted Registration Fee' : 'Registration Fee'}
              </span>

              {hasLivePrice &&
              pricing.originalPrice !== null &&
              pricing.discountedPrice !== null ? (
                <div className="mt-1 flex flex-wrap items-baseline gap-3.5">
                  <span className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#f7d97e]">
                    <AnimatedPriceValue
                      target={pricing.discountedPrice}
                      currency={pricing.currency}
                    />
                  </span>
                  <span className="relative font-serif-display text-lg sm:text-xl text-[#c7bfd4]/75">
                    {pricing.currency}{' '}
                    {pricing.originalPrice.toLocaleString('en-US')}
                    <motion.span
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 top-1/2 h-[1.5px] origin-left bg-[#e6b84c]"
                    />
                  </span>
                </div>
              ) : (
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#f7d97e]">
                    Fee Releasing Soon
                  </span>
                  <span className="text-xs text-[#c7bfd4]">
                    (Stay tuned for official pass pricing)
                  </span>
                </div>
              )}
            </div>

            {hasLivePrice && savingsAmount > 0 ? (
              <span className="rounded-lg border border-[#e6b84c]/40 bg-[#4a1564]/45 px-3 py-1.5 text-xs font-medium text-[#f7d97e]">
                Save {pricing.currency} {savingsAmount.toLocaleString('en-US')}
              </span>
            ) : (
              <span className="rounded-lg border border-[#e6b84c]/25 bg-[#070412]/60 px-3 py-1.5 text-[11px] text-[#c7bfd4]">
                Official Tier Coming Soon
              </span>
            )}
          </div>
        </div>

        {/* PERFORATED TEAR LINE & DIE-CUT NOTCHES */}
        <div className="relative flex md:flex-col items-center justify-center">
          {/* Semicircular Die-Cut Notches matching the Dark Royal Indigo backdrop */}
          <span
            aria-hidden="true"
            className="hidden md:block absolute -top-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-[#0b071a] border border-[#e6b84c]/45 shadow-inner z-20"
          />
          <span
            aria-hidden="true"
            className="hidden md:block absolute -bottom-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-[#0b071a] border border-[#e6b84c]/45 shadow-inner z-20"
          />

          <span
            aria-hidden="true"
            className="md:hidden absolute -left-3.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-[#0b071a] border border-[#e6b84c]/45 shadow-inner z-20"
          />
          <span
            aria-hidden="true"
            className="md:hidden absolute -right-3.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-[#0b071a] border border-[#e6b84c]/45 shadow-inner z-20"
          />

          <div className="h-[1px] w-full md:h-full md:w-[1px] border-t md:border-t-0 md:border-l border-dashed border-[#e6b84c]/40" />
        </div>

        {/* TEAR-OFF STUB */}
        <div className="relative z-10 flex md:w-44 lg:w-48 flex-row md:flex-col items-center justify-between gap-4 p-6 md:py-8 text-center bg-[#070412]/35">
          <div className="text-left md:text-center">
            <span className="block text-[9.5px] font-semibold tracking-[0.26em] text-[#e6b84c] uppercase">
              Admit One
            </span>
            <span className="font-serif-display mt-1 block text-lg font-semibold text-[#f8f4ec]">
              {EVENT_DATA.schedule.dateShort}
            </span>
            <span className="block text-[11px] text-[#c7bfd4]">
              {EVENT_DATA.schedule.timeDisplay}
            </span>
          </div>

          {/* Decorative Geometric Stub Seal */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#130c2b]/80 p-3 shadow-[0_0_24px_rgba(230,184,76,0.18)]">
            <CauseLogo variant="mark" className="h-full w-full" />
          </div>

          <div className="hidden md:block">
            <span className="block text-[9px] tracking-[0.22em] text-[#8e83a3] uppercase">
              Pass Serial
            </span>
            <span className="mt-0.5 block font-mono text-[11px] tracking-widest text-[#f7d97e]">
              {pricing.serialCode}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

