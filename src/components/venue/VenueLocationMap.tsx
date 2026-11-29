import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Car,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { EVENT_DATA, VENUE_EXPERIENCE } from '../../config/eventData';
import { EDITORIAL_EASE } from '../../motion/variants';
import { MagneticButton } from '../ui/MagneticButton';

interface VenueLocationMapProps {
  onRegisterClick: () => void;
}

/**
 * Venue Information, Direct Registration Action & Google Maps Panel.
 */
export function VenueLocationMap({ onRegisterClick }: VenueLocationMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const { location } = VENUE_EXPERIENCE;

  return (
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10 items-stretch">
      {/* LEFT (5 cols): Verified Venue Information & Get Directions */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#e6b84c]/35 bg-[#130c2b]/75 p-6 sm:p-8 backdrop-blur-md shadow-[0_24px_60px_rgba(7,4,18,0.6)]"
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[#e6b84c]/20 pb-4">
            <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#f7d97e] uppercase">
              Venue Information &amp; Directions
            </span>
            <MapPin className="h-4 w-4 text-[#f7d97e]" />
          </div>

          <h3 className="font-serif-display mt-4 text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
            {location.venueName}
          </h3>
          <p className="mt-1 text-sm text-[#dbd3e8]">
            {location.address} • {location.city}
          </p>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#e6b84c]" />
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#c7bfd4] uppercase">
                  Event Date
                </dt>
                <dd className="mt-0.5 font-medium text-[#f8f4ec]">
                  {location.date}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#e6b84c]" />
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#c7bfd4] uppercase">
                  Event Timing
                </dt>
                <dd className="mt-0.5 font-medium text-[#f8f4ec]">
                  {location.time}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#e6b84c]/80" />
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#c7bfd4] uppercase">
                  Parking Details
                </dt>
                <dd className="mt-0.5 text-[#c7bfd4]">{location.parkingInfo}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#e6b84c]" />
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#c7bfd4] uppercase">
                  Entry Requirement
                </dt>
                <dd className="mt-0.5 text-[#c7bfd4]">{location.entryNote}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#e6b84c]/20 bg-[#070412]/55 p-3.5 text-xs text-[#c7bfd4]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f7d97e]" />
            <span>{location.additionalNotes}</span>
          </div>
        </div>

        <div className="mt-7 pt-2 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <MagneticButton
              variant="royal-plum"
              size="lg"
              fullWidth
              onClick={onRegisterClick}
              ariaLabel="Open official registration form"
            >
              {EVENT_DATA.registration.primaryCtaLabel}
            </MagneticButton>
          </div>
          <div className="flex-1">
            <MagneticButton
              variant="ivory"
              size="lg"
              fullWidth
              href={location.directionsUrl}
              ariaLabel="Get Google Maps directions to AVIOR Marquee"
            >
              <span className="inline-flex items-center gap-2">
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </MagneticButton>
          </div>
        </div>
      </motion.div>

      {/* RIGHT (7 cols): Interactive Google Maps Preview */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
        className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-[#e6b84c]/45 bg-[#070412] shadow-[0_26px_65px_rgba(7,4,18,0.68)]"
      >
        {/* Floating Animated Location Pin Pill */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2.5 rounded-full border border-[#e6b84c]/55 bg-[#070412]/90 px-4 py-2 text-xs font-medium text-[#f8f4ec] backdrop-blur-md shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            {!prefersReducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f7d97e] opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#f7d97e]" />
          </span>
          <span>
            {location.venueName} • {location.address}
          </span>
        </div>

        <iframe
          title="AVIOR Marquee Islamabad Google Map"
          src={location.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[340px] sm:min-h-[420px] w-full border-0 contrast-[1.04] saturate-[0.88]"
        />
      </motion.div>
    </div>
  );
}
