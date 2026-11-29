import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { EventExperienceItem } from '../../config/eventData';

interface OrbitExperienceCardProps {
  item: EventExperienceItem;
  index: number;
  size: 'lg' | 'md';
  onSelect: (item: EventExperienceItem) => void;
  onHoverChange?: (hovered: boolean) => void;
}

const ACCENT_RING_CLASSES: Record<EventExperienceItem['accentTone'], string> = {
  gold: 'border-[#f7d97e]/60 hover:border-[#fff1c2] shadow-[0_20px_48px_-10px_rgba(12,6,28,0.75),0_0_24px_rgba(230,184,76,0.16)]',
  amber:
    'border-[#e6b84c]/55 hover:border-[#f7d97e] shadow-[0_20px_48px_-10px_rgba(12,6,28,0.75),0_0_24px_rgba(224,122,46,0.16)]',
  plum: 'border-[#e6b84c]/55 hover:border-[#f7d97e] shadow-[0_20px_48px_-10px_rgba(12,6,28,0.75),0_0_28px_rgba(91,24,120,0.3)]',
  violet:
    'border-[#d5b4ff]/45 hover:border-[#f7d97e] shadow-[0_20px_48px_-10px_rgba(12,6,28,0.75),0_0_24px_rgba(124,77,255,0.2)]',
};

/**
 * Individual 3D orbital experience card with layered glassmorphism, metallic border,
 * pointer hover tilt, smooth image zoom, and click-to-inspect trigger.
 */
export function OrbitExperienceCard({
  item,
  index,
  size,
  onSelect,
  onHoverChange,
}: OrbitExperienceCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      prefersReducedMotion ||
      !cardRef.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 12);
  };

  const handleMouseEnter = () => {
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    onHoverChange?.(false);
  };

  const dims =
    size === 'lg'
      ? 'w-[216px] h-[168px]'
      : 'w-[168px] h-[142px]';

  return (
    <motion.div
      animate={
        prefersReducedMotion
          ? undefined
          : { y: [0, index % 2 === 0 ? -5 : 5, 0] }
      }
      transition={{
        duration: 4.2,
        delay: index * 0.3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ perspective: 900 }}
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(item)}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`Inspect ${item.number} ${item.title} (${item.category})`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        data-cursor="interactive"
        className={`group relative ${dims} overflow-hidden rounded-2xl border bg-[#0b071a] text-left transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d97e] ${ACCENT_RING_CLASSES[item.accentTone]}`}
      >
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12]"
        />

        {/* Glass Scrim & Top Specular Reflection */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060310] via-[#0b071a]/52 to-[#070412]/20" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-60"
        />

        {/* Top Row: Number & Inspect Affordance */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
          <span className="rounded-full border border-[#e6b84c]/55 bg-[#070412]/85 px-2 py-0.5 font-serif-display text-[11px] font-semibold text-[#f7d97e] backdrop-blur-sm">
            {item.number}
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412]/80 text-[#f7d97e] opacity-80 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
          </span>
        </div>

        {/* Bottom Glass Text Slab */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5">
          <span className="block truncate text-[8.5px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
            {item.label ? `${item.label} • ` : ''}
            {item.category}
          </span>
          <h4 className="font-serif-display mt-0.5 text-[15px] sm:text-base font-semibold leading-tight text-[#f8f4ec] line-clamp-1">
            {item.title}
          </h4>
          <p className="mt-0.5 text-[10px] leading-snug text-[#dbd3e8] line-clamp-2">
            {item.shortDescription}
          </p>
        </div>
      </motion.button>
    </motion.div>
  );
}
