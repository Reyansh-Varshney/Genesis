import { gsap, ScrollTrigger, setupReveals, prefersReducedMotion } from '../motion.js';

const CHAIN = [
  { word: 'Energy', note: 'The universe begins as pure energy — space itself expanding, cooling from an inconceivable heat.' },
  { word: 'Particles', note: 'As it cools, energy condenses into matter: quarks, leptons, and the first fleeting particles.' },
  { word: 'Atoms', note: 'Within minutes, protons and neutrons fuse into nuclei. Three hundred thousand years later, electrons attach — the first atoms.' },
  { word: 'Stars', note: 'Gravity gathers gas into collapsing spheres. Fusion ignites, and the universe begins making the elements of everything else.' },
  { word: 'Galaxies', note: 'Stars organise into vast rotating structures. The cosmic architecture we recognise today takes shape.' },
];

export default function OriginView(root) {
  root.innerHTML = `
    <header class="page-hero">
      <p class="eyebrow" data-reveal>Chapter 01</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Origin</span></h1>
      <p class="page-sub" data-reveal>Before stars. Before planets. Before life.</p>
    </header>

    <section class="chapter-section">
      <div class="wrap chapter-grid">
        <div>
          <p class="ch-num" data-reveal>The first moment</p>
          <h2 class="ch-heading" data-mask><span class="mask-inner">Everything we observe today was once a single, intensely hot and dense beginning.</span></h2>
          <div class="ch-copy" data-reveal>
            <p>
              About 13.8 billion years ago, the observable universe began expanding from an extremely hot,
              dense state. We call it the Big Bang — not an explosion <strong>in</strong> space, but the
              expansion of space itself.
            </p>
            <p style="margin-top:18px">
              In its first instants the universe was unimaginably hot and uniform. Then it cooled — and as it
              cooled, it began to differentiate. Every structure that would ever exist was, at this moment,
              only potential.
            </p>
          </div>
        </div>
        <div class="ch-visual" data-reveal aria-hidden="true">
          <p class="meta" style="letter-spacing:0.4em;line-height:2.2">temperature falls<br />uniformity breaks<br />structure begins</p>
        </div>
      </div>
    </section>

    <section class="chapter-section alt">
      <div class="wrap chapter-grid rev">
        <div>
          <p class="ch-num" data-reveal>Energy becomes matter</p>
          <h2 class="ch-heading" data-mask><span class="mask-inner">Cooling energy condenses into the first particles.</span></h2>
          <div class="ch-copy" data-reveal>
            <p>
              In the newborn universe, energy itself could become matter. As the temperature fell, the
              fundamental particles of the cosmos — quarks, electrons, neutrinos — appeared from the cooling
              energy field.
            </p>
            <p style="margin-top:18px">
              Quarks bound into protons and neutrons. Within the first few minutes, protons and neutrons
              fused into atomic nuclei. The universe became a plasma of charged particles — opaque, glowing,
              and still only a few minutes old.
            </p>
          </div>
        </div>
        <div class="ch-visual" data-reveal aria-hidden="true">
          <p class="meta" style="letter-spacing:0.4em;line-height:2.2">energy → quarks → nuclei<br />plasma fills the dark</p>
        </div>
      </div>
    </section>

    <section class="chapter-section">
      <div class="wrap">
        <p class="ch-num" data-reveal>Structure from chaos</p>
        <h2 class="ch-heading" data-reveal>One chain, five thresholds.</h2>
        <div class="chain" id="originChain">
          <div class="chain-rail" aria-hidden="true"><i id="chainFill"></i></div>
          ${CHAIN.map((c) => `
            <div class="chain-step" data-reveal>
              <div>
                <span class="cs-word">${c.word}</span>
                <p class="cs-desc">${c.note}</p>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="final-statement">
      <h2 data-reveal>And then, somewhere in that vastness, <em>a planet formed.</em></h2>
      <div class="final-cta" data-reveal>
        <a class="btn" href="/cosmos" data-link>Continue to earth <span class="arr">→</span></a>
      </div>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
    if (prefersReducedMotion()) return;
    gsap.to('#chainFill', {
      scaleY: 1,
      transformOrigin: '0 0',
      ease: 'none',
      scrollTrigger: { trigger: '#originChain', start: 'top 75%', end: 'bottom 65%', scrub: 0.5 },
    });
    ScrollTrigger.create({
      trigger: '#originChain',
      start: 'top 75%',
      end: 'bottom 60%',
      onUpdate: (self) => {
        const n = Math.floor(self.progress * CHAIN.length);
        root.querySelectorAll('.chain-step').forEach((el, i) => {
          el.classList.toggle('seen', i <= n);
        });
      },
    });
  }, root);

  return {
    title: 'Origin',
    dispose() { ctx.revert(); },
  };
}