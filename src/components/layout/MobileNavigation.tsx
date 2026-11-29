import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { EVENT_DATA, NAV_ITEMS, type NavItem } from '../../config/eventData';
import { EDITORIAL_EASE } from '../../motion/variants';
import { CauseLogo } from '../ui/CauseLogo';
import { MagneticButton } from '../ui/MagneticButton';

interface MobileNavigationProps {
  isOpen: boolean;
  activeId: string;
  onClose: () => void;
  onNavigate: (item: NavItem) => void;
  onRegisterClick: () => void;
  onOpenPosterModal: () => void;
}

/**
 * Full-screen animated mobile navigation drawer with staggered links,
 * verified event quick info, and Register Now CTA.
 */
export function MobileNavigation({
  isOpen,
  activeId,
  onClose,
  onNavigate,
  onRegisterClick,
  onOpenPosterModal,
}: MobileNavigationProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070412]/98 px-6 pt-24 pb-8 backdrop-blur-xl lg:hidden overflow-y-auto"
        >
          <div className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45" />

          <div className="relative z-10 flex flex-col gap-2">
            <p className="mb-2 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.28em] text-[#e6b84c] uppercase">
              <CauseLogo variant="mark" className="h-4 w-4" />
              <span>CAUSE Society Navigation</span>
            </p>

            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx + 0.1, duration: 0.35, ease: EDITORIAL_EASE }}
                  onClick={() => {
                    onNavigate(item);
                    onClose();
                  }}
                  className="group flex items-center justify-between border-b border-[#e6b84c]/15 py-3 text-left cursor-pointer"
                >
                  <span
                    className={`font-serif-display text-2xl transition-colors ${
                      isActive ? 'text-[#f7d97e]' : 'text-[#f8f4ec] group-hover:text-[#f7d97e]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-sans-ui text-[10px] tracking-[0.2em] text-[#e6b84c]/75 uppercase">
                    0{idx + 1}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="relative z-10 mt-8 flex flex-col gap-3 border-t border-[#e6b84c]/20 pt-5">
            <div className="flex flex-col gap-1.5 text-xs text-[#c7bfd4]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-[#f7d97e]" />
                {EVENT_DATA.schedule.dateDisplay} • {EVENT_DATA.schedule.timeDisplay}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#f7d97e]" />
                {EVENT_DATA.venue.name} ({EVENT_DATA.venue.address})
              </span>
            </div>

            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <MagneticButton
                variant="royal-plum"
                size="lg"
                onClick={() => {
                  onClose();
                  onRegisterClick();
                }}
                className="w-full"
              >
                {EVENT_DATA.registration.primaryCtaLabel}
              </MagneticButton>
              <MagneticButton
                variant="ivory"
                size="lg"
                showArrow={false}
                onClick={() => {
                  onClose();
                  onOpenPosterModal();
                }}
                className="w-full"
              >
                Official Poster
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

