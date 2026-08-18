export class HeroSequence {
  constructor({
    canvas,
    heroEl,
    scrubEl,
    loaderBar,
    onReady = () => {},
    onProgress = () => {},
    base = '/frames/',
    total = 240,
    windowSize = 14,
    maxFlight = 6,
  }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.heroEl = heroEl;
    this.scrubEl = scrubEl;
    this.loaderBar = loaderBar;
    this.onReady = onReady;
    this.onProgress = onProgress;
    this.TOTAL = total;
    this.WINDOW = windowSize;
    this.MAX_FLIGHT = maxFlight;
    this.imgURL = (i) => `${base}ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.cache = new Map();
    this.inFlight = 0;
    this.readyCount = 0;
    this.lastI = -1;
    this.lastDir = 1;
    this.prog = 0;
    this.cur = 0;
    this.rafId = null;
    this.staticTimer = null;

    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize);
    this.resize();
  }

  resize() {
    this.DPR = Math.min(window.devicePixelRatio || 1, 2);
    this.W = window.innerWidth;
    this.H = window.innerHeight;
    this.canvas.width = Math.round(this.W * this.DPR);
    this.canvas.height = Math.round(this.H * this.DPR);
    this.ctx.setTransform(this.DPR, 0, 0, this.DPR, 0, 0);
  }

  decode(i) {
    if (this.cache.has(i)) return;
    const img = new Image();
    img.decoding = 'async';
    const entry = { img, ready: false };
    this.cache.set(i, entry);
    this.inFlight++;
    img.onload = () => {
      img.decode().then(
        () => { entry.ready = true; this.inFlight--; this.readyCount++; this.updateLoader(); },
        () => { entry.ready = true; this.inFlight--; this.readyCount++; this.updateLoader(); }
      );
    };
    img.onerror = () => { this.inFlight--; this.readyCount++; this.updateLoader(); };
    img.src = this.imgURL(i);
  }

  updateLoader() {
    const target = Math.min(this.WINDOW + 2, this.TOTAL);
    if (this.loaderBar) {
      this.loaderBar.style.width = Math.min(100, Math.round((this.readyCount / target) * 100)) + '%';
    }
    if (this.readyCount >= target) this.onReady();
  }

  evict(center) {
    for (const key of this.cache.keys()) {
      if (Math.abs(key - center) > this.WINDOW) this.cache.delete(key);
    }
  }

  schedule(center) {
    if (this.inFlight >= this.MAX_FLIGHT) return;
    const lo = Math.max(0, center - this.WINDOW);
    const hi = Math.min(this.TOTAL - 1, center + this.WINDOW);
    const order = [];
    if (this.lastDir > 0) {
      for (let i = center; i <= hi; i++) order.push(i);
      for (let i = center - 1; i >= lo; i--) order.push(i);
    } else {
      for (let i = center; i >= lo; i--) order.push(i);
      for (let i = center + 1; i <= hi; i++) order.push(i);
    }
    let n = 0;
    for (const i of order) {
      if (!this.cache.has(i)) {
        this.decode(i);
        if (++n >= this.MAX_FLIGHT) break;
      }
    }
  }

  drawCover(img) {
    const scale = Math.max(this.W / img.naturalWidth, this.H / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    this.ctx.drawImage(img, (this.W - dw) / 2, (this.H - dh) / 2, dw, dh);
  }

  render() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.prog = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

    this.cur += (this.prog - this.cur) * 0.08;
    if (Math.abs(this.prog - this.cur) < 0.0004) this.cur = this.prog;

    if (this.scrubEl) this.scrubEl.style.height = this.cur * 100 + '%';
    this.onProgress(this.cur);

    const f = this.cur * (this.TOTAL - 1);
    const i0 = Math.floor(f);
    const i1 = Math.min(i0 + 1, this.TOTAL - 1);
    const frac = f - i0;

    if (i0 !== this.lastI) {
      if (i0 > this.lastI) this.lastDir = 1;
      else if (i0 < this.lastI) this.lastDir = -1;
      this.lastI = i0;
      this.schedule(i0);
      this.evict(i0);
    }

    const A = this.cache.get(i0);
    if (A && A.ready && A.img.naturalWidth > 0) {
      this.ctx.fillStyle = '#05070a';
      this.ctx.fillRect(0, 0, this.W, this.H);
      this.drawCover(A.img);
      if (frac > 0.01 && i1 !== i0) {
        const B = this.cache.get(i1);
        if (B && B.ready && B.img.naturalWidth > 0) {
          this.ctx.globalAlpha = frac;
          this.drawCover(B.img);
          this.ctx.globalAlpha = 1;
        }
      }
    }
  }

  tick = () => {
    this.render();
    this.rafId = requestAnimationFrame(this.tick);
  };

  start() {
    if (this.reduce) {
      this.decode(40);
      const show = () => {
        const e = this.cache.get(40);
        if (e && e.ready && e.img.naturalWidth > 0) {
          this.resize();
          this.ctx.fillStyle = '#05070a';
          this.ctx.fillRect(0, 0, this.W, this.H);
          this.drawCover(e.img);
          this.onReady();
        } else {
          this.staticTimer = setTimeout(show, 200);
        }
      };
      show();
    } else {
      for (let i = 0; i <= this.WINDOW; i++) this.decode(i);
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.staticTimer) clearTimeout(this.staticTimer);
    window.removeEventListener('resize', this.onResize);
    this.cache.clear();
    this.rafId = null;
  }
}