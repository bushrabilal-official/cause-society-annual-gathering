import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EVENT_DATA, NAV_ITEMS, type NavItem } from '../../config/eventData';
import { EDITORIAL_EASE } from '../../motion/variants';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { CauseLogo } from '../ui/CauseLogo';
import { MagneticButton } from '../ui/MagneticButton';
import { MobileNavigation } from './MobileNavigation';

interface NavbarProps {
  onOpenPosterModal: () => void;
  onRegisterClick: () => void;
}

/**
 * Integrated luxury editorial navbar:
 * Transparent over the Hero initially -> smooth obsidian-indigo backdrop on scroll,
 * Framer Motion active underline indicator, hover micro-interactions, and Register Now CTA.
 */
export function Navbar({ onOpenPosterModal, onRegisterClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollToTarget } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'why-attend',
      'highlights',
      'attractions',
      'activities',
      'venue',
      'leadership',
      'memories',
      'videos',
      'timeline',
      'faq',
      'register',
      'final-cta',
    ];
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const probe = y + window.innerHeight * 0.35;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          if (id === 'why-attend') {
            current = 'about';
          } else if (id === 'attractions' || id === 'activities') {
            current = 'highlights';
          } else if (id === 'leadership') {
            current = 'venue';
          } else if (id === 'timeline' || id === 'faq') {
            current = 'videos';
          } else if (id === 'final-cta') {
            current = 'register';
          } else {
            current = id;
          }
        }
      }
      setActiveId(current);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateScrollState);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollState();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavigate = (item: NavItem) => {
    setActiveId(item.id);
    scrollToTarget(item.href);
  };

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#070412]/90 backdrop-blur-md border-b border-[#e6b84c]/25 py-3 shadow-[0_14px_44px_rgba(7,4,18,0.65)]'
            : 'bg-gradient-to-b from-[#070412]/88 via-[#070412]/42 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Cause Society Brand Emblem */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate(NAV_ITEMS[0]);
            }}
            className="group flex items-center gap-3 text-left"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#e6b84c]/50 bg-[#130c2b]/90 p-2 transition-all duration-300 group-hover:border-[#f7d97e] group-hover:shadow-[0_0_22px_rgba(247,217,126,0.3)]">
              <CauseLogo
                variant="mark"
                className="h-full w-full transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute -inset-1 rounded-full border border-[#e6b84c]/18" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif-display text-xl sm:text-2xl font-semibold leading-none tracking-wide text-[#f8f4ec]">
                  {EVENT_DATA.brandTitle}
                </span>
                <span className="hidden sm:inline-block text-[9px] font-medium tracking-[0.22em] text-[#c7bfd4]/80 uppercase">
                  Society
                </span>
              </div>
              <span className="mt-1 block text-[9px] font-medium tracking-[0.26em] text-[#e6b84c] uppercase">
                CUST • {EVENT_DATA.cohort}
              </span>
            </div>
          </a>

          {/* Center: Editorial Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item)}
                  className={`group relative py-2 text-[13px] font-medium tracking-[0.04em] transition-colors duration-250 cursor-pointer ${
                    isActive
                      ? 'text-[#f7d97e]'
                      : 'text-[#eae4f2]/85 hover:text-[#f7d97e]'
                  }`}
                >
                  <span className="relative z-10 inline-block transition-transform duration-250 group-hover:-translate-y-0.5">
                    {item.label}
                  </span>

                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#e6b84c] via-[#f7d97e] to-[#e6b84c]"
                    />
                  ) : (
                    <span className="absolute bottom-0 left-1/2 h-[1.5px] w-0 -translate-x-1/2 bg-[#e6b84c]/70 transition-all duration-300 group-hover:w-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Poster Preview + Register Now CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenPosterModal}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/38 bg-[#130c2b]/75 px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] text-[#f7d97e] uppercase transition-all duration-300 hover:border-[#f7d97e] hover:bg-[#1f1340] cursor-pointer"
            >
              Poster
            </button>

            <div className="hidden md:block">
              <MagneticButton
                variant="royal-plum"
                size="md"
                onClick={onRegisterClick}
              >
                {EVENT_DATA.registration.primaryCtaLabel}
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b84c]/40 bg-[#130c2b]/85 text-[#f8f4ec] transition-colors hover:border-[#f7d97e] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNavigation
        isOpen={mobileOpen}
        activeId={activeId}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavigate}
        onRegisterClick={onRegisterClick}
        onOpenPosterModal={onOpenPosterModal}
      />
    </>
  );
}
