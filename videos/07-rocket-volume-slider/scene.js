// Rocket volume slider
window.SCENE = {
  dur: 17,
  hook: 'TURN THE VOLUME TO 100… 🚀',
  title: 'A VOLUME SLIDER THAT LAUNCHES',
  outro: 'HOUSTON, WE HAVE BASS 🔊 FOLLOW',
  cursor: [[0, 520, 560], [1.0, 320, 505], [1.3, 320, 505], [3.0, 320, 380], [3.6, 320, 330], [4.6, 320, 330], [5.2, 320, 420], [6.0, 320, 420], [8.6, 320, 150, 'in'], [9.4, 470, 300], [17, 470, 300]],
  drags: [[1.3, 8.6]],
  sfx: [[1.3, 'click'], [2.5, 'charge'], [6.0, 'charge'], [7.2, 'charge'], [8.65, 'boom'], [8.8, 'rise'], [12.2, 'whoosh'], [13.4, 'thud'], [13.6, 'fanfare']],
  code: `
input[type=range].rocket {
  writing-mode: vertical-lr; direction: rtl;
  appearance: none; height: 360px;
}
.rocket::-webkit-slider-thumb {
  appearance: none; width: 56px; height: 56px;
  background: url(rocket.svg) center / contain;
}
.flame { height: calc(var(--v) * 1.2px);
  filter: hue-rotate(calc(var(--v) * -0.4deg)); }

slider.addEventListener('input', e => {
  const v = +e.target.value;
  wrap.style.setProperty('--v', v);
  audio.volume = v / 100;
  if (v === 100) launch();
});
function launch() {
  wrap.classList.add('liftoff');      // fly away
  setTimeout(() => wrap.classList
    .replace('liftoff', 'parachute'), 3000);
}`,
  build(st) {
    this.st = st;
    E.header(st, 'Volume', 'Drag the rocket up.', '🔈 0%');
    this.pill = st.lastChild;
    this.space = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:linear-gradient(#0b1026,#1d2a5a);opacity:0;z-index:0');
    const r = E.rng(4);
    this.stars = Array.from({ length: 40 }, () => E.el(st, 'div', `left:${r() * 640}px;top:${r() * 600}px;width:3px;height:3px;border-radius:50%;background:#fff;opacity:0;z-index:1`));
    this.track = E.el(st, 'div', 'left:312px;top:140px;width:16px;height:380px;border-radius:8px;background:#dde1ea;z-index:2');
    this.fill = E.el(st, 'div', 'left:312px;top:140px;width:16px;height:0;border-radius:8px;background:linear-gradient(#ff6a00,#ffd000);z-index:3');
    for (let i = 0; i <= 10; i++) E.el(st, 'div', `left:340px;top:${520 - i * 38 - 1}px;width:${i % 5 ? 10 : 18}px;height:2px;background:#b8bfcc;z-index:2`);
    this.flame = E.el(st, 'div', 'left:0;top:0;width:30px;height:20px;border-radius:50% 50% 50% 50%/30% 30% 70% 70%;background:linear-gradient(#fff3b0,#ffb000 40%,#ff3d00);transform-origin:50% 0;z-index:4');
    this.rocket = E.el(st, 'div', 'left:0;top:0;font-size:58px;z-index:5;transform-origin:50% 50%', '🚀');
    this.big = E.el(st, 'div', 'left:420px;top:250px;font-size:64px;font-weight:900;font-variant-numeric:tabular-nums;z-index:5', '0');
    this.smoke = Array.from({ length: 14 }, (_, i) => E.el(st, 'div', 'left:0;top:0;width:70px;height:70px;border-radius:50%;background:#e6e8ee;opacity:0;z-index:3'));
    this.chute = E.el(st, 'div', 'left:0;top:0;font-size:60px;z-index:6;opacity:0', '🪂');
    this.toast = E.toast(st);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    let v = 0;
    if (t >= 1.3 && t <= 8.6) v = E.clamp((520 - cy) / 370, 0, 1) * 100;
    if (t > 8.6) v = 100;
    const launched = t > 8.6;
    const ty = 520 - v * 3.7;
    let rx = 291, ry = ty - 34, rr = -45, rs = 1;
    if (launched) {
      const p = E.seg(t, 8.6, 10.0);
      ry = ty - 34 - E.ease.in(p) * 700; rx += Math.sin(p * 20) * 4 * p;
      if (t > 12.0) { // parachute back
        const q = E.ease.out(E.seg(t, 12.0, 13.4));
        ry = E.lerp(-120, ty - 34, q); rx = 291 + Math.sin(t * 3) * 10 * (1 - q); rr = -45 + Math.sin(t * 4) * 6 * (1 - q);
      }
    }
    const shake = v > 70 && !launched ? Math.sin(t * 80) * (v - 70) * .12 : 0;
    this.rocket.style.transform = `translate(${rx + shake}px,${ry}px) rotate(${rr}deg) scale(${rs})`;
    this.chute.style.opacity = t > 12 && t < 13.6 ? 1 - E.seg(t, 13.3, 13.6) : 0;
    this.chute.style.transform = `translate(${rx}px,${ry - 62}px) rotate(${Math.sin(t * 4) * 8}deg)`;
    const fl = (launched && t < 10.5) ? 90 : t > 12 ? 0 : v * .6 + (v > 0 ? 8 : 0);
    this.flame.style.height = (fl + Math.sin(t * 50) * fl * .15) + 'px';
    this.flame.style.transform = `translate(${rx + 14}px,${ry + 56}px)`;
    this.flame.style.opacity = fl > 0 ? 1 : 0;
    this.fill.style.top = ty + 'px'; this.fill.style.height = (520 - ty) + 'px';
    this.big.textContent = launched ? (t > 13.4 ? '100' : '∞') : Math.round(v);
    this.big.style.color = v > 80 ? '#ff3d00' : '#15171c';
    this.big.style.transform = `scale(${1 + (v > 90 && !launched ? Math.sin(t * 40) * .05 : 0)})`;
    this.pill.textContent = (v > 66 ? '🔊 ' : v > 0 ? '🔉 ' : '🔈 ') + Math.round(v) + '%';
    const sp = E.seg(t, 9.2, 9.6) * (1 - E.seg(t, 11.6, 12.4));
    this.space.style.opacity = sp;
    this.stars.forEach((s, i) => { s.style.opacity = sp * (.5 + .5 * Math.sin(t * 3 + i)); s.style.transform = `translateY(${(launched && t < 12 ? (t - 8.6) * 300 : 0) % 600}px)`; });
    this.big.style.color = sp > .5 ? '#fff' : this.big.style.color;
    // launch smoke
    this.smoke.forEach((s, i) => {
      const dt = t - 8.6 - i * .03;
      if (dt < 0 || dt > 3) { s.style.opacity = 0; return; }
      const dir = i % 2 ? 1 : -1, sp2 = 60 + i * 12;
      s.style.opacity = (1 - dt / 3) * .9;
      s.style.transform = `translate(${285 + dir * sp2 * Math.sqrt(dt)}px,${470 - i * 4}px) scale(${.4 + dt * .8})`;
    });
    const shk = E.shake(t, 8.6, .9, 14, 60);
    this.track.style.transform = this.fill.style.transform = `translateX(${shk}px)`;
    E.showToast(this.toast, t, 13.5, 16.8, '🔊 Volume: MAXIMUM (safely landed)');
  }
};
