// Chat message becomes balloon
window.SCENE = {
  dur: 16,
  hook: 'SEND A MESSAGE… WATCH IT FLY 🎈',
  title: 'CHAT SEND ANIMATION WITH BALLOONS',
  outro: 'SEND THIS TO A FRIEND 🎂',
  cursor: [[0, 520, 570], [1.0, 560, 534], [16, 560, 534]],
  clicks: [2.4, 5.0, 8.6],
  code: `
.msg { animation: in .35s cubic-bezier(.3,1.6,.5,1); }
@keyframes in { from { scale: .6; translate: 0 40px; } }
.msg.balloon {
  animation: floatAway 4s cubic-bezier(.5,0,.8,.6) forwards;
}
@keyframes floatAway {
  30%  { translate: 20px -120px; rotate: -6deg; }
  60%  { translate: -20px -300px; rotate: 6deg; }
  100% { translate: 10px -900px; rotate: 0deg; }
}
.balloon .strings { stroke: #8a8f9c; fill: none; }

const party = /birthday|congrats|🎂|🎉/i;
form.addEventListener('submit', e => {
  e.preventDefault();
  const msg = addMessage(input.value, 'me');
  if (party.test(input.value)) {
    msg.append(makeBalloons(10));
    msg.classList.add('balloon');
    confetti({ particleCount: 120 });
  }
  input.value = '';
});`,
  build(st) {
    const typ = (t0, n, g) => Array.from({ length: n }, (_, i) => [t0 + i * g, 'type']);
    this.sfx = [...typ(1.0, 8, .15), [2.4, 'click'], [2.45, 'swish'], [3.6, 'blip'], ...typ(3.8, 7, .15), [5.0, 'click'], [5.05, 'swish'], [6.2, 'blip'],
      ...typ(6.6, 13, .14), [8.6, 'click'], [8.7, 'pop'], [9.0, 'rise'], [9.4, 'fanfare'], [9.8, 'sparkle']];
    const head = E.el(st, 'div', 'left:0;top:0;width:640px;height:84px;background:#fff;border-bottom:1px solid #e6e8ee;z-index:20');
    E.el(head, 'div', 'left:24px;top:18px;width:48px;height:48px;border-radius:50%;background:#ffd6e0;font-size:28px;display:flex;align-items:center;justify-content:center', '👧');
    E.el(head, 'div', 'left:86px;top:20px;font-weight:700;font-size:18px', 'Sara');
    this.typing = E.el(head, 'div', 'left:86px;top:44px;font-size:14px;color:#16a34a', 'online');
    this.bubbles = [];
    const mk = (txt, me) => { const b = E.el(st, 'div', `left:0;top:0;max-width:380px;padding:12px 18px;border-radius:22px;font-size:18px;white-space:nowrap;opacity:0;${me ? 'background:#3b6cff;color:#fff;border-bottom-right-radius:6px' : 'background:#fff;color:#15171c;border-bottom-left-radius:6px'}`, txt); return b; };
    this.m = [mk('hey hey 👋', true), mk('heyyy whats up', false), mk('guess what day it is', true), mk('…monday? 😐', false), mk('HAPPY BIRTHDAY!! 🎂', true)];
    this.string = E.svg(st, 640, 600, '<path id="s" stroke="#8a8f9c" stroke-width="2" fill="none"/>', 'left:0;top:0;z-index:6');
    this.balloons = Array.from({ length: 10 }, (_, i) => E.el(st, 'div', `left:0;top:0;font-size:${46 + (i % 3) * 12}px;opacity:0;z-index:7;filter:hue-rotate(${i * 36}deg)`, '🎈'));
    this.bar = E.el(st, 'div', 'left:0;top:510px;width:640px;height:90px;background:#fff;border-top:1px solid #e6e8ee;z-index:20');
    this.input = E.el(this.bar, 'div', 'left:20px;top:18px;width:500px;height:52px;border-radius:26px;background:#f1f2f6;padding:14px 20px;font-size:18px;color:#15171c;white-space:nowrap;overflow:hidden');
    this.send = E.el(this.bar, 'div', 'left:534px;top:14px;width:60px;height:60px;border-radius:50%;background:#3b6cff;color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center', '➤');
    this.conf = E.confetti(st, 70, 25);
  },
  render(t) {
    const ty = (s, t0, g) => t > t0 ? s.slice(0, Math.floor((t - t0) / g) + 1) : '';
    let inp = '';
    if (t < 2.4) inp = ty('hey hey 👋', 1.0, .15);
    else if (t > 3.8 && t < 5.0) inp = ty('guess what day it is', 3.8, .06);
    else if (t > 6.6 && t < 8.6) inp = ty('HAPPY BIRTHDAY!! 🎂', 6.6, .1);
    this.input.textContent = inp || ''; if (!inp) this.input.innerHTML = '<span style="color:#a0a6b4">Message…</span>';
    const sendT = [2.4, 3.6, 5.0, 6.2, 8.6];
    const order = this.m.length;
    const ys = [];
    // stack positions from bottom
    this.m.forEach((b, i) => {
      const t0 = sendT[i]; const me = i % 2 === 0;
      const appear = E.ease.back(E.seg(t, t0, t0 + .35));
      const after = sendT.filter((s, k) => k > i && t > s && k !== 4).length + (t > 8.6 && i < 4 ? 1 : 0);
      let y = 440 - after * 70;
      let x = me ? 600 - b.offsetWidth : 24;
      let rot = 0, sc = .6 + .4 * appear;
      b.style.opacity = t > t0 ? 1 : 0;
      if (i === 4 && t > 9.0) { // float away
        const f = t - 9.0;
        y = 440 - f * f * 70 - f * 60; x += Math.sin(f * 2) * 30; rot = Math.sin(f * 3) * 8;
        b.style.borderRadius = '30px';
      }
      ys[i] = [x, y];
      b.style.transform = `translate(${x}px,${y + (1 - appear) * 40}px) rotate(${rot}deg) scale(${sc})`;
      b.style.transformOrigin = me ? '100% 100%' : '0 100%';
      b.style.zIndex = i === 4 ? 8 : 4;
    });
    // balloons tied to last message
    const f = t - 8.8;
    const [bx, by] = ys[4] || [0, 0];
    const bw = this.m[4].offsetWidth;
    let d = '';
    this.balloons.forEach((bl, i) => {
      const a = E.ease.back(E.seg(t, 8.8 + i * .05, 9.2 + i * .05));
      const ox = bx + bw / 2 + (i - 4.5) * 34 + Math.sin(t * 2 + i) * 6, oy = by - 110 - (i % 3) * 30;
      bl.style.opacity = t > 8.8 ? 1 : 0;
      bl.style.transform = `translate(${ox - 25}px,${oy}px) scale(${a}) rotate(${Math.sin(t * 2 + i) * 8}deg)`;
      if (t > 8.8) d += `M${bx + bw / 2} ${by} Q ${bx + bw / 2 + (i - 4.5) * 10} ${by - 40} ${ox} ${oy + 60} `;
    });
    this.string.querySelector('#s').setAttribute('d', d);
    this.typing.textContent = t > 2.8 && t < 3.6 || t > 5.4 && t < 6.2 ? 'typing…' : t > 9.6 ? 'typing… 😭❤️' : 'online';
    this.send.style.transform = `scale(${1 - sendT.reduce((a, s, k) => a + (k % 2 === 0 ? E.bump(t, s - .05, .2) : 0), 0) * .15}) rotate(${E.bump(t, 8.55, .3) * -30}deg)`;
    E.renderConfetti(this.conf, t, 9.4);
  }
};
