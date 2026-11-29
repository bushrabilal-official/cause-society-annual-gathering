import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand, ImageOff, Play } from 'lucide-react';
import { MEMORIES_CONTENT, type MemoryPhotoItem } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { MemoriesLightbox } from '../components/memories/MemoriesLightbox';

function MemoryTile({
  item,
  index,
  onClick,
}: {
  item: MemoryPhotoItem;
  index: number;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  /* Clean non-overlapping 12-column editorial proportions */
  const spanClasses =
    index === 0 || index === 5
      ? 'lg:col-span-7'
      : index === 1 || index === 4
        ? 'lg:col-span-5'
        : 'lg:col-span-6';

  const isArch = item.layoutVariant === 'arch';
  const shapeClass = isArch ? 'arch-card-top' : 'rounded-2xl';
  const isVideo = item.mediaType === 'video';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.07, 0.35),
        ease: EDITORIAL_EASE,
      }}
      aria-label={`Inspect memory: ${item.title}`}
      className={`group relative ${spanClasses} ${shapeClass} h-[300px] sm:h-[340px] lg:h-[360px] overflow-hidden border border-[#e6b84c]/35 bg-[#130c2b] text-left shadow-[0_24px_60px_rgba(7,4,18,0.6)] cursor-pointer`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#c7bfd4]">
          <ImageOff className="mb-2 h-6 w-6 text-[#e6b84c]" />
          <span className="text-xs">{item.title}</span>
        </div>
      ) : (
        <img
          src={item.thumbnailSrc ?? item.src}
          alt={item.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/42 to-transparent" />

      {/* Center Expand/Play Button on Arch Tiles so Semicircular Corners Never Clip Pills */}
      <div
        className={`absolute flex items-center justify-center ${isArch
            ? 'top-5 left-1/2 -translate-x-1/2'
            : 'top-4 right-4'
          }`}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/55 bg-[#070412]/80 text-[#f7d97e] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          {isVideo ? (
            <Play className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Expand className="h-3.5 w-3.5" />
          )}
        </span>
      </div>

      {/* Category Capsule Seated Safely in Flat Bottom Container (Zero Arch Clipping) */}
      <div className="absolute bottom-5 left-5 right-5">
        <span className="inline-block rounded-full border border-[#e6b84c]/45 bg-[#070412]/80 px-3 py-1 text-[9.5px] font-semibold tracking-[0.15em] text-[#f7d97e] uppercase backdrop-blur-sm">
          {item.category}
        </span>
        <h4 className="font-serif-display mt-2 text-xl sm:text-2xl font-semibold text-[#f8f4ec]">
          {item.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[#dbd3e8] line-clamp-2">
          {item.caption}
        </p>
      </div>
    </motion.button>
  );
}

/**
 * Phase 7 — Part 1: Previous Gathering Introduction, Featured Memory & Clean Gallery Mosaic
 * Filter buttons removed per user feedback; non-overlapping responsive CSS Grid.
 */
export function MemoriesArchive() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const featuredImgRef = useRef<HTMLImageElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const photos = MEMORIES_CONTENT.gallery;

  useEffect(() => {
    if (prefersReducedMotion || !featuredRef.current || !featuredImgRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        featuredImgRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, featuredRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="memories" tone="dark" className="py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#e6b84c]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="bg-paper-patina-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 space-y-12 sm:space-y-16">
        {/* 1. Previous Gathering Introduction */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-[#e6b84c]/22 pb-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mb-3 inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#e6b84c]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                {MEMORIES_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {MEMORIES_CONTENT.headline}
            </motion.h2>

            <p className="font-serif-display italic mt-2 text-xl sm:text-2xl text-[#f7d97e]">
              &ldquo;{MEMORIES_CONTENT.subline}&rdquo;
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#e6b84c] uppercase">
              {MEMORIES_CONTENT.introTitle}
            </h3>
            <p className="mt-2 text-sm leading-[1.72] text-[#dbd3e8]">
              {MEMORIES_CONTENT.introCopy}
            </p>
          </div>
        </div>

        {/* 2. Featured Memory Composition */}
        <motion.div
          ref={featuredRef}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, clipPath: 'inset(7% 0% 0% 0% round 1.5rem)' }
          }
          whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: SILK_EASE }}
          className="relative h-[320px] sm:h-[420px] lg:h-[460px] overflow-hidden rounded-3xl border border-[#e6b84c]/45 bg-[#070412] shadow-[0_28px_70px_rgba(7,4,18,0.75)]"
        >
          <img
            ref={featuredImgRef}
            src={MEMORIES_CONTENT.featuredMemory.src}
            alt={MEMORIES_CONTENT.featuredMemory.alt}
            loading="lazy"
            className="absolute -top-[8%] h-[116%] w-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/48 to-transparent" />

          <div className="absolute top-5 left-5 sm:top-7 sm:left-8">
            <span className="rounded-full border border-[#e6b84c]/55 bg-[#070412]/80 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#f7d97e] uppercase backdrop-blur-sm">
              {MEMORIES_CONTENT.featuredMemory.eyebrow}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 max-w-2xl">
            <h3 className="font-serif-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#f8f4ec]">
              {MEMORIES_CONTENT.featuredMemory.title}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#dbd3e8]">
              {MEMORIES_CONTENT.featuredMemory.caption}
            </p>
          </div>
        </motion.div>

        {/* 3. Non-Overlapping Editorial Mosaic Gallery (No Filters) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {photos.map((item, idx) => (
            <MemoryTile
              key={item.id}
              item={item}
              index={idx}
              onClick={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Memories Lightbox */}
      <MemoriesLightbox
        items={photos}
        selectedIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </SectionShell>
  );
}
