import { gsap, setupReveals, prefersReducedMotion } from '../motion.js';

const COLUMNS = [
  {
    key: 'known', name: 'Known', num: 'A',
    copy: 'Already demonstrated, already in motion — the future that has begun.',
    items: [
      { title: 'Machine intelligence', copy: 'Systems that write, design, reason and code — improving rapidly, with real consequences for work and knowledge.' },
      { title: 'Robotics', copy: 'Machines that move through the physical world — warehouses, surgery, disaster response.' },
      { title: 'Biotechnology', copy: 'Edited genes, engineered proteins, synthetic biology — life itself as a technology.' },
      { title: 'Lunar infrastructure', copy: 'Return missions and planned bases. The Moon is being treated as a workplace.' },
      { title: 'Advanced space telescopes', copy: 'Observatories now being built will see deeper into time than any before them.' },
      { title: 'Autonomous systems', copy: 'Vehicles, ships and aircraft that pilot themselves, with widening responsibility.' },
    ],
  },
  {
    key: 'likely', name: 'Likely', num: 'B',
    copy: 'Plausible extensions of current trajectories — not certain, but well-supported.',
    items: [
      { title: 'Mars exploration', copy: 'Human missions are planned within decades; permanent presence is a stated goal.' },
      { title: 'Interplanetary civilization', copy: 'Industry, research and settlement expanding beyond Earth orbit as costs fall.' },
      { title: 'General-purpose automation', copy: 'Labour increasingly supervised rather than performed — reshaping economies and cities.' },
      { title: 'Intelligence as infrastructure', copy: 'AI woven into science, medicine and government like electricity is today.' },
      { title: 'Long-lived machines', copy: 'Autonomous probes and platforms designed to operate for decades without repair.' },
    ],
  },
  {
    key: 'speculative', name: 'Speculative', num: 'C',
    copy: 'Uncertain or theoretical — possible, but far from established.',
    items: [
      { title: 'Interstellar probes', copy: 'Light-sail and fusion concepts for crossing interstellar distances within a human lifetime.' },
      { title: 'Post-human intelligence', copy: 'Minds that exceed human capability in every measurable domain — and what they would want.' },
      { title: 'Self-replicating machines', copy: 'Factories that build copies of themselves, capable of expanding across the solar system.' },
      { title: 'Memory preservation', copy: 'The possibility of archiving a human mind — ethically, technically and philosophically unresolved.' },
    ],
  },
];

const SEQUENCE = [
  { text: 'What will humans become?' },
  { text: 'What comes after humanity?' },
  { text: 'Unknown.' },
];

export default function FutureView(root) {
  root.innerHTML = `
    <header class="page-hero">
      <p class="eyebrow" data-reveal>Chapter 05</p>
      <h1 class="page-title" data-mask><span class="mask-inner">Future</span></h1>
      <p class="page-sub" data-reveal>The next chapter isn't history yet.</p>
    </header>

    <section class="chapter-section alt">
      <div class="wrap">
        <p class="ch-num" data-reveal>Three registers</p>
        <h2 class="ch-heading" data-reveal>Sort the future by confidence.</h2>
        <div class="fut-cols">
          ${COLUMNS.map((c) => `
            <div class="fut-col ${c.key}" data-reveal>
              <div class="fc-head">
                <span class="fc-num">${c.num}</span>
                <h2>${c.name}</h2>
              </div>
              <p class="ch-copy" style="margin-top:16px">${c.copy}</p>
              ${c.items.map((it) => `
                <div class="fut-item">
                  <h3>${it.title}</h3>
                  <p>${it.copy}</p>
                </div>`).join('')}
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="fut-sequence" id="futSeq">
      ${SEQUENCE.map((s, i) => `
        <div class="fs-step" data-i="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
          <h2>${s.text}</h2>
          <p class="fs-note">${i < SEQUENCE.length - 1 ? 'Scroll' : 'No answer is given here'}</p>
        </div>`).join('')}
      <p class="scale-hint" style="bottom:30px">Scroll — the sequence ends, the question does not.</p>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
    if (prefersReducedMotion()) return;
    const steps = root.querySelectorAll('.fs-step');
    gsap.set(steps, { opacity: 0, y: 80 });
    gsap.set(steps[0], { opacity: 1, y: 0 });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const state = { f: 0 };
      gsap.to(state, {
        f: SEQUENCE.length - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#futSeq',
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const i0 = Math.min(SEQUENCE.length - 1, Math.floor(state.f));
          steps.forEach((el, i) => {
            const target = i === i0;
            el.setAttribute('aria-hidden', String(!target));
            gsap.to(el, {
              opacity: target ? 1 : 0,
              y: target ? 0 : i < i0 ? -80 : 80,
              duration: 0.35,
              ease: 'power2.out',
              overwrite: true,
            });
          });
        },
      });
    });
  }, root);

  return {
    title: 'Future',
    dispose() { ctx.revert(); },
  };
}