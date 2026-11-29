import { motion, useReducedMotion } from 'framer-motion';
import { SILK_EASE } from '../../motion/variants';

interface MughalArchFrameProps {
  className?: string;
  animateDraw?: boolean;
}

/**
 * Cusped Mughal Arch (Mehrab / Jharokha) SVG filigree ornament
 * bridging the event poster's golden arch motif with the heritage layout.
 */
export function MughalArchFrame({
  className = '',
  animateDraw = true,
}: MughalArchFrameProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 800 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="mughalGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7D97E" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#E6B84C" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#9A742B" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Outer Cusped Mehrab Arch */}
      <motion.path
        d="M 48 510 L 48 250 C 48 195 85 168 122 152 C 138 118 175 95 215 92 C 242 58 292 42 340 46 C 365 24 388 12 400 8 C 412 12 435 24 460 46 C 508 42 558 58 585 92 C 625 95 662 118 678 152 C 715 168 752 195 752 250 L 752 510"
        stroke="url(#mughalGoldGrad)"
        strokeWidth="1.4"
        initial={
          animateDraw && !prefersReducedMotion
            ? { pathLength: 0, opacity: 0 }
            : { pathLength: 1, opacity: 1 }
        }
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.7, delay: 0.25, ease: SILK_EASE }}
      />

      {/* Inner Double Hairline Arch */}
      <motion.path
        d="M 68 510 L 68 258 C 68 210 100 185 136 170 C 152 138 186 116 224 114 C 250 82 296 66 344 70 C 368 48 388 36 400 32 C 412 36 432 48 456 70 C 504 66 550 82 576 114 C 614 116 648 138 664 170 C 700 185 732 210 732 258 L 732 510"
        stroke="url(#mughalGoldGrad)"
        strokeWidth="0.75"
        strokeDasharray="4 6"
        initial={
          animateDraw && !prefersReducedMotion
            ? { pathLength: 0, opacity: 0 }
            : { pathLength: 1, opacity: 0.75 }
        }
        animate={{ pathLength: 1, opacity: 0.75 }}
        transition={{ duration: 1.9, delay: 0.45, ease: SILK_EASE }}
      />

      {/* Apex Diamond Finial */}
      <motion.path
        d="M 400 2 L 407 11 L 400 20 L 393 11 Z"
        fill="#F7D97E"
        initial={prefersReducedMotion ? { opacity: 0.8 } : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 0.7, delay: 1.2 }}
      />
    </svg>
  );
}

