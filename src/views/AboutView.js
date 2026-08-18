import { gsap, setupReveals } from '../motion.js';

const CHAPTERS = [
  { num: '01', name: 'Origin', path: '/origin', desc: 'Matter, energy and the first structures of the universe.' },
  { num: '02', name: 'Evolution', path: '/evolution', desc: 'From chemistry to culture — complexity with a history.' },
  { num: '03', name: 'Cosmos', path: '/cosmos', desc: 'Our place in a scale that makes worlds into dust.' },
  { num: '04', name: 'Civilization', path: '/civilization', desc: 'Fire, language, cities, machines — the human transformation.' },
  { num: '05', name: 'Future', path: '/future', desc: 'The chapter that has not been written.' },
];

export default function AboutView(root) {
  root.innerHTML = `
    <section class="section manifesto-open">
      <div class="wrap">
        <p class="eyebrow" data-reveal>Manifesto</p>
        <h1 class="manifesto-open-title" data-mask><span class="mask-inner">Genesis is an attempt<br />to see <em>the whole story</em>.</span></h1>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="manifesto-body" data-reveal>
          <p>
            This project follows a single chain of transformations: from the simplest physical systems,
            through the emergence of matter, stars and planets, to the origin of life, the evolution of
            minds, and the rise of civilization — to the technologies we build now, and the futures we
            can only guess at.
          </p>
          <p>
            <strong>It is not a claim that this chain was inevitable.</strong> Each step could have
            failed, stalled, or turned elsewhere. The universe is full of worlds where it did. What
            GENESIS tries to show is that the steps are connected — that fire and fusion, cells and
            cities, neurons and networks belong to one continuous story.
          </p>
          <p>
            The claims here are written to be responsible: approximate where approximation is honest,
            open where knowledge is open, and silent where certainty would be invented.
          </p>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="wrap">
        <p class="eyebrow" data-reveal>The chapters</p>
        <div class="manifesto-chapters">
          ${CHAPTERS.map((c) => `
            <a class="m-chapter" href="${c.path}" data-link data-reveal>
              <span class="mc-num">${c.num}</span>
              <span class="mc-name">${c.name}</span>
              <span class="mc-desc">${c.desc}</span>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <section class="final-statement">
      <h2 data-reveal>The story is still<br /><em>being written.</em></h2>
      <div class="final-cta" data-reveal>
        <a class="btn" href="/archive" data-link>Begin at the archive <span class="arr">→</span></a>
      </div>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
  }, root);

  return {
    title: 'About',
    dispose() { ctx.revert(); },
  };
}