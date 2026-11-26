// Gooey tab bar
window.SCENE = {
  dur: 15,
  hook: 'THIS TAB BAR IS MADE OF JELLY 🫧',
  title: 'GOOEY TAB BAR (SVG FILTER TRICK)',
  outro: 'SAVE THIS FOR YOUR APP 💾',
  cursor: [[0, 520, 560], [1.2, 148, 520], [2.6, 148, 520], [2.9, 401, 520], [4.4, 401, 520], [4.7, 274, 520], [6.2, 274, 520], [6.5, 528, 520], [8.0, 528, 520], [8.4, 148, 520], [9.6, 148, 520], [10.0, 401, 520], [15, 401, 520]],
  clicks: [1.4, 3.0, 4.8, 6.6, 8.5, 10.1],
  code: `
<svg width="0" height="0">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10"/>
    <feColorMatrix values="1 0 0 0 0  0 1 0 0 0
                           0 0 1 0 0  0 0 0 22 -9"/>
  </filter>
</svg>

.blobs { filter: url(#goo); }   /* blur + sharpen = goo */
.blob { position: absolute; width: 84px; aspect-ratio: 1;
  border-radius: 50%; background: #7c5cff; }
.blob.lead  { transition: left .35s cubic-bezier(.2,.9,.3,1); }
.blob.trail { transition: left .55s .1s ease-in-out; }

tabs.forEach((tab, i) => tab.onclick = () => {
  const x = tab.offsetLeft + tab.offsetWidth / 2 - 42;
  lead.style.left = trail.style.left = x + 'px';
  tabs.forEach(t => t.classList.toggle('active', t === tab));
  showPage(i);
});`,
  build(st) {
    this.sfx = this.clicks.flatMap(c => [[c, 'click'], [c + .05, 'bubble']]).concat([[3.5, 'sparkle'], [10.6, 'fanfare']]);
    this.tabsX = [148, 274, 401, 528];
    this.order = [0, 2, 1, 3, 0, 2];
    const pages = [['🏠', 'Home', '#ffe9d6'], ['🔍', 'Search', '#e2f0ff'], ['❤️', 'Favorites', '#ffe0ea'], ['👤', 'Profile', '#e8ffe6']];
    this.pages = pages.map((p, i) => E.el(st, 'div', `left:0;top:0;width:640px;height:440px;background:${p[2]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px`,
      `<div style="font-size:110px">${p[0]}</div><div style="font-size:30px;font-weight:800">${p[1]}</div>`));
    this.bar = E.el(st, 'div', 'left:40px;top:470px;width:560px;height:100px;border-radius:30px;background:#15171c;z-index:5');
    E.el(st, 'div', 'left:0;top:0;width:0;height:0', '<svg width="0" height="0"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter></svg>');
    this.gooLayer = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;filter:url(#goo);z-index:6');
    this.b1 = E.el(this.gooLayer, 'div', 'left:0;top:0;width:84px;height:84px;border-radius:50%;background:#7c5cff');
    this.b2 = E.el(this.gooLayer, 'div', 'left:0;top:0;width:84px;height:84px;border-radius:50%;background:#7c5cff');
    this.drops = [0, 1, 2].map(() => E.el(this.gooLayer, 'div', 'left:0;top:0;width:30px;height:30px;border-radius:50%;background:#7c5cff'));
    this.icons = pages.map((p, i) => E.el(st, 'div', `left:${this.tabsX[i] - 22}px;top:494px;width:44px;height:50px;font-size:34px;text-align:center;z-index:8`, p[0]));
    this.rain = E.burst(st, 30, 55, ['❤️', '💖', '💗']);
    this.rain2 = E.burst(st, 50, 56, ['❤️', '💖', '💗', '✨', '😍']);
  },
  render(t) {
    const C = this.clicks;
    let from = 0, to = 0, p = 1;
    C.forEach((c, i) => { if (t > c) { from = i ? this.order[i - 1] : 0; to = this.order[i]; p = E.seg(t, c, c + .6); } });
    const fx = this.tabsX[from], tx = this.tabsX[to];
    const lead = E.ease.out(E.seg(p, 0, .7)), trail = E.ease.inOut(E.seg(p, .15, 1));
    const x1 = E.lerp(fx, tx, lead), x2 = E.lerp(fx, tx, trail);
    const y = 478 - Math.sin(p * Math.PI) * 30;
    this.b1.style.transform = `translate(${x1 - 42}px,${y}px)`;
    this.b2.style.transform = `translate(${x2 - 42}px,${478 - Math.sin(p * Math.PI) * 10}px) scale(${1 - Math.sin(p * Math.PI) * .25})`;
    this.drops.forEach((d, i) => {
      const q = E.seg(p, .1 + i * .1, .9);
      d.style.transform = `translate(${E.lerp(x2, x1, .3 + i * .2) - 15}px,${505 - Math.sin(q * Math.PI) * (50 + i * 20)}px) scale(${Math.sin(q * Math.PI)})`;
    });
    this.icons.forEach((ic, i) => {
      const active = i === to;
      ic.style.transform = `translateY(${active ? -16 * E.ease.back(E.seg(p, .3, .8)) : 0}px) scale(${active ? 1.1 : .9})`;
      ic.style.filter = active ? 'none' : 'grayscale(1) brightness(1.8)';
    });
    this.pages.forEach((pg, i) => {
      let o = 0, x = 0;
      if (i === to) { o = E.seg(p, .2, .7); x = (1 - E.ease.out(E.seg(p, .2, .8))) * (tx > fx ? 120 : -120); }
      if (i === from && from !== to) { o = 1 - E.seg(p, 0, .4); x = -E.seg(p, 0, .5) * (tx > fx ? 120 : -120); }
      if (from === to && i === to) { o = 1; x = 0; }
      pg.style.opacity = o; pg.style.transform = `translateX(${x}px)`;
    });
    // finale: favorites rain hearts? Profile -> sparkles
    E.renderBurst(this.rain, t, 3.5, 320, 180, 300);
    E.renderBurst(this.rain2, t, 10.6, 320, 200, 250);
  }
};
