import type { Variants, Transition } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SILK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const editorialTransition: Transition = {
  duration: 0.85,
  ease: EDITORIAL_EASE,
};

export const fastTransition: Transition = {
  duration: 0.35,
  ease: EDITORIAL_EASE,
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

export const maskedLineVariants: Variants = {
  hidden: {
    y: '115%',
    opacity: 0,
    rotate: 0.8,
  },
  visible: {
    y: '0%',
    opacity: 1,
    rotate: 0,
    transition: {
      duration: 0.9,
      ease: EDITORIAL_EASE,
    },
  },
};

export const fadeUpEditorial: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EDITORIAL_EASE,
    },
  },
};

export const archRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    clipPath: 'inset(12% 0% 0% 0% round 999px 999px 16px 16px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 999px 999px 16px 16px)',
    transition: {
      duration: 1.05,
      ease: SILK_EASE,
    },
  },
};

