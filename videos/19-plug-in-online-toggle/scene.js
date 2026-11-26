// Plug in to go online
window.SCENE = {
  dur: 15,
  hook: 'OFFLINE? JUST PLUG IT IN 🔌',
  title: 'CONNECT TOGGLE… BUT A REAL PLUG',
  outro: 'POWER USER ⚡ FOLLOW!',
  cursor: [[0, 520, 560], [1.0, 150, 300], [1.3, 150, 300], [2.8, 360, 250], [3.3, 330, 260], [4.3, 150, 300], [4.6, 150, 300], [6.6, 392, 300], [15, 392, 300]],
  drags: [[1.3, 3.0], [4.6, 6.6]],
  sfx: [[1.3, 'click'], [2.9, 'thud'], [3.0, 'error'], [4.6, 'click'], [6.6, 'snap'], [6.65, 'zap'], [6.9, 'rise'], [7.6, 'success'], [7.8, 'sparkle']],
  code: `
.app { filter: grayscale(1) brightness(.6);
  transition: filter .5s; }
.app.online { filter: none; }
.socket.zap::after {          /* the spark */
  content: "⚡"; position: absolute;
  animation: spark .4s steps(4) 2;
}
.bars i { height: 0; transition: height .3s; }
.online .bars i { height: var(--h); }
.online .bars i:nth-child(2) { transition-delay: .1s; }
.online .bars i:nth-child(3) { transition-delay: .2s; }

plug.addEventListener('dragend', e => {
  const s = socket.getBoundingClientRect();
  const hit = Math.abs(e.x - s.x) < 30
           && Math.abs(e.y - s.y - s.height / 2) < 20;
  if (!hit) return plug.animate(bounceBack, 400);
  socket.classList.add('zap');
  app.classList.add('online');
  navigator.onLine && syncEverything();
});`,
  build(st) {
    this.app = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px');
    E.el(this.app, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px', 'Messages');
    this.status = E.el(this.app, 'div', 'left:28px;top:58px;font-size:15px;font-weight:600');
    this.bars = [0, 1, 2, 3].map(i => E.el(this.app, 'div', `left:${560 + i * 12}px;top:${50 - i * 8}px;width:8px;height:${12 + i * 8}px;border-radius:2px;background:#c9ced8`));
    this.msgs = [['🧑‍🚀', 'Neil', 'Are you online yet?'], ['👩‍💻', 'Ada', 'Sent you the files 📎'], ['🦖', 'Rex', 'rawr (means hi)']].map((m, i) => {
      const r = E.el(this.app, 'div', `left:28px;top:${380 + i * 70}px;width:584px;height:60px;border-radius:14px;background:#fff`);
      E.el(r, 'div', 'left:12px;top:10px;font-size:30px', m[0]);
      E.el(r, 'div', 'left:60px;top:10px;font-weight:700;font-size:16px', m[1]);
      E.el(r, 'div', 'left:60px;top:32px;font-size:14px;color:#6b7180', m[2]);
      return r;
    });
    // socket on wall
    this.socket = E.el(st, 'div', 'left:420px;top:240px;width:110px;height:120px;border-radius:20px;background:#fff;border:3px solid #d6d9e0;box-shadow:0 4px 10px rgba(0,0,0,.08);z-index:3',
      '<div class="abs" style="left:30px;top:44px;width:10px;height:30px;border-radius:4px;background:#2b2f38"></div><div class="abs" style="left:66px;top:44px;width:10px;height:30px;border-radius:4px;background:#2b2f38"></div>');
    this.cable = E.svg(st, 640, 600, '<path id="cb" stroke="#2b2f38" stroke-width="10" fill="none" stroke-linecap="round"/>', 'left:0;top:0;z-index:2');
    this.plug = E.el(st, 'div', 'left:0;top:0;width:90px;height:60px;z-index:4',
      '<div class="abs" style="left:0;top:0;width:66px;height:60px;border-radius:14px;background:#3a3f4b"></div><div class="abs" style="left:66px;top:12px;width:24px;height:8px;border-radius:2px;background:#c0c6d0"></div><div class="abs" style="left:66px;top:40px;width:24px;height:8px;border-radius:2px;background:#c0c6d0"></div>');
    this.sparks = E.burst(st, 18, 19, ['⚡', '✨', '💥']);
    this.toast = E.toast(st);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    let px = 110, py = 280, rot = 0;
    const D = this.drags;
    if (t >= D[0][0] && t <= D[0][1]) { px = cx - 40; py = cy - 30; rot = (t > 2.2 ? -25 : 0); }
    else if (t > D[0][1] && t < 4.0) { const p = E.ease.out(E.seg(t, 3.0, 3.8)); px = E.lerp(290, 110, p); py = E.lerp(225, 280, p); rot = -25 * (1 - p) + E.shake(t, 2.9, .6, 12); }
    else if (t >= D[1][0] && t <= D[1][1]) { px = cx - 40; py = cy - 30; }
    else if (t > D[1][1]) { px = 352; py = 270; rot = 0; px += E.shake(t, 6.6, .3, 3); }
    // plug fits so prongs go into socket at x=420+30
    this.plug.style.transform = `translate(${px}px,${py}px) rotate(${rot}deg)`;
    const sx = -20, sy = 560;
    this.cable.querySelector('#cb').setAttribute('d', `M${sx} ${sy} C ${120} ${560}, ${px - 140} ${py + 120}, ${px + 4} ${py + 30}`);
    const on = E.seg(t, 6.6, 7.4);
    this.app.style.filter = `grayscale(${1 - on}) brightness(${.65 + .35 * on})`;
    this.status.textContent = on > .5 ? '● Online' : t > 2.9 && t < 4.2 ? '● Offline — wrong way 🙃' : '● Offline';
    this.status.style.color = on > .5 ? '#16a34a' : '#ef4444';
    this.bars.forEach((b, i) => b.style.background = t > 6.9 + i * .15 ? '#16a34a' : '#c9ced8');
    this.msgs.forEach((m, i) => { const p = E.ease.back(E.seg(t, 7.4 + i * .2, 7.8 + i * .2)); m.style.transform = `translateY(${(1 - p) * 40}px)`; m.style.opacity = .35 + .65 * p; });
    this.socket.style.boxShadow = on > 0 ? `0 0 ${30 * on}px #ffd60a` : '0 4px 10px rgba(0,0,0,.08)';
    E.renderBurst(this.sparks, t, 6.65, 440, 300, 300);
    E.showToast(this.toast, t, 7.6, 14.8, 'Back online ⚡ 3 new messages');
  }
};
