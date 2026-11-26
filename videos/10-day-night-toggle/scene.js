// Day/night landscape toggle
window.SCENE = {
  dur: 15,
  hook: 'THE PRETTIEST TOGGLE EVER? 🌙',
  title: 'DAY / NIGHT TOGGLE WITH A SKY',
  outro: 'MAKE A WISH 🌠 FOLLOW!',
  cursor: [[0, 520, 560], [1.4, 320, 300], [15, 330, 310]],
  clicks: [1.8, 5.2, 8.2],
  sfx: [[1.8, 'click'], [1.9, 'whoosh'], [2.5, 'sparkle'], [5.2, 'click'], [5.3, 'whoosh'], [8.2, 'click'], [8.3, 'whoosh'], [9.0, 'sparkle'], [10.2, 'rise'], [11.0, 'bell']],
  code: `
.toggle { --night: 0; width: 320px; height: 140px;
  border-radius: 70px; overflow: hidden;
  background: linear-gradient(
    color-mix(in srgb, #0b1640 calc(var(--night)*100%), #7cc7ff),
    color-mix(in srgb, #3a2c6e calc(var(--night)*100%), #c9ecff));
  transition: --night .8s ease;
}
@property --night { syntax: '<number>';
  inherits: true; initial-value: 0; }
.sun  { translate: calc(var(--night) * 180px)
               calc(var(--night) * 140px); }
.moon { translate: 0 calc((1 - var(--night)) * 160px); }
.stars { opacity: var(--night); }
.toggle.night { --night: 1; }

toggle.onclick = () => {
  toggle.classList.toggle('night');
  document.body.classList.toggle('dark');
};`,
  build(st) {
    this.st = st;
    this.h = E.el(st, 'div', 'left:0;top:40px;width:640px;text-align:center;font-weight:800;font-size:28px', 'Good morning ☀️');
    this.tg = E.el(st, 'div', 'left:150px;top:220px;width:340px;height:150px;border-radius:75px;overflow:hidden;box-shadow:inset 0 6px 16px rgba(0,0,0,.25),0 10px 30px rgba(0,0,0,.15)');
    const r = E.rng(9);
    this.stars = Array.from({ length: 26 }, () => E.el(this.tg, 'div', `left:${r() * 340}px;top:${r() * 90}px;width:${2 + r() * 3}px;height:${2 + r() * 3}px;border-radius:50%;background:#fff`));
    this.sun = E.el(this.tg, 'div', 'left:30px;top:22px;width:104px;height:104px;border-radius:50%;background:radial-gradient(#fff6b0,#ffc83d 60%,#ff9f1c);box-shadow:0 0 40px #ffd24a');
    this.moon = E.el(this.tg, 'div', 'left:206px;top:22px;width:104px;height:104px;border-radius:50%;background:#f1f1f5;box-shadow:0 0 30px #ffffff88',
      '<div class="abs" style="left:24px;top:22px;width:20px;height:20px;border-radius:50%;background:#d4d5de"></div><div class="abs" style="left:58px;top:54px;width:28px;height:28px;border-radius:50%;background:#d4d5de"></div><div class="abs" style="left:30px;top:66px;width:12px;height:12px;border-radius:50%;background:#d4d5de"></div>');
    this.clouds = [0, 1].map(i => E.el(this.tg, 'div', `left:${150 + i * 90}px;top:${30 + i * 30}px;font-size:${44 - i * 8}px`, '☁️'));
    this.hills = E.svg(this.tg, 340, 150, '<path id="h1" d="M0 120 Q80 70 170 110 T340 100 V150 H0Z"/><path id="h2" d="M0 135 Q120 100 220 130 T340 125 V150 H0Z"/>', 'left:0;top:0');
    this.shoot = E.el(st, 'div', 'left:0;top:0;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,transparent,#fff);opacity:0;z-index:5');
    this.sub = E.el(st, 'div', 'left:0;top:420px;width:640px;text-align:center;font-size:18px;color:#6b7180');
    this.fire = E.el(st, 'div', 'left:0;top:470px;width:640px;text-align:center;font-size:34px;opacity:0', '🦉 🌙 ✨ 🌌');
  },
  render(t) {
    const C = [1.8, 5.2, 8.2];
    let n = 0;
    C.forEach((c, i) => { const p = E.ease.inOut(E.seg(t, c, c + .9)); if (t > c) n = i % 2 === 0 ? p : 1 - p; });
    this.sun.style.transform = `translate(${n * 170}px,${n * 150}px)`;
    this.moon.style.transform = `translate(0,${(1 - n) * 170}px) rotate(${n * 30}deg)`;
    this.tg.style.background = `linear-gradient(color-mix(in srgb,#0b1640 ${n * 100}%,#7cc7ff),color-mix(in srgb,#3a2c6e ${n * 100}%,#d9f2ff))`;
    this.tg.style.transform = `scale(${1 - C.reduce((a, c) => a + E.bump(t, c - .05, .2), 0) * .05})`;
    this.stars.forEach((s, i) => s.style.opacity = n * (.4 + .6 * Math.abs(Math.sin(t * 2 + i))));
    this.clouds.forEach((c, i) => { c.style.opacity = 1 - n; c.style.transform = `translateX(${Math.sin(t * .8 + i) * 14 + n * 120}px)`; });
    this.hills.querySelector('#h1').setAttribute('fill', `color-mix(in srgb,#1d2350 ${n * 100}%,#6cc070)`);
    this.hills.querySelector('#h2').setAttribute('fill', `color-mix(in srgb,#141838 ${n * 100}%,#4aa35a)`);
    this.st.style.background = `color-mix(in srgb,#0f1324 ${n * 100}%,#f3f4f7)`;
    this.h.style.color = this.sub.style.color = n > .5 ? '#e9ebf1' : '#15171c';
    this.h.textContent = n > .5 ? 'Good night 🌙' : 'Good morning ☀️';
    this.sub.textContent = n > .5 ? 'Dark mode: ON' : 'Dark mode: OFF';
    // shooting star finale
    const sp = E.seg(t, 10.0, 10.9);
    this.shoot.style.opacity = sp > 0 && sp < 1 ? 1 : 0;
    this.shoot.style.transform = `translate(${80 + sp * 420}px,${90 + sp * 150}px) rotate(20deg)`;
    this.fire.style.opacity = E.seg(t, 11.0, 11.5);
    this.fire.style.transform = `scale(${E.ease.back(E.seg(t, 11, 11.5))})`;
  }
};
