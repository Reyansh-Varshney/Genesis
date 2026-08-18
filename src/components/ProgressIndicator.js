import { gsap, ScrollTrigger, prefersReducedMotion } from '../motion.js';

export function initProgress() {
  if (prefersReducedMotion()) return;
  const bar = document.querySelector('.progress');
  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
    },
  });
}

export function refreshProgress() {
  ScrollTrigger.refresh();
}