// Coffee cup download progress
window.SCENE = {
  dur: 17,
  hook: 'DOWNLOADS SHOULD LOOK LIKE THIS ☕',
  title: 'A PROGRESS BAR THAT BREWS COFFEE',
  outro: 'FRESHLY BREWED ☕ FOLLOW!',
  cursor: [[0, 520, 560], [1.0, 320, 470], [7.6, 330, 480], [8.6, 320, 300], [10.6, 320, 300], [11.6, 470, 520], [17, 470, 520]],
  clicks: [1.3, 9.0, 9.4, 9.8, 10.2],
  sfx: [[1.3, 'click'], [1.6, 'splash'], [4.0, 'bubble'], [5.5, 'bubble'], [7.0, 'wobble'], [9.0, 'tick'], [9.4, 'tick'], [9.8, 'tick'], [10.2, 'tick'], [10.4, 'splash'], [11.0, 'ding'], [11.2, 'success']],
  code: `
.cup { position: relative; overflow: hidden; }
.coffee {
  position: absolute; inset: auto 0 0;
  height: calc(var(--p) * 1%);
  background: linear-gradient(#a0612b, #5b3112);
  transition: height .3s ease;
}
.coffee::before {            /* the wave on top */
  content: ""; position: absolute; top: -12px;
  width: 200%; height: 24px;
  background: radial-gradient(circle at 25% 100%,
    transparent 12px, #a0612b 13px) 0 0 / 50px 24px;
  animation: wave 1.2s linear infinite;
}
@keyframes wave { to { translate: -50px 0; } }
.cup.done .steam { opacity: 1; animation: rise 2s infinite; }

for await (const chunk of download(url)) {
  cup.style.setProperty('--p', chunk.percent);
}
cup.classList.add('done');`,
  build(st) {
    E.header(st, 'Download report.pdf', '12.4 MB • Q3_final_FINAL_v7.pdf');
    this.btn = E.el(st, 'div', 'left:190px;top:440px;width:260px;height:62px;border-radius:16px;background:#6b3a16;color:#fff;font-size:20px;font-weight:700;display:flex;align-items:center;justify-content:center;z-index:5', '⬇ Download');
    this.cupWrap = E.el(st, 'div', 'left:200px;top:120px;width:240px;height:290px;z-index:3');
    this.cup = E.el(this.cupWrap, 'div', 'left:20px;top:40px;width:180px;height:220px;border-radius:12px 12px 60px 60px;background:#fff;border:6px solid #e5e7eb;overflow:hidden');
    this.coffee = E.el(this.cup, 'div', 'left:0;bottom:0;width:180px;height:0;background:linear-gradient(#a0612b,#5b3112)');
    this.wave = E.svg(this.cup, 360, 30, '<path d="M0 15 Q22.5 0 45 15 T90 15 T135 15 T180 15 T225 15 T270 15 T315 15 T360 15 V30 H0Z" fill="#a0612b"/>', 'left:0;top:0');
    this.foam = E.el(this.cup, 'div', 'left:0;top:0;width:180px;height:10px;background:#e8c9a0;opacity:0');
    E.el(this.cupWrap, 'div', 'left:200px;top:90px;width:50px;height:80px;border:12px solid #e5e7eb;border-left:none;border-radius:0 40px 40px 0');
    this.steam = [0, 1, 2].map(i => E.el(this.cupWrap, 'div', `left:${60 + i * 40}px;top:0;width:14px;height:60px;border-radius:7px;background:linear-gradient(transparent,#c7cbd4);opacity:0`));
    this.pct = E.el(st, 'div', 'left:0;top:520px;width:640px;text-align:center;font-size:20px;font-weight:700;color:#6b3a16;font-variant-numeric:tabular-nums');
    this.bubbles = Array.from({ length: 8 }, (_, i) => E.el(this.cup, 'div', 'left:0;top:0;width:8px;height:8px;border-radius:50%;border:2px solid #e8c9a0;opacity:0'));
    this.toast = E.toast(st);
  },
  render(t) {
    // progress: fast, then stuck at 99, tapping makes it finish
    let p = 0;
    if (t > 1.5) p = E.kf(t, [[1.5, 0], [4.5, 62, 'out'], [7.0, 99, 'out']]);
    if (t > 10.2) p = E.kf(t, [[10.2, 99], [10.8, 100]]);
    const stuck = t > 7.0 && t < 10.2;
    const h = 220 * p / 100;
    this.coffee.style.height = h + 'px';
    this.wave.style.transform = `translate(${-(t * 60) % 90}px,${208 - h - 12}px)`;
    this.wave.style.opacity = p > 0 && p < 100 ? 1 : 0;
    this.foam.style.opacity = p >= 100 ? 1 : 0;
    this.foam.style.transform = `translateY(${208 - h}px)`;
    this.bubbles.forEach((b, i) => {
      const life = ((t * .8 + i * .37) % 1);
      b.style.opacity = p > 5 && p < 100 ? (1 - life) * .8 : 0;
      b.style.transform = `translate(${20 + i * 19}px,${208 - h * life}px)`;
    });
    const done = t > 10.8;
    this.steam.forEach((s, i) => { s.style.opacity = done ? .8 * E.seg(t, 10.8 + i * .2, 11.4 + i * .2) : 0; s.style.transform = `translate(${Math.sin(t * 3 + i) * 8}px,${-((t * 30 + i * 20) % 30)}px) rotate(${Math.sin(t * 2 + i) * 10}deg)`; });
    const tap = this.clicks.slice(1).some(c => t > c && t < c + .25);
    this.cupWrap.style.transform = `rotate(${stuck ? Math.sin(t * 30) * 2 : 0}deg) translateY(${tap ? 6 : 0}px) scale(${done ? 1 + E.bump(t, 10.8, .4) * .08 : 1})`;
    this.btn.style.opacity = t < 1.4 ? 1 : 0;
    this.btn.style.transform = `scale(${1 - E.bump(t, 1.25, .2) * .06})`;
    this.pct.textContent = t < 1.5 ? '' : done ? 'Your file is freshly brewed ☕' : stuck && t > 7.6 ? `99%… 😩 (tap the cup)` : `Brewing… ${Math.floor(p)}%`;
  }
};
