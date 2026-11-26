// Runaway submit button
window.SCENE = {
  dur: 18,
  hook: 'TRY TO CLICK THIS BUTTON 😂',
  title: 'SUBMIT BUTTON THAT RUNS AWAY',
  outro: 'FINALLY CAUGHT IT 😤 FOLLOW!',
  cursor: [[0, 520, 560], [1.4, 300, 440], [2.0, 300, 440], [2.6, 480, 360], [3.2, 480, 360], [3.8, 150, 480], [4.4, 150, 480], [5.0, 420, 520], [5.8, 420, 520],
    [6.4, 320, 158], [8.4, 320, 158], [8.8, 320, 258], [10.8, 320, 258], [11.6, 330, 452], [12.4, 330, 452], [18, 340, 470]],
  clicks: [6.5, 8.9, 12.5],
  sfx: [[1.9, 'swish'], [2.5, 'swish'], [3.5, 'swish'], [4.3, 'swish'], [5.1, 'spring'], [6.5, 'click'], ...Array.from({ length: 10 }, (_, i) => [6.8 + i * .15, 'type']),
    [8.9, 'click'], ...Array.from({ length: 12 }, (_, i) => [9.1 + i * .13, 'type']), [12.5, 'click'], [12.6, 'success'], [12.7, 'sparkle']],
  code: `
.submit { transition: translate .25s cubic-bezier(.3,1.6,.5,1); }

const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 110;
document.addEventListener('pointermove', e => {
  if (form.checkValidity()) {                // calm down
    btn.style.translate = '0 0';
    btn.textContent = 'Submit ✓';
    return;
  }
  const r = btn.getBoundingClientRect();
  const c = { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  if (!near(c, e)) return;
  // jump away from the cursor, but stay inside the card
  const dx = c.x - e.x, dy = c.y - e.y;
  const len = Math.hypot(dx, dy) || 1;
  const x = clamp(r.x + dx / len * 180, 20, maxX);
  const y = clamp(r.y + dy / len * 120, 20, maxY);
  btn.style.translate = \`\${x - home.x}px \${y - home.y}px\`;
  btn.textContent = taunts[Math.random() * taunts.length | 0];
});`,
  build(st) {
    E.header(st, 'Join the waitlist', 'Fill both fields. Then try clicking.');
    const inp = (y, ph) => {
      const w = E.el(st, 'div', `left:70px;top:${y}px;width:500px;height:58px;border-radius:14px;background:#fff;border:2px solid #dde1ea`);
      const tx = E.el(w, 'div', 'left:18px;top:16px;font-size:19px;color:#a0a6b4;white-space:nowrap', ph);
      return { w, tx, ph };
    };
    this.n = inp(130, 'Your name'); this.e = inp(230, 'Email');
    this.btn = E.el(st, 'div', 'left:0;top:0;width:200px;height:60px;border-radius:16px;background:#3b6cff;color:#fff;font-weight:800;font-size:19px;display:flex;align-items:center;justify-content:center;z-index:10;white-space:nowrap');
    this.conf = E.confetti(st, 60, 41);
    this.toast = E.toast(st);
  },
  render(t) {
    const pos = E.kf(t, [[0, [220, 410]], [1.8, [220, 410]], [2.05, [420, 330], 'back'], [2.4, [420, 330]], [2.65, [90, 470], 'back'], [3.4, [90, 470]], [3.6, [360, 500], 'back'],
      [4.2, [360, 500]], [4.45, [420, 140], 'back'], [5.0, [420, 140]], [5.2, [230, 420], 'elastic'], [12.0, [230, 420]]]);
    const fleeing = [1.8, 2.4, 3.4, 4.2].some(c => t > c && t < c + .5);
    this.btn.style.transform = `translate(${pos[0]}px,${pos[1]}px) rotate(${fleeing ? Math.sin(t * 40) * 6 : 0}deg) scale(${1 - E.bump(t, 12.45, .2) * .08})`;
    const valid = t > 10.7;
    const taunts = ['Nope 😜', 'Too slow 🐢', 'Missed! 😂', 'Fill the form 🙄', 'Submit'];
    let label = 'Submit';
    if (t > 1.8 && t < 6) label = taunts[Math.min(3, Math.floor((t - 1.8) / .85))];
    if (t > 6 && t < 10.7) label = 'Almost… 👀';
    if (valid) label = 'Submit ✓';
    if (t > 12.5) label = 'You’re in! 🎉';
    this.btn.textContent = label;
    this.btn.style.background = t > 12.5 ? '#16a34a' : valid ? '#3b6cff' : '#8aa4ff';
    const name = 'Ali Khan', mail = 'ali@devmail.com';
    const nt = t > 6.8 ? name.slice(0, Math.floor((t - 6.8) / .15) + 1) : '';
    const et = t > 9.1 ? mail.slice(0, Math.floor((t - 9.1) / .13) + 1) : '';
    [[this.n, nt, 6.5, 8.9], [this.e, et, 8.9, 11.5]].forEach(([f, v, a, b]) => {
      f.tx.textContent = v || f.ph; f.tx.style.color = v ? '#15171c' : '#a0a6b4';
      f.w.style.borderColor = t > a && t < b ? '#3b6cff' : v && valid ? '#16a34a' : '#dde1ea';
    });
    E.renderConfetti(this.conf, t, 12.55);
    E.showToast(this.toast, t, 12.8, 17.8, 'Welcome to the waitlist ✅');
  }
};
