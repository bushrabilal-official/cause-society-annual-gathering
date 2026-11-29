import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { LEADERSHIP_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { PortraitFrame } from '../components/leadership/PortraitFrame';
import { CauseLogo } from '../components/ui/CauseLogo';

/**
 * Phase 6 — Leadership Messages & Official Invitations ("A MESSAGE FROM OUR LEADERSHIP")
 * Three distinct, non-repetitive editorial compositions on the Old Parchment surface:
 * 1. HOD: Arched-top portrait left + classic parchment letter right
 * 2. Patron: Dark Royal Indigo quotation stationery left + tilted pinned portrait right
 * 3. President: Centered medallion seal + balanced archival spread
 */
export function LeadershipMessages() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hodPortraitRef = useRef<HTMLDivElement>(null);
  const patronPortraitRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [hod, patron, president] = LEADERSHIP_CONTENT.profiles;

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      !hodPortraitRef.current ||
      !patronPortraitRef.current
    ) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        hodPortraitRef.current,
        { y: 20 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: hodPortraitRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        patronPortraitRef.current,
        { y: 26, rotate: 2.5 },
        {
          y: -14,
          rotate: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: patronPortraitRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="leadership" tone="ivory" className="py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      <div ref={sectionRef} className="space-y-16 sm:space-y-24">
        {/* Editorial Section Header */}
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
                {LEADERSHIP_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#1c140d]"
            >
              {LEADERSHIP_CONTENT.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#5a1752]"
          >
            &ldquo;{LEADERSHIP_CONTENT.subline}&rdquo;
          </motion.p>
        </div>

        {/* ====================================================================
            1. HOD — ARCHED PORTRAIT LEFT + PARCHMENT INVITATION LETTER RIGHT
            ==================================================================== */}
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <motion.div
              ref={hodPortraitRef}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, clipPath: 'inset(14% 0% 0% 0% round 999px 999px 1rem 1rem)' }
              }
              whileInView={{
                opacity: 1,
                clipPath: 'inset(0% 0% 0% 0% round 999px 999px 1rem 1rem)',
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: SILK_EASE }}
              className="relative mx-auto max-w-[380px] will-change-transform"
            >
              <div
                aria-hidden="true"
                className="arch-card-top absolute -inset-3 border border-[#9a742b]/35 pointer-events-none"
              />
              <div className="arch-card-top h-[420px] sm:h-[460px] w-full overflow-hidden border border-[#9a742b]/55 shadow-[0_24px_56px_rgba(23,18,38,0.3)]">
                <PortraitFrame
                  src={hod.portraitSrc}
                  alt={hod.portraitAlt}
                  roleTitle={hod.designation}
                  shape="arch"
                  tone="dark"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8a6421] uppercase">
              {hod.roleLabel}
            </span>

            <div className="mt-4 flex items-start gap-4">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="shrink-0 pt-1 text-[#9a742b]/65"
              >
                <Quote className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={1.3} />
              </motion.div>

              <div className="space-y-4">
                {hod.messageParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-serif-display text-lg sm:text-xl leading-[1.7] text-[#2b1f13]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Name, Designation & Animated Signature */}
            <div className="mt-8 border-t border-[#4a3219]/20 pt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                  {hod.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                  {hod.designation}
                </p>
                <p className="mt-1 text-xs text-[#5e4830]">{hod.departmentLine}</p>
              </div>

              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { clipPath: 'inset(0% 100% 0% 0%)' }
                }
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: 0.2, ease: SILK_EASE }}
                className="font-script-accent text-3xl sm:text-4xl text-[#8a6421]"
              >
                {hod.signatureText}
              </motion.span>
            </div>
          </motion.div>
        </article>

        {/* ====================================================================
            2. PATRON — DARK ROYAL INDIGO STATIONERY LEFT + TILTED PORTRAIT RIGHT
            ==================================================================== */}
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="order-2 lg:order-1 lg:col-span-7 relative overflow-hidden rounded-3xl border border-[#e6b84c]/45 bg-gradient-to-br from-[#0b071a] via-[#150c2e] to-[#280e3b] p-7 sm:p-10 text-[#f8f4ec] shadow-[0_28px_70px_rgba(23,18,38,0.45)]"
          >
            <div
              aria-hidden="true"
              className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-50"
            />
            <div
              aria-hidden="true"
              className="bg-paper-patina-dark pointer-events-none absolute inset-0"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 border-b border-[#e6b84c]/20 pb-4">
                <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#f7d97e] uppercase">
                  {patron.roleLabel}
                </span>
                <Quote className="h-7 w-7 text-[#e6b84c]/70" strokeWidth={1.3} />
              </div>

              <div className="mt-6 space-y-4">
                {patron.messageParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-serif-display text-lg sm:text-xl leading-[1.72] text-[#eae4f2]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#e6b84c]/22 pt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
                    {patron.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
                    {patron.designation}
                  </p>
                  <p className="mt-1 text-xs text-[#c7bfd4]">
                    {patron.departmentLine}
                  </p>
                </div>

                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0% 100% 0% 0%)' }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: SILK_EASE }}
                  className="font-script-accent text-gold-gradient text-3xl sm:text-4xl"
                >
                  {patron.signatureText}
                </motion.span>
              </div>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div
              ref={patronPortraitRef}
              className="bg-parchment-card relative mx-auto max-w-[360px] rounded-xl border border-[#9a742b]/65 p-3 shadow-[0_26px_60px_rgba(23,18,38,0.36)] will-change-transform"
            >
              {/* Wax Seal / Brass Pin */}
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 h-6 w-6 rounded-full border border-[#f7d97e] bg-gradient-to-br from-[#e6b84c] to-[#7a5422] shadow-md"
              />
              <div className="h-[360px] sm:h-[400px] overflow-hidden rounded-lg border border-[#4a3219]/25">
                <PortraitFrame
                  src={patron.portraitSrc}
                  alt={patron.portraitAlt}
                  roleTitle={patron.designation}
                  shape="tilted"
                  tone="light"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1 text-[10px] font-semibold tracking-[0.18em] text-[#4a3824] uppercase">
                <span>{patron.designation}</span>
                <span>CUST</span>
              </div>
            </div>
          </div>
        </article>

        {/* ====================================================================
            3. PRESIDENT — CENTERED ARCHIVAL SPREAD WITH MEDALLION PORTRAIT
            ==================================================================== */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="bg-parchment-card relative rounded-3xl border border-[#9a742b]/50 p-7 sm:p-11 lg:p-12"
        >
          {/* Decorative Inner Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#9a742b]/22"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Medallion Portrait */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative flex h-52 w-52 sm:h-60 sm:w-60 items-center justify-center rounded-full border-2 border-[#9a742b]/65 p-2 shadow-[0_20px_48px_rgba(23,18,38,0.28)]">
                <div className="h-full w-full overflow-hidden rounded-full border border-[#9a742b]/35">
                  <PortraitFrame
                    src={president.portraitSrc}
                    alt={president.portraitAlt}
                    roleTitle={president.designation}
                    shape="medallion"
                    tone="dark"
                  />
                </div>
              </div>

              <span className="mt-5 text-[10.5px] font-semibold tracking-[0.24em] text-[#8a6421] uppercase">
                {president.roleLabel}
              </span>
              <h3 className="font-serif-display mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                {president.name}
              </h3>
              <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                {president.designation}
              </p>
              <p className="mt-1 text-xs text-[#5e4830]">
                {president.departmentLine}
              </p>
            </div>

            {/* Right Editorial Message */}
            <div className="lg:col-span-8 lg:border-l lg:border-[#4a3219]/18 lg:pl-12">
              <div className="mb-4 flex items-center justify-between gap-4">
                <Quote className="h-9 w-9 text-[#9a742b]/65" strokeWidth={1.3} />
                <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
                  <CauseLogo variant="mark" tone="dark" className="h-4 w-4" />
                  <span>CAUSE Society Invitation</span>
                </div>
              </div>

              <div className="space-y-4">
                {president.messageParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-serif-display text-lg sm:text-[21px] leading-[1.72] text-[#2b1f13]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#4a3219]/18 pt-5">
                <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
                  Official Society Note
                </span>
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0% 100% 0% 0%)' }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: SILK_EASE }}
                  className="font-script-accent text-3xl sm:text-4xl text-[#5a1752]"
                >
                  {president.signatureText}
                </motion.span>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </SectionShell>
  );
}
