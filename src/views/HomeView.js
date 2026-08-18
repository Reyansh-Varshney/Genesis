import { gsap, ScrollTrigger, setupReveals, prefersReducedMotion } from '../motion.js';
import { HeroSequence } from '../modules/HeroSequence.js';
import { initLenis } from '../lenis.js';

const MILESTONES = [
  { id: 'origin', label: 'Origin', era: '≈13.8 billion years ago', frame: 1, copy: 'Space itself begins to expand from an extremely hot, dense state. The simplest matter exists; nothing more, yet.', link: '/origin', linkLabel: 'Read the origin' },
  { id: 'first-stars', label: 'First Stars', era: '≈13.6 billion years ago', frame: 60, copy: 'Clouds of hydrogen collapse, fuse, and ignite. The universe lights up for the first time — and begins forging the elements that will build everything else.', link: '/origin', linkLabel: 'How stars began' },
  { id: 'galaxies', label: 'Galaxies', era: '≈13 billion years ago', frame: 120, copy: 'Gravity gathers stars into immense rotating structures. Islands of light spread through the dark.', link: '/cosmos', linkLabel: 'Scale of the cosmos' },
  { id: 'earth', label: 'Earth', era: '≈4.54 billion years ago', frame: 150, copy: 'Around a newborn star, dust and debris collide and accrete into a rocky world with liquid water on its surface.', link: '/cosmos', linkLabel: 'Our world in context' },
  { id: 'life', label: 'Life', era: '≈3.8 billion years ago', frame: 175, copy: 'In the young oceans, self-copying chemistry crosses the threshold into biology. The chain of heredity begins.', link: '/evolution', linkLabel: 'Life\'s first chapters' },
  { id: 'humanity', label: 'Humanity', era: '≈300,000 years ago', frame: 195, copy: 'Homo sapiens appears — a species that will learn to store knowledge outside its own mind.', link: '/evolution', linkLabel: 'Evolution of mind' },
  { id: 'civilization', label: 'Civilization', era: '≈10,000 years ago', frame: 210, copy: 'Settlements, agriculture, cities. Humans begin reshaping their environment — and one another.', link: '/civilization', linkLabel: 'Enter civilization' },
  { id: 'industrial-age', label: 'Industrial Age', era: '≈250 years ago', frame: 222, copy: 'Fossil energy turns human and animal muscle into machine power. The rate of change begins to accelerate sharply.', link: '/civilization', linkLabel: 'The acceleration' },
  { id: 'digital-age', label: 'Digital Age', era: '≈80 years ago', frame: 232, copy: 'Information becomes a substrate of civilisation. Computers, networks, and a planet that talks to itself.', link: '/civilization', linkLabel: 'Digital turning point' },
  { id: 'intelligence', label: 'Intelligence', era: 'Present', frame: 238, copy: 'Machines begin to learn. For the first time, the bottleneck of intelligence itself is being automated.', link: '/future', linkLabel: 'The next chapter' },
  { id: 'future', label: 'Future', era: 'Unknown', frame: 240, copy: 'The chain continues past the present into territory no one has seen. The story is still being written.', link: '/future', linkLabel: 'Consider the future' },
];

const frameURL = (n) => `/frames/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

export default function HomeView(root) {
  root.innerHTML = `
    <canvas id="heroCanvas" aria-hidden="true"></canvas>
    <div class="stage-veil" aria-hidden="true"></div>
    <div class="scrub" aria-hidden="true"><i id="scrubFill"></i></div>

    <section class="hero" id="hero">
      <p class="eyebrow">An interactive journey through existence</p>
      <h1 class="hero-title">Genesis</h1>
      <p class="hero-tag" id="heroTag">Everything began with almost nothing.</p>
      <div class="cta">
        <a class="btn btn--solid" href="/origin" data-link>Begin the journey <span class="arr">→</span></a>
        <a class="btn" href="/archive" data-link>Explore the archive</a>
      </div>
      <p class="scroll-hint">Scroll to animate</p>
    </section>

    <div class="hero-swap" id="heroSwap" aria-hidden="true">
      <h2>From one particle<br />to everything we know.</h2>
      <p>Scroll on — the sequence is only beginning.</p>
    </div>

    <section class="section" id="origin-story">
      <div class="wrap origin-story">
        <div class="story-img" data-reveal>
          <img src="${frameURL(61)}" alt="An early frame of the genesis sequence" loading="lazy" width="1920" height="1080" />
        </div>
        <div>
          <p class="eyebrow" data-reveal><em>01</em> / Origin</p>
          <h2 class="story-heading" data-mask><span class="mask-inner">Before there was a world,<br />there was <em>possibility</em>.</span></h2>
          <p class="section-copy" data-reveal>
            Every galaxy, planet, organism, city and idea can be traced through an extraordinary chain
            of transformations. GENESIS follows that chain — from the smallest scales of matter to the
            complexity of civilization.
          </p>
        </div>
      </div>
    </section>

    <section class="section" id="journey">
      <div class="wrap">
        <div class="journey-head" data-reveal>
          <p class="eyebrow"><em>02</em> / The Journey</p>
          <h2>13.8 billion years<br />in one journey.</h2>
        </div>
        <div class="journey" id="journeyList">
          <div class="journey-rail" aria-hidden="true"><i id="journeyFill"></i></div>
          ${MILESTONES.map((m, i) => `
            <article class="milestone" data-reveal>
              <span class="mile-index">${String(i + 1).padStart(2, '0')}</span>
              <div class="mile-body">
                <h3>${m.label}</h3>
                <p class="mile-era">${m.era}</p>
                <p class="mile-copy">${m.copy}</p>
                <a class="mile-link" href="${m.link}" data-link>${m.linkLabel} <span class="arr">→</span></a>
              </div>
              <div class="mile-frame" aria-hidden="true">
                <img src="${frameURL(m.frame)}" alt="${m.label} frame" loading="lazy" width="280" height="158" />
                <figcaption>FRAME ${String(m.frame).padStart(3, '0')}</figcaption>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>
  `;

  const heroEl = root.querySelector('#hero');
  const canvas = root.querySelector('#heroCanvas');
  const scrubFill = root.querySelector('#scrubFill');
  const loadBar = document.getElementById('loadBar');
  const heroTag = root.querySelector('#heroTag');
  const heroSwap = root.querySelector('#heroSwap');
  const reduce = prefersReducedMotion();

  initLenis();

  const sequence = new HeroSequence({
    canvas,
    scrubEl: scrubFill,
    loaderBar: loadBar,
    onReady: () => document.body.classList.add('ready'),
    onProgress: (cur) => {
      if (reduce) return;
      if (cur < 0.22) {
        heroTag.style.opacity = String(1 - cur / 0.22);
        heroEl.style.opacity = '1';
      } else if (cur < 0.3) {
        heroTag.style.opacity = '0';
        heroSwap.style.opacity = String((cur - 0.24) / 0.08);
        heroEl.style.opacity = '1';
      } else if (cur < 0.55) {
        heroSwap.style.opacity = '1';
        heroEl.style.opacity = '1';
      } else if (cur < 0.8) {
        heroSwap.style.opacity = String(1 - (cur - 0.55) / 0.25);
        heroEl.style.opacity = String(1 - (cur - 0.55) / 0.25);
      } else {
        heroSwap.style.opacity = '0';
        heroEl.style.opacity = '0';
      }
    },
  });
  sequence.start();

  const ctx = gsap.context(() => {
    setupReveals(root);
    if (reduce) return;
    gsap.to('#journeyFill', {
      scaleY: 1,
      transformOrigin: '0 0',
      ease: 'none',
      scrollTrigger: { trigger: '#journeyList', start: 'top 80%', end: 'bottom 70%', scrub: 0.5 },
    });
    ScrollTrigger.create({
      trigger: '#journeyList',
      start: 'top 75%',
      end: 'bottom 60%',
      onUpdate: (self) => {
        const n = Math.floor(self.progress * MILESTONES.length);
        root.querySelectorAll('.milestone').forEach((el, i) => {
          el.classList.toggle('seen', i <= n);
        });
      },
    });
  }, root);

  return {
    title: 'Genesis',
    dispose() {
      sequence.destroy();
      ctx.revert();
      document.body.classList.remove('ready');
    },
  };
}