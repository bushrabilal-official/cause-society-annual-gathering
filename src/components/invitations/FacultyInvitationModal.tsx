import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Calendar,
  Check,
  Clock,
  Copy,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import {
  EVENT_DATA,
  FACULTY_INVITATION_CONTENT,
} from '../../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../../motion/variants';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { CauseLogo } from '../ui/CauseLogo';
import { MagneticButton } from '../ui/MagneticButton';

interface FacultyInvitationModalProps {
  onClose: () => void;
  onRegisterClick: () => void;
}

/**
 * Ornate Royal Parchment Invitation Card Modal dedicated to Respected Faculty Members,
 * with scrollable overflow, Lenis pause support, official payment info, and Register Now CTA.
 */
export function FacultyInvitationModal({
  onClose,
  onRegisterClick,
}: FacultyInvitationModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, lenis]);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Official Faculty Invitation Card"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[97] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#070412]/90 px-4 py-6 sm:p-8 backdrop-blur-md"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.93, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.45, ease: SILK_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="bg-parchment-card relative my-auto w-full max-w-2xl rounded-3xl border-2 border-[#9a742b]/80 p-3 shadow-[0_32px_90px_rgba(4,2,12,0.9)]"
      >
        {/* Inner Filigree Gold Border */}
        <div className="relative rounded-[1.25rem] border border-[#9a742b]/55 px-5 py-7 sm:px-9 sm:py-9 text-center text-[#1c140d]">
          {/* Close Button */}
          <button
            type="button"
            aria-label="Close Faculty Invitation Card"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#9a742b]/50 bg-[#faf2e3] text-[#1c140d] transition-colors hover:bg-[#171226] hover:text-[#f7d97e] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Embossed CAUSE Crest Seal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#9a742b]/70 bg-[#171226] p-3 shadow-[0_12px_28px_rgba(23,18,38,0.28)]"
          >
            <CauseLogo variant="mark" className="h-full w-full" />
          </motion.div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9a742b]/45 bg-[#faf2e3]/85 px-3.5 py-1 text-[9.5px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
            <Award className="h-3 w-3" />
            {FACULTY_INVITATION_CONTENT.sealLabel}
          </span>

          <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
            {FACULTY_INVITATION_CONTENT.salutation}
          </p>

          <h2 className="font-serif-display mt-1 text-2xl sm:text-4xl font-semibold tracking-tight text-[#1c140d]">
            {FACULTY_INVITATION_CONTENT.headline}
          </h2>

          <p className="font-script-accent mt-1 text-3xl sm:text-4xl text-[#5a1752]">
            {FACULTY_INVITATION_CONTENT.scriptTitle}
          </p>

          <p className="mt-1 text-xs font-medium text-[#5e4830]">
            {FACULTY_INVITATION_CONTENT.subtitle}
          </p>

          {/* Hairline Ornament */}
          <div className="mx-auto my-5 flex max-w-xs items-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#9a742b]/65" />
            <span className="h-2 w-2 rotate-45 bg-[#9a742b]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#9a742b]/65" />
          </div>

          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.72] text-[#3a2c1e]">
            {FACULTY_INVITATION_CONTENT.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <blockquote className="font-serif-display italic mt-5 rounded-2xl border border-[#9a742b]/35 bg-[#faf2e3]/70 px-5 py-3 text-base sm:text-lg font-semibold text-[#5a1752]">
            {FACULTY_INVITATION_CONTENT.quote}
          </blockquote>

          {/* Event Logistics Royal Ribbon */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 rounded-2xl border border-[#e6b84c]/45 bg-[#171226] p-4 text-xs text-[#f8f4ec]">
            <div className="flex flex-col items-center gap-1">
              <Calendar className="h-4 w-4 text-[#f7d97e]" />
              <span className="text-[9px] tracking-[0.18em] text-[#c7bfd4] uppercase">
                Date
              </span>
              <span className="font-medium text-[#f7d97e]">
                {EVENT_DATA.schedule.dateShort}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-4 w-4 text-[#f7d97e]" />
              <span className="text-[9px] tracking-[0.18em] text-[#c7bfd4] uppercase">
                Timing
              </span>
              <span className="font-medium text-[#f7d97e]">
                {EVENT_DATA.schedule.timeDisplay}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MapPin className="h-4 w-4 text-[#f7d97e]" />
              <span className="text-[9px] tracking-[0.18em] text-[#c7bfd4] uppercase">
                Venue
              </span>
              <span className="font-medium text-[#f7d97e]">
                {EVENT_DATA.venue.name}, {EVENT_DATA.venue.city}
              </span>
            </div>
          </div>

          {/* Faculty Pass Registration & Payment Details */}
          <div className="mt-5 rounded-2xl border border-[#9a742b]/45 bg-[#faf2e3]/80 p-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4a3219]/15 pb-2.5">
              <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-[#5a1752] uppercase">
                <Landmark className="h-3.5 w-3.5" />
                Pass Registration &amp; Payment
              </span>
              <span className="text-[10px] font-semibold text-[#7a5422] uppercase">
                Registration Mandatory
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {EVENT_DATA.payment.methods.map((method) => {
                const isCopied = copiedId === method.id;
                return (
                  <div
                    key={method.id}
                    className="rounded-xl border border-[#9a742b]/35 bg-[#f4e8d1]/80 p-2.5"
                  >
                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#5a1752] uppercase">
                      {method.provider}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#4a3824]">
                      {method.accountTitle}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[#1c140d]">
                      {method.accountNumber}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(method.id, method.accountNumber)}
                      className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#9a742b]/45 bg-[#faf2e3] px-2 py-0.5 text-[9.5px] font-semibold text-[#5a1752] hover:bg-[#171226] hover:text-[#f7d97e] cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-2.5 w-2.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-2.5 w-2.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="mt-2.5 flex items-start gap-2 text-[11px] leading-relaxed text-[#4a3824]">
              <Upload className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6421]" />
              <span>{EVENT_DATA.payment.screenshotRequirement}</span>
            </p>
          </div>

          {/* Host Leadership Signatories */}
          <div className="mt-5 border-t border-[#4a3219]/15 pt-4 text-[11px] text-[#4a3824]">
            <p className="font-semibold tracking-[0.14em] text-[#7a5422] uppercase">
              Cordially Hosted By
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-medium text-[#1c140d]">
              {FACULTY_INVITATION_CONTENT.hosts.map((host) => (
                <span key={host}>• {host}</span>
              ))}
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-4 text-xs text-[#5e4830]">
            <a
              href={EVENT_DATA.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#5a1752] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              {EVENT_DATA.contact.name}: {EVENT_DATA.contact.phoneDisplay}
            </a>
            <a
              href={EVENT_DATA.contact.emailHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#5a1752] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {EVENT_DATA.contact.email}
            </a>
          </div>

          <p className="mt-3 text-xs italic text-[#5e4830]">
            {FACULTY_INVITATION_CONTENT.footerWish}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              variant="royal-plum"
              size="lg"
              onClick={onRegisterClick}
            >
              {EVENT_DATA.registration.primaryCtaLabel}
            </MagneticButton>

            <MagneticButton
              variant="dark-outline"
              size="md"
              showArrow={false}
              onClick={onClose}
            >
              Back to Gathering
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
