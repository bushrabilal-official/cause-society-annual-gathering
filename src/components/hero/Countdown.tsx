import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../../config/eventData';

interface TimeRemaining {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const totalMs = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((totalMs / (1000 * 60)) % 60);
  const seconds = Math.floor((totalMs / 1000) % 60);
  return { totalMs, days, hours, minutes, seconds };
}

/**
 * Animated single unit digit readout using popLayout slide-tick transitions.
 */
function AnimatedCounterDigit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#e6b84c]/20 bg-[#130c2b]/75 px-2 py-2.5 sm:py-3.5 overflow-hidden">
      <div className="relative h-8 sm:h-9 w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { y: 14, opacity: 0, filter: 'blur(2px)' }
            }
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { y: -14, opacity: 0, filter: 'blur(2px)' }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display block text-2xl sm:text-[1.95rem] font-semibold leading-none text-[#f8f4ec] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 block text-[9px] sm:text-[10px] font-medium tracking-[0.18em] text-[#c7bfd4] uppercase">
        {label}
      </span>
    </div>
  );
}

/**
 * Live second-by-second countdown synced to the official poster date/time
 * (Saturday, 19th December 2026 • 11:00 AM), with an illuminated live event state
 * once the countdown reaches zero.
 */
export function Countdown() {
  const [time, setTime] = useState<TimeRemaining>(() =>
    getTimeRemaining(EVENT_DATA.schedule.isoTargetDate)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(getTimeRemaining(EVENT_DATA.schedule.isoTargetDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const hasStarted = time.totalMs <= 0;

  return (
    <div className="w-full rounded-2xl border border-[#e6b84c]/35 bg-[#0b071a]/82 p-4 sm:p-5 backdrop-blur-md shadow-[0_24px_60px_rgba(7,4,18,0.68)]">
      <div className="flex items-center justify-between border-b border-[#e6b84c]/20 pb-3">
        <span className="text-[10px] font-semibold tracking-[0.24em] text-[#f7d97e] uppercase">
          {hasStarted ? 'Event Live Now' : 'Countdown to Doors Open'}
        </span>
        <span className="text-[11px] font-medium text-[#c7bfd4]">
          {EVENT_DATA.schedule.dateShort} • {EVENT_DATA.schedule.timeDisplay}
        </span>
      </div>

      {hasStarted ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-[#f7d97e]/35 bg-[#130c2b]/80 px-4 py-5 text-center">
          <Sparkles className="mb-2 h-5 w-5 text-[#f7d97e]" />
          <p className="font-serif-display text-xl sm:text-2xl font-semibold text-[#f8f4ec]">
            The Gathering Has Begun
          </p>
          <p className="mt-1 text-xs text-[#c7bfd4]">
            Welcome to {EVENT_DATA.venue.name}, {EVENT_DATA.venue.address}
          </p>
        </div>
      ) : (
        <div className="mt-3.5 grid grid-cols-4 gap-2 sm:gap-3 text-center">
          <AnimatedCounterDigit value={time.days} label="Days" />
          <AnimatedCounterDigit value={time.hours} label="Hours" />
          <AnimatedCounterDigit value={time.minutes} label="Mins" />
          <AnimatedCounterDigit value={time.seconds} label="Secs" />
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#c7bfd4]">
        <span>{EVENT_DATA.organizers.join(' × ')}</span>
        <span className="font-medium text-[#f7d97e]">{EVENT_DATA.cohort}</span>
      </div>
    </div>
  );
}

