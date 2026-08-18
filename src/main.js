import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/views.css';

import { gsap, ScrollTrigger } from './motion.js';
import { initLenis } from './lenis.js';
import { startRouter, navigateTo } from './router.js';
import { renderNavbar, setNavActive } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';
import { initProgress } from './components/ProgressIndicator.js';

document.documentElement.classList.add('js');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('reduce');
}

renderNavbar(document.getElementById('navbar'));
renderFooter(document.getElementById('footer'));
initLenis();
initProgress();
startRouter();

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 8;
  document.body.classList.toggle('nav-solid', scrolled);
}, { passive: true });

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link]');
  if (!a) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const url = new URL(a.href, window.location.origin);
  if (url.origin !== window.location.origin) return;
  e.preventDefault();
  navigateTo(url.pathname);
});

document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
  setNavActive(window.location.pathname.replace(/\/+$/, '') || '/');
});

window.addEventListener('error', (e) => {
  const el = document.getElementById('loader');
  if (el) {
    el.querySelector('p').textContent = 'Something failed to load — the story continues below.';
  }
});