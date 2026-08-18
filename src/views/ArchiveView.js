import { gsap, setupReveals, prefersReducedMotion } from '../motion.js';
import { ENTRIES, CATEGORIES } from '../data/archive.js';

export default function ArchiveView(root) {
  root.innerHTML = `
    <header class="page-hero" style="min-height:70vh">
      <p class="eyebrow" data-reveal>The knowledge archive</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Archive</span></h1>
      <p class="page-sub" data-reveal>Every object in the story, indexed. Search, filter, and follow the chain.</p>
    </header>

    <section class="section" style="padding-top:40px">
      <div class="wrap">
        <div class="arc-tools" data-reveal>
          <div class="arc-search">
            <label class="meta" for="arcInput" style="display:block;margin-bottom:10px">Search</label>
            <input id="arcInput" type="search" placeholder="Type to filter… e.g. star, fire, brain" autocomplete="off" />
          </div>
          <div class="arc-filters" role="group" aria-label="Filter by category">
            <button class="arc-chip is-active" data-cat="ALL">All</button>
            ${CATEGORIES.map((c) => `<button class="arc-chip" data-cat="${c}">${c}</button>`).join('')}
          </div>
          <p class="arc-count" id="arcCount" aria-live="polite"></p>
        </div>
        <div class="arc-grid" id="arcGrid" aria-live="polite"></div>
      </div>
    </section>
  `;

  const grid = root.querySelector('#arcGrid');
  const count = root.querySelector('#arcCount');
  const input = root.querySelector('#arcInput');
  let query = '';
  let cat = 'ALL';

  function cardHTML(e, i) {
    return `
      <a class="arc-card" href="/archive/${e.slug}" data-link>
        <span class="ac-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="ac-cat">${e.category}</span>
        <h3>${e.title}</h3>
        <p class="ac-tagline">${e.tagline}</p>
        <span class="ac-meta"><span>${e.era}</span><span>${e.scale}</span></span>
      </a>`;
  }

  function matches(e) {
    const q = query.trim().toLowerCase();
    const inCat = cat === 'ALL' || e.category === cat;
    if (!inCat) return false;
    if (!q) return true;
    const hay = `${e.title} ${e.category} ${e.era} ${e.scale} ${e.tagline} ${e.keywords.join(' ')}`.toLowerCase();
    return hay.includes(q);
  }

  function render() {
    const filtered = ENTRIES.map((e, i) => ({ e, i })).filter((x) => matches(x.e));
    grid.innerHTML = filtered.length
      ? filtered.map((x) => cardHTML(x.e, x.i)).join('')
      : '<div class="arc-empty">Nothing in the archive matches that search.</div>';
    count.textContent = `${String(filtered.length).padStart(2, '0')} entries / ${CATEGORIES.length} categories`;
    if (!prefersReducedMotion()) {
      gsap.fromTo(
        grid.querySelectorAll('.arc-card'),
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.04, overwrite: true }
      );
    }
  }

  root.querySelectorAll('.arc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      root.querySelectorAll('.arc-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      cat = chip.dataset.cat;
      render();
    });
  });

  input.addEventListener('input', () => {
    query = input.value;
    render();
  });

  const ctx = gsap.context(() => {
    setupReveals(root);
  }, root);

  render();

  return {
    title: 'Archive',
    dispose() { ctx.revert(); },
  };
}