import { UserRound } from 'lucide-react';
import { CauseLogo } from '../ui/CauseLogo';

interface PortraitFrameProps {
  src: string | null;
  alt: string;
  roleTitle: string;
  shape: 'arch' | 'tilted' | 'medallion';
  tone?: 'dark' | 'light';
}

/**
 * Renders an official portrait cleanly with natural framing (`object-cover object-top`)
 * when provided, or a dignified CUST × CAUSE crest placeholder when `src === null`.
 */
export function PortraitFrame({
  src,
  alt,
  roleTitle,
  shape,
  tone = 'dark',
}: PortraitFrameProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${
          shape === 'medallion'
            ? 'object-center scale-[1.12]'
            : 'object-top'
        }`}
      />
    );
  }

  const isDark = tone === 'dark';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col items-center justify-center p-6 text-center ${
        isDark
          ? 'bg-gradient-to-b from-[#130c2b] via-[#0b071a] to-[#1e0d33] text-[#f8f4ec]'
          : 'bg-parchment-card text-[#1c140d]'
      }`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-50"
        />
      )}

      <div
        className={`relative z-10 flex flex-col items-center ${
          shape === 'medallion' ? 'max-w-[160px]' : 'max-w-[220px]'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full border p-3 ${
            shape === 'medallion' ? 'h-16 w-16' : 'h-20 w-20'
          } ${
            isDark
              ? 'border-[#e6b84c]/50 bg-[#070412]/70'
              : 'border-[#9a742b]/45 bg-[#faf2e3]/85'
          }`}
        >
          <CauseLogo
            variant="mark"
            tone={isDark ? 'gold-ivory' : 'dark'}
            className="h-full w-full"
          />
        </div>

        <div
          className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9.5px] font-semibold tracking-[0.18em] uppercase ${
            isDark
              ? 'border-[#e6b84c]/35 bg-[#070412]/65 text-[#f7d97e]'
              : 'border-[#9a742b]/40 bg-[#faf2e3]/80 text-[#7a5422]'
          }`}
        >
          <UserRound className="h-3 w-3" />
          <span>Portrait Pending</span>
        </div>

        {shape !== 'medallion' && (
          <p
            className={`mt-2.5 text-[11px] leading-relaxed ${
              isDark ? 'text-[#c7bfd4]' : 'text-[#4a3824]'
            }`}
          >
            Official portrait for <strong className="font-semibold">{roleTitle}</strong>{' '}
            will appear here.
          </p>
        )}
      </div>
    </div>
  );
}
