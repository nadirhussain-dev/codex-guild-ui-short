// Notification bell overload
window.SCENE = {
  dur: 16,
  hook: 'WHEN THE GROUP CHAT WON\'T STOP 🔔',
  title: 'NOTIFICATION BELL ANIMATION',
  outro: 'MUTE THE GROUP CHAT 😴 FOLLOW',
  cursor: [[0, 520, 570], [8.0, 520, 570], [9.2, 320, 520], [15, 330, 530]],
  clicks: [9.4],
  code: `
.bell { transform-origin: 50% 8%; }
.bell.ring {
  animation: ring var(--speed, .7s) ease-in-out;
}
@keyframes ring {
  10% { rotate: 25deg; } 30% { rotate: -22deg; }
  50% { rotate: 14deg; } 70% { rotate: -8deg; }
  90% { rotate: 3deg; }
}
.badge { scale: 0; transition: scale .2s cubic-bezier(.3,2,.5,1); }
.badge.show { scale: 1; }
.bell.muted { rotate: 90deg; filter: grayscale(1); }

let count = 0;
socket.on('message', () => {
  count++;
  badge.textContent = count > 99 ? '99+' : count;
  badge.classList.add('show');
  // the more messages, the faster it rings
  bell.style.setProperty('--speed', Math.max(.08, .7 - count * .02) + 's');
  bell.classList.remove('ring'); void bell.offsetWidth;
  bell.classList.add('ring');
});
muteBtn.onclick = () => bell.classList.add('muted');`,
  build(st) {
    const times = [];
    let tt = 1.0, gap = .9;
    while (tt < 7.8) { times.push(tt); tt += gap; gap = Math.max(.07, gap * .78); }
    this.times = times;
    this.sfx = times.map((x, i) => [x, i < 6 ? 'bell' : 'tick']).concat([[7.9, 'boom'], [9.4, 'click'], [9.6, 'whoosh'], [10.4, 'thud'], [10.8, 'wobble']]);
    E.header(st, 'Inbox', 'Group: “Family 👨‍👩‍👧‍👦 (43)”');
    this.bell = E.el(st, 'div', 'left:270px;top:150px;width:100px;height:110px;font-size:96px;display:flex;align-items:center;justify-content:center;transform-origin:50% 8%;z-index:10', '🔔');
    this.badge = E.el(st, 'div', 'left:340px;top:140px;min-width:40px;height:40px;padding:0 10px;border-radius:20px;background:#ef4444;color:#fff;font-weight:900;font-size:20px;display:flex;align-items:center;justify-content:center;z-index:11;opacity:0;white-space:nowrap');
    this.waves = [0, 1].map(i => E.el(st, 'div', `left:${i ? 390 : 200}px;top:170px;font-size:44px;font-weight:900;color:#ffb020;opacity:0;z-index:9`, i ? ')))' : '((('));
    this.msgs = ['Mom: Did you eat?', 'Dad: 👍', 'Aunt: Good morning 🌸🌸🌸', 'Mom: CALL ME', 'Uncle: *forwards meme*', 'Bro: lol'].map((m, i) =>
      E.el(st, 'div', `left:0;top:0;padding:10px 16px;border-radius:16px;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.08);font-size:16px;font-weight:600;opacity:0;white-space:nowrap;z-index:5`, m));
    this.btn = E.el(st, 'div', 'left:190px;top:494px;width:260px;height:56px;border-radius:14px;background:#15171c;color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;z-index:4', '🔕 Mute group');
    this.zzz = E.el(st, 'div', 'left:340px;top:330px;font-size:34px;opacity:0;z-index:12', '💤');
  },
  render(t) {
    const n = this.times.filter(x => t > x).length;
    const last = this.times.filter(x => t > x).pop() || -9;
    const intensity = Math.min(1, n / 25);
    const freq = 18 + intensity * 30;
    let ring = (t - last < .7 ? Math.sin((t - last) * freq) * 25 * (1 - (t - last) / .7) : 0) * (1 + intensity);
    if (t > 7.0 && t < 7.9) ring = Math.sin(t * 80) * 40;
    let bx = 0, by = 0, rot = ring, s = 1 + intensity * .3;
    // breaks free and flies around 7.9 -> 9.4
    if (t >= 7.9) {
      const f = t - 7.9;
      bx = Math.sin(f * 5.3) * 200; by = -Math.abs(Math.sin(f * 3.7)) * 100 + Math.cos(f * 4.1) * 60; rot = f * 720;
      if (t > 9.5) { const q = E.ease.bounce(E.seg(t, 9.5, 10.5)); bx = E.lerp(bx, 0, q); by = E.lerp(by, 200, q); rot = E.lerp(rot % 360, 90, q); s = 1; }
      if (t > 10.5) { bx = 0; by = 200; rot = 90; s = 1; }
    }
    this.bell.style.transform = `translate(${bx}px,${by}px) rotate(${rot}deg) scale(${s})`;
    this.bell.textContent = t > 10.4 ? '🔕' : '🔔';
    const shown = t > 10.4 ? 0 : n;
    this.badge.style.opacity = shown && t < 9.6 ? 1 : 0;
    this.badge.textContent = n > 40 ? '99+' : n;
    this.badge.style.transform = `translate(${bx}px,${by}px) scale(${1 + E.bump(t, last, .2) * .4})`;
    this.waves.forEach((w, i) => { w.style.opacity = t - last < .4 && t < 7.9 ? 1 - (t - last) / .4 : 0; w.style.transform = `translateX(${(i ? 1 : -1) * (t - last) * 60}px)`; });
    this.msgs.forEach((m, i) => {
      const k = (n + i) % 6, t0 = this.times[Math.max(0, n - 1 - i)] || 0;
      const vis = n > i && t < 9.6;
      const life = E.seg(t, t0, t0 + 1.4);
      m.style.opacity = vis ? (1 - life) : 0;
      m.style.transform = `translate(${[60, 380, 40, 400, 120, 330][i]}px,${[310, 120, 400, 330, 120, 400][i] - life * 40}px) rotate(${[-4, 3, 2, -3, 5, -2][i]}deg)`;
    });
    this.btn.textContent = t > 9.4 ? '🔕 Muted' : '🔕 Mute group';
    this.btn.style.background = t > 9.4 ? '#16a34a' : '#15171c';
    this.btn.style.transform = `translateX(${t > 7.9 && t < 9.4 ? Math.sin(t * 50) * 3 : 0}px)`;
    this.zzz.style.opacity = t > 10.8 ? .5 + .5 * Math.sin(t * 3) : 0;
    this.zzz.style.transform = `translate(${Math.sin(t) * 10}px,${-((t * 20) % 30)}px)`;
  }
};
