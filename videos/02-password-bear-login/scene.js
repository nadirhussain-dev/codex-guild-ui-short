// Password bear login
window.SCENE = {
  dur: 19,
  hook: 'THIS LOGIN BEAR WON\'T PEEK 🐻',
  title: 'LOGIN FORM WITH A SHY BEAR 🙈',
  outro: 'WOULD YOU USE THIS? 👇',
  cursor: [[0, 560, 560], [0.9, 300, 323], [3.3, 300, 323], [3.6, 300, 393], [5.6, 300, 393], [5.9, 548, 393], [7.6, 548, 393],
    [8.2, 320, 472], [10.2, 320, 472], [10.6, 300, 393], [12.5, 300, 393], [12.9, 320, 472], [19, 330, 520]],
  clicks: [1.0, 3.65, 6.0, 7.7, 8.4, 10.7, 13.0],
  sfx: [[1.0, 'click'], ...Array.from({ length: 12 }, (_, i) => [1.3 + i * .15, 'type']), [3.65, 'click'], [3.8, 'swish'],
    ...Array.from({ length: 8 }, (_, i) => [4.0 + i * .18, 'type']), [6.0, 'click'], [6.1, 'pop'], [7.7, 'click'], [8.4, 'click'], [8.5, 'error'],
    [10.7, 'click'], ...Array.from({ length: 9 }, (_, i) => [10.9 + i * .15, 'type']), [13.0, 'click'], [13.15, 'success'], [13.3, 'sparkle']],
  code: `
.bear .paw {
  transform: translateY(120px);
  transition: transform .4s cubic-bezier(.5,1.8,.5,1);
}
/* password focused -> cover the eyes */
.form:has(#pass:focus) .paw { transform: none; }
/* "show password" -> peek with one paw */
.form:has(#pass[type=text]) .paw.left {
  transform: translate(-18px, 46px) rotate(-20deg);
}
.bear .pupil {
  transform: translateX(var(--look, 0px));
}

email.addEventListener('input', e => {
  const pct = e.target.value.length / 24;
  bear.style.setProperty('--look', pct * 14 - 7 + 'px');
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  const ok = await login(email.value, pass.value);
  bear.classList.add(ok ? 'happy' : 'nope');
});`,
  build(st) {
    E.header(st, 'Sign in', 'Don’t worry, the bear never peeks.');
    const B = this.bear = E.el(st, 'div', 'left:230px;top:92px;width:180px;height:180px;transform-origin:50% 90%');
    const brown = '#a0673c', dark = '#7a4a26';
    for (const x of [8, 128]) E.el(B, 'div', `left:${x}px;top:8px;width:46px;height:46px;border-radius:50%;background:${dark}`);
    E.el(B, 'div', `left:10px;top:20px;width:160px;height:150px;border-radius:50%;background:${brown}`);
    E.el(B, 'div', 'left:55px;top:92px;width:70px;height:58px;border-radius:50%;background:#e8c39e');
    E.el(B, 'div', 'left:77px;top:98px;width:26px;height:17px;border-radius:50%;background:#3a2414');
    this.mouth = E.el(B, 'div', 'left:78px;top:118px;width:24px;height:12px;border:3px solid #3a2414;border-top:none;border-radius:0 0 14px 14px');
    this.eyes = [52, 106].map(x => {
      const e = E.el(B, 'div', `left:${x}px;top:66px;width:22px;height:22px;border-radius:50%;background:#fff`);
      const p = E.el(e, 'div', 'left:5px;top:5px;width:12px;height:12px;border-radius:50%;background:#1b120c');
      const h = E.el(B, 'div', `left:${x}px;top:66px;width:22px;height:14px;border:4px solid #1b120c;border-bottom:none;border-radius:14px 14px 0 0;opacity:0`);
      return { e, p, h };
    });
    this.paws = [[30, -1], [100, 1]].map(([x, s]) => E.el(B, 'div', `left:${x}px;top:52px;width:52px;height:62px;border-radius:26px;background:${dark};z-index:5;opacity:0`,
      `<div class="abs" style="left:10px;top:8px;width:10px;height:10px;border-radius:50%;background:#5c3519"></div><div class="abs" style="left:24px;top:5px;width:10px;height:10px;border-radius:50%;background:#5c3519"></div><div class="abs" style="left:36px;top:12px;width:9px;height:9px;border-radius:50%;background:#5c3519"></div>`));
    const inp = (y, ph) => {
      const w = E.el(st, 'div', `left:70px;top:${y}px;width:500px;height:58px;border-radius:14px;background:#fff;border:2px solid #dde1ea`);
      const tx = E.el(w, 'div', 'left:18px;top:16px;font-size:19px;color:#a0a6b4;white-space:nowrap', ph);
      const caret = E.el(w, 'div', 'left:18px;top:15px;width:2px;height:26px;background:#3b6cff;opacity:0');
      return { w, tx, caret, ph };
    };
    this.em = inp(294, 'Email'); this.pw = inp(364, 'Password');
    this.eyeBtn = E.el(st, 'div', 'left:530px;top:380px;font-size:24px;opacity:.7', '👁️');
    this.btn = E.el(st, 'div', 'left:70px;top:444px;width:500px;height:58px;border-radius:14px;background:#15171c;color:#fff;font-size:19px;font-weight:700;display:flex;align-items:center;justify-content:center', 'Log in');
    this.hearts = E.burst(st, 18, 7, ['❤️', '💖', '✨', '🎉']);
    this.conf = E.confetti(st, 60, 3);
    this.toast = E.toast(st);
  },
  render(t) {
    const typed = (s, t0, cps) => s.slice(0, Math.max(0, Math.floor((t - t0) * cps)));
    // email
    const em = typed('hello@coder.dev', 1.2, 7.5);
    this.em.tx.textContent = em || 'Email'; this.em.tx.style.color = em ? '#15171c' : '#a0a6b4';
    const emFocus = t > 1.0 && t < 3.65;
    this.em.w.style.borderColor = emFocus ? '#3b6cff' : '#dde1ea';
    this.em.caret.style.opacity = emFocus && (t * 2 % 1 < .6) ? 1 : 0;
    this.em.caret.style.left = (19 + this.em.tx.offsetWidth * (em ? 1 : 0)) + 'px';
    // password
    let real = '';
    if (t > 3.65 && t < 10.7) real = typed('iloveyou', 4.0, 5.5);
    if (t >= 10.7) real = typed('B3ar$ecret!', 10.9, 6.6);
    const show = t > 6.0 && t < 7.7;
    const pwFocus = t > 3.65 && t < 8.4 || t > 10.7 && t < 13.0;
    this.pw.tx.textContent = real ? (show ? real : '•'.repeat(real.length)) : 'Password';
    this.pw.tx.style.color = real ? '#15171c' : '#a0a6b4';
    const wrong = t > 8.4 && t < 10.7;
    this.pw.w.style.borderColor = wrong ? '#ef4444' : pwFocus ? '#3b6cff' : '#dde1ea';
    this.em.w.style.borderColor = wrong ? '#ef4444' : this.em.w.style.borderColor;
    const sh = E.shake(t, 8.45, .6, 12, 45);
    this.pw.w.style.transform = this.em.w.style.transform = `translateX(${sh}px)`;
    this.pw.caret.style.opacity = pwFocus && (t * 2 % 1 < .6) ? 1 : 0;
    this.pw.caret.style.left = (19 + (real ? this.pw.tx.offsetWidth : 0)) + 'px';
    this.eyeBtn.textContent = show ? '🙈' : '👁️';
    // bear
    const happy = t > 13.0;
    const cover = (pwFocus && !happy) ? 1 : 0;
    const coverP = cover ? E.ease.back(Math.min(E.seg(t, 3.65, 4.05) + (t > 10.7 ? 1 : 0) * E.seg(t, 10.7, 11.1) + (t > 4.05 && t < 10.7 ? 1 : 0), 1)) : 0;
    const coverAmt = pwFocus && !happy ? (t < 10.7 ? E.ease.back(E.seg(t, 3.65, 4.05)) : E.ease.back(E.seg(t, 10.7, 11.1))) : 0;
    const peek = show ? E.ease.back(E.seg(t, 6.0, 6.35)) * (1 - E.seg(t, 7.6, 7.8)) : 0;
    this.paws.forEach((p, i) => {
      const y = (1 - coverAmt) * 120 + (i === 1 ? peek * 34 : 0);
      p.style.opacity = coverAmt > 0.01 ? 1 : 0;
      p.style.transform = `translate(${i === 1 ? peek * 14 : 0}px,${y}px) rotate(${i === 1 ? peek * 25 : 0}deg)`;
    });
    // look direction
    let look = 0;
    if (t > 1.0 && t < 3.65) look = -6 + Math.min(1, em.length / 15) * 12;
    const tilt = (t > 1.0 && t < 3.65 ? look * .6 : 0) + E.shake(t, 8.5, 1.2, 14, 22);
    const bounce = happy ? -Math.abs(Math.sin((t - 13) * 7)) * 18 * Math.max(0, 1 - (t - 13) / 2.5) : 0;
    this.bear.style.transform = `translateY(${bounce}px) rotate(${tilt}deg)`;
    this.eyes.forEach((e, i) => {
      const wide = (i === 1 ? peek : 0);
      e.p.style.transform = `translate(${look}px,${t > 1 && t < 3.65 ? 3 : 0}px) scale(${1 + wide * .5})`;
      e.e.style.opacity = happy ? 0 : 1; e.h.style.opacity = happy ? 1 : 0;
    });
    this.mouth.style.height = (happy ? 18 : wrong ? 4 : 12) + 'px';
    this.mouth.style.borderRadius = wrong ? '14px 14px 0 0' : '0 0 14px 14px';
    this.mouth.style.borderTop = wrong ? '3px solid #3a2414' : 'none';
    this.mouth.style.borderBottom = wrong ? 'none' : '3px solid #3a2414';
    // button
    const ok = t > 13.0;
    this.btn.style.background = ok ? '#16a34a' : wrong ? '#ef4444' : '#15171c';
    this.btn.textContent = ok ? 'Welcome back ✓' : wrong ? 'Nope 🙅' : 'Log in';
    this.btn.style.transform = `scale(${1 - E.bump(t, 8.35, .2) * .05 - E.bump(t, 12.95, .2) * .05})`;
    E.renderBurst(this.hearts, t, 13.1, 320, 180);
    E.renderConfetti(this.conf, t, 13.2);
    E.showToast(this.toast, t, 13.4, 18.8, 'Logged in. The bear is proud 🐻🎉');
  }
};
