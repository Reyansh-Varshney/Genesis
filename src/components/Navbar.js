const ITEMS = [
  { path: '/origin', num: '01', label: 'Origin' },
  { path: '/evolution', num: '02', label: 'Evolution' },
  { path: '/cosmos', num: '03', label: 'Cosmos' },
  { path: '/civilization', num: '04', label: 'Civilization' },
  { path: '/future', num: '05', label: 'Future' },
  { path: '/archive', num: '06', label: 'Archive' },
  { path: '/about', num: '07', label: 'About' },
];

export function renderNavbar(container) {
  container.innerHTML = `
    <nav class="nav" aria-label="Primary">
      <a class="nav-wordmark" href="/" data-link>Genesis</a>
      <div class="nav-links">
        ${ITEMS.map((it) => `<a href="${it.path}" data-link>${it.label}</a>`).join('')}
      </div>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-overlay" aria-label="Open menu">
        <span></span><span></span>
      </button>
    </nav>
    <div class="nav-overlay" id="nav-overlay" role="dialog" aria-modal="true" aria-label="Site menu">
      ${ITEMS.map((it) => `
        <a class="ov-item" href="${it.path}" data-link>
          <span class="ov-num">${it.num}</span>
          <span class="ov-label">${it.label}</span>
        </a>`).join('')}
      <p class="ov-foot">An interactive journey through existence</p>
    </div>`;

  const toggle = container.querySelector('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) toggle.setAttribute('aria-label', 'Close menu');
    else toggle.setAttribute('aria-label', 'Open menu');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  });

  const close = () => {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };
  container.querySelectorAll('.nav-overlay [data-link]').forEach((a) => a.addEventListener('click', close));
}

export function setNavActive(path) {
  const exact = (p) => path === p;
  const prefix = (p) => path.startsWith(p);
  document.querySelectorAll('.nav-links a, .nav-overlay .ov-item').forEach((a) => {
    const href = a.getAttribute('href');
    const active = exact(href) || (href === '/archive' && prefix('/archive/'));
    a.classList.toggle('is-active', active);
  });
  const scrolled = window.scrollY > 8;
  document.body.classList.toggle('nav-solid', scrolled);
}

export function onScrollNav() {
  setNavActive(window.location.pathname.replace(/\/+$/, '') || '/');
}