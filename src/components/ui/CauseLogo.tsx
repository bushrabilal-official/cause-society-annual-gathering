import { useReducedMotion } from 'framer-motion';

interface CauseLogoProps {
  /**
   * - `animated`: Full 4-stage animated CAUSE Society logo (snake C, bouncy dots, asteroid C, wave text) for Preloader
   * - `mark`: Compact geometric C + 6-dots emblem for Navbar, Countdown, Cards, and Modals
   * - `lockup`: Static full emblem + CAUSE SOCIETY wordmark
   */
  variant?: 'animated' | 'mark' | 'lockup';
  className?: string;
  tone?: 'gold-ivory' | 'dark';
}

/**
 * Official CAUSE Society SVG Logo integrating the custom 4-stage animated vector geometry
 * adapted cleanly to the Royal Midnight Indigo & Burnished Gold palette.
 */
export function CauseLogo({
  variant = 'mark',
  className = '',
  tone = 'gold-ivory',
}: CauseLogoProps) {
  const prefersReducedMotion = useReducedMotion();

  const strokePrimary = tone === 'dark' ? '#171226' : '#F8F4EC';
  const accentGold = tone === 'dark' ? '#9A742B' : '#F7D97E';

  if (variant === 'mark') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="268 156 264 288"
        className={`overflow-visible ${className}`}
        aria-label="CAUSE Society Emblem"
        role="img"
      >
        <path
          d="M 465 230 L 344 230 A 14 14 0 0 0 330 244 L 330 356 A 14 14 0 0 0 344 370 L 465 370"
          fill="none"
          stroke={strokePrimary}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 505 280 L 394 280 A 12 12 0 0 0 382 292 L 382 308 A 12 12 0 0 0 394 320 L 505 320"
          fill="none"
          stroke={accentGold}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="378" cy="182" r="14" fill={accentGold} />
        <circle cx="422" cy="182" r="14" fill={accentGold} />
        <circle cx="295" cy="275" r="14" fill={accentGold} />
        <circle cx="295" cy="325" r="14" fill={accentGold} />
        <circle cx="378" cy="418" r="14" fill={accentGold} />
        <circle cx="422" cy="418" r="14" fill={accentGold} />
      </svg>
    );
  }

  const isAnimated = variant === 'animated' && !prefersReducedMotion;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="230 140 340 465"
      className={`overflow-visible ${className}`}
      aria-label="CAUSE Society Official Logo"
      role="img"
    >
      <g>
        {/* Step 1: Outer Big 'C' Shape (Snake Trace) */}
        <path
          className={isAnimated ? 'cause-outer-line-in' : undefined}
          fill="none"
          stroke={strokePrimary}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M 465 230 L 344 230 A 14 14 0 0 0 330 244 L 330 356 A 14 14 0 0 0 344 370 L 465 370"
        />

        {/* Step 3: Inner Small 'C' Shape (Asteroid Impact) */}
        <path
          className={isAnimated ? 'cause-asteroid-c' : undefined}
          fill="none"
          stroke={accentGold}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transformOrigin: '400px 300px' }}
          d="M 505 280 L 394 280 A 12 12 0 0 0 382 292 L 382 308 A 12 12 0 0 0 394 320 L 505 320"
        />

        {/* Step 2: Bouncy Balls Dots */}
        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="378"
          cy="182"
          r="14"
          style={{ transformOrigin: '378px 182px', animationDelay: '0.04s' }}
        />
        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="422"
          cy="182"
          r="14"
          style={{ transformOrigin: '422px 182px', animationDelay: '0.08s' }}
        />

        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="295"
          cy="275"
          r="14"
          style={{ transformOrigin: '295px 275px', animationDelay: '0.12s' }}
        />
        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="295"
          cy="325"
          r="14"
          style={{ transformOrigin: '295px 325px', animationDelay: '0.16s' }}
        />

        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="378"
          cy="418"
          r="14"
          style={{ transformOrigin: '378px 418px', animationDelay: '0.20s' }}
        />
        <circle
          className={isAnimated ? 'cause-ball-dot' : undefined}
          fill={accentGold}
          cx="422"
          cy="418"
          r="14"
          style={{ transformOrigin: '422px 418px', animationDelay: '0.24s' }}
        />

        {/* Step 4: Text Wave & Wobble */}
        <text
          className={isAnimated ? 'cause-text-main' : undefined}
          x="400"
          y="525"
          fill={strokePrimary}
          textAnchor="middle"
          style={{
            fontFamily: "'Montserrat', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '92px',
            letterSpacing: '6px',
            transformOrigin: '400px 525px',
          }}
        >
          CAUSE
        </text>
        <text
          className={isAnimated ? 'cause-text-sub' : undefined}
          x="406"
          y="580"
          fill={accentGold}
          textAnchor="middle"
          style={{
            fontFamily: "'Montserrat', 'Helvetica', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '34px',
            letterSpacing: '14px',
            transformOrigin: '406px 580px',
          }}
        >
          SOCIETY
        </text>
      </g>
    </svg>
  );
}

