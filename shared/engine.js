// Deterministic scene engine: everything is a pure function of time t (seconds).
const W = 640, H = 600;
const E = {};
E.clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
E.lerp = (a, b, p) => a + (b - a) * p;
E.seg = (t, a, b) => E.clamp((t - a) / (b - a));
E.ease = {
  lin: p => p,
  in: p => p * p * p,
  out: p => 1 - Math.pow(1 - p, 3),
  inOut: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  back: p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
  elastic: p => p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(2, -10 * p) * Math.sin((p * 10 - .75) * (2 * Math.PI / 3)) + 1,
  bounce: p => { const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p; if (p < 2 / d) return n * (p -= 1.5 / d) * p + .75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + .9375; return n * (p -= 2.625 / d) * p + .984375; },
};
// keyframes: [[t, value, easeName?], ...] value may be number or array
E.kf = (t, keys, ez = 'inOut') => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t < b[0]) {
      const f = E.ease[b[2] || ez] || E.ease.inOut;
      const p = f((t - a[0]) / (b[0] - a[0]));
      if (Array.isArray(a[1])) return a[1].map((v, j) => E.lerp(v, b[1][j], p));
      return E.lerp(a[1], b[1], p);
    }
  }
  return keys[keys.length - 1][1];
};
E.bump = (t, t0, d) => { const p = (t - t0) / d; return p < 0 || p > 1 ? 0 : Math.sin(p * Math.PI); };
E.shake = (t, t0, d, amp = 10, f = 30) => { const p = (t - t0) / d; return p < 0 || p > 1 ? 0 : Math.sin((t - t0) * f) * amp * (1 - p); };
E.rng = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
E.el = (parent, tag, style = '', html = '') => {
  const e = document.createElement(tag); e.className = 'abs';
  if (typeof style === 'string') e.style.cssText = style; else Object.assign(e.style, style);
  if (html) e.innerHTML = html; parent.appendChild(e); return e;
};
E.svg = (parent, w, h, inner, style = '') => {
  const d = document.createElement('div'); d.className = 'abs'; d.style.cssText = `width:${w}px;height:${h}px;` + style;
  d.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${inner}</svg>`;
  parent.appendChild(d); return d;
};
E.S = (e, o) => { for (const k in o) e.style[k] = o[k]; return e; };
E.tf = (e, x, y, s = 1, r = 0, o = 1) => { e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; e.style.opacity = o; };
// Reusable "app header" so the series looks consistent
E.header = (stage, title, sub, pill) => {
  E.el(stage, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px;color:#15171c', title);
  E.el(stage, 'div', 'left:28px;top:58px;font-size:15px;color:#6b7180', sub);
  let p = null;
  if (pill) p = E.el(stage, 'div', 'right:24px;top:26px;padding:6px 14px;border-radius:20px;background:#e6e8ee;font-size:14px;font-weight:600;color:#4a5060', pill);
  return p;
};
E.toast = (stage) => E.el(stage, 'div', 'left:50%;bottom:26px;padding:12px 20px;border-radius:14px;background:#15171c;color:#fff;font-size:17px;font-weight:600;white-space:nowrap;opacity:0;z-index:50');
E.showToast = (el, t, t0, t1, text) => {
  if (text !== undefined) el.innerHTML = text;
  const a = E.ease.back(E.seg(t, t0, t0 + .35)), b = E.seg(t, t1 - .3, t1);
  el.style.opacity = t < t0 || t > t1 ? 0 : a * (1 - b);
  el.style.transform = `translateX(-50%) translateY(${(1 - a) * 30 + b * 20}px)`;
};
// particle burst helper
E.burst = (parent, n, seed, chars, style = '') => {
  const r = E.rng(seed); const ps = [];
  for (let i = 0; i < n; i++) {
    const ang = r() * Math.PI * 2, sp = 120 + r() * 260;
    const e = E.el(parent, 'div', 'left:0;top:0;font-size:' + (14 + r() * 18) + 'px;opacity:0;z-index:60;' + style, chars[Math.floor(r() * chars.length)]);
    ps.push({ e, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 160, rot: (r() - .5) * 720, life: .9 + r() * .7 });
  }
  return ps;
};
E.renderBurst = (ps, t, t0, x, y, g = 600) => {
  for (const p of ps) {
    const dt = t - t0;
    if (dt < 0 || dt > p.life) { p.e.style.opacity = 0; continue; }
    const px = x + p.vx * dt, py = y + p.vy * dt + .5 * g * dt * dt;
    p.e.style.opacity = 1 - Math.pow(dt / p.life, 2);
    p.e.style.transform = `translate(${px}px,${py}px) rotate(${p.rot * dt}deg)`;
  }
};
// confetti rectangles
E.confetti = (parent, n, seed) => {
  const cols = ['#ff4d6d', '#ffd60a', '#4cc9f0', '#80ed99', '#b5179e', '#ff9f1c'];
  const r = E.rng(seed); const ps = [];
  for (let i = 0; i < n; i++) {
    const e = E.el(parent, 'div', `left:0;top:0;width:${8 + r() * 8}px;height:${5 + r() * 6}px;background:${cols[i % 6]};border-radius:2px;opacity:0;z-index:70`);
    ps.push({ e, x: r() * W, vx: (r() - .5) * 120, vy: 60 + r() * 140, delay: r() * .6, rot: r() * 900, wob: r() * 6 });
  }
  return ps;
};
E.renderConfetti = (ps, t, t0) => {
  for (const p of ps) {
    const dt = t - t0 - p.delay;
    if (dt < 0) { p.e.style.opacity = 0; continue; }
    const y = -20 + p.vy * dt + 140 * dt * dt, x = p.x + p.vx * dt + Math.sin(dt * p.wob) * 20;
    p.e.style.opacity = y > H + 20 ? 0 : 1;
    p.e.style.transform = `translate(${x}px,${y}px) rotate(${p.rot * dt}deg) rotateX(${dt * 400}deg)`;
  }
};

E.cur = t => E.kf(t, window.SCENE.cursor.map(k => [k[0], [k[1], k[2]], k[3]]));

// ---------- code highlighting ----------
function hlCode(src) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return src.split('\n').map(line => {
    let out = '', m;
    const re = /(\/\*.*?\*\/|\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|(\b(?:const|let|var|function|return|if|else|for|of|new|await|async|class|this|true|false|null)\b)|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|ms|s|deg|%|vh|vw|em|rem|fr)?\b)|([a-zA-Z-]+)(?=\s*:(?!:))|([.#@:]{1,2}[a-zA-Z][\w-]*)|([a-zA-Z_]\w*)(?=\()/g;
    let last = 0;
    while ((m = re.exec(line))) {
      out += esc(line.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : m[5] ? 'p' : m[6] ? 'sel' : 'f';
      out += `<span class="${cls}">${esc(m[0])}</span>`; last = m.index + m[0].length;
    }
    return out + esc(line.slice(last));
  }).join('\n');
}

// ---------- boot / global render ----------
let codeLines = 0;
function boot() {
  const S = window.SCENE;
  S.build(document.getElementById('stage'));
  const code = S.code.replace(/^\n/, '').replace(/\s+$/, '');
  codeLines = code.split('\n').length;
  document.getElementById('codeinner').innerHTML = hlCode(code);
  window.R(0);
}
const VIS = 14; // visible code lines
window.R = function (t) {
  const S = window.SCENE, dur = S.dur;
  S.render(t);
  // cursor
  const cur = document.getElementById('cursor'), rip = document.getElementById('ripple');
  if (S.cursor) {
    const [x, y] = E.cur(t);
    let press = 0;
    for (const c of (S.clicks || [])) press = Math.max(press, E.bump(t, c - .06, .22));
    for (const d of (S.drags || [])) if (t >= d[0] && t <= d[1]) press = 1;
    const vis = S.cursorVis ? S.cursorVis(t) : 1;
    cur.style.opacity = vis;
    cur.style.transform = `translate(${x}px,${y}px) scale(${1.25 - press * .2})`;
    let rp = -1;
    for (const c of (S.clicks || [])) if (t >= c && t < c + .45) rp = (t - c) / .45;
    if (rp >= 0) { rip.style.opacity = (1 - rp) * vis; rip.style.transform = `translate(${x - 22}px,${y - 22}px) scale(${.4 + rp})`; }
    else rip.style.opacity = 0;
  } else { cur.style.opacity = 0; rip.style.opacity = 0; }
  // hook / title text
  const hook = document.getElementById('hook');
  const endT = dur - 2.6;
  let txt, a;
  if (t < 3.2) { txt = S.hook; a = E.ease.back(E.seg(t, 0, .45)); hook.style.fontSize = '46px'; }
  else if (t < endT) { txt = S.title; a = E.ease.out(E.seg(t, 3.2, 3.6)); hook.style.fontSize = '36px'; }
  else { txt = S.outro || 'FOLLOW FOR PART 2 🔥'; a = E.ease.back(E.seg(t, endT, endT + .4)); hook.style.fontSize = '42px'; }
  if (hook.dataset.t !== txt) { hook.innerHTML = txt; hook.dataset.t = txt; }
  hook.style.opacity = a; hook.style.transform = `scale(${.6 + .4 * a})`;
  // shrink hook if too wide
  const w = hook.scrollWidth; if (w > 680) hook.style.fontSize = (parseFloat(hook.style.fontSize) * 680 / w) + 'px';
  // branded end card over the code panel
  const ec = document.getElementById('endcard'), ep = E.seg(t, endT + .2, endT + .7);
  ec.style.opacity = ep; ec.style.transform = `translateY(${(1 - E.ease.back(ep)) * 40}px) scale(${.92 + .08 * E.ease.back(ep)})`;
  ec.querySelector('svg').style.transform = `rotate(${Math.sin(t * 2) * 4}deg) scale(${1 + Math.sin(t * 4) * .03})`;
  // progress
  document.getElementById('progfill').style.width = (t / dur * 100) + '%';
  // code scroll + highlight line
  const maxOff = Math.max(0, codeLines - VIS);
  const p = E.seg(t, 1.5, dur - 1.5);
  const off = E.ease.inOut(p) * maxOff;
  document.getElementById('codeinner').style.transform = `translateY(${-off * 28}px)`;
  const hlLine = Math.floor(off + 2 + (Math.sin(t * .9) * .5 + .5) * (VIS - 5));
  document.getElementById('hl').style.top = (14 + (hlLine - off) * 28) + 'px';
};
