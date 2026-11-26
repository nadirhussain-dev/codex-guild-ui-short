// Like button overload
window.SCENE = {
  dur: 17,
  hook: 'DON\'T SPAM THIS LIKE BUTTON ❤️',
  title: 'WHAT HAPPENS IF YOU KEEP CLICKING?',
  outro: 'YOU BROKE IT 💥 FOLLOW!',
  cursor: [[0, 500, 560], [1.3, 110, 506], [17, 110, 506]],
  clicks: [1.6, 4.0, 4.35, 4.7, 5.0, 5.3, 5.6, 5.9, 6.15, 6.4, 6.65, 6.9, 7.1, 7.3, 7.5, 7.7, 7.9, 8.1, 8.3],
  code: `
.like svg path { fill: none; stroke: currentColor; }
.like.on svg path { fill: #ff2d55; stroke: #ff2d55; }
.like.on { animation: pop .25s cubic-bezier(.3,2,.6,1); }
@keyframes pop { 50% { transform: scale(1.35); } }
.like.charging {
  animation: rumble .05s infinite;
  filter: drop-shadow(0 0 24px #ff2d55);
}

let clicks = 0, timer;
like.addEventListener('click', () => {
  clicks++;
  like.classList.add('on');
  like.style.scale = 1 + clicks * .1;
  burst(like, ['❤️', '💖', '💕']);
  clearTimeout(timer);
  timer = setTimeout(() => clicks = 0, 600);
  if (clicks > 15) {
    like.classList.add('charging');
    setTimeout(() => explode(like, 60), 1500);
  }
});`,
  build(st) {
    this.cl = this.clicks;
    this.sfx = this.cl.map((c, i) => [c, i < 1 ? 'pop' : 'blip']).concat([[8.4, 'charge'], [10.0, 'boom'], [10.2, 'fanfare'], [11, 'sparkle']]);
    const card = this.cardEl = E.el(st, 'div', 'left:40px;top:24px;width:560px;height:550px;border-radius:20px;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.07)');
    E.el(card, 'div', 'left:20px;top:18px;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#ff9a8b,#ff6a88)');
    E.el(card, 'div', 'left:76px;top:20px;font-weight:700;font-size:17px', 'doggo.daily');
    E.el(card, 'div', 'left:76px;top:42px;font-size:14px;color:#8a90a0', '2 min ago');
    this.img = E.el(card, 'div', 'left:20px;top:78px;width:520px;height:330px;border-radius:16px;background:linear-gradient(135deg,#ffe29f,#ffa99f);display:flex;align-items:center;justify-content:center;font-size:150px', '🐶');
    E.el(card, 'div', 'left:20px;top:420px;font-size:17px', '<b>doggo.daily</b> he finally learned to sit 🥹');
    this.heart = E.svg(card, 64, 60, '<path id="hp" d="M32 54 C10 38 2 28 2 17 C2 8 9 2 17 2 C24 2 29 6 32 11 C35 6 40 2 47 2 C55 2 62 8 62 17 C62 28 54 38 32 54Z" stroke="#15171c" stroke-width="4" fill="none"/>', 'left:38px;top:462px;transform-origin:50% 50%;z-index:20');
    this.count = E.el(card, 'div', 'left:116px;top:476px;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums', '128 likes');
    this.bursts = this.cl.map((c, i) => E.burst(st, 6, 100 + i, ['❤️', '💖', '💕']));
    this.big = E.burst(st, 60, 9, ['❤️', '💖', '💕', '💘', '💗', '✨']);
    this.flash = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:#fff;opacity:0;z-index:80');
    this.conf = E.confetti(st, 80, 5);
    this.toast = E.toast(st);
  },
  render(t) {
    const n = this.cl.filter(c => t >= c).length;
    const charge = E.seg(t, 8.3, 10.0);
    const exploded = t >= 10.0;
    const s = exploded ? E.kf(t, [[10, 3.2], [10.6, 1, 'elastic']]) : 1 + Math.max(0, n - 1) * .1 + charge * .6 + E.bump(t, this.cl[n - 1] || -1, .2) * .25;
    const sh = n > 4 && !exploded ? (Math.sin(t * 70) * (n * .4 + charge * 10)) : 0;
    this.heart.style.transform = `translate(${sh}px,${-Math.abs(sh) * .3}px) scale(${s}) rotate(${sh * .6}deg)`;
    const p = this.heart.querySelector('path');
    p.setAttribute('fill', n > 0 ? (charge > 0 && !exploded ? `hsl(${350 + Math.sin(t * 30) * 10},100%,${50 + charge * 25}%)` : '#ff2d55') : 'none');
    p.setAttribute('stroke', n > 0 ? '#ff2d55' : '#15171c');
    this.heart.style.filter = charge > 0 && !exploded ? `drop-shadow(0 0 ${charge * 30}px #ff2d55)` : 'none';
    let likes = 128;
    const steps = [1, 1, 2, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000];
    for (let i = 0; i < n; i++) likes += steps[i];
    if (exploded) likes = 999999;
    const fmt = v => v >= 1e6 ? '1M' : v >= 1000 ? (v / 1000).toFixed(v > 1e5 ? 0 : 1) + 'K' : v;
    this.count.textContent = (exploded ? '999K+ 🔥' : fmt(likes)) + ' likes';
    this.count.style.transform = `scale(${1 + E.bump(t, this.cl[n - 1] || -1, .2) * .15})`;
    this.cl.forEach((c, i) => E.renderBurst(this.bursts[i], t, c, 110, 500, 500));
    E.renderBurst(this.big, t, 10.0, 110, 500, 250);
    this.flash.style.opacity = E.bump(t, 9.95, .35) * .9;
    const shk = E.shake(t, 10, .8, 18, 50);
    this.cardEl.style.transform = `translate(${shk}px,${-shk * .5}px)`;
    this.img.style.transform = `scale(${1 + charge * .04 * Math.sin(t * 50)})`;
    this.img.textContent = exploded ? '😵' : charge > .3 ? '😳' : '🐶';
    E.renderConfetti(this.conf, t, 10.1);
    E.showToast(this.toast, t, 10.8, 16.8, 'Like button has left the chat 💥');
  }
};
