import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  HIGHLIGHTS_CONTENT,
  type EventExperienceItem,
} from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { CauseLogo } from '../ui/CauseLogo';
import { OrbitExperienceCard } from './OrbitExperienceCard';
import { ExperienceDetailModal } from './ExperienceDetailModal';

interface ExperienceUniverseOrbitProps {
  onBack: () => void;
}

const TOTAL = HIGHLIGHTS_CONTENT.experiences.length;

/**
 * Interactive 3D Circular Event Universe displaying all 7 confirmed experience cards
 * orbiting a central "2nd Annual Gathering" medallion:
 * - Desktop (`lg+`): Spacious elliptical 3D orbit (Rx 385, Ry 265) via direct rAF transforms
 * - Tablet (`md`): Compact elliptical 3D orbit (Rx 242, Ry 198)
 * - Mobile (`< md`): Curved radial selector dial + synchronized active 3D card
 */
export function ExperienceUniverseOrbit({
  onBack,
}: ExperienceUniverseOrbitProps) {
  const [selectedItem, setSelectedItem] = useState<EventExperienceItem | null>(
    null
  );
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const desktopCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tabletCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const angleOffsetRef = useRef(-Math.PI / 2);

  const experiences = HIGHLIGHTS_CONTENT.experiences;
  const activeMobileItem = experiences[mobileIndex];

  useEffect(() => {
    const applyPositions = (
      refs: Array<HTMLDivElement | null>,
      rx: number,
      ry: number,
      baseAngle: number
    ) => {
      for (let i = 0; i < TOTAL; i++) {
        const el = refs[i];
        if (!el) continue;
        const theta = baseAngle + (i * Math.PI * 2) / TOTAL;
        const x = rx * Math.cos(theta);
        const y = ry * Math.sin(theta);
        const depth = (Math.sin(theta) + 1) / 2; // 0 (back top) -> 1 (front bottom)
        const scale = 0.94 + depth * 0.13;
        const zTranslate = (depth - 0.5) * 90;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(
          2
        )}px), calc(-50% + ${y.toFixed(2)}px), ${zTranslate.toFixed(
          1
        )}px) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(12 + Math.round(depth * 18));
        el.style.opacity = String((0.88 + depth * 0.12).toFixed(2));
      }
    };

    /* Place initial coordinates immediately */
    applyPositions(desktopCardRefs.current, 385, 262, angleOffsetRef.current);
    applyPositions(tabletCardRefs.current, 240, 198, angleOffsetRef.current);

    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!orbitPaused && !isHoveringCard && !selectedItem) {
        angleOffsetRef.current += dt * 0.14; // Calm ~45s full orbital cycle
        applyPositions(
          desktopCardRefs.current,
          385,
          262,
          angleOffsetRef.current
        );
        applyPositions(
          tabletCardRefs.current,
          240,
          198,
          angleOffsetRef.current
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, orbitPaused, isHoveringCard, selectedItem]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: SILK_EASE }}
      className="relative w-full"
    >
      {/* Top Interactive Controls Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#9a742b]/45 bg-[#130c2b]/95 px-4 py-3 text-[#f8f4ec] shadow-lg">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/55 bg-[#070412] px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#f7d97e] uppercase transition-colors hover:border-[#f7d97e] hover:bg-[#1e1240] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Main Card</span>
        </button>

        <span className="hidden sm:inline-block text-[11px] tracking-[0.12em] text-[#dbd3e8]">
          Click any orbiting card for full details •{' '}
          <strong className="text-[#f7d97e]">7 Experiences</strong>
        </span>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setOrbitPaused((p) => !p)}
            aria-label={orbitPaused ? 'Resume orbit' : 'Pause orbit'}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/40 bg-[#070412]/70 px-3.5 py-1.5 text-[11px] font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] cursor-pointer"
          >
            {orbitPaused ? (
              <>
                <Play className="h-3 w-3 fill-current" />
                <span>Resume Orbit</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" />
                <span>Pause Orbit</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* ====================================================================
          DESKTOP 3D CIRCULAR ORBIT (lg+: >= 1024px)
          ==================================================================== */}
      <div
        className="hidden lg:block relative mx-auto h-[740px] w-full max-w-[1160px] rounded-3xl border border-[#9a742b]/45 bg-gradient-to-b from-[#0b071a] via-[#120928] to-[#070412] shadow-[0_34px_90px_-14px_rgba(12,6,28,0.65)] overflow-hidden"
        style={{ perspective: '1600px' }}
      >
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(230, 184, 76, 0.16) 0%, rgba(91, 24, 120, 0.24) 40%, transparent 72%)',
          }}
        />

        {/* Elliptical Dashed Orbital Track Guides */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1160 740"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        >
          <ellipse
            cx="580"
            cy="370"
            rx="385"
            ry="262"
            fill="none"
            stroke="#e6b84c"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            opacity="0.5"
          />
          <ellipse
            cx="580"
            cy="370"
            rx="275"
            ry="185"
            fill="none"
            stroke="#e6b84c"
            strokeWidth="0.75"
            opacity="0.25"
          />
        </svg>

        {/* Central Prominent 2nd Annual Gathering Medallion */}
        <motion.button
          type="button"
          onClick={onBack}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          title="Click to return to main portal card"
          className="group absolute top-1/2 left-1/2 z-[18] -translate-x-1/2 -translate-y-1/2 flex h-[214px] w-[214px] flex-col items-center justify-center rounded-full border-2 border-[#f7d97e]/80 bg-[#0b071a] p-5 text-center shadow-[0_0_60px_rgba(230,184,76,0.28),inset_0_0_24px_rgba(247,217,126,0.18)] cursor-pointer"
        >
          <img
            src={HIGHLIGHTS_CONTENT.mainCard.imageSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full rounded-full object-cover opacity-28 transition-transform duration-700 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-full border border-[#e6b84c]/35"
          />
          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b84c]/60 bg-[#130c2b]/90 p-2">
              <CauseLogo variant="mark" className="h-full w-full" />
            </div>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-[#e6b84c] uppercase">
              CUST • 19 Dec 2026
            </span>
            <h3 className="font-serif-display mt-1 text-xl font-semibold leading-tight text-[#f8f4ec]">
              2nd Annual Gathering
            </h3>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#e6b84c]/45 bg-[#171226]/90 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#f7d97e] uppercase">
              <Sparkles className="h-2.5 w-2.5" />7 Experiences
            </span>
          </div>
        </motion.button>

        {/* 7 Orbiting 3D Experience Cards */}
        {experiences.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              desktopCardRefs.current[idx] = el;
            }}
            className="absolute top-1/2 left-1/2 will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <OrbitExperienceCard
              item={item}
              index={idx}
              size="lg"
              onSelect={setSelectedItem}
              onHoverChange={setIsHoveringCard}
            />
          </div>
        ))}
      </div>

      {/* ====================================================================
          TABLET COMPACT 3D CIRCULAR ORBIT (md: 768px - 1023px)
          ==================================================================== */}
      <div
        className="hidden md:block lg:hidden relative mx-auto h-[590px] w-full rounded-3xl border border-[#9a742b]/45 bg-gradient-to-b from-[#0b071a] via-[#120928] to-[#070412] shadow-[0_28px_70px_-14px_rgba(12,6,28,0.65)] overflow-hidden"
        style={{ perspective: '1300px' }}
      >
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 720 590"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        >
          <ellipse
            cx="360"
            cy="295"
            rx="240"
            ry="198"
            fill="none"
            stroke="#e6b84c"
            strokeWidth="1"
            strokeDasharray="5 7"
            opacity="0.48"
          />
        </svg>

        <button
          type="button"
          onClick={onBack}
          className="absolute top-1/2 left-1/2 z-[18] -translate-x-1/2 -translate-y-1/2 flex h-[152px] w-[152px] flex-col items-center justify-center rounded-full border-2 border-[#f7d97e]/80 bg-[#0b071a]/95 p-3 text-center shadow-[0_0_45px_rgba(230,184,76,0.28)] cursor-pointer"
        >
          <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#130c2b] p-1.5">
            <CauseLogo variant="mark" className="h-full w-full" />
          </div>
          <span className="text-[8px] font-semibold tracking-[0.2em] text-[#e6b84c] uppercase">
            2nd Edition
          </span>
          <h3 className="font-serif-display mt-0.5 text-sm font-semibold leading-tight text-[#f8f4ec]">
            Annual Gathering
          </h3>
        </button>

        {experiences.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              tabletCardRefs.current[idx] = el;
            }}
            className="absolute top-1/2 left-1/2 will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <OrbitExperienceCard
              item={item}
              index={idx}
              size="md"
              onSelect={setSelectedItem}
              onHoverChange={setIsHoveringCard}
            />
          </div>
        ))}
      </div>

      {/* ====================================================================
          MOBILE INTERACTIVE RADIAL WHEEL + 3D SPOTLIGHT CARD (< md)
          ==================================================================== */}
      <div className="md:hidden rounded-3xl border border-[#9a742b]/50 bg-gradient-to-b from-[#0b071a] via-[#130c2b] to-[#070412] p-5 text-[#f8f4ec] shadow-2xl">
        {/* Central Mini Core */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f7d97e]/65 bg-[#130c2b] p-2.5 shadow-[0_0_24px_rgba(230,184,76,0.28)]">
            <CauseLogo variant="mark" className="h-full w-full" />
          </div>
          <h3 className="font-serif-display mt-2 text-2xl font-semibold text-[#f8f4ec]">
            The 2nd Annual Gathering
          </h3>
          <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#f7d97e] uppercase">
            Select Any Orbit Experience (01 – 07)
          </p>
        </div>

        {/* Radial Orbital Selector Ring Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {experiences.map((exp, idx) => {
            const isActive = idx === mobileIndex;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setMobileIndex(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#f7d97e] bg-[#4a154b] text-[#f7d97e] shadow-[0_0_18px_rgba(247,217,126,0.3)] scale-105'
                    : 'border-[#e6b84c]/30 bg-[#070412]/70 text-[#dbd3e8]'
                }`}
              >
                <span className="font-serif-display">{exp.number}</span>
                <span className="max-w-[92px] truncate text-[10px]">
                  {exp.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Synchronized Active Experience Card */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileItem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="overflow-hidden rounded-2xl border border-[#e6b84c]/50 bg-[#070412]"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={activeMobileItem.imageSrc}
                  alt={activeMobileItem.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/40 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full border border-[#e6b84c]/55 bg-[#070412]/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
                  {activeMobileItem.number} / 0{TOTAL}
                </span>
                <button
                  type="button"
                  aria-label="Inspect full experience card"
                  onClick={() => setSelectedItem(activeMobileItem)}
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#070412]/80 text-[#f7d97e] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="p-5">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                  {activeMobileItem.label
                    ? `${activeMobileItem.label} • ${activeMobileItem.category}`
                    : activeMobileItem.category}
                </span>
                <h4 className="font-serif-display mt-1 text-2xl font-semibold text-[#f8f4ec]">
                  {activeMobileItem.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#dbd3e8]">
                  {activeMobileItem.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#e6b84c]/18 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileIndex((prev) => (prev - 1 + TOTAL) % TOTAL)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#e6b84c]/40 px-3 py-1 text-xs text-[#f7d97e] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(activeMobileItem)}
                    className="text-[11px] font-semibold tracking-[0.12em] text-[#f7d97e] uppercase underline underline-offset-4 cursor-pointer"
                  >
                    Full Detail
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileIndex((prev) => (prev + 1) % TOTAL)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#e6b84c]/40 px-3 py-1 text-xs text-[#f7d97e] cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Selected Experience Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <ExperienceDetailModal
            items={experiences}
            selectedItem={selectedItem}
            onClose={() => setSelectedItem(null)}
            onSelect={setSelectedItem}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
