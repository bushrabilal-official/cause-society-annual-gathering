import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../../motion/variants';

interface SplitTextRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

/**
 * Reveals editorial typography line-by-line from an overflow-hidden mask.
 */
export function SplitTextReveal({
  lines,
  className = '',
  lineClassName = '',
  delay = 0.1,
  stagger = 0.11,
  as = 'div',
}: SplitTextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden py-[0.06em]">
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.9,
              delay: prefersReducedMotion ? 0 : delay + index * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

