// Brings ONE flat painting to life: no layer cutting needed. All coordinates are 0..1 of the image.
// config = { sway: {rect:[x,y,w,h], px:3}, water: {rect, px:2}, mist: {rect, strength:.5},
//            glows: [[x,y,radius], ...], drift: {kind:'leaf'|'petal'|'bird', count, rect} }
// "sway" moves only BLUE pixels inside its rect, so trunks, rocks and people stay still.
const VS = 'attribute vec2 p; varying vec2 v; void main(){ v=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.); }';
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v; uniform sampler2D img, mask; uniform float t, gust, swayPx, waterPx, mistK;
uniform vec2 res; uniform vec4 mistRect; uniform vec3 glow[6];
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 px = v*res; vec4 m = texture2D(mask, v);
  float front = n(vec2(px.x*.006+t*.5, px.y*.008));
  vec2 wind = vec2(sin(t*1.3+px.y*.02)+(n(px*.06+t*2.2)-.5)*1.6, .4*sin(t*1.9+px.x*.03)+(n(px*.06-t*2.)-.5));
  vec2 d = wind * swayPx * m.r * (.5+.9*front+gust);
  d += vec2(sin(px.y*.22 - t*2.4), sin(px.x*.05 + t*1.6)*.35) * waterPx * m.g;
  vec3 c = texture2D(img, v - d/res).rgb;
  c += m.g * .10 * smoothstep(.72,.95,n(vec2(px.x*.03 - t*.6, px.y*.16)));
  vec2 q = (v - mistRect.xy) / mistRect.zw;
  float inside = smoothstep(0.,.25,q.x)*smoothstep(1.,.75,q.x)*smoothstep(0.,.35,q.y)*smoothstep(1.,.65,q.y);
  float cloud = n(vec2(px.x*.008 - t*.12, px.y*.024))*.65 + n(vec2(px.x*.022 - t*.2, px.y*.04))*.35;
  c = mix(c, vec3(.975,.975,.99), smoothstep(.38,.82,cloud)*inside*mistK);
  for(int i=0;i<6;i++){ if(glow[i].z<=0.) continue;
    float r = length((v-glow[i].xy)*res) / (glow[i].z*res.x);
    float f = .72 + .28*sin(t*5.+float(i)*2.1)*sin(t*3.1+float(i));
    c += vec3(1.,.55,.18) * exp(-r*r*2.) * .42 * f; }
  gl_FragColor = vec4(c,1.);
}`;

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

function buildMask(img, cfg) {
  const W = 512, H = Math.max(2, Math.round(512 * img.height / img.width));
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const src = make(), sx = src.getContext('2d', { willReadFrequently: true });
  sx.drawImage(img, 0, 0, W, H);
  const data = sx.getImageData(0, 0, W, H), d = data.data;
  const inRect = (x, y, r) => r && x >= r[0]*W && x <= (r[0]+r[2])*W && y >= r[1]*H && y <= (r[1]+r[3])*H;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
    const blue = d[i+2] - d[i] > 60 && d[i+2] > 130;
    const water = inRect(x, y, cfg.water?.rect) && d[i+2] >= d[i];
    d[i] = blue && inRect(x, y, cfg.sway?.rect) && !inRect(x, y, cfg.sway?.still) ? 255 : 0; d[i+1] = water ? 255 : 0; d[i+2] = 0; d[i+3] = 255;
  }
  sx.putImageData(data, 0, 0);
  const out = make(), ox = out.getContext('2d');
  ox.filter = 'blur(3px)'; ox.drawImage(src, 0, 0); // soft edges, so nothing tears
  return out;
}

export async function livingPainting(glCanvas, fxCanvas, src, cfg) {
  const gl = glCanvas.getContext('webgl'), fx = fxCanvas.getContext('2d');
  if (!gl || !fx) return null;
  const img = await load(src);
  const shader = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  [img, buildMask(img, cfg)].forEach((source, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  });
  const U = k => gl.getUniformLocation(prog, k);
  gl.uniform1i(U('img'), 0); gl.uniform1i(U('mask'), 1); gl.uniform2f(U('res'), img.width, img.height);
  gl.uniform1f(U('swayPx'), cfg.sway?.px ?? 0); gl.uniform1f(U('waterPx'), cfg.water?.px ?? 0);
  gl.uniform1f(U('mistK'), cfg.mist?.strength ?? 0); gl.uniform4fv(U('mistRect'), cfg.mist?.rect ?? [0,0,1,1]);
  const glows = new Float32Array(18); (cfg.glows ?? []).slice(0, 6).forEach((g, i) => glows.set(g, i*3));
  gl.uniform3fv(U('glow'), glows);
  const uT = U('t'), uG = U('gust');

  const dr = cfg.drift;
  const born = (age = 0) => { const [x, y, w, h] = dr.rect;
    return { x: x + Math.random()*w, y: y + Math.random()*h, age, life: 8 + Math.random()*7, p: Math.random()*6.28, s: .7 + Math.random()*.6 }; };
  const bits = dr ? Array.from({ length: dr.count }, () => born(Math.random()*8)) : [];

  let raf = 0, last = 0, t = 0, gust = 0, seen = false, paused = false, dead = false;
  const resize = () => { const r = glCanvas.getBoundingClientRect(), k = Math.min(devicePixelRatio, 1.5);
    for (const c of [glCanvas, fxCanvas]) { c.width = Math.max(1, r.width*k|0); c.height = Math.max(1, r.height*k|0); }
    gl.viewport(0, 0, glCanvas.width, glCanvas.height); };
  function frame(now) {
    const dt = Math.min(Math.max((now-last)/1000, 0), .05); last = now; t += dt; gust *= Math.exp(-dt*1.6);
    gl.uniform1f(uT, t); gl.uniform1f(uG, gust); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const W = fxCanvas.width, H = fxCanvas.height, u = W/900; fx.clearRect(0, 0, W, H);
    bits.forEach((b, i) => {
      b.age += dt; if (b.age > b.life) bits[i] = born();
      const bird = dr.kind === 'bird';
      b.x += (bird ? .035 : -(.02 + gust*.05)) * dt; b.y += (bird ? -.004 : .018 + Math.sin(t*2 + b.p)*.012) * dt;
      fx.save(); fx.globalAlpha = Math.max(0, Math.min(1, b.age, b.life - b.age)) * .85; fx.translate(b.x*W, b.y*H);
      if (bird) { const f = Math.sin(t*7 + b.p)*4*u; fx.strokeStyle = '#2b2f45'; fx.lineWidth = 1.6*u; fx.beginPath();
        fx.moveTo(-8*u*b.s, -f); fx.quadraticCurveTo(-3*u, -4*u, 0, 0); fx.quadraticCurveTo(3*u, -4*u, 8*u*b.s, -f); fx.stroke(); }
      else { fx.rotate(t*1.5 + b.p); fx.scale(1, .35 + Math.abs(Math.sin(t*2 + b.p))*.65);
        fx.fillStyle = dr.kind === 'petal' ? '#e8849b' : '#2f55e0'; fx.beginPath(); fx.ellipse(0, 0, 5*u*b.s, 3*u*b.s, 0, 0, 6.284); fx.fill(); }
      fx.restore();
    });
    raf = requestAnimationFrame(frame);
  }
  const sync = () => { const run = seen && !paused && !dead && !document.hidden;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; } };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }); io.observe(glCanvas);
  const ro = new ResizeObserver(resize); ro.observe(glCanvas);
  const lost = e => { e.preventDefault(); dead = true; sync(); glCanvas.style.opacity = fxCanvas.style.opacity = '0'; };
  const poke = () => { gust = Math.min(1.2, gust + .06); };
  glCanvas.addEventListener('webglcontextlost', lost); glCanvas.parentElement?.addEventListener('pointermove', poke);
  document.addEventListener('visibilitychange', sync);
  resize();
  return { setPaused(v) { paused = v; sync(); },
    destroy() { paused = true; sync(); io.disconnect(); ro.disconnect();
      glCanvas.removeEventListener('webglcontextlost', lost); glCanvas.parentElement?.removeEventListener('pointermove', poke);
      document.removeEventListener('visibilitychange', sync);
      gl.getExtension('WEBGL_lose_context')?.loseContext(); } }; // browsers cap live WebGL contexts
}
