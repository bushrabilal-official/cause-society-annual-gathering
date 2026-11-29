import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Ensures GSAP plugins are registered once and defaults match our editorial timing.
 */
export function ensureGsapRegistered(): void {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.9,
  });
  registered = true;
}

export { gsap, ScrollTrigger };

