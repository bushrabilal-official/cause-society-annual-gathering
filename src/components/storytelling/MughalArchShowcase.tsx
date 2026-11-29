import { motion, useReducedMotion } from 'framer-motion';
import { SILK_EASE } from '../../motion/variants';

interface MughalArchShowcaseProps {
  primarySrc: string;
  primaryAlt: string;
  secondarySrc: string;
  secondaryAlt: string;
  secondaryCaption: string;
  archFrameRef: React.RefObject<HTMLDivElement | null>;
  tiltedCardRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Dual-layered storytelling visual:
 * - Cusped Mughal arch SVG mask cutout with double antique-gold borders
 * - Overlapping tilted archival parchment card with brass pin
 */
export function MughalArchShowcase({
  primarySrc,
  primaryAlt,
  secondarySrc,
  secondaryAlt,
  secondaryCaption,
  archFrameRef,
  tiltedCardRef,
}: MughalArchShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto max-w-[490px] pb-10 sm:pb-14">
      <motion.div
        ref={archFrameRef}
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, clipPath: 'inset(18% 0% 0% 0%)' }
        }
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 1.05, ease: SILK_EASE }}
        className="relative will-change-transform"
      >
        <svg
          viewBox="0 0 460 560"
          role="img"
          aria-label={primaryAlt}
          className="w-full h-auto drop-shadow-[0_26px_52px_rgba(32,20,8,0.3)]"
        >
          <defs>
            <clipPath id="introMughalArchClip">
              <path d="M 24 548 L 24 218 C 24 166 56 140 88 124 C 102 92 134 72 168 68 C 192 38 214 22 230 14 C 246 22 268 38 292 68 C 326 72 358 92 372 124 C 404 140 436 166 436 218 L 436 548 Z" />
            </clipPath>
            <linearGradient id="introArchGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9A742B" />
              <stop offset="50%" stopColor="#E6B84C" />
              <stop offset="100%" stopColor="#7A5422" />
            </linearGradient>
          </defs>

          <image
            href={primarySrc}
            width="460"
            height="560"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#introMughalArchClip)"
          />

          <path
            d="M 24 548 L 24 218 C 24 166 56 140 88 124 C 102 92 134 72 168 68 C 192 38 214 22 230 14 C 246 22 268 38 292 68 C 326 72 358 92 372 124 C 404 140 436 166 436 218 L 436 548 Z"
            fill="none"
            stroke="url(#introArchGold)"
            strokeWidth="2.5"
          />
          <path
            d="M 14 554 L 14 214 C 14 158 48 130 82 114 C 98 80 130 60 164 56 C 188 26 212 10 230 4 C 248 10 272 26 296 56 C 330 60 362 80 378 114 C 412 130 446 158 446 214 L 446 554"
            fill="none"
            stroke="#9A742B"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      <div
        ref={tiltedCardRef}
        className="bg-parchment-card absolute -bottom-2 right-0 sm:-right-6 w-44 sm:w-56 rounded-lg border border-[#9a742b]/65 p-2 shadow-[0_24px_54px_rgba(23,18,38,0.42)] will-change-transform"
      >
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full border border-[#f7d97e] bg-gradient-to-br from-[#e6b84c] to-[#7a5422] shadow"
        />
        <div className="overflow-hidden rounded-sm border border-[#4a3219]/25">
          <img
            src={secondarySrc}
            alt={secondaryAlt}
            loading="lazy"
            className="h-32 sm:h-40 w-full object-cover"
          />
        </div>
        <p className="mt-1.5 text-center text-[9.5px] font-semibold tracking-[0.18em] text-[#4a3824] uppercase">
          {secondaryCaption}
        </p>
      </div>
    </div>
  );
}

