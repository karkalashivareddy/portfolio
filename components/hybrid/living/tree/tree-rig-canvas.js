const DESKTOP_SPROUTS = [
  { donorPin: [988, 390], targetPin: [1090, 422], angle: -0.8, phase: 0.5, delay: 0 },
  { donorPin: [928, 387], targetPin: [1144, 409], angle: 2.9, phase: 1.8, delay: 0.18 },
];

const MOBILE_SPROUTS = [
  { donorPin: [386, 178], targetPin: [505, 188], angle: -0.8, phase: 0.5, delay: 0 },
  { donorPin: [388, 178], targetPin: [573, 166], angle: 2.9, phase: 1.8, delay: 0.18 },
];

const clamp = (value) => Math.max(0, Math.min(1, value));

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load tree artwork: ${url}`));
    image.src = url;
  });
}

export class LivingTreeRig {
  constructor(canvas, { base, fallback, sprouts, pauseButton, onPauseChange, reducedMotion = false }) {
    this.canvas = canvas;
    this.baseUrl = base;
    this.fallbackUrl = fallback || base;
    this.sproutUrls = sprouts;
    this.pauseButton = pauseButton;
    this.onPauseChange = onPauseChange;
    this.reducedMotion = reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.userPaused = false;
    this.paused = this.reducedMotion;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.startedAt = performance.now();
    this.pauseAt = this.startedAt;
    this.lastProgress = null;
    this.scrollProgress = 0;
    this.scrollEngaged = false;
    this.pendingScroll = null;
    this.raf = 0;
    this.inView = true;
    this.visibleTab = !document.hidden;
    this.onPauseClick = () => this.togglePause();
    this.pauseButton?.addEventListener('click', this.onPauseClick);
    this.syncPauseButton();
    this.onVisibility = () => { this.visibleTab = !document.hidden; this.schedule(); };
    this.onIntersect = ([entry]) => { this.inView = entry.isIntersecting; this.schedule(); };
    document.addEventListener('visibilitychange', this.onVisibility);
    this.intersection = new IntersectionObserver(this.onIntersect, { threshold: 0.01 });
    this.intersection.observe(canvas);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.ready = this.init().catch(async (error) => {
      this.initError = error;
      try {
        this.base = await loadImage(this.fallbackUrl);
        this.sprouts = [];
        this.sourceWidth = this.base.naturalWidth;
        this.sourceHeight = this.base.naturalHeight;
        this.resize();
        this.draw(performance.now());
      } catch (fallbackError) { this.initError = fallbackError; }
    });
    this.resize();
  }

  async init() {
    const [base, ...layers] = await Promise.all([loadImage(this.baseUrl), ...this.sproutUrls.map((item) => loadImage(item.src))]);
    this.base = base;
    this.sourceWidth = base.naturalWidth;
    this.sourceHeight = base.naturalHeight;
    const templates = this.sourceWidth < 1000 ? MOBILE_SPROUTS : DESKTOP_SPROUTS;
    this.sprouts = layers.map((image, index) => ({ ...templates[index], image }));
    this.startedAt = performance.now();
    this.pauseAt = this.startedAt;
    this.resize();
    this.schedule();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(rect.width * this.dpr);
    this.canvas.height = Math.round(rect.height * this.dpr);
    this.schedule();
  }

  elapsed(now) { return (this.paused ? this.pauseAt : now) - this.startedAt; }

  growthAt(now) {
    if (this.reducedMotion) return 0;
    if (this.scrollEngaged) return this.scrollProgress;
    return clamp((this.elapsed(now) - 300) / 1300);
  }

  draw(now = performance.now()) {
    if (!this.base || !this.ctx) return;
    const ctx = this.ctx;
    const scaleX = this.canvas.width / this.sourceWidth;
    const scaleY = this.canvas.height / this.sourceHeight;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(this.base, 0, 0, this.canvas.width, this.canvas.height);
    const elapsed = this.elapsed(now);
    const growth = this.growthAt(now);
    const windTime = this.paused || this.reducedMotion ? 0 : elapsed / 1000 + this.scrollProgress * 1.8;
    for (const sprout of this.sprouts || []) {
      const phaseProgress = this.reducedMotion || elapsed < 300 ? 0 : clamp((growth - sprout.delay) / (1 - sprout.delay));
      const eased = phaseProgress * phaseProgress * (3 - 2 * phaseProgress);
      const scale = 0.025 + eased * 0.975;
      const flutter = this.paused || this.reducedMotion || elapsed < 300
        ? 0
        : Math.sin(windTime * 0.86 + sprout.phase) * 0.014;
      ctx.save();
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.translate(sprout.targetPin[0], sprout.targetPin[1]);
      ctx.rotate(sprout.angle + flutter);
      ctx.scale(scale, scale);
      ctx.translate(-sprout.donorPin[0], -sprout.donorPin[1]);
      ctx.drawImage(sprout.image, 0, 0, this.sourceWidth, this.sourceHeight);
      ctx.restore();
    }
    this.canvas.dataset.motionState = elapsed < 300 ? 'neutral' : growth >= 0.99 ? 'settled' : 'growth';
    this.canvas.dataset.growth = String(Math.round(growth * 100));
  }

  schedule() {
    if (this.raf || !this.inView || !this.visibleTab || !this.base) return;
    this.raf = requestAnimationFrame((now) => {
      this.raf = 0;
      this.draw(now);
      if (!this.paused && !this.reducedMotion) this.schedule();
    });
  }

  setScrollProgress(progress) {
    const next = clamp(progress);
    if (this.lastProgress !== null && Math.abs(next - this.lastProgress) > 0.004) this.scrollEngaged = true;
    this.lastProgress = next;
    if (this.paused) { this.pendingScroll = next; return; }
    this.scrollProgress = next;
    this.schedule();
  }

  syncPauseButton() {
    if (!this.pauseButton) return;
    this.pauseButton.disabled = this.reducedMotion;
    this.pauseButton.textContent = this.reducedMotion ? 'Motion reduced' : this.userPaused ? 'Play tree motion' : 'Pause tree motion';
    this.pauseButton.setAttribute('aria-pressed', String(this.userPaused));
    if (this.reducedMotion) this.pauseButton.setAttribute('aria-label', 'Tree motion disabled because reduced motion is enabled');
    else this.pauseButton.removeAttribute('aria-label');
  }

  togglePause() {
    if (this.reducedMotion) return;
    this.userPaused = !this.userPaused;
    this.paused = this.userPaused;
    if (this.paused) this.pauseAt = performance.now();
    else {
      this.startedAt += performance.now() - this.pauseAt;
      if (this.pendingScroll !== null) this.scrollProgress = this.pendingScroll;
      this.pendingScroll = null;
    }
    this.syncPauseButton();
    this.onPauseChange?.(this.userPaused);
    this.schedule();
  }

  setPaused(value) { if (Boolean(value) !== this.userPaused && !this.reducedMotion) this.togglePause(); }

  destroy() {
    cancelAnimationFrame(this.raf);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.intersection.disconnect();
    this.resizeObserver.disconnect();
    this.pauseButton?.removeEventListener('click', this.onPauseClick);
  }
}
