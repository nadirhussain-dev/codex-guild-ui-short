// Paper plane submit
window.SCENE = {
  dur: 18,
  hook: 'THIS SEND BUTTON CAN FLY ✈️',
  title: 'SUBMIT BUTTON → PAPER PLANE',
  outro: 'DELIVERED 📬 FOLLOW FOR MORE',
  cursor: [[0, 500, 560], [1.0, 320, 452], [3.6, 320, 452], [4.2, 300, 230], [7.6, 300, 230], [8.2, 320, 452], [9.0, 330, 470], [18, 330, 470]],
  clicks: [1.2, 4.3, 8.4],
  sfx: [[1.2, 'click'], [1.4, 'swish'], [2.2, 'thud'], [2.4, 'wobble'], [4.3, 'click'],
    ...Array.from({ length: 16 }, (_, i) => [4.5 + i * .17, 'type']), [8.4, 'click'], [8.55, 'flip'], [8.9, 'whoosh'], [10.2, 'whoosh'], [11.6, 'whoosh'], [12.6, 'ding'], [12.8, 'success']],
  code: `
.send.fold {
  animation: fold .35s ease-in forwards;
}
@keyframes fold {
  to { clip-path: polygon(0 50%,100% 0,100% 100%); }
}
.plane { offset-path: path("M0,0 C120,-180 320,-60
  260,40 C200,140 60,40 180,-80 S520,-120 600,40");
  offset-rotate: auto;
  animation: fly 3s cubic-bezier(.5,0,.3,1) forwards;
}
@keyframes fly { to { offset-distance: 100%; } }

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!msg.value.trim()) return crash(plane);
  send.classList.add('fold');
  send.addEventListener('animationend', () => {
    plane.hidden = false;
    plane.onanimationend = () => mailbox.raiseFlag();
  }, { once: true });
});`,
  build(st) {
    E.header(st, 'Send feedback', 'We read every message. Probably.');
    this.ta = E.el(st, 'div', 'left:60px;top:110px;width:520px;height:230px;border-radius:16px;background:#fff;border:2px solid #dde1ea;padding:18px;font-size:20px;line-height:1.5;white-space:pre-wrap');
    this.btn = E.el(st, 'div', 'left:200px;top:420px;width:240px;height:64px;border-radius:16px;background:#3b6cff;color:#fff;font-weight:700;font-size:21px;display:flex;align-items:center;justify-content:center;z-index:10', 'Send ✈️');
    this.plane = E.svg(st, 90, 60, '<path d="M2 30 L88 2 L58 58 L42 36 Z" fill="#fff" stroke="#3b6cff" stroke-width="3" stroke-linejoin="round"/><path d="M88 2 L42 36 L40 52" fill="none" stroke="#3b6cff" stroke-width="3"/>', 'left:0;top:0;opacity:0;z-index:30;transform-origin:45px 30px');
    this.trail = E.svg(st, 640, 600, '<path id="tr" fill="none" stroke="#3b6cff" stroke-width="3" stroke-dasharray="8 10" stroke-linecap="round" opacity=".5"/>', 'left:0;top:0;z-index:25');
    this.mb = E.el(st, 'div', 'left:520px;top:470px;font-size:84px;z-index:20;opacity:0', '📪');
    this.note = E.el(st, 'div', 'left:60px;top:350px;font-size:16px;color:#ef4444;font-weight:600;opacity:0', 'Empty message? The plane refused to fly 🙃');
    this.conf = E.confetti(st, 50, 21);
    this.toast = E.toast(st);
  },
  path(p) { // loop-de-loop to mailbox
    const pts = [[320, 450], [180, 300], [120, 150], [300, 90], [420, 220], [300, 300], [220, 200], [380, 120], [540, 220], [560, 480]];
    const n = pts.length - 1, f = p * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
    const P = k => pts[Math.max(0, Math.min(n, k))];
    const cr = (a, b, c, d, u) => .5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
    return [0, 1].map(j => cr(P(i - 1)[j], P(i)[j], P(i + 1)[j], P(i + 2)[j], u));
  },
  render(t) {
    const msg = 'Your app is awesome 🔥\nPlease add dark mode!';
    const typed = t > 4.5 ? msg.slice(0, Math.floor((t - 4.5) * 7.5)) : '';
    this.ta.textContent = typed || (t < 4.3 ? '' : '');
    this.ta.style.color = '#15171c';
    if (!typed) { this.ta.innerHTML = '<span style="color:#a0a6b4">Write something nice…</span>'; }
    this.ta.style.borderColor = t > 4.3 && t < 8.4 ? '#3b6cff' : '#dde1ea';
    // attempt 1: empty -> plane folds, nose-dives
    let bo = 1, bs = 1;
    const fold1 = E.seg(t, 1.25, 1.55), fold2 = E.seg(t, 8.45, 8.75);
    if (t > 1.25 && t < 3.2) { bo = 1 - fold1; bs = 1 - fold1 * .6; }
    if (t >= 3.2 && t < 8.45) bo = E.seg(t, 3.2, 3.5);
    if (t >= 8.45) { bo = 1 - fold2; bs = 1 - fold2 * .6; }
    this.btn.style.opacity = bo; this.btn.style.transform = `scale(${bs},${bs * (1 - (t > 8.45 ? fold2 : t < 3.2 ? fold1 : 0) * .7)})`;
    let po = 0, x = 0, y = 0, r = 0, s = 1;
    if (t > 1.5 && t < 3.3) { // crash
      po = 1 - E.seg(t, 2.9, 3.3);
      const p = E.seg(t, 1.5, 2.2);
      x = 275 + p * 60; y = 420 - Math.sin(p * Math.PI) * 60 + E.ease.in(p) * 90; r = -10 + p * 80;
      if (t > 2.2) { x = 335; y = 510 + E.bump(t, 2.2, .3) * -14; r = 70 + E.shake(t, 2.2, .5, 10); }
    }
    this.note.style.opacity = E.seg(t, 2.2, 2.4) * (1 - E.seg(t, 4.0, 4.3));
    // attempt 2: real flight
    const fp = E.ease.inOut(E.seg(t, 8.75, 12.5));
    if (t > 8.7) {
      po = t < 12.5 ? 1 : 1 - E.seg(t, 12.5, 12.7);
      const [px, py] = this.path(fp), [qx, qy] = this.path(Math.min(1, fp + .01));
      x = px - 45; y = py - 30; r = Math.atan2(qy - py, qx - px) * 180 / Math.PI + 18; s = 1 - E.seg(t, 12.2, 12.6) * .6;
      let d = '';
      for (let k = Math.max(0, fp - .25); k <= fp; k += .005) { const [a, b] = this.path(k); d += (d ? 'L' : 'M') + a.toFixed(1) + ' ' + b.toFixed(1); }
      this.trail.querySelector('path').setAttribute('d', t < 12.8 ? d : '');
    }
    this.plane.style.opacity = po;
    this.plane.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    this.mb.style.opacity = E.seg(t, 8.8, 9.2);
    this.mb.textContent = t > 12.6 ? '📬' : '📪';
    this.mb.style.transform = `scale(${1 + E.bump(t, 12.6, .3) * .3}) rotate(${E.shake(t, 12.6, .5, 8)}deg)`;
    E.renderConfetti(this.conf, t, 12.7);
    E.showToast(this.toast, t, 12.9, 17.8, 'Feedback delivered ✅');
  }
};
