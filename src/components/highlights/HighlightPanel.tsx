import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock3 } from 'lucide-react';
import type { EventHighlightItem } from '../../config/eventData';
import { SILK_EASE } from '../../motion/variants';

interface HighlightPanelProps {
  item: EventHighlightItem;
  variant: 'spotlight' | 'arch';
  colSpanClass?: string;
}

/**
 * Reusable editorial showcase panel for Event Highlights.
 */
export function HighlightPanel({
  item,
  variant,
  colSpanClass = '',
}: HighlightPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const isConfirmed = item.status === 'confirmed';

  if (variant === 'spotlight') {
    return (
      <motion.article
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: 'inset(8% 0% 0% 0% round 1.25rem)' }
        }
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1.25rem)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: SILK_EASE }}
        className={`highlight-stagger-card group relative ${colSpanClass} h-[340px] sm:h-[410px] overflow-hidden rounded-[20px] border border-[#9a742b]/50 bg-[#130c2b] shadow-[0_22px_54px_-14px_rgba(23,18,38,0.42)]`}
      >
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/55 to-[#070412]/15" />

        <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
          <span className="font-serif-display text-2xl font-semibold text-[#f7d97e]">
            {item.number}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-sm ${
              isConfirmed
                ? 'border-[#e6b84c]/55 bg-[#0e0a18]/80 text-[#f7d97e]'
                : 'border-[#f8f4ec]/30 bg-[#0e0a18]/75 text-[#dbd3e8]'
            }`}
          >
            {isConfirmed ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : (
              <Clock3 className="h-3 w-3" />
            )}
            {item.statusLabel}
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <p className="text-[10.5px] font-semibold tracking-[0.22em] text-[#e6b84c] uppercase">
            {item.subtitle}
          </p>
          <h3 className="font-serif-display mt-1 text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
            {item.title}
          </h3>
          <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-[#dbd3e8]">
            {item.description}
          </p>
        </div>
      </motion.article>
    );
  }

  return (
    <article
      className={`highlight-stagger-card arch-card-top group relative ${colSpanClass} h-[395px] sm:h-[425px] overflow-hidden border border-[#9a742b]/50 bg-[#130c2b] shadow-[0_22px_54px_-14px_rgba(23,18,38,0.4)]`}
    >
      <img
        src={item.imageSrc}
        alt={item.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/55 to-[#070412]/10" />

      {/* Centered Numeral Only Near Arch Crown (Zero Edge/Capsule Clipping) */}
      <div className="absolute top-5 inset-x-0 flex justify-center">
        <span className="font-serif-display rounded-full border border-[#e6b84c]/40 bg-[#0e0a18]/75 px-3 py-0.5 text-sm font-semibold text-[#f7d97e]/95 backdrop-blur-sm">
          {item.number}
        </span>
      </div>

      {/* Status Capsule Placed Safely in Full-Width Flat Bottom Area */}
      <div className="absolute bottom-5 left-5 right-5">
        <div className="mb-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm ${
              isConfirmed
                ? 'border-[#e6b84c]/60 bg-[#0e0a18]/85 text-[#f7d97e]'
                : 'border-[#f8f4ec]/30 bg-[#0e0a18]/78 text-[#dbd3e8]'
            }`}
          >
            {isConfirmed ? (
              <CheckCircle2 className="h-3 w-3 shrink-0" />
            ) : (
              <Clock3 className="h-3 w-3 shrink-0" />
            )}
            {item.statusLabel}
          </span>
        </div>
        <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#e6b84c] uppercase">
          {item.subtitle}
        </span>
        <h3 className="font-serif-display mt-1 text-xl sm:text-2xl font-semibold text-[#f8f4ec]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#dbd3e8]">
          {item.description}
        </p>
      </div>
    </article>
  );
}
