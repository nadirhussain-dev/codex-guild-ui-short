// Liquid battery charging
window.SCENE = {
  dur: 16,
  hook: 'THE MOST SATISFYING CHARGING UI ⚡',
  title: 'LIQUID BATTERY ANIMATION',
  outro: 'IPHONE AFTER 1 YEAR 💀 FOLLOW',
  cursor: [[0, 520, 570], [1.0, 120, 520], [1.3, 120, 520], [2.2, 320, 470], [2.6, 330, 490], [10.0, 330, 490], [10.4, 320, 470], [10.6, 320, 470], [11.4, 130, 530], [16, 130, 530]],
  drags: [[1.3, 2.2], [10.6, 11.4]],
  sfx: [[1.3, 'click'], [2.2, 'snap'], [2.3, 'zap'], [2.5, 'charge'], [5.0, 'bubble'], [7.0, 'bubble'], [8.9, 'ding'], [9.0, 'success'], [11.4, 'snap'], [11.5, 'wobble'], [12.4, 'error']],
  code: `
.battery { --level: 0; position: relative; overflow: hidden; }
.liquid {
  position: absolute; inset: auto 0 0;
  height: calc(var(--level) * 1%);
  background: hsl(calc(var(--level) * 1.2) 80% 50%);
  transition: height .4s ease, background .4s;
}
.liquid::before {
  content: ""; position: absolute; top: -18px; left: -50%;
  width: 200%; aspect-ratio: 1;
  border-radius: 42%;
  background: inherit;
  animation: slosh 3s linear infinite;
}
@keyframes slosh { to { rotate: 360deg; } }

const battery = await navigator.getBattery();
const update = () => {
  el.style.setProperty('--level', battery.level * 100);
  el.classList.toggle('charging', battery.charging);
};
battery.onlevelchange = battery.onchargingchange = update;`,
  build(st) {
    E.header(st, 'Battery', 'Plug in your charger');
    this.bat = E.el(st, 'div', 'left:220px;top:100px;width:200px;height:320px;border-radius:34px;border:8px solid #2b2f38;background:#fff;overflow:hidden;z-index:2');
    E.el(st, 'div', 'left:285px;top:84px;width:70px;height:22px;border-radius:8px 8px 0 0;background:#2b2f38');
    this.liq = E.el(this.bat, 'div', 'left:0;bottom:0;width:184px;height:0');
    this.w1 = E.el(this.bat, 'div', 'left:-158px;top:0;width:500px;height:500px;border-radius:42%;opacity:.6');
    this.w2 = E.el(this.bat, 'div', 'left:-158px;top:0;width:500px;height:500px;border-radius:40%');
    this.bubbles = Array.from({ length: 10 }, () => E.el(this.bat, 'div', 'left:0;top:0;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.6);opacity:0'));
    this.bolt = E.el(this.bat, 'div', 'left:52px;top:100px;width:80px;font-size:80px;text-align:center;z-index:3;opacity:0', '⚡');
    this.pct = E.el(st, 'div', 'left:440px;top:230px;width:200px;text-align:left;font-size:36px;font-weight:900;font-variant-numeric:tabular-nums');
    this.cable = E.svg(st, 640, 600, '<path id="c" stroke="#2b2f38" stroke-width="10" fill="none" stroke-linecap="round"/>', 'left:0;top:0;z-index:1');
    this.plug = E.el(st, 'div', 'left:0;top:0;width:36px;height:54px;border-radius:8px;background:#2b2f38;z-index:3', '<div class="abs" style="left:10px;top:-14px;width:16px;height:16px;border-radius:3px;background:#c0c6d0"></div>');
    this.toast = E.toast(st);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    let px = 100, py = 500;
    const D = this.drags;
    if (t >= D[0][0] && t <= D[0][1]) { px = cx - 18; py = cy - 10; }
    else if (t > D[0][1] && t < D[1][0]) { px = 302; py = 434; }
    else if (t >= D[1][0] && t <= D[1][1]) { px = cx - 18; py = cy - 10; }
    else if (t > D[1][1]) { px = 112; py = 520; }
    const plugged = t > 2.2 && t < 10.6;
    this.plug.style.transform = `translate(${px}px,${py}px) rotate(${plugged ? 180 : 0}deg)`;
    this.cable.querySelector('#c').setAttribute('d', `M-20 590 C 100 590, ${px - 40} ${py + 140}, ${px + 18} ${py + (plugged ? 0 : 54)}`);
    let lvl = 3;
    if (t > 2.2) lvl = E.kf(t, [[2.2, 3], [8.9, 100, 'inOut']]);
    if (t > 11.4) lvl = E.kf(t, [[11.4, 100], [12.4, 1, 'in']]);
    const h = 304 * lvl / 100;
    const col = `hsl(${lvl * 1.2},80%,50%)`;
    this.liq.style.height = Math.max(0, h - 20) + 'px'; this.liq.style.background = col;
    [this.w1, this.w2].forEach((w, i) => { w.style.background = col; w.style.transform = `translateY(${304 - h - 10}px) rotate(${t * (i ? 120 : -90)}deg)`; });
    this.bubbles.forEach((b, i) => {
      const life = (t * .6 + i * .13) % 1;
      b.style.opacity = plugged && lvl < 100 ? (1 - life) : 0;
      b.style.transform = `translate(${15 + i * 16}px,${304 - h * life}px) scale(${.5 + i % 3 * .3})`;
    });
    const full = t > 8.9 && t < 11.4;
    this.bolt.style.opacity = plugged ? (full ? 1 : .5 + .5 * Math.sin(t * 5)) : 0;
    this.bolt.style.transform = `scale(${full ? 1 + E.bump(t, 8.9, .5) * .5 : 1})`;
    this.bat.style.boxShadow = full ? `0 0 ${30 + Math.sin(t * 6) * 10}px #22c55e` : 'none';
    const drain = t > 11.4;
    this.bat.style.transform = `translateX(${drain && t < 12.6 ? Math.sin(t * 60) * 5 : 0}px)`;
    this.pct.textContent = Math.round(lvl) + '%' + (full ? ' ⚡ Full' : drain && lvl < 5 ? ' 💀' : '');
    this.pct.style.color = lvl < 15 ? '#ef4444' : full ? '#16a34a' : '#15171c';
    E.showToast(this.toast, t, 12.5, 15.8, 'Unplugged for 1 second. Dead. 💀');
  }
};
