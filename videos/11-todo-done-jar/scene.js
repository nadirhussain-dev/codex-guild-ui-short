// To-do jar
window.SCENE = {
  dur: 17,
  hook: 'THE MOST SATISFYING TO-DO LIST ✅',
  title: 'FINISHED TASKS FALL IN A JAR 🫙',
  outro: 'JAR FULL = DAY DONE 🎉 FOLLOW',
  cursor: [[0, 520, 560], [1.2, 56, 156], [3.2, 56, 156], [3.6, 56, 156], [5.6, 56, 156], [6.0, 56, 156], [8.0, 56, 156], [8.4, 56, 156], [10.4, 56, 156], [12.8, 300, 560], [17, 300, 560]],
  clicks: [1.5, 3.9, 6.3, 8.7, 11.0],
  code: `
.task.done .label {
  background: linear-gradient(currentColor 0 0)
    left 55% / var(--strike, 0%) 3px no-repeat;
  transition: --strike .3s ease;
}
.task.done { animation: shrink .2s .35s forwards; }
@keyframes shrink { to { scale: 0; height: 0; } }
.ball { offset-path: var(--arc); offset-rotate: 0deg;
  animation: toJar .5s ease-in forwards; }
@keyframes toJar { to { offset-distance: 100%; } }

checkbox.addEventListener('change', e => {
  const task = e.target.closest('.task');
  task.classList.add('done');
  const ball = makeBall(task.dataset.emoji);
  const a = task.getBoundingClientRect();
  const b = jar.getBoundingClientRect();
  ball.style.setProperty('--arc', \`path("M\${a.x},\${a.y}
    Q\${(a.x+b.x)/2},\${a.y-160} \${b.x},\${b.y}")\`);
  if (jar.children.length === 5) jar.classList.add('full');
});`,
  build(st) {
    this.sfx = this.clicks.flatMap((c, i) => [[c, 'click'], [c + .15, 'pop'], [c + .9, 'coin']]).concat([[11.9, 'pop'], [12.0, 'fanfare'], [12.2, 'sparkle']]);
    E.header(st, 'Today', 'Check things off. Watch the jar fill.');
    this.tasks = ['Reply to emails 📧', 'Fix that one bug 🐛', 'Gym 💪', 'Drink water 💧', 'Sleep 8 hours 😴'];
    this.cols = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#c77dff'];
    this.rows = this.tasks.map((tx, i) => {
      const r = E.el(st, 'div', `left:28px;top:${130}px;width:360px;height:64px;border-radius:14px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.05)`);
      const cb = E.el(r, 'div', 'left:14px;top:17px;width:30px;height:30px;border-radius:9px;border:3px solid #c9ced8;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:18px');
      const lb = E.el(r, 'div', 'left:58px;top:20px;font-size:18px;font-weight:600;white-space:nowrap', tx);
      const strike = E.el(r, 'div', 'left:56px;top:32px;height:3px;width:0;background:#15171c;border-radius:2px');
      return { r, cb, lb, strike };
    });
    this.jar = E.el(st, 'div', 'left:430px;top:200px;width:170px;height:260px;border-radius:30px 30px 40px 40px;border:6px solid #b9d7ea;background:rgba(220,240,255,.5);overflow:hidden;z-index:4');
    this.lid = E.el(st, 'div', 'left:440px;top:182px;width:150px;height:30px;border-radius:8px;background:#c08b54;z-index:5');
    E.el(st, 'div', 'left:430px;top:470px;width:170px;text-align:center;font-weight:700;color:#6b7180', 'DONE JAR');
    this.balls = this.cols.map((c, i) => E.el(st, 'div', `left:0;top:0;width:58px;height:58px;border-radius:50%;background:${c};opacity:0;z-index:3;display:flex;align-items:center;justify-content:center;font-size:26px`, this.tasks[i].split(' ').pop()));
    this.pct = E.el(st, 'div', 'left:28px;top:540px;font-size:18px;font-weight:700');
    this.conf = E.confetti(st, 70, 17);
  },
  render(t) {
    const C = this.clicks;
    // stack: unchecked rows reflow upward
    const done = C.map(c => t > c + .9);
    let slot = 0;
    const jarSlots = [[455, 380], [515, 382], [485, 330], [452, 280], [512, 276]];
    this.rows.forEach((r, i) => {
      const c = C[i];
      const checked = t > c;
      const cp = E.ease.back(E.seg(t, c, c + .25));
      r.cb.style.background = checked ? '#16a34a' : '#fff';
      r.cb.style.borderColor = checked ? '#16a34a' : '#c9ced8';
      r.cb.textContent = checked ? '✓' : '';
      r.cb.style.transform = `scale(${1 + E.bump(t, c, .25) * .3})`;
      r.strike.style.width = (E.seg(t, c + .05, c + .35) * (r.lb.offsetWidth + 6)) + 'px';
      const fly = E.seg(t, c + .4, c + .9);
      const prev = C.slice(0, i).filter(cc => t > cc + .9).length;
      const ry = 130 + (i - prev) * 78;
      const shrink = E.seg(t, c + .35, c + .55);
      r.r.style.transform = `translateY(${ry - 130}px) scale(${1 - shrink})`;
      r.r.style.opacity = 1 - shrink;
      // ball
      const b = this.balls[i];
      if (t < c + .4) { b.style.opacity = 0; return; }
      const [jx, jy] = jarSlots[i];
      const sx = 190, sy = ry + 4;
      const x = E.lerp(sx, jx, fly), y = E.lerp(sy, jy, E.ease.in(fly)) - Math.sin(fly * Math.PI) * 160;
      const bounce = fly >= 1 ? -Math.abs(Math.sin((t - c - .9) * 12)) * 16 * Math.max(0, 1 - (t - c - .9) * 2.5) : 0;
      b.style.opacity = 1;
      b.style.transform = `translate(${x}px,${y + bounce}px) rotate(${fly * 360}deg) scale(${.5 + .5 * Math.min(1, fly * 2)})`;
      b.style.zIndex = fly >= 1 ? 3 : 6;
    });
    const n = done.filter(Boolean).length;
    this.pct.textContent = `Productivity: ${n * 20}% ${n === 5 ? '🏆' : ''}`;
    const pop = E.seg(t, 11.9, 12.4);
    this.lid.style.transform = `translate(${pop * 40}px,${-E.ease.out(pop) * 120 + E.ease.in(E.seg(t, 12.4, 13)) * 400}px) rotate(${pop * 120}deg)`;
    this.jar.style.transform = `scale(${1 + E.bump(t, 11.9, .3) * .08}) rotate(${E.shake(t, 11.6, .4, 3)}deg)`;
    E.renderConfetti(this.conf, t, 12.0);
  }
};
