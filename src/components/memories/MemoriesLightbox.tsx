import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import type { MemoryPhotoItem } from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';

interface MemoriesLightboxProps {
  items: MemoryPhotoItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Fullscreen accessible lightbox for Previous Gathering Memories:
 * Supports keyboard navigation (Escape, ArrowLeft, ArrowRight), Prev/Next buttons,
 * touch-friendly targets, and graceful fallback if an image fails to load.
 */
export function MemoriesLightbox({
  items,
  selectedIndex,
  onClose,
  onSelectIndex,
}: MemoriesLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    setImageError(false);
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex + 1) % items.length);
  }, [selectedIndex, items.length, onSelectIndex]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex - 1 + items.length) % items.length);
  }, [selectedIndex, items.length, onSelectIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, onClose, handleNext, handlePrev]);

  return (
    <AnimatePresence>
      {activeItem && selectedIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Memory lightbox: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[97] flex items-center justify-center bg-[#070412]/94 p-3 sm:p-8 backdrop-blur-lg"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: SILK_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#e6b84c]/45 bg-[#0b071a] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#e6b84c]/20 px-4 sm:px-6 py-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase">
                  0{selectedIndex + 1} / 0{items.length}
                </span>
                <span className="rounded-full border border-[#e6b84c]/35 bg-[#130c2b] px-3 py-0.5 text-[10px] font-medium text-[#eae4f2]">
                  {activeItem.category}
                </span>
              </div>

              <button
                type="button"
                aria-label="Close memories lightbox"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#130c2b] text-[#f8f4ec] hover:border-[#f7d97e] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex items-center justify-center bg-[#070412] min-h-[280px] sm:min-h-[460px] max-h-[68vh]">
              {imageError ? (
                <div className="flex flex-col items-center justify-center p-10 text-center text-[#c7bfd4]">
                  <ImageOff className="mb-3 h-8 w-8 text-[#e6b84c]" />
                  <p className="text-sm font-medium text-[#f8f4ec]">
                    Memory image unavailable
                  </p>
                  <p className="mt-1 text-xs">{activeItem.title}</p>
                </div>
              ) : activeItem.mediaType === 'video' ? (
                <video
                  key={activeItem.id}
                  src={activeItem.videoUrl ?? activeItem.src}
                  poster={activeItem.thumbnailSrc}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[66vh] w-full max-w-4xl object-contain bg-black"
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.src}
                    alt={activeItem.title}
                    onError={() => setImageError(true)}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0.45, scale: 0.98 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="max-h-[66vh] w-auto object-contain"
                  />
                </AnimatePresence>
              )}

              <button
                type="button"
                aria-label="Previous memory"
                onClick={handlePrev}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412]/85 text-[#f8f4ec] transition-colors hover:border-[#f7d97e] hover:text-[#f7d97e] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Next memory"
                onClick={handleNext}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412]/85 text-[#f8f4ec] transition-colors hover:border-[#f7d97e] hover:text-[#f7d97e] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e6b84c]/20 px-4 sm:px-6 py-4">
              <div>
                <h4 className="font-serif-display text-xl font-semibold text-[#f8f4ec]">
                  {activeItem.title}
                </h4>
                <p className="text-xs text-[#c7bfd4]">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Select memory ${idx + 1}`}
                    onClick={() => onSelectIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === selectedIndex
                        ? 'w-6 bg-[#f7d97e]'
                        : 'w-2 bg-[#f8f4ec]/30 hover:bg-[#f8f4ec]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
