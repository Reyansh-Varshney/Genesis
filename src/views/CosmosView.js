import { gsap, setupReveals, prefersReducedMotion } from '../motion.js';
import { getEntry } from '../data/archive.js';

const SCALES = [
  { word: 'Human', size: '1.7 m', note: 'You are here. Approximately.' },
  { word: 'Earth', size: '12,742 km', note: 'The world beneath every footstep, every city, every story.' },
  { word: 'Moon', size: '384,400 km away', note: 'The first object beyond our world that humans reached.' },
  { word: 'Solar System', size: '≈9 billion km across', note: 'One star, eight planets, and a disk of debris — a mote of dust in the galactic dark.' },
  { word: 'Milky Way', size: '≈100,000 light-years', note: 'One galaxy among hundreds of billions, holding hundreds of billions of stars.' },
  { word: 'Local Group', size: '≈10 million light-years', note: 'Our galaxy and its neighbours — including Andromeda, on a slow collision course.' },
  { word: 'Observable Universe', size: '≈93 billion light-years', note: 'Everything we can see — and, almost certainly, a fraction of what is.' },
];

const COSMIC_LINKS = ['earth', 'moon', 'sun', 'mars', 'jupiter', 'saturn', 'milky-way', 'andromeda', 'black-holes', 'nebulae'];

export default function CosmosView(root) {
  root.innerHTML = `
    <header class="page-hero">
      <p class="eyebrow" data-reveal>Chapter 03</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Cosmos</span></h1>
      <p class="page-sub" data-reveal>Our world is almost unimaginably small.</p>
    </header>

    <section class="chapter-section alt">
      <div class="wrap">
        <p class="ch-num" data-reveal>The scale of things</p>
        <h2 class="ch-heading" data-reveal>Zoom out. Keep zooming.</h2>
        <p class="ch-copy" data-reveal>
          Every object in this archive — every planet, star and nebula — lives somewhere on one continuous
          scale of size. Begin at the human body and expand, seven steps, to the edge of what we can observe.
        </p>
      </div>
    </section>

    <section class="scale-stage" id="scaleStage">
      <div class="scale-center" id="scaleCenter" aria-live="polite">
        <div class="scale-word" id="scaleWord">Human</div>
        <p class="scale-note" id="scaleNote">1.7 m — you are here</p>
      </div>
      <div class="scale-line" aria-hidden="true"></div>
      <p class="scale-hint" id="scaleHint">Scroll to zoom out</p>
    </section>

    <section class="section">
      <div class="wrap">
        <p class="eyebrow" data-reveal>The steps</p>
        <div class="scale-list" id="scaleList">
          ${SCALES.map((s, i) => `
            <div class="scale-row" data-reveal>
              <span class="sr-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="sr-name">${s.word}</span>
              <span class="sr-size">${s.size}</span>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="chapter-section alt">
      <div class="wrap">
        <p class="ch-num" data-reveal>Archive entries</p>
        <h2 class="ch-heading" data-reveal>Things that live in this scale.</h2>
        <div class="arc-grid" id="cosmicGrid">
          ${COSMIC_LINKS.map((slug, i) => {
            const e = getEntry(slug);
            return e ? `
              <a class="arc-card" href="/archive/${e.slug}" data-link data-reveal>
                <span class="ac-num">${String(i + 1).padStart(2, '0')}</span>
                <span class="ac-cat">${e.category}</span>
                <h3>${e.title}</h3>
                <p class="ac-tagline">${e.tagline}</p>
                <span class="ac-meta"><span>${e.era}</span><span>${e.scale}</span></span>
              </a>` : '';
          }).join('')}
        </div>
      </div>
    </section>

    <section class="final-statement">
      <h2 data-reveal>And yet, somehow, the universe<br /><em>became aware of itself.</em></h2>
      <div class="final-cta" data-reveal>
        <a class="btn" href="/evolution" data-link>Back to life <span class="arr">→</span></a>
      </div>
    </section>
  `;

  const wordEl = root.querySelector('#scaleWord');
  const noteEl = root.querySelector('#scaleNote');
  const stage = root.querySelector('#scaleStage');
  const hint = root.querySelector('#scaleHint');

  const reduce = prefersReducedMotion();

  function draw(f) {
    const i0 = Math.min(SCALES.length - 1, Math.floor(f));
    const frac = f - i0;
    const next = SCALES[Math.min(i0 + 1, SCALES.length - 1)];
    const cur = SCALES[i0];
    const size = 52 + i0 * 26 + frac * 26;
    wordEl.textContent = cur.word;
    wordEl.style.fontSize = `${Math.min(size, 200)}px`;
    noteEl.textContent = i0 >= SCALES.length - 1
      ? `${cur.size} — ${cur.note}`
      : `${cur.size} · zooming toward ${next.word} — ${cur.note}`;
  }

  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    setupReveals(root);
    if (reduce) return;
    mm.add('(min-width: 768px)', () => {
      const state = { f: 0 };
      gsap.to(state, {
        f: SCALES.length - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=350%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => draw(state.f),
      });
    });
    mm.add('(max-width: 767px)', () => {
      hint.textContent = 'Explore the steps below';
    });
  }, root);

  return {
    title: 'Cosmos',
    dispose() {
      mm.revert();
      ctx.revert();
    },
  };
}