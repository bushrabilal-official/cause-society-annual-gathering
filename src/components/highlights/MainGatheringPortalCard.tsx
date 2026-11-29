import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Calendar, Compass, MapPin, Sparkles } from 'lucide-react';
import { EVENT_DATA, HIGHLIGHTS_CONTENT } from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { CauseLogo } from '../ui/CauseLogo';

interface MainGatheringPortalCardProps {
  onExplore: () => void;
}

/**
 * Initial centerpiece portal card for Event Highlights ("The 2nd Annual Gathering"):
 * Features 3D pointer hover tilt, glossy specular light reflection, layered
 * skeuomorphic antique-gold rim, glassmorphic dark surface, and gentle floating motion.
 */
export function MainGatheringPortalCard({
  onExplore,
}: MainGatheringPortalCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mainCard } = HIGHLIGHTS_CONTENT;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(35);

  const smoothRotateX = useSpring(rotateX, { stiffness: 170, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 170, damping: 22 });
  const smoothSheenX = useSpring(sheenX, { stiffness: 140, damping: 24 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 140, damping: 24 });

  const specularGradient = useMotionTemplate`radial-gradient(circle 340px at ${smoothSheenX}% ${smoothSheenY}%, rgba(255, 241, 194, 0.24) 0%, rgba(230, 184, 76, 0.08) 42%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      prefersReducedMotion ||
      !cardRef.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 11);
    rotateX.set(-(py - 0.5) * 9);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    sheenX.set(50);
    sheenY.set(35);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: 'blur(4px)' }
      }
      transition={{ duration: 0.55, ease: SILK_EASE }}
      className="mx-auto w-full max-w-[820px]"
      style={{ perspective: 1500 }}
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.button
          ref={cardRef}
          type="button"
          onClick={onExplore}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          aria-label="Explore The 2nd Annual Gathering seven experiences in 3D universe"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: smoothRotateX,
                  rotateY: smoothRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          data-cursor="interactive"
          className="group relative block w-full rounded-[2rem] p-[3px] text-left cursor-pointer shadow-[0_36px_90px_-18px_rgba(12,6,28,0.68),0_14px_32px_-12px_rgba(154,116,43,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d97e]"
        >
          {/* Skeuomorphic Metallic Gold Outer Bezel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#f7d97e] via-[#8a6421] to-[#e6b84c] opacity-90"
          />

          {/* Inner Layered Card Surface */}
          <div className="relative overflow-hidden rounded-[1.85rem] bg-[#0b071a] text-[#f8f4ec]">
            {/* Embossed Skeuomorphic Corner Brass Rivets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 z-30 h-2.5 w-2.5 rounded-full border border-[#fff1c2]/60 bg-gradient-to-br from-[#f7d97e] to-[#7a5422] shadow"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 z-30 h-2.5 w-2.5 rounded-full border border-[#fff1c2]/60 bg-gradient-to-br from-[#f7d97e] to-[#7a5422] shadow"
            />

            {/* Hero Background Photo + Parallax Zoom */}
            <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden">
              <img
                src={mainCard.imageSrc}
                alt={mainCard.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />

              {/* Multi-layered Cinematic Lighting & Glossy Reflection */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/62 to-[#070412]/35" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070412]/85 via-transparent to-[#070412]/70" />
              <motion.div
                aria-hidden="true"
                style={{ backgroundImage: specularGradient }}
                className="pointer-events-none absolute inset-0 opacity-80"
              />

              {/* Hairline Glossy Rim Inside Glass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-[#f7d97e]/25"
              />

              {/* Top Centered Crest & Date Pill */}
              <div className="absolute top-6 inset-x-6 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/55 bg-[#070412]/78 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  <span>{mainCard.eyebrow}</span>
                </span>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#130c2b]/85 p-2 backdrop-blur-md shadow-lg">
                  <CauseLogo variant="mark" className="h-full w-full" />
                </div>
              </div>

              {/* Center-Bottom Glassmorphic Content Slab */}
              <div
                className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 rounded-2xl border border-[#e6b84c]/35 bg-[#0b071a]/75 p-5 sm:p-7 backdrop-blur-md shadow-[0_18px_45px_rgba(4,2,14,0.8)]"
                style={
                  prefersReducedMotion ? undefined : { transform: 'translateZ(26px)' }
                }
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-medium tracking-[0.16em] text-[#dbd3e8] uppercase">
                      <span className="inline-flex items-center gap-1.5 text-[#f7d97e]">
                        <Calendar className="h-3 w-3" />
                        {EVENT_DATA.schedule.dateShort}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-[#e6b84c]" />
                        {EVENT_DATA.venue.name}, {EVENT_DATA.venue.city}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-2 text-2xl sm:text-4xl font-semibold leading-[1.06] text-[#f8f4ec]">
                      {mainCard.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#dbd3e8]">
                      {mainCard.description}
                    </p>
                  </div>

                  {/* Interactive Explore Portal CTA Pill */}
                  <div className="shrink-0 flex flex-col items-start sm:items-end gap-1.5">
                    <motion.span
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#f7d97e]/85 bg-gradient-to-b from-[#5d1a5e] to-[#2e0b36] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#f8f4ec] uppercase shadow-[0_10px_28px_rgba(230,184,76,0.28)] transition-transform duration-300 group-hover:scale-[1.04]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f7d97e]/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                      <Compass className="relative z-10 h-4 w-4 text-[#f7d97e]" />
                      <span className="relative z-10">{mainCard.ctaLabel}</span>
                    </motion.span>
                    <span className="text-[10px] tracking-[0.12em] text-[#c7bfd4]">
                      {mainCard.ctaHint}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
