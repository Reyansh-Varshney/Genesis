import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion.js';

let lenis = null;
let raf = null;

function shouldUseLenis() {
  return !prefersReducedMotion() && !window.matchMedia('(pointer: coarse)').matches;
}

export function initLenis() {
  if (!shouldUseLenis() || lenis) return lenis;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  raf = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function destroyLenis() {
  if (!lenis) return;
  gsap.ticker.remove(raf);
  lenis.destroy();
  lenis = null;
  raf = null;
}

export function getLenis() {
  return lenis;
}

export function scrollTo(y = 0, immediate = true) {
  if (lenis) lenis.scrollTo(y, { immediate });
  else window.scrollTo(0, y);
}