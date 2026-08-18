import { gsap, ScrollTrigger, setupReveals, prefersReducedMotion } from '../motion.js';

const CHAPTERS = [
  {
    num: '01', title: 'Chemistry',
    copy: 'Atoms discover that they can join. The first simple molecules form in the cooling universe and the young planets — carbon, water, ammonia, the raw inventory of biology.',
  },
  {
    num: '02', title: 'Life',
    copy: 'Somewhere in an ancient ocean, self-copying chemistry crosses a threshold. A molecule, a cell, a lineage: something begins that does not simply persist — it reproduces, and changes.',
  },
  {
    num: '03', title: 'Adaptation',
    copy: 'Copying is never perfect. Small errors accumulate, and the environment quietly selects. Over deep time, the unthinkable becomes routine: fish become lungs, fins become hands.',
  },
  {
    num: '04', title: 'Complexity',
    copy: 'Cells begin to cooperate — first in colonies, then as bodies with organs, senses, and brains. Cooperation becomes an engine of complexity more powerful than competition alone.',
  },
  {
    num: '05', title: 'Intelligence',
    copy: 'Nervous systems grow into brains that model the world, remember it, and share what they learn. A species begins to inherit knowledge instead of only genes.',
  },
  {
    num: '06', title: 'Culture',
    copy: 'Tools, symbols, stories and skills pass between generations outside the genome. Evolution now operates on ideas — faster, stranger, and impossible to stop.',
  },
];

export default function EvolutionView(root) {
  root.innerHTML = `
    <header class="page-hero">
      <p class="eyebrow" data-reveal>Chapter 02</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Evolution</span></h1>
      <p class="page-sub" data-reveal>Complexity has a history.</p>
    </header>

    ${CHAPTERS.map((c) => `
      <section class="evo-chap">
        <div class="wrap row">
          <p class="big-num" data-reveal>${c.num}</p>
          <div>
            <h2 data-mask><span class="mask-inner">${c.title}</span></h2>
            <p data-reveal>${c.copy}</p>
          </div>
        </div>
      </section>`).join('')}

    <div class="evo-line" id="evoLine" aria-hidden="true">Evolution</div>

    <section class="final-statement">
      <h2 data-reveal>Evolution stopped being only biological.</h2>
      <h2 style="margin-top:20px" data-reveal>Then it became <em>technological</em>.</h2>
      <div class="final-cta" data-reveal>
        <a class="btn btn--gold" href="/civilization" data-link>Enter civilization <span class="arr">→</span></a>
      </div>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
    if (prefersReducedMotion()) return;
    const line = root.querySelector('#evoLine');
    root.querySelectorAll('.evo-chap').forEach((chap, i) => {
      ScrollTrigger.create({
        trigger: chap,
        start: 'top 55%',
        end: 'top 30%',
        onToggle: (self) => {
          if (self.isActive) line.textContent = `Evolution — ${CHAPTERS[i].title} · ${CHAPTERS[i].num}/06`;
        },
      });
    });
  }, root);

  return {
    title: 'Evolution',
    dispose() { ctx.revert(); },
  };
}