import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Crown, Quote } from 'lucide-react';
import { EVENT_DATA, LEADERSHIP_CONTENT } from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { PortraitFrame } from '../leadership/PortraitFrame';
import { CauseLogo } from '../ui/CauseLogo';
import { MughalArchFrame } from '../ui/MughalArchFrame';

interface LeadershipPageProps {
  onClose: () => void;
}

/**
 * Dedicated Full-Screen Editorial Page for Official Leadership Invitations:
 * Displays Dr. Nadeem Anjum (HOD), Syed Awais Haider (Patron), and Muhammad Sultan (President)
 * cleanly separated from the main Venue scroll flow, with internal jump pills and smooth scrolling.
 */
export function LeadershipPage({ onClose }: LeadershipPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const [hod, patron, president] = LEADERSHIP_CONTENT.profiles;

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

  const scrollToProfile = (id: string) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <motion.div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Official Leadership Messages Page"
      data-lenis-prevent
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="fixed inset-0 z-[96] overflow-y-auto overscroll-contain bg-[#070412] text-[#f8f4ec]"
    >
      {/* Top Sticky Return Bar */}
      <header className="sticky top-0 z-30 border-b border-[#e6b84c]/25 bg-[#070412]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/45 bg-[#130c2b]/85 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#f7d97e] uppercase transition-colors hover:border-[#f7d97e] hover:bg-[#1e1240] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Gathering</span>
          </button>

          <nav
            aria-label="Leadership Profiles"
            className="hidden md:flex items-center gap-2"
          >
            {LEADERSHIP_CONTENT.profiles.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToProfile(p.id)}
                className="rounded-full border border-[#e6b84c]/28 bg-[#130c2b]/70 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.12em] text-[#eae4f2] uppercase transition-colors hover:border-[#f7d97e] hover:text-[#f7d97e] cursor-pointer"
              >
                0{idx + 1} • {p.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <CauseLogo variant="mark" className="h-6 w-6" />
            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-[#dbd3e8] uppercase">
              Leadership • CUST
            </span>
          </div>
        </div>
      </header>

      {/* Dark Royal Indigo Header Banner */}
      <section className="relative overflow-hidden border-b border-[#e6b84c]/25 py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="pointer-events-none absolute inset-x-0 top-5 mx-auto max-w-[900px] opacity-25">
          <MughalArchFrame className="mx-auto w-[92%]" animateDraw={false} />
        </div>

        <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/55 bg-[#130c2b]/85 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase">
            <Crown className="h-3.5 w-3.5" />
            <span>{LEADERSHIP_CONTENT.eyebrow}</span>
          </span>

          <h1 className="font-serif-display mt-4 text-[clamp(2.3rem,4.8vw,4.1rem)] font-semibold leading-[1.04] text-[#f8f4ec]">
            {LEADERSHIP_CONTENT.headline}
          </h1>

          <p className="font-serif-display italic mt-3 text-xl sm:text-2xl text-[#f7d97e]">
            &ldquo;{LEADERSHIP_CONTENT.subline}&rdquo;
          </p>

          <p className="mt-3 text-xs tracking-[0.18em] text-[#c7bfd4] uppercase">
            {EVENT_DATA.department} • {EVENT_DATA.university}
          </p>
        </div>
      </section>

      {/* Old Parchment Editorial Letters Body */}
      <section className="bg-parchment relative py-14 sm:py-20 text-[#1c140d]">
        <div className="mx-auto max-w-[1200px] space-y-16 sm:space-y-24 px-5 sm:px-8 lg:px-12">
          {/* 1. HOD — ARCHED PORTRAIT LEFT + PARCHMENT INVITATION LETTER RIGHT */}
          <article
            ref={(el) => {
              sectionRefs.current[hod.id] = el;
            }}
            className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[380px]">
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
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8a6421] uppercase">
                {hod.roleLabel}
              </span>

              <div className="mt-4 flex items-start gap-4">
                <div className="shrink-0 pt-1 text-[#9a742b]/65">
                  <Quote className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={1.3} />
                </div>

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

              <div className="mt-8 border-t border-[#4a3219]/20 pt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                    {hod.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                    {hod.designation}
                  </p>
                  <p className="mt-1 text-xs text-[#5e4830]">{hod.departmentLine}</p>
                </div>

                <span className="font-script-accent text-3xl sm:text-4xl text-[#8a6421]">
                  {hod.signatureText}
                </span>
              </div>
            </div>
          </article>

          {/* 2. PATRON — DARK ROYAL INDIGO STATIONERY LEFT + TILTED PORTRAIT RIGHT */}
          <article
            ref={(el) => {
              sectionRefs.current[patron.id] = el;
            }}
            className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="order-2 lg:order-1 lg:col-span-7 relative overflow-hidden rounded-3xl border border-[#e6b84c]/45 bg-gradient-to-br from-[#0b071a] via-[#150c2e] to-[#280e3b] p-7 sm:p-10 text-[#f8f4ec] shadow-[0_28px_70px_rgba(23,18,38,0.45)]">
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
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
                      {patron.name}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
                      {patron.designation}
                    </p>
                    <p className="mt-1 text-xs text-[#c7bfd4]">
                      {patron.departmentLine}
                    </p>
                  </div>

                  <span className="font-script-accent text-gold-gradient text-3xl sm:text-4xl">
                    {patron.signatureText}
                  </span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="bg-parchment-card relative mx-auto max-w-[360px] rounded-xl border border-[#9a742b]/65 p-3 shadow-[0_26px_60px_rgba(23,18,38,0.36)]">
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

          {/* 3. PRESIDENT — CENTERED ARCHIVAL SPREAD WITH MEDALLION PORTRAIT */}
          <motion.article
            ref={(el) => {
              sectionRefs.current[president.id] = el;
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: SILK_EASE }}
            className="bg-parchment-card scroll-mt-24 relative rounded-3xl border border-[#9a742b]/50 p-7 sm:p-11 lg:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#9a742b]/22"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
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
                <h2 className="font-serif-display mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                  {president.name}
                </h2>
                <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                  {president.designation}
                </p>
                <p className="mt-1 text-xs text-[#5e4830]">
                  {president.departmentLine}
                </p>
              </div>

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
                  <span className="font-script-accent text-3xl sm:text-4xl text-[#5a1752]">
                    {president.signatureText}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>
    </motion.div>
  );
}

