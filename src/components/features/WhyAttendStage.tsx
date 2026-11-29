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
}

/**
 * Sticky arched-top visual stage for the Why Attend section with subtle
 * desktop 3D tilt response and smooth AnimatePresence crossfades.
 */
export function WhyAttendStage({
  activeItem,
  activeIndex,
  totalItems,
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
    rotateY.set(px * 7);
    rotateX.set(-py * 7);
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
      className="relative mx-auto max-w-[430px]"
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

        <div className="arch-card-top relative h-[520px] w-full overflow-hidden border border-[#e6b84c]/55 bg-[#130c2b] shadow-[0_28px_70px_rgba(7,4,18,0.82)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 1.06 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.55, ease: SILK_EASE }}
              className="relative h-full w-full"
            >
              <img
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/32 to-transparent" />

              {/* Top Centered Counter Inside Arch Apex (Zero Side-Curve Clipping) */}
              <div className="absolute top-5 inset-x-0 flex justify-center">
                <span className="rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#f7d97e] uppercase backdrop-blur-sm">
                  0{activeIndex + 1} / 0{totalItems}
                </span>
              </div>

              {/* Bottom Stage Caption */}
              <div className="absolute bottom-7 left-7 right-7">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full border border-[#e6b84c]/45 bg-[#0e0a18]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase">
                      {activeItem.tag}
                    </span>
                    <h4 className="font-serif-display mt-2.5 text-2xl font-semibold text-[#f8f4ec]">
                      {activeItem.title}
                    </h4>
                  </div>
                  <span className="font-serif-display text-4xl font-semibold text-[#f7d97e]/45 select-none shrink-0">
                    {activeItem.number}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#dbd3e8]">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

