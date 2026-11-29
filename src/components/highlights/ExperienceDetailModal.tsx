import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import type { EventExperienceItem } from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';

interface ExperienceDetailModalProps {
  items: EventExperienceItem[];
  selectedItem: EventExperienceItem | null;
  onClose: () => void;
  onSelect: (item: EventExperienceItem) => void;
}

/**
 * Editorial detail modal opened when clicking any of the 7 orbit experience cards.
 * Supports keyboard cycling (Escape, ArrowLeft, ArrowRight) and Lenis pause.
 */
export function ExperienceDetailModal({
  items,
  selectedItem,
  onClose,
  onSelect,
}: ExperienceDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  const currentIndex = selectedItem
    ? items.findIndex((i) => i.id === selectedItem.id)
    : -1;

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex >= 0) {
        onSelect(items[(currentIndex + 1) % items.length]);
      }
      if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        onSelect(items[(currentIndex - 1 + items.length) % items.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, currentIndex, items, onClose, onSelect, lenis]);

  if (!selectedItem) return null;

  const handlePrev = () => {
    onSelect(items[(currentIndex - 1 + items.length) % items.length]);
  };

  const handleNext = () => {
    onSelect(items[(currentIndex + 1) % items.length]);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedItem.title} experience details`}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[97] flex items-start sm:items-center justify-center overflow-y-auto overscroll-contain bg-[#070412]/88 p-4 sm:p-6 backdrop-blur-md"
    >
      <motion.div
        key={selectedItem.id}
        initial={
          prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 14 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
        }
        transition={{ duration: 0.38, ease: SILK_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e6b84c]/55 bg-gradient-to-br from-[#130c2b] via-[#0b071a] to-[#1a0b2e] text-[#f8f4ec] shadow-[0_32px_90px_rgba(4,2,14,0.92)]"
      >
        <button
          type="button"
          aria-label="Close experience detail"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#070412]/85 text-[#f8f4ec] transition-colors hover:border-[#f7d97e] hover:bg-[#1e1240] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Header */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden border-b border-[#e6b84c]/25">
          <img
            src={selectedItem.imageSrc}
            alt={selectedItem.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b071a] via-[#0b071a]/35 to-transparent" />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#e6b84c]/55 bg-[#070412]/82 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            <span>
              {selectedItem.number} / 0{items.length}
            </span>
          </div>
        </div>

        {/* Copy & Controls */}
        <div className="p-6 sm:p-8">
          <span className="inline-block rounded-full border border-[#e6b84c]/40 bg-[#171226] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#f7d97e] uppercase">
            {selectedItem.label
              ? `${selectedItem.label} • ${selectedItem.category}`
              : selectedItem.category}
          </span>

          <h3 className="font-serif-display mt-3 text-2xl sm:text-4xl font-semibold text-[#f8f4ec]">
            {selectedItem.title}
          </h3>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="mt-3 text-sm sm:text-base leading-[1.75] text-[#dbd3e8]"
          >
            {selectedItem.description}
          </motion.p>

          <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#e6b84c]/20 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous experience"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/45 bg-[#130c2b] px-3.5 py-2 text-xs font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] hover:bg-[#221447] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                aria-label="Next experience"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/45 bg-[#130c2b] px-3.5 py-2 text-xs font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] hover:bg-[#221447] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#e6b84c]/35 bg-transparent px-4 py-2 text-xs font-medium text-[#c7bfd4] transition-colors hover:border-[#f7d97e] hover:text-[#f8f4ec] cursor-pointer"
            >
              Back to Universe
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
