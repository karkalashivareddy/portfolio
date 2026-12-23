const CLUSTERS = [
  { pin: [927, 385], bounds: [882, 354, 928, 390], phase: 0.1, delay: 0.28 },
  { pin: [985, 389], bounds: [940, 356, 988, 390], phase: 1.2, delay: 0.48 },
  { pin: [1412, 370], bounds: [1412, 354, 1456, 388], phase: 2.05, delay: 0.72 },
];
const MOBILE_CLUSTERS = [
  { pin: [387, 169], phase: 0.1, delay: 0.28 },
  { pin: [384, 174], phase: 1.2, delay: 0.48 },
  { pin: [568, 157], phase: 2.05, delay: 0.72 },
];

const vertexSource = `
attribute vec2 a_position;
attribute vec2 a_uv;
varying vec2 v_uv;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); v_uv = a_uv; }
`;

const fragmentSource = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform sampler2D u_mask;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_strength;
uniform vec2 u_pin;
uniform vec2 u_tip;
uniform vec2 u_pin1;
uniform vec2 u_tip1;
uniform vec2 u_pin2;
uniform vec2 u_tip2;
float segmentRamp(vec2 p, vec2 pin, vec2 tip) {
  vec2 ray = tip - pin;
  float along = clamp(dot(p - pin, ray) / dot(ray, ray), 0.0, 1.0);
  return smoothstep(0.0, 0.76, along) * along;
}
void main() {
  vec2 p = vec2(v_uv.x * u_resolution.x, (1.0 - v_uv.y) * u_resolution.y);
  vec3 masks = texture2D(u_mask, v_uv).rgb;
  float r0 = segmentRamp(p, u_pin, u_tip);
  float r1 = segmentRamp(p, u_pin1, u_tip1);
  float r2 = segmentRamp(p, u_pin2, u_tip2);
  float gust0 = sin(u_time * 0.72 + r0 * 1.3) * 0.5 + sin(u_time * 1.17 + 0.8 + r0) * 0.22;
  float gust1 = sin(u_time * 0.69 + 1.2 + r1 * 1.5) * 0.5 + sin(u_time * 1.08 + r1) * 0.22;
  float gust2 = sin(u_time * 0.78 + 2.05 + r2 * 1.1) * 0.5 + sin(u_time * 1.21 + r2) * 0.22;
  float amplitude = u_resolution.x < 1000.0 ? 5.0 : 7.0;
  float dx = amplitude * u_strength * (gust0 * r0 * masks.r + gust1 * r1 * masks.g + gust2 * r2 * masks.b);
  float dy = -1.8 * u_strength * (gust0 * r0 * masks.r + gust1 * r1 * masks.g + gust2 * r2 * masks.b);
  vec2 sampleUv = v_uv - vec2(dx / u_resolution.x, -dy / u_resolution.y);
  gl_FragColor = texture2D(u_image, sampleUv);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  return shader;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

export class LivingTreeRig {
  constructor(canvas, { base, fallback, leaves, shaftMask, pauseButton, onPauseChange, reducedMotion = false }) {
    this.canvas = canvas;
    this.baseUrl = base;
    this.fallbackUrl = fallback || base;
    this.leafUrls = leaves;
    this.maskUrl = shaftMask;
    this.pauseButton = pauseButton;
    this.onPauseChange = onPauseChange;
    this.reducedMotion = reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.paused = this.reducedMotion;
    this.startedAt = performance.now();
    this.pauseAt = this.startedAt;
    this.scroll = 0;
    this.inView = true;
    this.visibleTab = !document.hidden;
    this.raf = 0;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.glCanvas = document.createElement('canvas');
    this.gl = this.glCanvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
    try { this.program = this.gl ? this.createProgram() : null; }
    catch { this.gl = null; this.program = null; }
    this.ready = this.init().catch(async (error) => {
      this.initError = error;
      try { this.base = await loadImage(this.fallbackUrl); this.leaves = []; this.sourceWidth = this.base.naturalWidth; this.sourceHeight = this.base.naturalHeight; this.drawFallback(); }
      catch (fallbackError) { this.initError = fallbackError; }
    });
    this.onVisibility = () => { this.visibleTab = !document.hidden; this.schedule(); };
    this.onIntersect = (entries) => { this.inView = entries[0]?.isIntersecting ?? true; this.schedule(); };
    document.addEventListener('visibilitychange', this.onVisibility);
    this.observer = new IntersectionObserver(this.onIntersect, { threshold: 0.01 });
    this.observer.observe(canvas);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.onPauseClick = () => this.togglePause();
    this.pauseButton?.addEventListener('click', this.onPauseClick);
    this.resize();
  }

  createProgram() {
    const gl = this.gl;
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const positions = new Float32Array([-1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, -1, 1, 0, 1, 1, -1, 1, 0, 1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'a_position');
    const uv = gl.getAttribLocation(program, 'a_uv');
    gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(uv); gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 16, 8);
    return program;
  }

  async init() {
    const [base, mask, ...leaves] = await Promise.all([loadImage(this.baseUrl), loadImage(this.maskUrl), ...this.leafUrls.map(loadImage)]);
    this.base = base; this.leaves = leaves; this.mask = mask;
    this.sourceWidth = base.naturalWidth; this.sourceHeight = base.naturalHeight;
    const gl = this.gl;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    if (gl && this.program) {
      this.imageTexture = this.texture(base, 0);
      this.maskTexture = this.texture(mask, 1);
      gl.uniform1i(gl.getUniformLocation(this.program, 'u_image'), 0);
      gl.uniform1i(gl.getUniformLocation(this.program, 'u_mask'), 1);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_resolution'), this.sourceWidth, this.sourceHeight);
      const mobile = this.sourceWidth < 1000;
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_pin'), mobile ? 565 : 1210, mobile ? 170 : 386);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_tip'), mobile ? 320 : 925, mobile ? 185 : 420);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_pin1'), mobile ? 500 : 1150, mobile ? 145 : 384);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_tip1'), mobile ? 310 : 980, mobile ? 132 : 364);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_pin2'), mobile ? 475 : 1135, mobile ? 182 : 414);
      gl.uniform2f(gl.getUniformLocation(this.program, 'u_tip2'), mobile ? 320 : 950, mobile ? 195 : 436);
    }
    this.clusters = this.sourceWidth < 1000 ? MOBILE_CLUSTERS : CLUSTERS;
    this.resize();
    this.startedAt = performance.now(); this.pauseAt = this.startedAt;
    this.schedule();
  }

  texture(image, unit) {
    const gl = this.gl;
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    return texture;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(rect.width * dpr); this.canvas.height = Math.round(rect.height * dpr);
    this.glCanvas.width = this.canvas.width; this.glCanvas.height = this.canvas.height;
    this.schedule();
  }

  elapsed(now) { return (this.paused ? this.pauseAt : now) - this.startedAt; }

  draw(now) {
    if (!this.base) return;
    if (!this.gl || !this.program || !this.imageTexture) return this.drawFallback(now);
    const gl = this.gl;
    gl.viewport(0, 0, this.glCanvas.width, this.glCanvas.height);
    gl.useProgram(this.program);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.imageTexture);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.maskTexture);
    const time = this.paused ? 0 : this.elapsed(now) / 1000;
    gl.uniform1f(gl.getUniformLocation(this.program, 'u_time'), time + this.scroll * 1.4);
    gl.uniform1f(gl.getUniformLocation(this.program, 'u_strength'), this.paused ? 0 : 1);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.drawImage(this.glCanvas, 0, 0, this.canvas.width, this.canvas.height);
    const scaleX = this.canvas.width / this.sourceWidth;
    const scaleY = this.canvas.height / this.sourceHeight;
    const elapsed = this.elapsed(now);
    for (let i = 0; i < this.leaves.length; i++) {
      const cluster = this.clusters[i];
      const progress = this.reducedMotion ? 1 : Math.max(0, Math.min(1, (elapsed - cluster.delay * 1000) / 1080));
      const eased = 1 - Math.pow(1 - progress, 3);
      const gust = this.paused || this.reducedMotion ? 0 : Math.sin(time * 0.84 + cluster.phase) * 0.009;
      const scale = 0.13 + eased * 0.87;
      const [pinX, pinY] = cluster.pin;
      const ctx = this.ctx;
      ctx.save();
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.translate(pinX, pinY);
      ctx.rotate(gust);
      ctx.scale(scale, scale);
      ctx.translate(-pinX, -pinY);
      ctx.globalAlpha = progress === 0 ? 0.35 : 1;
      ctx.drawImage(this.leaves[i], 0, 0, this.sourceWidth, this.sourceHeight);
      ctx.restore();
    }
    this.canvas.dataset.motionState = elapsed < 300 ? 'start' : elapsed < 1430 ? 'growth' : 'settled';
  }

  drawFallback(now = performance.now()) {
    if (!this.base || !this.ctx) return;
    const width = this.canvas.width, height = this.canvas.height;
    this.ctx.clearRect(0, 0, width, height);
    this.ctx.drawImage(this.base, 0, 0, width, height);
    if (this.leaves?.length) {
      const scaleX = width / this.sourceWidth, scaleY = height / this.sourceHeight;
      const elapsed = this.elapsed(now);
      for (let i = 0; i < this.leaves.length; i++) {
        const cluster = this.clusters[i], [pinX, pinY] = cluster.pin;
        const progress = this.reducedMotion ? 1 : Math.max(0, Math.min(1, (elapsed - cluster.delay * 1000) / 1080));
        const eased = 1 - Math.pow(1 - progress, 3);
        this.ctx.save(); this.ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        this.ctx.translate(pinX, pinY); this.ctx.scale(0.13 + eased * 0.87, 0.13 + eased * 0.87); this.ctx.translate(-pinX, -pinY);
        this.ctx.globalAlpha = progress === 0 ? 0.35 : 1; this.ctx.drawImage(this.leaves[i], 0, 0, this.sourceWidth, this.sourceHeight); this.ctx.restore();
      }
    }
    this.canvas.dataset.motionState = this.elapsed(now) < 300 ? 'start' : this.elapsed(now) < 1430 ? 'growth' : 'settled';
  }

  schedule() {
    if (this.raf || !this.inView || !this.visibleTab || !this.base) return;
    this.raf = requestAnimationFrame((now) => { this.raf = 0; this.draw(now); if (!this.paused && !this.reducedMotion) this.schedule(); });
  }

  setScrollProgress(progress) { this.scroll = Math.max(0, Math.min(1, progress)); this.schedule(); }

  togglePause() {
    if (this.reducedMotion) return;
    this.paused = !this.paused;
    if (this.paused) this.pauseAt = performance.now(); else this.startedAt += performance.now() - this.pauseAt;
    if (this.pauseButton) { this.pauseButton.textContent = this.paused ? 'Play tree motion' : 'Pause tree motion'; this.pauseButton.setAttribute('aria-pressed', String(this.paused)); }
    this.onPauseChange?.(this.paused);
    this.schedule();
  }

  setPaused(value) { if (value !== this.paused) this.togglePause(); }

  destroy() {
    cancelAnimationFrame(this.raf); document.removeEventListener('visibilitychange', this.onVisibility);
    this.observer.disconnect(); this.resizeObserver.disconnect(); this.pauseButton?.removeEventListener('click', this.onPauseClick);
    if (this.gl) { if (this.imageTexture) this.gl.deleteTexture(this.imageTexture); if (this.maskTexture) this.gl.deleteTexture(this.maskTexture); if (this.program) this.gl.deleteProgram(this.program); }
  }
}
