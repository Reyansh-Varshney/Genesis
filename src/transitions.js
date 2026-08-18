import { gsap, prefersReducedMotion } from './motion.js';

const overlay = document.getElementById('transition');
const curtain = overlay.querySelector('.t-curtain');
const titleEl = document.getElementById('transitionTitle');

export function setTransitionTitle(text) {
  titleEl.textContent = text;
}

export const pageTransition = {
  exit(dir = 1) {
    if (prefersReducedMotion()) return Promise.resolve();
    return new Promise((resolve) => {
      overlay.classList.add('on');
      gsap.killTweensOf([curtain, titleEl]);
      gsap.set(curtain, { yPercent: dir > 0 ? 100 : -100 });
      gsap.set(titleEl, { opacity: 0, yPercent: dir > 0 ? 30 : -30 });
      const tl = gsap.timeline({ onComplete: resolve });
      tl.to(curtain, { yPercent: 0, duration: 0.36, ease: 'power3.inOut' }, 0)
        .to(titleEl, { opacity: 1, yPercent: 0, duration: 0.26, ease: 'power2.out' }, 0.1);
    });
  },
  enter(dir = 1) {
    if (prefersReducedMotion()) return Promise.resolve();
    return new Promise((resolve) => {
      gsap.killTweensOf([curtain, titleEl]);
      const tl = gsap.timeline({
        onComplete: () => {
          overlay.classList.remove('on');
          resolve();
        },
      });
      tl.to(titleEl, { opacity: 0, yPercent: dir > 0 ? -30 : 30, duration: 0.22, ease: 'power2.in' }, 0)
        .to(curtain, { yPercent: dir > 0 ? -100 : 100, duration: 0.36, ease: 'power3.inOut' }, 0.06);
    });
  },
};