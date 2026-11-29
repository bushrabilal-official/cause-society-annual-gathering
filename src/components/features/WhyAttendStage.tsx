import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import type { WhyAttendItem } from '../../config/eventData';
import { SILK_EASE } from '../../motion/variants';

interface WhyAttendStageProps {
  activeItem: WhyAttendItem;
  activeIndex: number;
  totalItems: number;
  onSelectIndex?: (index: number) => void;
}

/**
 * Sticky arched-top visual stage for the Why Attend ("About") section:
 * Stays pinned smoothly within the section while scrolling through all 6 headings,
 * featuring crossfade + subtle scale/curtain reveal, hover 3D tilt, and progress dots.
 */
export function WhyAttendStage({
  activeItem,
  activeIndex,
  totalItems,
  onSelectIndex,
}: WhyAttendStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion ||
      !stageRef.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(-py * 6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative mx-auto w-full max-w-[430px]"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX: smoothRotateX, rotateY: smoothRotateY }
        }
        className="relative"
      >
        {/* Decorative Offset Arch Hairline */}
        <div
          aria-hidden="true"
          className="arch-card-top absolute -inset-3 border border-[#e6b84c]/28 pointer-events-none"
        />

        <div className="arch-card-top relative md:h-[430px] lg:h-[490px] xl:h-[520px] w-full overflow-hidden border border-[#e6b84c]/55 bg-[#130c2b] shadow-[0_28px_70px_rgba(7,4,18,0.82)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      scale: 1.06,
                      clipPath: 'inset(7% 0% 0% 0%)',
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                clipPath: 'inset(0% 0% 0% 0%)',
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.5, ease: SILK_EASE }}
              className="relative h-full w-full"
            >
              <img
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/38 to-transparent" />

              {/* Top Centered Counter Inside Arch Apex (Zero Side-Curve Clipping) */}
              <div className="absolute top-5 inset-x-0 flex justify-center">
                <span className="rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase backdrop-blur-sm">
                  0{activeIndex + 1} / 0{totalItems}
                </span>
              </div>

              {/* Bottom Stage Caption */}
              <div className="absolute bottom-6 left-6 right-6 lg:bottom-7 lg:left-7 lg:right-7">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase">
                      {activeItem.tag}
                    </span>
                    <h4 className="font-serif-display mt-2 text-xl lg:text-2xl font-semibold text-[#f8f4ec]">
                      {activeItem.title}
                    </h4>
                  </div>
                  <span className="font-serif-display text-3xl lg:text-4xl font-semibold text-[#f7d97e]/45 select-none shrink-0">
                    {activeItem.number}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#dbd3e8] line-clamp-3">
                  {activeItem.description}
                </p>

                {/* Synced 6-Step Indicator Dots */}
                <div className="mt-4 flex items-center gap-1.5">
                  {Array.from({ length: totalItems }).map((_, dotIdx) => {
                    const isCurrent = dotIdx === activeIndex;
                    return (
                      <button
                        key={dotIdx}
                        type="button"
                        aria-label={`Jump to highlight ${dotIdx + 1}`}
                        onClick={() => onSelectIndex?.(dotIdx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isCurrent
                            ? 'w-7 bg-[#f7d97e]'
                            : 'w-2 bg-[#f8f4ec]/30 hover:bg-[#f8f4ec]/65'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
