import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Landmark,
  MapPin,
  Music,
  Sparkles,
} from 'lucide-react';
import {
  HERO_QUICK_STRIP,
  HERO_SLIDES,
  type QuickHighlight,
} from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import { HeroBackground } from '../components/hero/HeroBackground';
import { HeroContent } from '../components/hero/HeroContent';

interface HeroSectionProps {
  onOpenPosterModal: () => void;
  onRegisterClick: () => void;
  onOpenAlumniPage: () => void;
  onOpenFacultyCard: () => void;
}

function renderStripIcon(iconName: QuickHighlight['iconName']) {
  const cls =
    'h-5 w-5 text-[#9a742b] transition-transform duration-300 group-hover:scale-110';
  switch (iconName) {
    case 'calendar':
      return <Calendar className={cls} strokeWidth={1.6} />;
    case 'clock':
      return <Clock className={cls} strokeWidth={1.6} />;
    case 'landmark':
      return <Landmark className={cls} strokeWidth={1.6} />;
    case 'mapPin':
      return <MapPin className={cls} strokeWidth={1.6} />;
    case 'music':
      return <Music className={cls} strokeWidth={1.6} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.6} />;
  }
}

/**
 * Phase 2 Cinematic Hero Experience:
 * Houses the HeroContent and the floating 6-column parchment quick-facts card
 * directly inside the Hero stage with clean breathing space above and below.
 */
export function HeroSection({
  onOpenPosterModal,
  onRegisterClick,
  onOpenAlumniPage,
  onOpenFacultyCard,
}: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const heroContainerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const activeSlide = HERO_SLIDES[activeSlideIndex];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleExploreClick = () => {
    scrollToTarget('#about');
  };

  return (
    <section id="hero" ref={heroContainerRef} className="relative bg-[#070412]">
      <div className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-12">
        <HeroBackground
          imageSrc={activeSlide.imageSrc}
          imageAlt={activeSlide.imageAlt}
          triggerRef={heroContainerRef}
        />

        {/* Upper Hero Editorial & Countdown */}
        <div className="my-auto py-4">
          <HeroContent
            activeSlide={activeSlide}
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={setActiveSlideIndex}
            onRegisterClick={onRegisterClick}
            onExploreClick={handleExploreClick}
            onOpenPosterModal={onOpenPosterModal}
            onOpenAlumniPage={onOpenAlumniPage}
            onOpenFacultyCard={onOpenFacultyCard}
          />
        </div>

        {/* 6-Column Parchment Quick-Facts Card Seated Inside Hero With Clean Top & Bottom Breathing Room */}
        <div className="relative z-20 mx-auto mt-6 sm:mt-8 w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: EDITORIAL_EASE }}
            className="bg-parchment-card rounded-[20px] border border-[#9a742b]/50 overflow-hidden shadow-[0_24px_60px_-10px_rgba(7,4,18,0.75)]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#4a3219]/15">
              {HERO_QUICK_STRIP.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col items-center justify-center px-3 py-3.5 sm:px-4 sm:py-5 text-center transition-colors duration-300 hover:bg-[#9a742b]/10"
                >
                  <div className="mb-2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#9a742b]/40 bg-[#faf2e3]/85">
                    {renderStripIcon(item.iconName)}
                  </div>
                  <span className="text-[9px] sm:text-[9.5px] font-semibold tracking-[0.2em] text-[#4a3824] uppercase">
                    {item.label}
                  </span>
                  <span className="font-serif-display mt-0.5 text-[14.5px] sm:text-[17px] font-semibold text-[#1c140d]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Antique Gold Hairline Divider into Parchment Section */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#e6b84c]/45 to-transparent"
      />
    </section>
  );
}
