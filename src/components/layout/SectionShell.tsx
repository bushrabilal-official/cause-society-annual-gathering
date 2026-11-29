import type { ReactNode } from 'react';

interface SectionShellProps {
  id?: string;
  tone?: 'dark' | 'ivory';
  className?: string;
  children: ReactNode;
}

/**
 * Reusable alternating surface container implementing Reference 1's
 * high-contrast rhythm between Royal Dark Indigo and Warm Ivory Cream.
 */
export function SectionShell({
  id,
  tone = 'dark',
  className = '',
  children,
}: SectionShellProps) {
  const toneClasses =
    tone === 'ivory'
      ? 'bg-parchment text-[#171226]'
      : 'bg-[#0b071a] text-[#f8f4ec]';

  return (
    <section id={id} className={`relative w-full ${toneClasses} ${className}`}>
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {children}
      </div>
    </section>
  );
}

