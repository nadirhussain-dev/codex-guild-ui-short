// Snake loading bar
window.SCENE = {
  dur: 16,
  hook: 'LOADING SCREENS CAN BE FUN 🐍',
  title: 'A LOADER WHERE A SNAKE EATS PROGRESS',
  outro: 'IT ATE THE CANCEL BUTTON 💀',
  cursor: [[0, 520, 560], [4.0, 520, 560], [6.0, 470, 480], [9.0, 470, 480], [12, 600, 560], [16, 600, 560]],
  clicks: [6.4],
  code: `
.track { offset-path: path("M0 0 H468 V60 H0 V120
  H468 V180 H0"); }
.snake .seg {
  offset-path: inherit;
  offset-distance: calc(var(--p) * 1% - var(--i) * 2%);
  transition: offset-distance .2s linear;
}
.dot.eaten { scale: 0; transition: scale .15s; }

const segs = [];
function grow() {
  const s = document.createElement('i');
  s.className = 'seg';
  s.style.setProperty('--i', segs.length);
  snake.append(s); segs.push(s);
}
xhr.upload.onprogress = e => {
  const p = e.loaded / e.total * 100;
  snake.style.setProperty('--p', p);
  dots.forEach((d, i) => {
    if (i / dots.length * 100 < p && !d.classList
      .contains('eaten')) { d.classList.add('eaten'); grow(); }
  });
};`,
  build(st) {
    this.sfx = Array.from({ length: 20 }, (_, i) => [1 + i * .42, 'blip']).concat([[6.4, 'click'], [9.6, 'chomp'], [10.0, 'burp'], [10.6, 'success'], [10.8, 'sparkle']]);
    E.header(st, 'Installing update…', 'Please don’t turn off your device.');
    // dot path: serpentine rows
    this.pts = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) this.pts.push([80 + (r % 2 ? 9 - c : c) * 52, 140 + r * 60]);
    this.dots = this.pts.map(p => E.el(st, 'div', `left:${p[0] - 8}px;top:${p[1] - 8}px;width:16px;height:16px;border-radius:50%;background:#ffb020`));
    this.seg = Array.from({ length: 40 }, (_, i) => E.el(st, 'div', `left:0;top:0;width:30px;height:30px;border-radius:50%;background:${i % 2 ? '#22c55e' : '#16a34a'};opacity:0;z-index:5`));
    this.head = E.el(st, 'div', 'left:0;top:0;width:40px;height:40px;border-radius:50%;background:#15803d;z-index:6',
      '<div class="abs" style="left:8px;top:7px;width:10px;height:10px;border-radius:50%;background:#fff"><div class="abs" style="left:3px;top:3px;width:5px;height:5px;border-radius:50%;background:#000"></div></div><div class="abs" style="left:23px;top:7px;width:10px;height:10px;border-radius:50%;background:#fff"><div class="abs" style="left:3px;top:3px;width:5px;height:5px;border-radius:50%;background:#000"></div></div>');
    this.tongue = E.el(st, 'div', 'left:0;top:0;width:4px;height:14px;background:#ef4444;border-radius:2px;z-index:4');
    this.pct = E.el(st, 'div', 'left:80px;top:400px;font-size:44px;font-weight:900;font-variant-numeric:tabular-nums');
    this.cancel = E.el(st, 'div', 'left:400px;top:460px;width:150px;height:52px;border-radius:14px;border:2px solid #ef4444;color:#ef4444;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;background:#fff', 'Cancel');
    this.note = E.el(st, 'div', 'left:80px;top:470px;font-size:16px;color:#6b7180');
    this.conf = E.confetti(st, 60, 18);
  },
  posAt(f) { // f in [0, 39]
    const i = Math.max(0, Math.min(38, Math.floor(f))), u = f - i;
    if (f >= 39) return this.pts[39];
    return [E.lerp(this.pts[i][0], this.pts[i + 1][0], u), E.lerp(this.pts[i][1], this.pts[i + 1][1], u)];
  },
  render(t) {
    let f = E.clamp((t - 1) / 8.4) * 39;
    // snake detours to eat cancel button at 9.4-10
    const eaten = Math.min(40, Math.floor(f) + 1);
    this.dots.forEach((d, i) => d.style.opacity = i < eaten ? 0 : 1);
    const len = 3 + eaten * .6;
    let [hx, hy] = this.posAt(f);
    const det = E.seg(t, 9.4, 9.8) * (1 - E.seg(t, 10.0, 10.6));
    hx = E.lerp(hx, 475, det); hy = E.lerp(hy, 486, det);
    const ang = t < 9.4 ? (Math.floor(f) % 20 < 10 ? 0 : 180) : 90;
    this.head.style.transform = `translate(${hx - 20}px,${hy - 20}px) rotate(${ang}deg)`;
    this.tongue.style.transform = `translate(${hx - 2 + Math.cos(ang * Math.PI / 180) * 24}px,${hy - 7 + Math.sin(ang * Math.PI / 180) * 24}px) rotate(${ang + 90}deg) scaleY(${Math.abs(Math.sin(t * 12))})`;
    this.seg.forEach((s, i) => {
      if (i >= len || t > 10.6) { s.style.opacity = t > 10.6 ? 1 - E.seg(t, 10.6, 11) : 0; }
      else s.style.opacity = 1;
      const [x, y] = this.posAt(Math.max(0, f - (i + 1) * .55));
      const xx = E.lerp(x, 475, det * Math.max(0, 1 - i * .15)), yy = E.lerp(y, 486, det * Math.max(0, 1 - i * .15));
      s.style.transform = `translate(${xx - 15}px,${yy - 15}px) scale(${1 - i / 60})`;
    });
    const p = Math.round(f / 39 * 100);
    this.pct.textContent = t > 10.6 ? '✓ Done' : p + '%';
    this.pct.style.color = t > 10.6 ? '#16a34a' : '#15171c';
    this.pct.style.transform = `scale(${1 + E.bump(t, 10.6, .4) * .3})`;
    // cancel gets eaten
    const ce = E.seg(t, 9.6, 9.9);
    this.cancel.style.transform = `scale(${1 - ce}) rotate(${ce * 180}deg)`;
    this.cancel.style.opacity = 1 - ce;
    this.cancel.textContent = t > 6.4 && t < 9.6 ? 'Cancel 🙏' : 'Cancel';
    this.cancel.style.background = t > 6.4 ? '#fee2e2' : '#fff';
    this.note.textContent = t > 6.4 && t < 9.4 ? 'Cancel? The snake says no 🐍' : t > 9.9 && t < 10.6 ? '*burp*' : t > 10.6 ? 'Update installed 🎉' : '';
    this.head.style.opacity = this.tongue.style.opacity = t > 10.6 ? 1 - E.seg(t, 10.6, 11) : 1;
    E.renderConfetti(this.conf, t, 10.7);
  }
};
