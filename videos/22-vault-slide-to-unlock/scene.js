// Slide to unlock vault
window.SCENE = {
  dur: 16,
  hook: 'SLIDE TO UNLOCK… THE VAULT 🔐',
  title: 'SLIDE-TO-UNLOCK WITH A REAL KEY',
  outro: 'WHAT\'S IN YOUR VAULT? 👇',
  cursor: [[0, 520, 570], [1.0, 105, 500], [1.3, 105, 500], [2.8, 300, 500], [3.6, 330, 470], [4.6, 105, 500], [5.0, 105, 500], [7.0, 515, 500, 'inOut'], [8.0, 515, 500], [9.0, 600, 560], [16, 600, 560]],
  drags: [[1.3, 2.8], [5.0, 7.0]],
  sfx: [[1.3, 'click'], [2.85, 'spring'], [5.0, 'click'], [7.05, 'snap'], [7.4, 'tick'], [7.7, 'tick'], [8.0, 'pop'], [8.4, 'rise'], [9.6, 'thud'], [9.8, 'fanfare'], [10.0, 'sparkle']],
  code: `
.slider { --x: 0px; }
.slider .key { translate: var(--x) 0; }
.slider .track-fill { width: calc(var(--x) + 60px); }
.slider.unlocked .key {
  animation: turn .5s ease-in-out forwards;
}
@keyframes turn { to { rotate: 90deg; } }
.lock.open .shackle { translate: 0 -24px;
  transition: translate .3s cubic-bezier(.3,2,.5,1); }
.vault.open .door { rotate: y -110deg; transform-origin: left; }

let dragging = false;
key.onpointerdown = () => dragging = true;
onpointermove = e => {
  if (!dragging) return;
  const x = clamp(e.x - startX, 0, max);
  slider.style.setProperty('--x', x + 'px');
};
onpointerup = () => {
  dragging = false;
  const x = parseFloat(getComputedStyle(slider).getPropertyValue('--x'));
  if (x < max) return springBack();        // not far enough
  slider.classList.add('unlocked');
  lock.classList.add('open');
  setTimeout(() => vault.classList.add('open'), 900);
};`,
  build(st) {
    this.st = st;
    this.inside = E.el(st, 'div', 'left:160px;top:60px;width:320px;height:320px;border-radius:50%;background:radial-gradient(#fff6c4,#ffd24a 50%,#c99a0a);display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:80px', '💎<div style="font-size:24px;font-weight:900;color:#5a3d00">WELCOME BACK</div>');
    this.door = E.el(st, 'div', 'left:150px;top:50px;width:340px;height:340px;border-radius:50%;background:radial-gradient(#9aa3b2,#6b7384 70%,#4a5161);box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 0 0 14px #808898;transform-origin:0 50%;z-index:3');
    this.wheel = E.el(this.door, 'div', 'left:110px;top:110px;width:120px;height:120px;border-radius:50%;border:10px solid #c9ced8',
      [0, 60, 120].map(a => `<div class="abs" style="left:45px;top:-20px;width:10px;height:140px;background:#c9ced8;border-radius:5px;transform:rotate(${a}deg)"></div>`).join(''));
    this.vaultWrap = E.el(st, 'div', 'left:0;top:0;width:640px;height:420px;perspective:900px;z-index:3');
    this.vaultWrap.appendChild(this.door);
    this.track = E.el(st, 'div', 'left:70px;top:468px;width:500px;height:64px;border-radius:32px;background:#1d1f26;z-index:4;overflow:hidden',
      '<div class="abs" id="lbl" style="left:0;top:20px;width:500px;text-align:center;color:#9aa1ad;font-size:18px;font-weight:600">slide to unlock →</div>');
    this.fill = E.el(this.track, 'div', 'left:0;top:0;height:64px;width:64px;border-radius:32px;background:linear-gradient(90deg,#3b6cff,#7c5cff)');
    this.key = E.el(st, 'div', 'left:0;top:466px;width:68px;height:68px;font-size:44px;display:flex;align-items:center;justify-content:center;z-index:6', '🗝️');
    this.lock = E.el(st, 'div', 'left:532px;top:462px;width:70px;height:76px;font-size:56px;z-index:5;display:flex;align-items:center;justify-content:center', '🔒');
    this.conf = E.confetti(st, 60, 22);
  },
  render(t) {
    const [cx] = E.cur(t);
    const D = this.drags;
    let x = 0;
    if (t >= D[0][0] && t <= D[0][1]) x = cx - 105;
    else if (t > D[0][1] && t < D[1][0]) x = (D[0][1] - D[0][0]) * 0 + 195 * Math.max(0, Math.exp(-(t - 2.8) * 6) * Math.cos((t - 2.8) * 14));
    else if (t >= D[1][0] && t <= D[1][1]) x = cx - 105;
    else if (t > D[1][1]) x = 410;
    x = Math.max(0, x);
    const turn = E.ease.inOut(E.seg(t, 7.2, 7.9)) * 90;
    this.key.style.transform = `translateX(${72 + x}px) rotate(${-45 + turn}deg) scale(${t > D[1][0] && t < 7.1 ? 1.1 : 1})`;
    this.fill.style.width = (64 + x) + 'px';
    this.st.querySelector('#lbl').style.opacity = 1 - x / 200;
    const open = t > 8.0;
    this.lock.textContent = open ? '🔓' : '🔒';
    this.lock.style.transform = `scale(${1 + E.bump(t, 8.0, .35) * .4}) rotate(${E.shake(t, 7.05, .4, 10)}deg)`;
    this.wheel.style.transform = `rotate(${E.kf(t, [[8.2, 0], [9.4, 540, 'inOut']])}deg)`;
    const swing = E.ease.out(E.seg(t, 9.5, 10.6));
    this.door.style.transform = `rotateY(${-swing * 105}deg)`;
    this.inside.style.transform = `scale(${.9 + E.ease.back(E.seg(t, 9.8, 10.4)) * .1})`;
    E.renderConfetti(this.conf, t, 9.9);
    if (t > 2.8 && t < 4.6) this.st.querySelector('#lbl').textContent = 'almost… go all the way 😅';
    else this.st.querySelector('#lbl').textContent = 'slide to unlock →';
  }
};
