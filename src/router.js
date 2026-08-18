import { ScrollTrigger } from './motion.js';
import { pageTransition, setTransitionTitle } from './transitions.js';
import { setNavActive } from './components/Navbar.js';
import { scrollTo } from './lenis.js';

const ROUTES = [
  { pattern: '/', label: 'GENESIS', load: () => import('./views/HomeView.js') },
  { pattern: '/origin', label: 'ORIGIN', load: () => import('./views/OriginView.js') },
  { pattern: '/evolution', label: 'EVOLUTION', load: () => import('./views/EvolutionView.js') },
  { pattern: '/cosmos', label: 'COSMOS', load: () => import('./views/CosmosView.js') },
  { pattern: '/civilization', label: 'CIVILIZATION', load: () => import('./views/CivilizationView.js') },
  { pattern: '/future', label: 'FUTURE', load: () => import('./views/FutureView.js') },
  { pattern: '/archive', label: 'ARCHIVE', load: () => import('./views/ArchiveView.js') },
  { pattern: '/archive/:slug', label: 'ARCHIVE', load: () => import('./views/ArchiveDetailView.js') },
  { pattern: '/about', label: 'ABOUT', load: () => import('./views/AboutView.js') },
];

const viewEl = document.getElementById('view');

let current = { path: null, dispose: null };
let navQueue = Promise.resolve();
let prevPath = null;
const scrollMem = new Map();

function normalize(path) {
  let p = path;
  try { p = decodeURIComponent(p); } catch { /* keep as-is */ }
  p = p.replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

function matchPath(path) {
  const segs = path.split('/');
  for (const route of ROUTES) {
    const parts = route.pattern.split('/');
    if (parts.length !== segs.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].startsWith(':')) params[parts[i].slice(1)] = segs[i];
      else if (parts[i] !== segs[i]) { ok = false; break; }
    }
    if (ok) return { route, params };
  }
  return null;
}

async function renderRoute(path, params, route) {
  if (current.dispose) {
    try { current.dispose(); } catch (err) { console.error('view dispose failed', err); }
    current.dispose = null;
  }
  viewEl.innerHTML = '';
  document.body.classList.remove('nav-open', 'nav-solid');
  if (path === '/') document.body.classList.remove('ready');
  window.scrollTo(0, 0);

  const mod = await route.load();
  const entry = (mod.default ? mod.default(viewEl, params) : null) || {};
  current = { path, dispose: typeof entry.dispose === 'function' ? entry.dispose : null };
  document.title = entry.title ? `${entry.title} — GENESIS` : 'GENESIS';
  setNavActive(path);
  if (path !== '/') document.body.classList.add('ready');
}

export function navigateTo(path, { push = true, dir = 1 } = {}) {
  const clean = normalize(path);
  const m = matchPath(clean);
  if (!m) return navigateTo('/', { push: false });
  if (clean === current.path) return;
  navQueue = navQueue.then(() => doNavigate(clean, m, { push, dir }));
  return navQueue;
}

async function doNavigate(clean, m, { push, dir }) {
  try {
    if (clean === current.path) return;
    if (current.path) scrollMem.set(current.path, window.scrollY);
    prevPath = current.path;
    if (push) history.pushState({}, '', clean);

    setTransitionTitle(m.route.label);
    await pageTransition.exit(dir);
    await renderRoute(clean, m.params, m.route);
    await pageTransition.enter(dir);

    requestAnimationFrame(() => ScrollTrigger.refresh());
  } catch (err) {
    console.error('navigation failed', err);
  }
}

export async function startRouter() {
  try {
    const path = normalize(window.location.pathname);
    const m = matchPath(path);
    if (!m) {
      history.replaceState({}, '', '/');
      const home = matchPath('/');
      await renderRoute('/', {}, home.route);
      document.body.classList.add('ready');
      return;
    }
    await renderRoute(path, m.params, m.route);
  } catch (err) {
    console.error('initial route failed', err);
  }
  document.body.classList.add('ready');
  window.addEventListener('popstate', () => {
    const p = normalize(window.location.pathname);
    if (p === current.path) return;
    const mm = matchPath(p);
    if (!mm) { navigateTo('/', { push: false }); return; }
    navQueue = navQueue.then(() => {
      const dir = p === prevPath ? -1 : 1;
      prevPath = current.path;
      if (current.path) scrollMem.set(current.path, window.scrollY);
      return doNavigate(p, mm, { push: false, dir });
    });
    navQueue.then(() => {
      const y = scrollMem.get(p) || 0;
      requestAnimationFrame(() => scrollTo(y));
    });
  });
}