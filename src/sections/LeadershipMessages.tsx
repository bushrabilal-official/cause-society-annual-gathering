import { motion, useReducedMotion } from 'framer-motion';
import { Crown } from 'lucide-react';
import { LEADERSHIP_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { MagneticButton } from '../components/ui/MagneticButton';

interface LeadershipMessagesProps {
  onOpenLeadershipPage: () => void;
}

/**
 * Compact Old Parchment Preview Band between AVIOR Venue (Dark) and Memories (Dark):
 * Preserves Dark -> Ivory -> Dark surface alternation while routing visitors
 * into the dedicated full-screen Leadership Page (`LeadershipPage`) instead of
 * stretching the Venue section vertically.
 */
export function LeadershipMessages({
  onOpenLeadershipPage,
}: LeadershipMessagesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell id="leadership" tone="ivory" className="py-16 sm:py-20 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="bg-parchment-card relative rounded-3xl border border-[#9a742b]/55 p-6 sm:p-10 shadow-[0_24px_60px_rgba(23,18,38,0.16)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-[#9a742b]/20"
        />

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Eyebrow, Heading & Leadership Names */}
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2.5">
              <Crown className="h-3.5 w-3.5 text-[#8a6421]" />
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#7a5422] uppercase">
                {LEADERSHIP_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="font-serif-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-[1.06] text-[#1c140d]">
              {LEADERSHIP_CONTENT.headline}
            </h2>

            <p className="font-serif-display italic mt-2 text-lg sm:text-xl text-[#5a1752]">
              &ldquo;{LEADERSHIP_CONTENT.subline}&rdquo;
            </p>

            {/* Portrait Strip Preview */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-3">
                {LEADERSHIP_CONTENT.profiles.map((profile) => (
                  <div
                    key={profile.id}
                    className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#f2e4c9] ring-1 ring-[#9a742b]/65 bg-[#130c2b] shadow-md"
                  >
                    {profile.portraitSrc && (
                      <img
                        src={profile.portraitSrc}
                        alt={profile.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="text-xs leading-relaxed text-[#4a3824]">
                <p className="font-semibold text-[#1c140d]">
                  {LEADERSHIP_CONTENT.profiles.map((p) => p.name).join(' • ')}
                </p>
                <p>HOD • Patron, CAUSE Society • President, CAUSE Society</p>
              </div>
            </div>
          </div>

          {/* Right: Open Dedicated Leadership Page Action */}
          <div className="shrink-0">
            <MagneticButton
              variant="royal-plum"
              size="lg"
              onClick={onOpenLeadershipPage}
            >
              Read Leadership Messages
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
