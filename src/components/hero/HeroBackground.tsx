import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SILK_EASE } from '../../motion/variants';
import { ensureGsapRegistered, gsap } from '../../motion/gsapConfig';
import { MughalArchFrame } from '../ui/MughalArchFrame';

interface HeroBackgroundProps {
  imageSrc: string;
  imageAlt: string;
  triggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Multi-layered atmospheric hero backdrop:
 * - Hardware-accelerated GSAP ScrollTrigger depth parallax with top/bottom overscan
 *   so scrolling never exposes gaps or fights Framer Motion transforms.
 * - Balanced scrim keeping AVIOR Marquee architecture crisp on the right while ensuring
 *   high contrast on the left editorial column.
 */
export function HeroBackground({
  imageSrc,
  imageAlt,
  triggerRef,
}: HeroBackgroundProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !triggerRef.current || !parallaxRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxRef.current,
        { yPercent: -4 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
          },
        }
      );
    }, triggerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, triggerRef]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Pre-oversized container (-8% top/bottom) so parallax never reveals an edge */}
      <div
        ref={parallaxRef}
        className="absolute -top-[8%] -bottom-[8%] inset-x-0 lg:left-[10%] will-change-transform lg:[mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_100%)]"
      >
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          initial={prefersReducedMotion ? false : { opacity: 0.72 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: SILK_EASE }}
          className="h-full w-full object-cover object-[center_28%]"
        />
      </div>

      {/* Editorial Multi-Stop Contrast Scrims (Preserving right-side AVIOR facade & pediment) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070412] via-[#0b071a]/78 to-[#0b071a]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070412]/95 via-transparent to-[#070412]/65" />

      {/* Static Atmospheric Radial Glows (No costly blur repaint on scroll) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 36%, rgba(91, 24, 120, 0.24) 0%, transparent 45%), radial-gradient(circle at 78% 62%, rgba(224, 122, 46, 0.14) 0%, transparent 45%)',
        }}
      />

      {/* Cusped Mughal Arch Filigree Ornament */}
      <div className="absolute inset-x-0 top-10 mx-auto max-w-[1220px] opacity-35 lg:opacity-50">
        <MughalArchFrame className="mx-auto w-[92%] max-w-[940px]" />
      </div>

      {/* Subtle Ambient Floating Golden Embers (Desktop only for mobile battery/FPS) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="hidden sm:block absolute inset-0">
          {[
            { left: '10%', top: '28%', delay: 0, dur: 6.4 },
            { left: '30%', top: '68%', delay: 1.1, dur: 7.4 },
            { left: '49%', top: '22%', delay: 2.0, dur: 8.1 },
            { left: '72%', top: '44%', delay: 0.7, dur: 6.9 },
            { left: '86%', top: '30%', delay: 2.6, dur: 7.6 },
          ].map((dot, idx) => (
            <motion.span
              key={idx}
              style={{ left: dot.left, top: dot.top }}
              animate={{
                y: [0, -22, 0],
                opacity: [0.18, 0.72, 0.18],
              }}
              transition={{
                duration: dot.dur,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#f7d97e]"
            />
          ))}
        </div>
      )}

      {/* Subtle Old Paper Patina & Film Grain */}
      <div className="bg-paper-patina-dark absolute inset-0" />
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
