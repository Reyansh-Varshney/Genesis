import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function setupReveals(root) {
  if (prefersReducedMotion()) return () => {};
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }
      ),
  });
  ScrollTrigger.batch('[data-mask]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els.map((el) => el.querySelector('.mask-inner')).filter(Boolean),
        { yPercent: 115 },
        { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.07, overwrite: true }
      ),
  });
  return () => {};
}