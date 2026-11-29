import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Music, Sparkles } from 'lucide-react';
import { GORILLA_TEASER, QAWALI_ATTRACTION, SURPRISE_TEASER } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';

/**
 * Additional Phase — Major Event Attractions:
 * 1. Qawali Night Spotlight ("AN EVENING OF MUSIC & MAGIC")
 * 2. Special Attraction Mascot Teaser ("SOMETHING UNEXPECTED IS COMING..." / "GORILLA IS COMING")
 */
export function AttractionsSpotlight() {
  const [gorillaNoteOpen, setGorillaNoteOpen] = useState(false);
  const [surpriseNoteOpen, setSurpriseNoteOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const qawaliArchRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !stageRef.current || !qawaliArchRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        qawaliArchRef.current,
        { y: 20 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell
      id="attractions"
      tone="dark"
      className="py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#e6b84c]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="bg-paper-patina-dark pointer-events-none absolute inset-0"
      />

      <div ref={stageRef} className="relative z-10 space-y-20 sm:space-y-24">
        {/* 1. QAWALI NIGHT — MAJOR EVENT ATTRACTION */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <motion.div
              ref={qawaliArchRef}
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      clipPath: 'inset(14% 0% 0% 0% round 999px 999px 1rem 1rem)',
                    }
              }
              whileInView={{
                opacity: 1,
                clipPath: 'inset(0% 0% 0% 0% round 999px 999px 1rem 1rem)',
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, ease: SILK_EASE }}
              className="relative mx-auto max-w-[440px] will-change-transform"
            >
              <div
                aria-hidden="true"
                className="arch-card-top absolute -inset-3 border border-[#e6b84c]/30 pointer-events-none"
              />
              <div className="arch-card-top relative h-[430px] sm:h-[490px] overflow-hidden border border-[#e6b84c]/55 bg-[#130c2b] shadow-[0_28px_75px_rgba(7,4,18,0.82)]">
                <img
                  src={QAWALI_ATTRACTION.imageSrc}
                  alt={QAWALI_ATTRACTION.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/55 bg-[#070412]/82 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase backdrop-blur-sm">
                    <Music className="h-3.5 w-3.5" />
                    <span>Qawali Evening</span>
                  </span>
                  <span className="text-[10.5px] font-medium tracking-[0.16em] text-[#c7bfd4] uppercase">
                    Confirmed
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="lg:col-span-6"
          >
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#e6b84c]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                {QAWALI_ATTRACTION.eyebrow}
              </span>
            </div>

            <h2 className="font-serif-display text-[clamp(2.15rem,4vw,3.6rem)] font-semibold leading-[1.04] text-[#f8f4ec]">
              {QAWALI_ATTRACTION.headline}
            </h2>

            <p className="font-script-accent text-gold-gradient mt-2 text-[clamp(2.4rem,4vw,3.4rem)]">
              {QAWALI_ATTRACTION.scriptTitle}
            </p>

            <p className="mt-5 max-w-xl text-[15px] sm:text-[17px] leading-[1.75] text-[#dbd3e8]">
              {QAWALI_ATTRACTION.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {QAWALI_ATTRACTION.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-[#e6b84c]/35 bg-[#130c2b]/80 px-4 py-2 text-xs font-medium text-[#f7d97e]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 2. SPECIAL ATTRACTION TEASER — GORILLA COSTUME APPEARANCE */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.9, ease: SILK_EASE }}
          className="relative overflow-hidden rounded-3xl border border-[#e6b84c]/45 bg-[#070412] shadow-[0_32px_85px_rgba(7,4,18,0.85)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Real Gorilla Mascot Costume Photo */}
            <div className="lg:col-span-5 h-[300px] sm:h-[360px] lg:h-[420px] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#e6b84c]/25">
              <img
                src={GORILLA_TEASER.imageSrc}
                alt={GORILLA_TEASER.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070412]/75 via-transparent to-[#070412]/25" />
              <div className="absolute bottom-4 left-4 rounded-full border border-[#e6b84c]/45 bg-[#070412]/80 px-3 py-1 text-[9.5px] font-semibold tracking-[0.18em] text-[#f7d97e] uppercase backdrop-blur-sm">
                Mascot Appearance
              </div>
            </div>

            {/* Right Mystery Callout */}
            <div className="lg:col-span-7 relative px-6 py-10 sm:px-12 sm:py-12 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/50 bg-[#130c2b]/80 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{GORILLA_TEASER.eyebrow}</span>
              </span>

              <p className="font-serif-display mt-5 text-xl sm:text-2xl italic tracking-wide text-[#eae4f2]">
                {GORILLA_TEASER.headline}
              </p>

              <motion.h3
                initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="font-serif-display text-gold-gradient mt-2 text-[clamp(2.25rem,4.8vw,4.1rem)] font-semibold tracking-[0.04em] leading-[1.06]"
              >
                {GORILLA_TEASER.callout}
              </motion.h3>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#dbd3e8] mx-auto lg:mx-0">
                {GORILLA_TEASER.subline}
              </p>

              <div className="mt-7 flex flex-col items-center lg:items-start">
                <button
                  type="button"
                  onClick={() => setGorillaNoteOpen((prev) => !prev)}
                  aria-expanded={gorillaNoteOpen}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/50 bg-[#130c2b]/85 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#f7d97e] uppercase transition-colors hover:border-[#f7d97e] hover:bg-[#241347] cursor-pointer"
                >
                  {gorillaNoteOpen ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Hide Teaser Note</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Inspect Teaser Note</span>
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {gorillaNoteOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8, height: 0 }
                      }
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, height: 0 }
                      }
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 max-w-lg rounded-xl border border-[#e6b84c]/30 bg-[#130c2b]/80 px-5 py-3.5 text-xs leading-relaxed text-[#c7bfd4]">
                        {GORILLA_TEASER.revealNote}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. SECRET SURPRISE TEASER CARD (Immediately After Gorilla) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.9, ease: SILK_EASE }}
          className="relative overflow-hidden rounded-3xl border border-[#f7d97e]/50 bg-[#070412] shadow-[0_32px_85px_rgba(7,4,18,0.88)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Mystery Visual (Blurred to Conceal Actual Surprise) */}
            <div className="lg:col-span-5 lg:order-2 h-[300px] sm:h-[360px] lg:h-[420px] relative overflow-hidden border-b lg:border-b-0 lg:border-l border-[#e6b84c]/25 group">
              <img
                src={SURPRISE_TEASER.imageSrc}
                alt={SURPRISE_TEASER.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center scale-110 blur-[18px] brightness-[0.55] saturate-125 transition-all duration-700 group-hover:scale-[1.16] group-hover:blur-[14px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070412]/88 via-[#13092b]/65 to-[#070412]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 45%, rgba(230, 184, 76, 0.22) 0%, rgba(91, 24, 120, 0.28) 46%, transparent 72%)',
                }}
              />

              {/* Centered Floating Mystery Crest */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -6, 0], scale: [1, 1.05, 1] }
                  }
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#f7d97e]/60 bg-[#0b071a]/80 shadow-[0_0_40px_rgba(247,217,126,0.28)] backdrop-blur-md"
                >
                  <span className="absolute -inset-2 rounded-full border border-[#e6b84c]/25" />
                  <span className="font-serif-display text-4xl font-semibold tracking-widest text-[#f7d97e] select-none">
                    ???
                  </span>
                </motion.div>
                <span className="mt-3 text-[10px] font-semibold tracking-[0.26em] text-[#f7d97e]/90 uppercase">
                  Hidden Until Event Night
                </span>
              </div>

              <div className="absolute bottom-4 left-4 rounded-full border border-[#e6b84c]/45 bg-[#070412]/85 px-3 py-1 text-[9.5px] font-semibold tracking-[0.18em] text-[#f7d97e] uppercase backdrop-blur-sm">
                {SURPRISE_TEASER.badgeLabel}
              </div>
            </div>

            {/* Right / Left Mystery Copy */}
            <div className="lg:col-span-7 lg:order-1 relative px-6 py-10 sm:px-12 sm:py-12 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/50 bg-[#130c2b]/80 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{SURPRISE_TEASER.eyebrow}</span>
              </span>

              <p className="font-serif-display mt-5 text-xl sm:text-2xl italic tracking-wide text-[#eae4f2]">
                {SURPRISE_TEASER.headline}
              </p>

              <motion.h3
                initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="font-serif-display text-gold-gradient mt-2 text-[clamp(2.15rem,4.4vw,3.75rem)] font-semibold tracking-[0.04em] leading-[1.06]"
              >
                {SURPRISE_TEASER.callout}
              </motion.h3>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#dbd3e8] mx-auto lg:mx-0">
                {SURPRISE_TEASER.subline}
              </p>

              <div className="mt-7 flex flex-col items-center lg:items-start">
                <button
                  type="button"
                  onClick={() => setSurpriseNoteOpen((prev) => !prev)}
                  aria-expanded={surpriseNoteOpen}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/50 bg-[#130c2b]/85 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#f7d97e] uppercase transition-colors hover:border-[#f7d97e] hover:bg-[#241347] cursor-pointer"
                >
                  {surpriseNoteOpen ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Hide Mystery Note</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Inspect Surprise Hint</span>
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {surpriseNoteOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8, height: 0 }
                      }
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, height: 0 }
                      }
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 max-w-lg rounded-xl border border-[#e6b84c]/30 bg-[#130c2b]/80 px-5 py-3.5 text-xs leading-relaxed text-[#c7bfd4]">
                        {SURPRISE_TEASER.revealNote}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
