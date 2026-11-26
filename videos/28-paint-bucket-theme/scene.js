// Paint bucket theme picker
window.SCENE = {
  dur: 16,
  hook: 'CHANGING THEMES SHOULD BE MESSY 🎨',
  title: 'THEME PICKER THAT POURS PAINT',
  outro: 'PICK YOUR COLOR 👇 & FOLLOW',
  cursor: [[0, 520, 570], [1.0, 128, 520], [1.3, 128, 520], [4.0, 128, 520], [4.4, 256, 520], [7.0, 256, 520], [7.4, 384, 520], [10.0, 384, 520], [10.4, 512, 520], [16, 520, 540]],
  clicks: [1.4, 4.5, 7.5, 10.5],
  code: `
.paint {
  position: fixed; inset: 0;
  background: var(--color);
  clip-path: circle(0 at 50% 0);
  transition: clip-path 1s cubic-bezier(.6,0,.3,1);
}
.paint.pour { clip-path: circle(150% at 50% 10%); }
.bucket { rotate: 0deg; transition: rotate .2s; }
.bucket.tip { rotate: 120deg; }
.stream { height: 0; transition: height .2s ease-in; }
.bucket.tip + .stream { height: 100vh; }

swatches.forEach(sw => sw.onclick = async () => {
  bucket.classList.add('tip');
  const layer = Object.assign(document.createElement('div'),
    { className: 'paint' });
  layer.style.setProperty('--color', sw.dataset.color);
  document.body.prepend(layer);
  requestAnimationFrame(() => layer.classList.add('pour'));
  await wait(1000);
  document.documentElement.style
    .setProperty('--accent', sw.dataset.color);
  bucket.classList.remove('tip');
});`,
  build(st) {
    this.sfx = this.clicks.flatMap(c => [[c, 'click'], [c + .2, 'whoosh'], [c + .6, 'splash']]).concat([[11.6, 'fanfare'], [11.8, 'sparkle']]);
    this.cols = ['#ff4d6d', '#3b82f6', '#22c55e', 'rainbow'];
    this.layers = this.cols.map((c, i) => E.el(st, 'div', `left:0;top:0;width:640px;height:600px;background:${c === 'rainbow' ? 'linear-gradient(135deg,#ff4d6d,#ffd60a,#22c55e,#3b82f6,#a855f7)' : c};clip-path:circle(0px at 320px 0px);z-index:${1 + i}`));
    this.ui = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;z-index:10');
    this.ttl = E.el(this.ui, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px', 'Appearance');
    this.sub = E.el(this.ui, 'div', 'left:28px;top:58px;font-size:15px;opacity:.7', 'Pick an accent color');
    this.cardx = E.el(this.ui, 'div', 'left:28px;top:150px;width:584px;height:260px;border-radius:20px;background:rgba(255,255,255,.92);box-shadow:0 8px 24px rgba(0,0,0,.08)');
    E.el(this.cardx, 'div', 'left:24px;top:24px;font-weight:800;font-size:22px;color:#15171c', 'Weekly report 📊');
    this.barsEl = [60, 110, 80, 150, 120, 180].map((h, i) => E.el(this.cardx, 'div', `left:${30 + i * 88}px;top:${226 - h}px;width:56px;height:${h}px;border-radius:10px;background:#15171c`));
    this.sw = this.cols.map((c, i) => E.el(this.ui, 'div', `left:${98 + i * 128}px;top:490px;width:60px;height:60px;border-radius:50%;background:${c === 'rainbow' ? 'conic-gradient(#ff4d6d,#ffd60a,#22c55e,#3b82f6,#a855f7,#ff4d6d)' : c};border:4px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.15)`));
    this.bucket = E.el(st, 'div', 'left:0;top:0;font-size:70px;z-index:20;transform-origin:50% 80%', '🪣');
    this.pour = E.el(st, 'div', 'left:0;top:0;width:26px;height:0;border-radius:13px;z-index:19');
    this.drips = Array.from({ length: 8 }, () => E.el(st, 'div', 'left:0;top:0;width:18px;height:24px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;z-index:19;opacity:0'));
    this.conf = E.confetti(st, 60, 28);
  },
  render(t) {
    let cur = -1;
    this.clicks.forEach((c, i) => {
      const L = this.layers[i];
      const pourStart = c + .45;
      const r = E.ease.inOut(E.seg(t, pourStart, pourStart + 1.0)) * 900;
      L.style.clipPath = `circle(${r}px at 320px ${80 + r * .2}px)`;
      if (t > c) cur = i;
    });
    // bucket over the top when pouring
    let bucketO = 0, bx = 290, by = -90, rot = 0, pourH = 0, pc = '#000';
    if (cur >= 0) {
      const c = this.clicks[cur];
      const p = E.seg(t, c, c + .35), back = E.seg(t, c + 1.6, c + 1.9);
      bucketO = (t < c + 1.9) ? 1 : 0;
      by = -90 + E.ease.back(p) * 100 - back * 100;
      rot = E.ease.out(E.seg(t, c + .3, c + .5)) * 120 * (1 - back);
      pourH = E.seg(t, c + .4, c + .6) * (1 - E.seg(t, c + 1.3, c + 1.6)) * 600;
      pc = this.cols[cur] === 'rainbow' ? 'linear-gradient(#ff4d6d,#ffd60a,#22c55e,#3b82f6,#a855f7)' : this.cols[cur];
      this.drips.forEach((d, i) => {
        const dt = t - c - .5 - i * .12;
        d.style.opacity = dt > 0 && dt < .8 ? 1 : 0;
        d.style.background = this.cols[cur] === 'rainbow' ? ['#ff4d6d', '#ffd60a', '#22c55e', '#3b82f6'][i % 4] : this.cols[cur];
        d.style.transform = `translate(${320 + Math.sin(i * 2.4) * 30}px,${60 + dt * dt * 900}px)`;
      });
    }
    this.bucket.style.opacity = bucketO;
    this.bucket.style.transform = `translate(${bx}px,${by}px) rotate(${rot}deg)`;
    this.pour.style.height = pourH + 'px'; this.pour.style.background = pc;
    this.pour.style.transform = `translate(${330}px,${40}px)`;
    // UI accent follows chosen colour once flood passes
    const acc = ['#15171c', '#ff4d6d', '#3b82f6', '#22c55e', '#a855f7'];
    const settled = this.clicks.filter(c => t > c + 1.0).length;
    const onColor = settled > 0;
    this.ttl.style.color = this.sub.style.color = onColor ? '#fff' : '#15171c';
    this.barsEl.forEach((b, i) => {
      b.style.background = settled === 4 ? ['#ff4d6d', '#ffb020', '#ffd60a', '#22c55e', '#3b82f6', '#a855f7'][i] : acc[settled];
      b.style.transform = `scaleY(${1 + (settled === 4 ? Math.sin(t * 6 + i) * .15 : 0)})`; b.style.transformOrigin = '50% 100%';
    });
    this.sw.forEach((s, i) => s.style.transform = `scale(${i === cur ? 1.2 : 1}) translateY(${i === cur ? -6 : 0}px)`);
    this.sw.forEach((s, i) => s.style.borderColor = i === cur ? '#15171c' : '#fff');
    E.renderConfetti(this.conf, t, 11.6);
  }
};
