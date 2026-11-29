import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'ivory' | 'royal-plum' | 'gold-outline' | 'dark-outline';
  size?: 'md' | 'lg';
  showArrow?: boolean;
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * Signature luxury pill button inspired by the Zarvani reference CTA,
 * featuring desktop magnetic cursor attraction and kinetic arrow travel.
 */
export function MagneticButton({
  children,
  variant = 'ivory',
  size = 'lg',
  showArrow = true,
  fullWidth = false,
  href,
  onClick,
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.4 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion ||
      !buttonRef.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.22);
    y.set((e.clientY - centerY) * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses = {
    ivory:
      'bg-[#f5ede0] text-[#171226] border border-[#f5ede0] hover:bg-[#f7d97e] hover:border-[#f7d97e] shadow-[0_12px_32px_rgba(7,4,18,0.45)]',
    'royal-plum':
      'bg-gradient-to-b from-[#4a154b] to-[#2c0b33] text-[#f8f4ec] border border-[#e6b84c]/70 ring-1 ring-inset ring-[#f7d97e]/35 hover:from-[#5d1a5e] hover:to-[#380e42] hover:border-[#f7d97e] shadow-[0_14px_34px_rgba(7,4,18,0.55)]',
    'gold-outline':
      'bg-[#0e0a18]/75 text-[#f8f4ec] border border-[#e6b84c]/55 hover:border-[#f7d97e] hover:bg-[#1b1233]/90',
    'dark-outline':
      'bg-transparent text-[#171226] border border-[#171226]/35 hover:bg-[#171226] hover:text-[#f5ede0]',
  }[variant];

  const sizeClasses =
    size === 'lg'
      ? 'px-7 py-3.5 text-[0.9375rem] gap-3'
      : 'px-5 py-2.5 text-[0.8125rem] gap-2';

  const widthClass = fullWidth ? 'block w-full' : 'inline-block';

  const content = (
    <motion.div
      ref={buttonRef}
      style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      className={widthClass}
      data-cursor="interactive"
    >
      <span
        className={`group relative inline-flex items-center justify-center rounded-full font-medium tracking-[0.02em] transition-colors duration-300 overflow-hidden cursor-pointer ${
          fullWidth ? 'w-full' : ''
        } ${variantClasses} ${sizeClasses} ${className}`}
      >
        {/* Subtle shimmer sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10">{children}</span>
        {showArrow && (
          <ArrowRight
            className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        )}
      </span>
    </motion.div>
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={widthClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${widthClass} bg-transparent p-0 border-0`}
    >
      {content}
    </button>
  );
}

