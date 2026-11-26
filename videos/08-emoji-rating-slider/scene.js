// Emoji face rating slider
window.SCENE = {
  dur: 16,
  hook: 'THIS SLIDER HAS FEELINGS 😡➡️😍',
  title: 'RATING SLIDER WITH A LIVE FACE',
  outro: 'RATE THIS VIDEO 👇 & FOLLOW',
  cursor: [[0, 520, 570], [1.0, 80, 452], [1.3, 80, 452], [4.2, 330, 452], [5.0, 330, 452], [6.8, 560, 452], [7.4, 560, 452], [9.4, 110, 452], [10.0, 110, 452], [11.8, 560, 452], [12.6, 320, 532], [16, 330, 540]],
  drags: [[1.3, 11.8]],
  clicks: [12.8],
  sfx: [[1.3, 'click'], [5.0, 'bubble'], [6.8, 'sparkle'], [8.5, 'wobble'], [9.4, 'error'], [11.8, 'sparkle'], [12.8, 'click'], [12.9, 'fanfare']],
  code: `
.face { --v: 50; }   /* 0 = furious, 100 = in love */
.face .mouth {
  d: path("M60 120 Q100 calc(...) 140 120");
}
.face .brow.l { rotate: calc((50 - var(--v)) * .5deg); }
.face .brow.r { rotate: calc((var(--v) - 50) * .5deg); }
.card { background: hsl(calc(var(--v) * 1.2) 90% 85%); }

const labels = ['Furious','Meh','Okay','Good','In love'];
range.addEventListener('input', () => {
  const v = +range.value;
  face.style.setProperty('--v', v);
  // morph the smile with a quadratic curve
  const y = 100 + (v - 50) * 0.8;
  mouth.setAttribute('d', \`M60 120 Q100 \${y} 140 120\`);
  label.textContent = labels[Math.min(4, v / 20 | 0)];
  face.classList.toggle('hearts', v > 95);
});`,
  build(st) {
    this.st = st;
    this.bg = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;z-index:0');
    E.el(st, 'div', 'left:0;top:26px;width:640px;text-align:center;font-weight:800;font-size:26px;z-index:2', 'How was your order?');
    this.face = E.svg(st, 240, 240, `
      <circle cx="120" cy="120" r="112" fill="#ffd24a" stroke="#00000022" stroke-width="4"/>
      <g id="eyes"><ellipse id="el" cx="82" cy="100" rx="13" ry="17" fill="#2b1d0e"/><ellipse id="er" cx="158" cy="100" rx="13" ry="17" fill="#2b1d0e"/></g>
      <text id="hl" x="82" y="116" font-size="44" text-anchor="middle" opacity="0">❤️</text><text id="hr" x="158" y="116" font-size="44" text-anchor="middle" opacity="0">❤️</text>
      <path id="bl" d="M58 70 L104 70" stroke="#2b1d0e" stroke-width="9" stroke-linecap="round"/>
      <path id="br" d="M136 70 L182 70" stroke="#2b1d0e" stroke-width="9" stroke-linecap="round"/>
      <path id="m" d="M70 170 Q120 170 170 170" stroke="#2b1d0e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse id="cl" cx="56" cy="140" rx="16" ry="9" fill="#ff6b81" opacity="0"/><ellipse id="cr" cx="184" cy="140" rx="16" ry="9" fill="#ff6b81" opacity="0"/>`, 'left:200px;top:80px;z-index:2');
    this.steam = [0, 1].map(i => E.el(st, 'div', `left:${i ? 430 : 170}px;top:80px;font-size:40px;opacity:0;z-index:3`, '💢'));
    this.label = E.el(st, 'div', 'left:0;top:338px;width:640px;text-align:center;font-size:30px;font-weight:800;z-index:2');
    this.track = E.el(st, 'div', 'left:80px;top:444px;width:480px;height:16px;border-radius:8px;background:linear-gradient(90deg,#ff4d4d,#ffb020,#ffe14d,#8be05a,#ff5fa2);z-index:2');
    this.thumb = E.el(st, 'div', 'left:0;top:430px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:3');
    this.btn = E.el(st, 'div', 'left:220px;top:504px;width:200px;height:56px;border-radius:14px;background:#15171c;color:#fff;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center;z-index:2', 'Submit');
    this.hearts = E.burst(st, 24, 31, ['❤️', '💖', '😍', '✨']);
    this.conf = E.confetti(st, 60, 8);
    this.toast = E.toast(st);
  },
  render(t) {
    const [cx] = E.cur(t);
    let v = 0;
    if (t >= 1.3) v = E.clamp((cx - 80) / 480) * 100;
    if (t > 11.8) v = 100;
    const f = v / 100;
    const q = s => this.face.querySelector(s);
    const my = 170 + (f - .5) * 2 * 45;      // control point
    const mw = 50 - (f > .9 ? (f - .9) * 100 : 0);
    q('#m').setAttribute('d', `M${120 - mw} 172 Q120 ${my} ${120 + mw} 172`);
    const ang = (.5 - f) * 50;
    q('#bl').setAttribute('transform', `rotate(${ang} 81 70) translate(0 ${-f * 10})`);
    q('#br').setAttribute('transform', `rotate(${-ang} 159 70) translate(0 ${-f * 10})`);
    const love = E.seg(f, .9, .98);
    q('#eyes').setAttribute('opacity', 1 - love);
    q('#el').setAttribute('ry', 17 - (f < .2 ? (0.2 - f) * 40 : 0));
    q('#er').setAttribute('ry', 17 - (f < .2 ? (0.2 - f) * 40 : 0));
    ['#hl', '#hr'].forEach(s => { q(s).setAttribute('opacity', love); });
    ['#cl', '#cr'].forEach(s => q(s).setAttribute('opacity', E.seg(f, .6, .9)));
    q('circle').setAttribute('fill', `hsl(${f * 50 + (f < .3 ? 0 : 0)},${90}%,${f < .25 ? 55 + f * 40 : 62}%)`);
    const angry = E.seg(.25 - f, 0, .25);
    const sh = angry > .3 ? Math.sin(t * 60) * angry * 8 : 0;
    this.face.style.transform = `translateX(${sh}px) scale(${1 + love * .08 * Math.abs(Math.sin(t * 6))}) rotate(${(f - .5) * 10}deg)`;
    this.steam.forEach((s, i) => { s.style.opacity = angry; s.style.transform = `translateY(${-((t * 40 + i * 20) % 30)}px) scale(${.8 + angry * .4})`; });
    this.bg.style.background = `hsl(${f * 130 - 10},85%,${88 - angry * 6}%)`;
    const L = ['Furious 😡', 'Meh 😕', 'Okay 😐', 'Good 🙂', 'In love 😍'];
    this.label.textContent = t < 1.3 ? 'Drag to rate' : L[f > .9 ? 4 : Math.min(3, Math.floor(f * 4.4))];
    this.thumb.style.transform = `translateX(${80 + f * 480 - 22}px) scale(${t > 1.3 && t < 11.8 ? 1.15 : 1})`;
    E.renderBurst(this.hearts, t, 11.65, 320, 200, 400);
    const done = t > 12.8;
    this.btn.style.background = done ? '#16a34a' : '#15171c';
    this.btn.textContent = done ? 'Thanks! 💚' : 'Submit';
    E.renderConfetti(this.conf, t, 12.85);
    E.showToast(this.toast, t, 13.1, 15.9, '5 stars received ⭐⭐⭐⭐⭐');
  }
};
