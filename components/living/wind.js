// Living tree: base plate + canopy layer, GPU wind, drifting leaves. No dependencies.
// All coordinates are in SOURCE-IMAGE pixels. One config per painting.
export const SCENES = {
  desktop: { size: [1536, 1024], pivot: [1180, 300], reach: [20, 360], amp: 1, mist: 1,
             spawn: [940, 150, 520, 230], leaves: 26, leafSize: [4, 5] },
  mobile:  { size: [1122, 1402], pivot: [1010, 540], reach: [16, 540], amp: 0.62, mist: 0,
             spawn: [570, 280, 530, 350], leaves: 10, leafSize: [4, 4] },
};

const VS = `attribute vec2 p; varying vec2 v;
void main(){ v = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;

const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v; uniform sampler2D uBase, uLeaf;
uniform float t, gust, amp, mistOn; uniform vec2 size, pivot, reachPx;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 s = v*size;
  float reach = smoothstep(reachPx.x, reachPx.y, distance(s,pivot));   // stiff at trunk, loose at tips
  float front = noise(vec2(s.x*.004 + t*.55, s.y*.006));               // gust front, right to left
  float power = .45 + .9*front + gust;
  float sway  = sin(t*1.15 + s.y*.011) * 6.0;                          // whole bough
  float limb  = sin(t*2.1 + s.x*.028 + s.y*.019) * 3.0;                // branch
  vec2  flut  = vec2(noise(s*.075 + t*2.6), noise(s*.075 - t*2.3)) - .5; // leaf flutter
  vec2 d = (vec2(sway + limb, sway*.28 + limb*.45) + flut*5.5) * reach * power * amp;
  vec4 leaf = texture2D(uLeaf, v - d/size);
  vec3 col = texture2D(uBase, v).rgb;
  col = mix(col, leaf.rgb * (1. + (front-.5)*.10), leaf.a);
  float m = noise(vec2(s.x*.0042 + t*.045, s.y*.012))*.65 + noise(vec2(s.x*.011 + t*.08, s.y*.02))*.35;
  float band = smoothstep(520.,700.,s.y) * (1.-smoothstep(860.,1010.,s.y)) * (1.-smoothstep(700.,1150.,s.x));
  col = mix(col, vec3(.975,.975,.99), smoothstep(.35,.85,m) * band * .75 * mistOn);
  gl_FragColor = vec4(col,1.);
}`;

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

/** Returns null when WebGL is unavailable: the caller keeps the static poster. */
export async function livingTree(glCanvas, leafCanvas, { base, canopy, scene = SCENES.desktop, onLost }) {
  const gl = glCanvas.getContext('webgl', { antialias: false });
  const ctx = leafCanvas.getContext('2d');
  if (!gl || !ctx) return null;
  const images = await Promise.all([load(base), load(canopy)]);
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  images.forEach((img, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
      gl.texParameteri(gl.TEXTURE_2D, k, val);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  });
  const U = n => gl.getUniformLocation(program, n);
  gl.uniform1i(U('uBase'), 0); gl.uniform1i(U('uLeaf'), 1);
  gl.uniform2fv(U('size'), scene.size); gl.uniform2fv(U('pivot'), scene.pivot);
  gl.uniform2fv(U('reachPx'), scene.reach); gl.uniform1f(U('amp'), scene.amp); gl.uniform1f(U('mistOn'), scene.mist);
  const uT = U('t'), uG = U('gust');

  const [sx, sy0, sw, sh] = scene.spawn;
  const spawn = (age = 0) => ({ x: sx + Math.random()*sw, y: sy0 + Math.random()*sh, age,
    life: 7 + Math.random()*6, size: scene.leafSize[0] + Math.random()*scene.leafSize[1], phase: Math.random()*6.28 });
  const leaves = Array.from({ length: scene.leaves }, () => spawn(Math.random()*8));

  let raf = 0, last = 0, t = 0, gust = 0, target = 0, visible = true, paused = false, dead = false;
  const resize = () => { const r = glCanvas.getBoundingClientRect(), d = Math.min(devicePixelRatio, 1.5);
    for (const c of [glCanvas, leafCanvas]) { c.width = Math.max(1, r.width*d|0); c.height = Math.max(1, r.height*d|0); }
    gl.viewport(0, 0, glCanvas.width, glCanvas.height); };

  function frame(now) {
    const dt = Math.min(Math.max((now - last)/1000, 0), .05); last = now; t += dt;
    target *= Math.exp(-dt*1.4); gust += (target - gust) * (1 - Math.exp(-dt*3));
    gl.uniform1f(uT, t); gl.uniform1f(uG, gust); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const k = leafCanvas.width / scene.size[0];
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0, 0, leafCanvas.width, leafCanvas.height);
    for (let i = 0; i < leaves.length; i++) {
      const l = leaves[i]; l.age += dt;
      if (l.age > l.life) leaves[i] = spawn();
      l.x -= (34 + gust*120 + Math.sin(t + l.phase)*16) * dt;
      l.y += (20 + Math.sin(t*1.8 + l.phase)*24) * dt;
      ctx.setTransform(k,0,0,k, l.x*k, l.y*k);
      ctx.rotate(t*1.6 + l.phase); ctx.scale(1, .35 + Math.abs(Math.sin(t*2.4 + l.phase))*.65);
      ctx.globalAlpha = Math.max(0, Math.min(1, l.age, l.life - l.age)) * .9;
      ctx.fillStyle = i % 3 ? '#1747d6' : '#4d7cf0';
      ctx.beginPath(); ctx.ellipse(0, 0, l.size, l.size*.55, 0, 0, 6.284); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  const sync = () => { const run = visible && !paused && !dead && !document.hidden;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }); io.observe(glCanvas);
  const ro = new ResizeObserver(resize); ro.observe(glCanvas);
  const lost = e => { e.preventDefault(); dead = true; sync(); onLost?.(); };
  glCanvas.addEventListener('webglcontextlost', lost);
  document.addEventListener('visibilitychange', sync);
  let px = null, lastY = scrollY;
  const push = v => { target = Math.min(1.4, target + v); };
  const move = e => { if (px !== null) push(Math.abs(e.clientX - px) / 900); px = e.clientX; };
  const scroll = () => { push(Math.abs(scrollY - lastY) / 500); lastY = scrollY; };
  addEventListener('pointermove', move, { passive: true }); addEventListener('scroll', scroll, { passive: true });
  resize(); sync();
  return {
    setPaused(v) { paused = v; sync(); },
    destroy() { paused = true; sync(); io.disconnect(); ro.disconnect();
      glCanvas.removeEventListener('webglcontextlost', lost);
      document.removeEventListener('visibilitychange', sync);
      removeEventListener('pointermove', move); removeEventListener('scroll', scroll); },
  };
}
