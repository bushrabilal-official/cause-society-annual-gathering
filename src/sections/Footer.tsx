import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Calendar, Globe, MapPin, Phone } from 'lucide-react';
import { EVENT_DATA, FOOTER_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import { CauseLogo } from '../components/ui/CauseLogo';

interface FooterProps {
  onOpenLeadershipPage: () => void;
}

/**
 * Phase 8 — Campaign Footer
 * Architectural closing footer featuring Cause Society & CUST identity,
 * confirmed event anchor, Lenis quick navigation, organizer contacts,
 * and closing phrase: "MADE FOR THE MOMENTS THAT MATTER."
 */
export function Footer({ onOpenLeadershipPage }: FooterProps) {
  const { scrollToTarget } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative bg-[#05030d] text-[#f8f4ec] overflow-hidden">
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#e6b84c]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        {/* Top Monogram & Closing Phrase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-[#e6b84c]/18 pb-12"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#e6b84c]/50 bg-[#0b071a] p-2.5">
              <CauseLogo variant="mark" className="h-full w-full" />
            </div>
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.26em] text-[#e6b84c] uppercase">
                {EVENT_DATA.department}
              </p>
              <h3 className="font-serif-display mt-0.5 text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
                CAUSE Society • CUST
              </h3>
              <p className="text-xs text-[#c7bfd4]">{EVENT_DATA.university}</p>
            </div>
          </div>

          <p className="font-serif-display italic text-2xl sm:text-3xl text-[#f7d97e] lg:text-right">
            {FOOTER_CONTENT.closingPhrase}
          </p>
        </motion.div>

        {/* Middle 3-Block Architectural Layout */}
        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:gap-12 border-b border-[#e6b84c]/18">
          {/* Block 1: Confirmed Event Details */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#e6b84c] uppercase">
              Official Event Details
            </p>
            <p className="font-serif-display text-2xl font-semibold text-[#f8f4ec]">
              {EVENT_DATA.eventTitle}
            </p>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#dbd3e8]">
              <p className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#f7d97e]" />
                <span>
                  {EVENT_DATA.schedule.dateDisplay} • {EVENT_DATA.schedule.timeDisplay}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f7d97e]" />
                <span>
                  {EVENT_DATA.venue.name} ({EVENT_DATA.venue.address})
                </span>
              </p>
            </div>
            <p className="text-[11px] text-[#8e83a3]">
              Organizers: {EVENT_DATA.organizers.join(' × ')} ({EVENT_DATA.cohort})
            </p>
          </div>

          {/* Block 2: Quick Section Anchors */}
          <div className="lg:col-span-4">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#e6b84c] uppercase">
              Explore Campaign
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5"
            >
              {FOOTER_CONTENT.quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.href === '#leadership') {
                      onOpenLeadershipPage();
                      return;
                    }
                    scrollToTarget(link.href);
                  }}
                  className="text-xs sm:text-sm text-[#c7bfd4] transition-colors hover:text-[#f7d97e]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Block 3: Official Contacts & Entry Policy */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#e6b84c] uppercase">
                Contact &amp; Official Channels
              </p>

              <div className="space-y-2.5 text-xs text-[#c7bfd4]">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#e6b84c]" />
                  <span>
                    Queries: <strong className="text-[#f8f4ec]">{EVENT_DATA.contact.name}</strong>{' '}
                    —{' '}
                    <a
                      href={EVENT_DATA.contact.phoneHref}
                      className="font-medium text-[#f7d97e] underline underline-offset-4 hover:text-[#fff1c2]"
                    >
                      {EVENT_DATA.contact.phoneDisplay}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#e6b84c]" />
                  <span>
                    Email:{' '}
                    <a
                      href={FOOTER_CONTENT.emailHref}
                      className="font-medium text-[#f7d97e] underline underline-offset-4 hover:text-[#fff1c2]"
                    >
                      {FOOTER_CONTENT.emailLabel}
                    </a>
                  </span>
                </p>
                {FOOTER_CONTENT.instagramUrl && (
                  <p className="flex items-center gap-2.5">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#e6b84c]" />
                    <a
                      href={FOOTER_CONTENT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#f7d97e]"
                    >
                      Official CAUSE Society Social
                    </a>
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#e6b84c]/22 bg-[#0b071a]/80 p-3.5 text-xs leading-relaxed text-[#c7bfd4]">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#f7d97e] uppercase">
                Entry Policy
              </p>
              <p className="mt-1">
                Advance registration is mandatory for entry at AVIOR Marquee. Dedicated on-site parking available.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-[11px] text-[#8e83a3] sm:flex-row sm:text-left">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p className="tracking-[0.18em] text-[#e6b84c]/75 uppercase text-[10px]">
            {EVENT_DATA.posterFooterNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
