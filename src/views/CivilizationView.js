import { gsap, setupReveals, prefersReducedMotion } from '../motion.js';

const TIMELINE = [
  { era: 'Prehistory · ≥1,000,000 years ago', title: 'Fire', copy: 'Hominins control fire — warmth, light, and cooking that frees energy for a growing brain. The first energy technology.' },
  { era: 'Prehistory · tens of thousands of years', title: 'Language', copy: 'Symbolic speech lets knowledge leave the individual and enter the group. Ideas begin to outlive their speakers.' },
  { era: '≈12,000 years ago', title: 'Agriculture', copy: 'Hunting and gathering gives way to cultivation. Settled life creates surplus, storage, and the possibility of specialists.' },
  { era: '≈7,000 years ago', title: 'Cities', copy: 'Permanent settlements grow dense enough to become ecosystems of strangers — the first civilisations take shape.' },
  { era: '≈5,300 years ago', title: 'Writing', copy: 'Recorded thought: laws, accounts, histories and stories that no longer depend on memory.' },
  { era: '≈2,500 years ago', title: 'Science', copy: 'A method appears: systematic questioning, measurement and evidence. Nature is treated as a book that can be read.' },
  { era: '≈250 years ago', title: 'Industry', copy: 'Fossil energy multiplies human muscle. Factories, railways and cities grow at a rate never seen before.' },
  { era: '≈80 years ago', title: 'Computing', copy: 'Information becomes programmable. Machines that calculate begin to replace machines that only move.' },
  { era: '≈30 years ago', title: 'Internet', copy: 'Humanity builds a nervous system: knowledge and conversation flowing between billions of minds in milliseconds.' },
  { era: 'Present', title: 'Artificial Intelligence', copy: 'Machines learn from data instead of fixed rules. For the first time, intelligence itself is being automated.' },
];

const PHASES = [
  { label: 'Fire', len: 'longest' },
  { label: 'Writing', len: 'long' },
  { label: 'Science', len: 'medium' },
  { label: 'Industry', len: 'short' },
  { label: 'Computing', len: 'shorter' },
  { label: 'Internet', len: 'shortest' },
  { label: 'Intelligence', len: 'shortest' },
];

export default function CivilizationView(root) {
  root.innerHTML = `
    <header class="page-hero">
      <p class="eyebrow" data-reveal>Chapter 04</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Civilization</span></h1>
      <p class="page-sub" data-reveal>Humans began changing the environment around them.</p>
    </header>

    <section class="chapter-section alt">
      <div class="wrap">
        <p class="ch-num" data-reveal>The human transformation</p>
        <h2 class="ch-heading" data-reveal>Ten inventions that rewired the world.</h2>
      </div>
    </section>

    ${TIMELINE.map((t, i) => `
      <section class="evo-chap">
        <div class="wrap row">
          <p class="big-num" data-reveal>${String(i + 1).padStart(2, '0')}</p>
          <div>
            <p class="mile-era" data-reveal>${t.era}</p>
            <h2 style="margin-top:10px" data-mask><span class="mask-inner">${t.title}</span></h2>
            <p data-reveal>${t.copy}</p>
          </div>
        </div>
      </section>`).join('')}

    <section class="chapter-section alt" id="acceleration">
      <div class="wrap">
        <p class="ch-num" data-reveal>The acceleration</p>
        <h2 class="ch-heading" data-reveal>The gaps between transformations keep shrinking.</h2>
        <p class="ch-copy" data-reveal>
          Fire to writing took millennia. Writing to industry took thousands of years. Industry to computing
          took centuries. Computing to the internet took decades. The intervals are not exact measures —
          they are orders of magnitude, and their direction is unmistakable: change arrives faster each time.
        </p>
        <div class="accel" id="accelBars" style="margin-top:70px">
          ${PHASES.map((p, i) => `
            <div class="accel-row" data-reveal>
              <span class="accel-label">${p.label}</span>
              <span class="accel-bar accel-${p.len}" aria-hidden="true"></span>
            </div>`).join('')}
        </div>
        <p class="meta" style="margin-top:26px" data-reveal>Relative duration — visual, not numeric</p>
      </div>
    </section>

    <section class="final-statement">
      <h2 data-reveal>The acceleration is not finished.<br />It is <em>compounding</em>.</h2>
      <div class="final-cta" data-reveal>
        <a class="btn" href="/future" data-link>The future is unwritten <span class="arr">→</span></a>
      </div>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
    if (prefersReducedMotion()) return;
    gsap.fromTo('#accelBars .accel-bar',
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: '0 0',
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '#accelBars', start: 'top 80%', once: true },
      });
  }, root);

  return {
    title: 'Civilization',
    dispose() { ctx.revert(); },
  };
}