// Gravity button
window.SCENE = {
  dur: 17,
  hook: 'DO NOT PRESS THIS BUTTON ⚠️',
  title: 'THE "TURN ON GRAVITY" BUTTON',
  outro: 'CTRL+Z SAVES LIVES 😅 FOLLOW',
  cursor: [[0, 520, 570], [1.2, 330, 340], [2.0, 370, 330], [2.8, 300, 345], [3.6, 320, 338], [4.0, 320, 338], [8.4, 360, 520], [9.4, 520, 60], [10.0, 520, 60], [17, 520, 70]],
  clicks: [4.1, 10.1],
  code: `
/* Gravity button: every element becomes a falling body */
const bodies = [...document.querySelectorAll('.page > *')]
  .map(el => ({ el, y: 0, vy: 0, r: 0,
    vr: (Math.random() - .5) * 8,
    floor: innerHeight - el.getBoundingClientRect().bottom }));

danger.onclick = () => requestAnimationFrame(step);

function step() {
  for (const b of bodies) {
    b.vy += 0.9;                       // gravity
    b.y += b.vy; b.r += b.vr;
    if (b.y > b.floor) {               // bounce
      b.y = b.floor; b.vy *= -0.35; b.vr *= .6;
    }
    b.el.style.transform =
      \`translateY(\${b.y}px) rotate(\${b.r}deg)\`;
  }
  if (!undone) requestAnimationFrame(step);
}
undo.onclick = () => {
  undone = true;
  bodies.forEach(b => b.el.animate(
    [{ transform: b.el.style.transform }, { transform: 'none' }],
    { duration: 900, easing: 'ease-in-out', fill: 'forwards' }));
};`,
  build(st) {
    this.sfx = [[4.1, 'click'], [4.3, 'wobble'], [4.6, 'whoosh'], [5.4, 'thud'], [5.6, 'thud'], [5.8, 'thud'], [6.0, 'thud'], [6.3, 'thud'], [10.1, 'click'], [10.2, 'rise'], [11.3, 'success'], [11.5, 'sparkle']];
    const items = [
      ['left:28px;top:24px;font-weight:800;font-size:28px', 'My Portfolio ✨'],
      ['left:28px;top:70px;font-size:16px;color:#6b7180', 'Designer • Developer • Coffee'],
      ['left:400px;top:30px;padding:8px 14px;border-radius:10px;background:#e6e8ee;font-weight:600;font-size:15px', 'About'],
      ['left:490px;top:30px;padding:8px 14px;border-radius:10px;background:#e6e8ee;font-weight:600;font-size:15px', 'Work'],
      ['left:28px;top:130px;width:180px;height:130px;border-radius:16px;background:linear-gradient(135deg,#ffd1dc,#ffb3c6);font-size:60px;display:flex;align-items:center;justify-content:center', '🎨'],
      ['left:228px;top:130px;width:180px;height:130px;border-radius:16px;background:linear-gradient(135deg,#c7f9cc,#80ed99);font-size:60px;display:flex;align-items:center;justify-content:center', '💻'],
      ['left:428px;top:130px;width:180px;height:130px;border-radius:16px;background:linear-gradient(135deg,#bde0fe,#a2d2ff);font-size:60px;display:flex;align-items:center;justify-content:center', '📷'],
      ['left:200px;top:300px;width:240px;height:70px;border-radius:18px;background:#ef4444;color:#fff;font-weight:800;font-size:19px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 0 #991b1b', '⚠️ DO NOT PRESS'],
      ['left:28px;top:410px;width:584px;font-size:15px;color:#6b7180;line-height:1.5', 'I build delightful interfaces with way too many animations.'],
      ['left:28px;top:470px;padding:12px 20px;border-radius:12px;background:#15171c;color:#fff;font-weight:700', 'Hire me 👋'],
      ['left:180px;top:470px;padding:12px 20px;border-radius:12px;border:2px solid #15171c;font-weight:700', 'Resume 📄'],
    ];
    this.els = items.map(([s, h]) => E.el(st, 'div', s + ';z-index:5', h));
    const r = E.rng(29);
    this.phys = this.els.map((e, i) => {
      const y0 = e.offsetTop, h = e.offsetHeight;
      return { e, delay: r() * .3, rot: (r() - .5) * 70, dx: (r() - .5) * 120, floor: 590 - h - (i % 3) * 18 - y0, x0: e.offsetLeft };
    });
    this.undo = E.el(st, 'div', 'left:470px;top:30px;padding:10px 18px;border-radius:12px;background:#3b6cff;color:#fff;font-weight:800;font-size:16px;z-index:20;opacity:0', '↩ Undo');
    this.warn = E.el(st, 'div', 'left:0;top:250px;width:640px;text-align:center;font-weight:800;font-size:18px;color:#ef4444;z-index:6;opacity:0', 'I said DON\'T 😭');
  },
  render(t) {
    const fallT = 4.3;
    this.phys.forEach((p, i) => {
      let y = 0, rot = 0, x = 0;
      const dt = t - fallT - p.delay;
      if (dt > 0) {
        y = Math.min(p.floor, 1400 * dt * dt);
        const landT = Math.sqrt(p.floor / 1400);
        if (dt > landT) { const b = dt - landT; y = p.floor - Math.abs(Math.sin(b * 9)) * 40 * Math.exp(-b * 4); }
        rot = p.rot * Math.min(1, dt / landT); x = p.dx * Math.min(1, dt / (landT + .2));
      }
      // undo rewinds
      const back = E.ease.inOut(E.seg(t, 10.2, 11.2 + p.delay));
      y *= (1 - back); rot *= (1 - back); x *= (1 - back);
      const wob = t > 3.6 && t < fallT ? Math.sin(t * 40 + i) * 2 : 0;
      p.e.style.transform = `translate(${x}px,${y}px) rotate(${rot + wob}deg)`;
    });
    // button dodges/teases before press
    const btn = this.els[7];
    btn.style.boxShadow = t > 4.05 && t < 4.3 ? '0 1px 0 #991b1b' : '0 6px 0 #991b1b';
    btn.style.marginTop = t > 4.05 && t < 4.3 ? '5px' : '0';
    this.warn.style.opacity = t > 4.3 && t < 9 ? E.seg(t, 4.6, 4.9) : 0;
    this.warn.style.transform = `scale(${E.ease.back(E.seg(t, 4.6, 4.9))})`;
    this.undo.style.opacity = t > 7.0 && t < 10.4 ? E.seg(t, 7.0, 7.3) : 0;
    this.undo.style.transform = `scale(${E.ease.back(E.seg(t, 7.0, 7.4)) * (1 - E.bump(t, 10.05, .2) * .1)})`;
  }
};
