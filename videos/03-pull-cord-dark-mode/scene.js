// Pull-cord dark mode
window.SCENE = {
  dur: 17,
  hook: 'DARK MODE… BUT YOU PULL IT 💡',
  title: 'PULL THE CORD TO SWITCH THEME',
  outro: 'DISCO MODE UNLOCKED 🪩 FOLLOW!',
  cursor: [[0, 400, 560], [1.2, 560, 268], [1.5, 560, 268], [1.9, 560, 360, 'out'], [2.6, 600, 300],
    [3.9, 560, 268], [4.2, 560, 268], [4.6, 560, 360, 'out'], [5.3, 600, 300],
    [6.6, 560, 268], [6.9, 560, 268], [7.3, 560, 360, 'out'], [8.0, 600, 300],
    [9.4, 560, 268], [9.8, 560, 268], [11.6, 560, 520, 'in'], [12.4, 610, 560], [17, 610, 560]],
  drags: [[1.5, 1.9], [4.2, 4.6], [6.9, 7.3], [9.8, 11.6]],
  sfx: [[1.92, 'snap'], [4.62, 'snap'], [7.32, 'snap'], [10.2, 'charge'], [11.62, 'snap'], [11.7, 'boom'], [12.0, 'fanfare'], [13.0, 'sparkle']],
  code: `
.cord {
  height: var(--len, 160px);
  transition: height .6s cubic-bezier(.3,2.2,.5,1);
}
.cord:active { --len: 240px; transition: none; }
body { transition: background .4s, color .4s; }
body.dark { background: #111318; color: #e8eaf0; }

let pulls = 0, start = 0;
cord.addEventListener('pointerdown', e => start = e.y);
cord.addEventListener('pointerup', e => {
  const force = e.y - start;
  if (force > 300) return disco();      // pull HARD
  document.body.classList.toggle('dark');
});
function disco() {
  document.body.classList.add('disco');
  ball.animate([{ top: '-120px' }, { top: '40px' }],
    { duration: 800, easing: 'ease-out' });
}`,
  build(st) {
    this.st = st;
    this.h = E.el(st, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px', 'Settings');
    this.sub = E.el(st, 'div', 'left:28px;top:58px;font-size:15px;color:#6b7180', 'Pull the cord. Gently.');
    this.rows = ['Notifications', 'Auto-update', 'Sound effects', 'Location'].map((l, i) => {
      const r = E.el(st, 'div', `left:28px;top:${110 + i * 74}px;width:440px;height:60px;border-radius:14px;background:#fff`);
      const lb = E.el(r, 'div', 'left:18px;top:19px;font-size:17px;font-weight:600', l);
      const tg = E.el(r, 'div', `right:14px;top:16px;width:52px;height:28px;border-radius:14px;background:${i % 2 ? '#cfd4de' : '#3b6cff'}`,
        `<div class="abs" style="top:3px;${i % 2 ? 'left:3px' : 'right:3px'};width:22px;height:22px;border-radius:50%;background:#fff"></div>`);
      return { r, lb, tg };
    });
    this.cord = E.el(st, 'div', 'left:559px;top:0;width:3px;height:250px;background:#8a8f9c;transform-origin:50% 0;z-index:20');
    this.knob = E.el(st, 'div', 'left:546px;top:0;width:28px;height:40px;border-radius:12px 12px 14px 14px;background:linear-gradient(#f5d46b,#d9a72c);box-shadow:0 3px 8px rgba(0,0,0,.25);z-index:21');
    // disco
    this.discoBg = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;opacity:0;z-index:1;mix-blend-mode:screen');
    this.rays = [0, 1, 2, 3, 4, 5].map(i => E.el(st, 'div', `left:320px;top:110px;width:900px;height:70px;transform-origin:0 50%;opacity:0;z-index:2;background:linear-gradient(90deg,${['#ff4d6d', '#ffd60a', '#4cc9f0', '#80ed99', '#c77dff', '#ff9f1c'][i]}aa,transparent)`));
    this.string = E.el(st, 'div', 'left:319px;top:0;width:2px;height:0;background:#ccc;z-index:30');
    let facets = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) facets += `<div class="abs" style="left:${x * 14}px;top:${y * 14}px;width:13px;height:13px;background:hsl(${(x * 40 + y * 25) % 360},20%,${60 + ((x + y) % 3) * 12}%)"></div>`;
    this.ball = E.el(st, 'div', 'left:264px;top:0;width:112px;height:112px;border-radius:50%;overflow:hidden;z-index:31;box-shadow:0 0 40px #fff8', facets);
    this.conf = E.confetti(st, 70, 11);
    this.toast = E.toast(st);
    st.querySelectorAll('.abs').forEach(e => { if (!e.style.zIndex) e.style.zIndex = 5; });
  },
  render(t) {
    // cord length
    const [cx, cy] = E.cur(t);
    const D = this.drags;
    let len = 250;
    const inDrag = D.find(d => t >= d[0] && t <= d[1]);
    if (inDrag) len = Math.max(250, cy - 18);
    else {
      const last = D.filter(d => t > d[1]).pop();
      if (last) { const dt = t - last[1]; const pulled = last === D[3] ? 500 : 340; len = 250 + (pulled - 250) * Math.exp(-dt * 6) * Math.cos(dt * 22); }
    }
    const sway = inDrag ? 0 : Math.sin(t * 2) * 1.5;
    this.cord.style.height = (len - 20) + 'px';
    this.cord.style.transform = `rotate(${sway}deg)`;
    this.knob.style.transform = `translate(${-Math.sin(sway * Math.PI / 180) * len}px,${len - 22}px)`;
    // theme
    const toggles = [1.9, 4.6, 7.3].filter(x => t > x).length;
    let dark = 0;
    for (const [i, x] of [1.9, 4.6, 7.3].entries()) { const p = E.seg(t, x, x + .35); dark = i % 2 === 0 ? (t > x ? p : dark) : (t > x ? 1 - p : dark); }
    const disco = E.seg(t, 11.6, 12.2);
    if (t > 11.6) dark = 1;
    const mix = (a, b) => `color-mix(in srgb, ${b} ${dark * 100}%, ${a})`;
    this.st.style.background = mix('#f3f4f7', '#101217');
    this.st.style.color = mix('#16181d', '#e9ebf1');
    this.rows.forEach(r => { r.r.style.background = mix('#ffffff', '#1c1f27'); });
    this.sub.textContent = t > 9.8 ? (t > 11.6 ? 'You pulled too hard 😳' : 'Pull HARDER… 😈') : toggles % 2 ? 'Lights off 🌙' : 'Pull the cord. Gently.';
    // tension wobble during long pull
    const tens = inDrag === D[3] ? E.seg(t, 10.2, 11.6) : 0;
    this.rows.forEach((r, i) => r.r.style.transform = `translateX(${Math.sin(t * 40 + i) * tens * 4}px)`);
    // disco
    const hue = (t * 160) % 360;
    this.discoBg.style.opacity = disco * .55;
    this.discoBg.style.background = `radial-gradient(circle at 50% 20%, hsl(${hue},90%,55%), hsl(${(hue + 120) % 360},90%,35%) 60%, hsl(${(hue + 240) % 360},90%,25%))`;
    this.rays.forEach((r, i) => { r.style.opacity = disco * .8; r.style.transform = `rotate(${i * 60 + t * 90}deg)`; });
    const by = E.kf(t, [[11.6, -140], [12.4, 60, 'bounce']]);
    this.ball.style.transform = `translateY(${by}px) rotate(${t * 120}deg)`;
    this.string.style.height = Math.max(0, by + 10) + 'px';
    this.rows.forEach((r, i) => { if (t > 12) r.r.style.transform = `translateY(${Math.sin(t * 9 + i) * 6}px) rotate(${Math.sin(t * 9 + i) * 2}deg)`; });
    E.renderConfetti(this.conf, t, 12.0);
    E.showToast(this.toast, t, 12.6, 16.9, '🪩 DISCO MODE UNLOCKED');
  }
};
