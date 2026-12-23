const DESKTOP_BRANCHES = [
  { pin: [1210, 386], tip: [925, 420], phase: 0.1 },
  { pin: [1150, 384], tip: [980, 364], phase: 1.2 },
  { pin: [1135, 414], tip: [950, 436], phase: 2.05 },
];

const MOBILE_BRANCHES = [
  { pin: [565, 170], tip: [320, 185], phase: 0.1 },
  { pin: [500, 145], tip: [310, 132], phase: 1.2 },
  { pin: [475, 182], tip: [320, 195], phase: 2.05 },
];

const DESKTOP_SPROUTS = [
  // Place each source-derived cluster beyond a verified peripheral twig tip.
  // The previous targets were buried in the existing crown, making growth
  // imperceptible even though the layers were technically animating.
  { bounds: [940, 356, 988, 390], donorPin: [988, 390], targetPin: [1038, 420], angle: -1.48, phase: 0.5, delay: 0 },
  { bounds: [882, 354, 928, 390], donorPin: [928, 387], targetPin: [1007, 380], angle: -0.58, phase: 1.8, delay: 0.18 },
];

const MOBILE_SPROUTS = [
  { bounds: [344, 144, 386, 178], donorPin: [386, 178], targetPin: [331, 180], angle: -1.48, phase: 0.5, delay: 0 },
  { bounds: [320, 122, 388, 178], donorPin: [388, 178], targetPin: [306, 167], angle: -0.58, phase: 1.8, delay: 0.18 },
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

function discardIsolatedLeafSpecks(imageData, minimumArea = 80) {
  const { width, height, data } = imageData;
  const seen = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  const neighbors = [-1, 0, 1];
  for (let start = 0; start < width * height; start++) {
    if (seen[start]) continue;
    const alpha = data[start * 4 + 3];
    if (alpha < 24) { seen[start] = 1; continue; }
    let head = 0, tail = 0;
    queue[tail++] = start;
    seen[start] = 1;
    while (head < tail) {
      const index = queue[head++];
      const x = index % width, y = Math.floor(index / width);
      for (const dy of neighbors) for (const dx of neighbors) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const next = ny * width + nx;
        if (seen[next] || data[next * 4 + 3] < 24) { seen[next] = 1; continue; }
        seen[next] = 1;
        queue[tail++] = next;
      }
    }
    if (tail < minimumArea) for (let i = 0; i < tail; i++) data[queue[i] * 4 + 3] = 0;
  }
}

export class LivingTreeRig {
  constructor(canvas, { base, fallback, branchMask, sprouts, pauseButton, onPauseChange, fit = 'contain', objectPosition = [0.5, 0.5], background = '#f7f4ed', reducedMotion = false }) {
    this.canvas = canvas;
    this.baseUrl = base;
    this.fallbackUrl = fallback || base;
    this.maskUrl = branchMask;
    this.sproutUrls = sprouts;
    this.pauseButton = pauseButton;
    this.onPauseChange = onPauseChange;
    this.fitMode = fit;
    this.objectPosition = objectPosition;
    this.background = background;
    this.reducedMotion = reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.userPaused = false;
    this.paused = this.reducedMotion;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.startedAt = performance.now();
    this.pauseAt = this.startedAt;
    this.scrollProgress = 0;
    this.lastProgress = null;
    this.scrollEngaged = false;
    this.pendingScroll = null;
    this.raf = 0;
    this.lastRenderAt = 0;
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
    const [base, mask, ...sprouts] = await Promise.all([
      loadImage(this.baseUrl), loadImage(this.maskUrl), ...this.sproutUrls.map((item) => loadImage(item.src)),
    ]);
    this.base = base;
    this.sourceWidth = base.naturalWidth;
    this.sourceHeight = base.naturalHeight;
    this.branches = this.sourceWidth < 1000 ? MOBILE_BRANCHES : DESKTOP_BRANCHES;
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = this.sourceWidth; sourceCanvas.height = this.sourceHeight;
    const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
    sourceContext.drawImage(base, 0, 0);
    this.sourcePixels = sourceContext.getImageData(0, 0, this.sourceWidth, this.sourceHeight).data;
    this.sprouts = sprouts.map((image, index) => {
      const template = this.sourceWidth < 1000 ? MOBILE_SPROUTS[index] : DESKTOP_SPROUTS[index];
      const [x0, y0, x1, y1] = template.bounds;
      const crop = document.createElement('canvas');
      crop.width = x1 - x0; crop.height = y1 - y0;
      const cropContext = crop.getContext('2d', { willReadFrequently: true });
      cropContext.drawImage(image, x0, y0, crop.width, crop.height, 0, 0, crop.width, crop.height);
      const cropPixels = cropContext.getImageData(0, 0, crop.width, crop.height);
      discardIsolatedLeafSpecks(cropPixels);
      cropContext.putImageData(cropPixels, 0, 0);
      const alpha = cropPixels.data;
      let nearest = null;
      let nearestDistance = Infinity;
      for (let y = 0; y < crop.height; y++) for (let x = 0; x < crop.width; x++) {
        if (alpha[(y * crop.width + x) * 4 + 3] < 48) continue;
        const gx = x0 + x, gy = y0 + y;
        const distance = (gx - template.donorPin[0]) ** 2 + (gy - template.donorPin[1]) ** 2;
        if (distance < nearestDistance) { nearestDistance = distance; nearest = [gx, gy]; }
      }
      const [tx, ty] = template.targetPin;
      let darkest = null;
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) {
        const x = Math.max(0, Math.min(this.sourceWidth - 1, tx + dx));
        const y = Math.max(0, Math.min(this.sourceHeight - 1, ty + dy));
        const i = (y * this.sourceWidth + x) * 4;
        const score = this.sourcePixels[i] + this.sourcePixels[i + 1] + this.sourcePixels[i + 2];
        if (score < 3 * 170 && (!darkest || score < darkest.score)) darkest = { score, color: [this.sourcePixels[i], this.sourcePixels[i + 1], this.sourcePixels[i + 2]] };
      }
      return { ...template, image: crop, root: nearest || template.donorPin, branchColor: darkest?.color || [57, 61, 76] };
    });
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = this.sourceWidth; maskCanvas.height = this.sourceHeight;
    const maskContext = maskCanvas.getContext('2d', { willReadFrequently: true });
    maskContext.drawImage(mask, 0, 0, this.sourceWidth, this.sourceHeight);
    this.maskPixels = maskContext.getImageData(0, 0, this.sourceWidth, this.sourceHeight).data;
    const mobile = this.sourceWidth < 1000;
    const box = mobile ? [280, 105, 500, 135] : [820, 315, 680, 165];
    this.remapBounds = box;
    this.remapData = new ImageData(box[2], box[3]);
    this.remapCanvas = document.createElement('canvas');
    this.remapCanvas.width = this.sourceWidth; this.remapCanvas.height = this.sourceHeight;
    this.remapContext = this.remapCanvas.getContext('2d', { alpha: false });
    this.startedAt = performance.now(); this.pauseAt = this.startedAt;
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

  ramp(x, y, branch) {
    const vx = branch.tip[0] - branch.pin[0];
    const vy = branch.tip[1] - branch.pin[1];
    const lengthSquared = vx * vx + vy * vy;
    const along = clamp(((x - branch.pin[0]) * vx + (y - branch.pin[1]) * vy) / lengthSquared);
    const smooth = along * along * (3 - 2 * along);
    return { along, weight: smooth * along };
  }

  remap(now) {
    const [left, top, width, height] = this.remapBounds;
    const data = this.remapData.data;
    const source = this.sourcePixels;
    const mask = this.maskPixels;
    const sourceWidth = this.sourceWidth;
    const elapsed = this.elapsed(now);
    const windTime = elapsed / 1000 + this.scrollProgress * 1.8;
    const amplitude = sourceWidth < 1000 ? 5.5 : 8;
    let targetIndex = 0;
    for (let localY = 0; localY < height; localY++) {
      const y = top + localY;
      for (let localX = 0; localX < width; localX++) {
        const x = left + localX;
        const sourceIndex = (y * sourceWidth + x) * 4;
        const maskIndex = sourceIndex;
        let dx = 0, dy = 0;
        for (let branchIndex = 0; branchIndex < 3; branchIndex++) {
          const branch = this.branches[branchIndex];
          const { along, weight } = this.ramp(x, y, branch);
          const maskValue = mask[maskIndex + branchIndex] / 255;
          if (maskValue < 0.002 || weight <= 0) continue;
          const gust = Math.sin(windTime * 0.72 + branch.phase + along * 0.7) * 0.52
            + Math.sin(windTime * 1.16 + branch.phase * 0.6 + along) * 0.2;
          dx += gust * amplitude * weight * maskValue;
          dy += gust * -1.25 * weight * maskValue;
        }
        const sx = clamp((x - dx) / (sourceWidth - 1)) * (sourceWidth - 1);
        const sy = clamp((y - dy) / (this.sourceHeight - 1)) * (this.sourceHeight - 1);
        const x0 = Math.floor(sx), y0 = Math.floor(sy);
        const x1 = Math.min(sourceWidth - 1, x0 + 1), y1 = Math.min(this.sourceHeight - 1, y0 + 1);
        const fx = sx - x0, fy = sy - y0;
        const i00 = (y0 * sourceWidth + x0) * 4;
        const i10 = (y0 * sourceWidth + x1) * 4;
        const i01 = (y1 * sourceWidth + x0) * 4;
        const i11 = (y1 * sourceWidth + x1) * 4;
        for (let channel = 0; channel < 4; channel++) {
          const topValue = source[i00 + channel] * (1 - fx) + source[i10 + channel] * fx;
          const bottomValue = source[i01 + channel] * (1 - fx) + source[i11 + channel] * fx;
          data[targetIndex++] = topValue * (1 - fy) + bottomValue * fy;
        }
      }
    }
    this.remapContext.drawImage(this.base, 0, 0);
    this.remapContext.putImageData(this.remapData, left, top);
  }

  draw(now = performance.now()) {
    if (!this.base || !this.ctx) return;
    const elapsed = this.elapsed(now);
    if (!this.reducedMotion && elapsed >= 300) this.remap(now);
    const image = !this.reducedMotion && elapsed >= 300 ? this.remapCanvas : this.base;
    const fitScale = this.fitMode === 'cover'
      ? Math.max(this.canvas.width / this.sourceWidth, this.canvas.height / this.sourceHeight)
      : Math.min(this.canvas.width / this.sourceWidth, this.canvas.height / this.sourceHeight);
    const drawWidth = this.sourceWidth * fitScale;
    const drawHeight = this.sourceHeight * fitScale;
    const offsetX = (this.canvas.width - drawWidth) * this.objectPosition[0];
    const offsetY = (this.canvas.height - drawHeight) * this.objectPosition[1];
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = this.background;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
    const growth = this.growthAt(now);
    const windTime = this.paused || this.reducedMotion ? 0 : elapsed / 1000 + this.scrollProgress * 1.8;
    for (const sprout of this.sprouts || []) {
      const progress = this.reducedMotion || elapsed < 300 ? 0 : clamp((growth - sprout.delay) / (1 - sprout.delay));
      const eased = progress * progress * (3 - 2 * progress);
      // The extracted crown plates are deliberately small in the flattened
      // source. A restrained overdraw gives newly forming tips enough area to
      // read at browser scale while keeping their shape source-derived.
      const scale = eased * (this.sourceWidth < 1000 ? 1.3 : 1.24);
      const flutter = this.paused || this.reducedMotion || elapsed < 300 ? 0 : Math.sin(windTime * 0.86 + sprout.phase) * 0.012;
      if (scale < 0.005) continue;
      this.ctx.save();
      this.ctx.setTransform(fitScale, 0, 0, fitScale, offsetX, offsetY);
      this.ctx.translate(sprout.targetPin[0], sprout.targetPin[1]);
      this.ctx.rotate(sprout.angle + flutter);
      this.ctx.scale(scale, scale);
      this.ctx.translate(-sprout.donorPin[0], -sprout.donorPin[1]);
      this.ctx.beginPath();
      this.ctx.moveTo(sprout.donorPin[0], sprout.donorPin[1]);
      this.ctx.quadraticCurveTo(
        (sprout.donorPin[0] + sprout.root[0]) / 2 + 1.2,
        (sprout.donorPin[1] + sprout.root[1]) / 2 - 1.2,
        sprout.root[0],
        sprout.root[1],
      );
      const [red, green, blue] = sprout.branchColor;
      this.ctx.strokeStyle = `rgba(${red}, ${green}, ${blue}, 0.86)`;
      this.ctx.lineWidth = 1.3;
      this.ctx.lineCap = 'round';
      this.ctx.stroke();
      this.ctx.drawImage(sprout.image, sprout.bounds[0], sprout.bounds[1]);
      this.ctx.restore();
    }
    this.canvas.dataset.motionState = elapsed < 300 ? 'neutral' : growth >= 0.99 ? 'settled' : 'growth';
    this.canvas.dataset.growth = String(Math.round(growth * 100));
  }

  schedule() {
    if (this.raf || !this.inView || !this.visibleTab || !this.base) return;
    this.raf = requestAnimationFrame((now) => {
      this.raf = 0;
      if (now - this.lastRenderAt < 42) { this.schedule(); return; }
      this.lastRenderAt = now;
      this.draw(now);
      if (!this.paused && !this.reducedMotion) this.schedule();
    });
  }

  setScrollProgress(progress) {
    const next = clamp(progress);
    this.canvas.dataset.scrollProgress = String(next);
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
    document.dispatchEvent(new CustomEvent('hybrid-tree-pause', { detail: this.userPaused }));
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
