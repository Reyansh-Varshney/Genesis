import { gsap, setupReveals, prefersReducedMotion } from '../motion.js';
import { getEntry, nextEntry } from '../data/archive.js';

export default function ArchiveDetailView(root, params) {
  const entry = getEntry(params.slug);

  if (!entry) {
    root.innerHTML = `
      <header class="page-hero">
        <p class="eyebrow">Archive</p>
        <h1 class="page-title">Not found</h1>
        <p class="page-sub">This entry does not exist in the archive.</p>
        <div class="final-cta">
          <a class="btn" href="/archive" data-link>Return to the archive <span class="arr">→</span></a>
        </div>
      </header>`;
    return { title: 'Not found', dispose() {} };
  }

  const next = nextEntry(entry.slug);
  const chainHTML = entry.chain
    .map((w, i) => `<span class="dc-item${i === entry.chain.length - 1 ? ' on' : ''}">${w}</span><span class="dc-arr">→</span>`)
    .join('')
    .replace(/<span class="dc-arr">→<\/span>\s*$/, '');

  root.innerHTML = `
    <header class="detail-hero">
      <a class="mile-link" href="/archive" data-link style="display:inline-flex;margin-bottom:24px"><span class="arr" style="transform:none;margin-right:6px">←</span> Back to archive</a>
      <p class="eyebrow" data-reveal>Archive entry</p>
      <h1 class="detail-title" data-mask><span class="mask-inner">${entry.title}</span></h1>
      <p class="detail-tagline" data-reveal>${entry.tagline}</p>
      <div class="d-meta" data-reveal>
        <span class="cat">${entry.category}</span>
        <span class="era">${entry.era}</span>
        <span>${entry.scale}</span>
      </div>
    </header>

    <section class="d-section">
      <div class="wrap">
        <h2 data-reveal>What is it?</h2>
        ${entry.what.map((p) => `<p data-reveal>${p}</p>`).join('')}
      </div>
    </section>

    <section class="d-section alt" style="background:rgba(4,6,9,0.4)">
      <div class="wrap">
        <h2 data-reveal>Why does it matter?</h2>
        ${entry.why.map((p) => `<p data-reveal>${p}</p>`).join('')}
      </div>
    </section>

    <section class="d-section">
      <div class="wrap d-two">
        <div>
          <h2 data-reveal>Before</h2>
          ${entry.before.map((p) => `<p data-reveal>${p}</p>`).join('')}
        </div>
        <div>
          <h2 data-reveal>After</h2>
          ${entry.after.map((p) => `<p data-reveal>${p}</p>`).join('')}
        </div>
      </div>
    </section>

    <section class="d-section alt" style="background:rgba(4,6,9,0.4)">
      <div class="wrap">
        <h2 data-reveal>Position in the chain</h2>
        <div class="d-chain" data-reveal>${chainHTML}</div>
      </div>
    </section>

    <section class="section" style="padding-top:80px">
      <div class="wrap">
        <p class="eyebrow" data-reveal>Continue the story</p>
        <a class="next-card" href="/archive/${next.slug}" data-link data-reveal>
          <span class="nc-label">Next in the story</span>
          <h3>${next.title}</h3>
          <p class="nc-arr">→</p>
        </a>
      </div>
    </section>
  `;

  const ctx = gsap.context(() => {
    setupReveals(root);
  }, root);

  return {
    title: entry.title,
    dispose() { ctx.revert(); },
  };
}