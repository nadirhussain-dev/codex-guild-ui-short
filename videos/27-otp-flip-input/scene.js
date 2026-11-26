// OTP flip input
window.SCENE = {
  dur: 16,
  hook: 'THE CLEANEST OTP INPUT EVER 🔢',
  title: 'ONE-TIME CODE INPUT WITH FLIP DIGITS',
  outro: 'VERIFIED ✅ FOLLOW FOR MORE',
  cursor: [[0, 520, 570], [1.0, 110, 290], [16, 110, 300]],
  clicks: [1.1],
  code: `
.otp input {
  width: 76px; height: 96px; font-size: 48px;
  text-align: center; border-radius: 16px;
  caret-color: transparent;
}
.otp input.filled { animation: flip .3s ease-out; }
@keyframes flip { from { transform: rotateX(-90deg); } }
.otp.error input { border-color: #ef4444;
  animation: shake .5s; }
.otp.ok input { border-color: #22c55e;
  animation: hop .3s calc(var(--i) * 80ms); }

inputs.forEach((inp, i) => {
  inp.style.setProperty('--i', i);
  inp.addEventListener('input', async () => {
    inp.classList.add('filled');
    inputs[i + 1]?.focus();
    const code = inputs.map(x => x.value).join('');
    if (code.length < 6) return;
    const ok = await verify(code);
    otp.classList.add(ok ? 'ok' : 'error');
    if (!ok) setTimeout(reset, 1200);
  });
});`,
  build(st) {
    this.a1 = [1.4, 1.75, 2.1, 2.45, 2.8, 3.15];
    this.a2 = [6.4, 6.7, 7.0, 7.3, 7.6, 7.9];
    this.sfx = [[1.1, 'click'], ...this.a1.map(x => [x, 'flip']), [3.4, 'error'], ...this.a2.map(x => [x, 'flip']), [8.2, 'success'], [8.6, 'pop'], [8.8, 'sparkle']];
    E.el(st, 'div', 'left:0;top:40px;width:640px;text-align:center;font-size:60px', '📱');
    E.el(st, 'div', 'left:0;top:120px;width:640px;text-align:center;font-weight:800;font-size:26px', 'Enter verification code');
    this.sub = E.el(st, 'div', 'left:0;top:160px;width:640px;text-align:center;font-size:16px;color:#6b7180', 'We sent a code to +92 ••• ••• 4821');
    this.boxes = Array.from({ length: 6 }, (_, i) => {
      const b = E.el(st, 'div', `left:${62 + i * 88}px;top:240px;width:76px;height:96px;border-radius:16px;background:#fff;border:3px solid #dde1ea;perspective:300px`);
      const top = E.el(b, 'div', 'left:0;top:0;width:70px;height:90px;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:800;font-family:"JetBrains Mono",monospace;transform-origin:50% 50%');
      const line = E.el(b, 'div', 'left:0;top:44px;width:70px;height:2px;background:rgba(0,0,0,.06)');
      return { b, top };
    });
    this.msg = E.el(st, 'div', 'left:0;top:360px;width:640px;text-align:center;font-size:18px;font-weight:700');
    this.lock = E.el(st, 'div', 'left:0;top:410px;width:640px;text-align:center;font-size:70px', '🔒');
    this.timer = E.el(st, 'div', 'left:0;top:520px;width:640px;text-align:center;font-size:15px;color:#6b7180');
    this.conf = E.confetti(st, 60, 27);
  },
  render(t) {
    const w = '482190', r = '738215';
    const wrongPhase = t < 5.8;
    const clearP = E.seg(t, 4.6, 5.6);
    this.boxes.forEach((bx, i) => {
      let ch = '', flip = 0, col = '#dde1ea', bg = '#fff', y = 0;
      if (wrongPhase) {
        if (t > this.a1[i]) { ch = w[i]; flip = E.seg(t, this.a1[i], this.a1[i] + .3); }
        if (t > 3.4) { col = '#ef4444'; bg = '#fff5f5'; }
        if (t > 4.6 + i * .12) { const p = E.seg(t, 4.6 + i * .12, 4.9 + i * .12); flip = 1 + p; if (p > .5) ch = ''; }
      } else {
        if (t > this.a2[i]) { ch = r[i]; flip = E.seg(t, this.a2[i], this.a2[i] + .3); }
        if (t > 8.2) { const p = E.seg(t, 8.2 + i * .08, 8.5 + i * .08); col = p > 0 ? '#22c55e' : col; bg = p > 0 ? '#f0fff4' : bg; y = -Math.sin(p * Math.PI) * 24; }
      }
      const focus = (wrongPhase ? this.a1 : this.a2).findIndex(x => t < x);
      if (focus === i && (wrongPhase ? t > 1.1 && t < 3.4 : t > 5.8)) col = '#3b6cff';
      bx.top.textContent = ch;
      const ang = flip <= 1 ? (1 - E.ease.out(flip)) * -90 : (flip - 1) * 180;
      bx.top.style.transform = `rotateX(${ang}deg)`;
      bx.b.style.borderColor = col; bx.b.style.background = bg;
      const sh = t > 3.4 && t < 4.4 ? Math.sin((t - 3.4) * 50) * 12 * (1 - (t - 3.4)) : 0;
      bx.b.style.transform = `translate(${sh}px,${y}px)`;
    });
    let m = '', mc = '#15171c';
    if (t > 3.4 && t < 5.8) { m = 'Wrong code. Nice try, hacker 🕵️'; mc = '#ef4444'; }
    if (t > 8.2) { m = 'Verified ✅'; mc = '#16a34a'; }
    this.msg.textContent = m; this.msg.style.color = mc;
    this.lock.textContent = t > 8.6 ? '🔓' : '🔒';
    this.lock.style.transform = `scale(${1 + E.bump(t, 8.6, .4) * .5}) rotate(${E.shake(t, 3.4, .6, 15)}deg)`;
    const sec = Math.max(0, 59 - Math.floor(t * 3));
    this.timer.textContent = t > 8.2 ? 'Welcome in 🎉' : `Resend code in 0:${String(sec).padStart(2, '0')}`;
    E.renderConfetti(this.conf, t, 8.7);
  }
};
