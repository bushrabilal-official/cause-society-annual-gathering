import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, Clock, Expand, GraduationCap, MapPin } from 'lucide-react';
import { EVENT_DATA, HERO_SLIDES, type HeroSlide } from '../../config/eventData';
import { EDITORIAL_EASE } from '../../motion/variants';
import { CauseLogo } from '../ui/CauseLogo';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitTextReveal } from '../ui/SplitTextReveal';
import { Countdown } from './Countdown';

interface HeroContentProps {
  activeSlide: HeroSlide;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onRegisterClick: () => void;
  onExploreClick: () => void;
  onOpenPosterModal: () => void;
  onOpenAlumniPage: () => void;
  onOpenFacultyCard: () => void;
}

/**
 * Refined Phase 2 Hero Editorial Composition:
 * - Left column (7 cols): Fixed 2nd Edition Event Identity + rotating supporting line,
 *   verified date/time/venue, Register Now + Explore Event actions & slide dashes.
 * - Right column (5 cols): Animated Floating Alumni & Faculty invitation buttons cleanly paired
 *   above the Official Poster tab + Live Countdown card.
 */
export function HeroContent({
  activeSlide,
  activeSlideIndex,
  onSelectSlide,
  onRegisterClick,
  onExploreClick,
  onOpenPosterModal,
  onOpenAlumniPage,
  onOpenFacultyCard,
}: HeroContentProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Permanent Event Identity + Smooth Rotating Supporting Line */}
        <div className="lg:col-span-7">
          {/* Fixed Tracked Eyebrow with Official CAUSE Mark */}
          <div className="mb-3.5 inline-flex flex-wrap items-center gap-3">
            <CauseLogo variant="mark" className="h-5 w-5 shrink-0" />
            <span className="h-[1px] w-6 bg-[#e6b84c]" />
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] text-[#f7d97e] uppercase">
              2ND ANNUAL GATHERING • CUST BS SE &amp; AI • CAUSE × AI
            </p>
          </div>

          {/* Fixed Permanent Event Title */}
          <SplitTextReveal
            as="h1"
            lines={['Join Us for an Unforgettable']}
            className="font-serif-display text-[clamp(2.1rem,3.9vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#f8f4ec]"
            delay={0.04}
          />

          <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1 overflow-visible">
            <span className="font-script-accent text-gold-gradient text-[clamp(2.7rem,4.9vw,4.55rem)]">
              2nd Annual Gathering
            </span>
            <span className="font-serif-display italic text-[clamp(1.55rem,2.7vw,2.55rem)] font-semibold tracking-wide text-[#f7d97e] pr-1">
              × Qawali Evening
            </span>
          </div>

          {/* Smoothly Changing Supporting White Line (Synced with 01 / 02 / 03 dashes) */}
          <div className="mt-4 min-h-[4.25rem] sm:min-h-[3.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="max-w-xl text-[14.5px] sm:text-[16px] leading-[1.68] text-[#eae4f2]"
              >
                {activeSlide.subtitle}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Verified Poster Logistics Pills */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EDITORIAL_EASE }}
            className="mt-4 flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] text-[#f8f4ec]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/85 px-3.5 py-1.5 backdrop-blur-sm">
              <Calendar className="h-3.5 w-3.5 text-[#f7d97e]" />
              <span>{EVENT_DATA.schedule.dateDisplay}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/85 px-3.5 py-1.5 backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5 text-[#f7d97e]" />
              <span>{EVENT_DATA.schedule.timeDisplay}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/85 px-3.5 py-1.5 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#f7d97e]" />
              <span>
                {EVENT_DATA.venue.name}, {EVENT_DATA.venue.city}
              </span>
            </span>
          </motion.div>

          {/* Primary Actions: Register Now + Explore Event */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: EDITORIAL_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton
              variant="royal-plum"
              size="lg"
              onClick={onRegisterClick}
            >
              {EVENT_DATA.registration.primaryCtaLabel}
            </MagneticButton>

            <MagneticButton
              variant="ivory"
              size="lg"
              onClick={onExploreClick}
            >
              {EVENT_DATA.registration.secondaryCtaLabel}
            </MagneticButton>
          </motion.div>

          {/* Bottom Controls Row: Slide Dash Switcher */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6b84c]/18 pt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero stories">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Select hero narrative ${idx + 1}`}
                      onClick={() => onSelectSlide(idx)}
                      className={`h-[3px] rounded-full transition-all duration-400 cursor-pointer ${
                        isActive
                          ? 'w-10 bg-[#f7d97e]'
                          : 'w-5 bg-[#f8f4ec]/30 hover:bg-[#f8f4ec]/65'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="text-[11px] tracking-[0.2em] text-[#c7bfd4] uppercase">
                0{activeSlideIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Animated Floating Special Invites + Official Poster Strip + Live Countdown */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.52, ease: EDITORIAL_EASE }}
          className="lg:col-span-5 flex flex-col items-stretch lg:items-end gap-3.5"
        >
          {/* Animated Glowing Special Invitations: Alumni & Faculty */}
          <div className="flex flex-wrap items-center justify-start lg:justify-end gap-3 w-full max-w-md">
            <motion.button
              type="button"
              onClick={onOpenAlumniPage}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                      boxShadow: [
                        '0 0 18px rgba(247,217,126,0.32), 0 12px 28px rgba(7,4,18,0.6)',
                        '0 0 32px rgba(247,217,126,0.68), 0 16px 36px rgba(230,184,76,0.38)',
                        '0 0 18px rgba(247,217,126,0.32), 0 12px 28px rgba(7,4,18,0.6)',
                      ],
                    }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              data-cursor="interactive"
              className="group relative inline-flex items-center gap-2 rounded-full border border-[#f7d97e] bg-gradient-to-r from-[#5a1752] via-[#370d44] to-[#171226] px-4 py-2 text-left ring-1 ring-[#f7d97e]/50 backdrop-blur-md cursor-pointer overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f7d97e]/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f7d97e]/20 text-[#f7d97e] shadow-[0_0_12px_rgba(247,217,126,0.5)]">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>
              <span className="relative z-10 flex flex-col leading-tight">
                <span className="text-[9px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
                  For Alumni
                </span>
                <span className="text-[11.5px] font-semibold text-[#f8f4ec]">
                  Welcome Page
                </span>
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenFacultyCard}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                      boxShadow: [
                        '0 0 18px rgba(247,217,126,0.34), 0 12px 28px rgba(7,4,18,0.6)',
                        '0 0 32px rgba(247,217,126,0.72), 0 16px 36px rgba(230,184,76,0.4)',
                        '0 0 18px rgba(247,217,126,0.34), 0 12px 28px rgba(7,4,18,0.6)',
                      ],
                    }
              }
              transition={{
                duration: 2.8,
                delay: 1.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              data-cursor="interactive"
              className="bg-parchment-card group relative inline-flex items-center gap-2 rounded-full border border-[#f7d97e] px-4 py-2 text-left ring-1 ring-[#f7d97e]/55 cursor-pointer overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#171226] text-[#f7d97e] shadow-[0_0_12px_rgba(247,217,126,0.45)]">
                <Award className="h-3.5 w-3.5" />
              </span>
              <span className="relative z-10 flex flex-col leading-tight">
                <span className="text-[9px] font-semibold tracking-[0.16em] text-[#7a5422] uppercase">
                  For Faculty
                </span>
                <span className="text-[11.5px] font-semibold text-[#1c140d]">
                  Invitation Card
                </span>
              </span>
            </motion.button>
          </div>

          {/* Compact Tactile Poster Strip Card (Doesn't block the marquee facade) */}
          <motion.button
            type="button"
            onClick={onOpenPosterModal}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            data-cursor="interactive"
            className="bg-parchment-card group hidden sm:flex w-full max-w-md items-center justify-between gap-3.5 rounded-xl border border-[#b89254]/70 p-2.5 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-10 shrink-0 overflow-hidden rounded border border-[#4a3219]/25">
                <img
                  src={EVENT_DATA.media.officialPoster}
                  alt="Official Venue Poster Thumbnail"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-[9.5px] font-semibold tracking-[0.2em] text-[#7a5422] uppercase">
                  Official Venue Poster
                </p>
                <p className="font-serif-display text-base font-semibold text-[#1c140d]">
                  {EVENT_DATA.venue.name} • {EVENT_DATA.schedule.dateShort}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4a3219]/25 bg-[#faf2e3]/85 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-[#1c140d] uppercase transition-colors group-hover:bg-[#171226] group-hover:text-[#f7d97e]">
              <Expand className="h-3 w-3" />
              <span>View</span>
            </span>
          </motion.button>

          {/* Live Event Countdown */}
          <div className="w-full max-w-md">
            <Countdown />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
