// Hold-to-delete fuse bomb
window.SCENE = {
  dur: 17,
  hook: 'HOLD TO DELETE… IF YOU DARE 💣',
  title: 'A "HOLD TO DELETE" BUTTON WITH A FUSE',
  outro: 'JUST KIDDING 😅 FOLLOW!',
  cursor: [[0, 500, 560], [1.2, 330, 352], [17, 330, 352]],
  drags: [[1.6, 2.8], [4.2, 6.6], [8.0, 11.0]],
  sfx: [[1.6, 'click'], [1.7, 'charge'], [2.85, 'pop'], [4.2, 'click'], [4.3, 'charge'], [6.65, 'pop'], [8.0, 'click'], [8.1, 'charge'], [9.6, 'charge'], [11.0, 'boom'], [12.8, 'pop']],
  code: `
.danger { --p: 0; position: relative; }
.fuse {
  background: linear-gradient(90deg,
    #3a2a1a calc(var(--p) * 100%), #c9a36b 0);
}
.spark { left: calc(var(--p) * 100%); }
.danger.armed .bomb { animation: blink .15s infinite; }

let p = 0, raf;
function burn() {
  p = Math.min(1, p + 0.004);
  btn.style.setProperty('--p', p);
  btn.classList.toggle('armed', p > .8);
  if (p === 1) return explode();
  raf = requestAnimationFrame(burn);
}
btn.addEventListener('pointerdown', burn);
btn.addEventListener('pointerup', () => {
  cancelAnimationFrame(raf);
  puffSmoke(); p = 0;              // fuse goes out
  btn.style.setProperty('--p', 0);
});`,
  build(st) {
    this.st = st;
    E.header(st, 'Danger zone', 'Hold the button to delete your account.');
    this.box = E.el(st, 'div', 'left:40px;top:110px;width:560px;height:420px;border-radius:20px;background:#fff;border:2px dashed #fca5a5');
    E.el(this.box, 'div', 'left:30px;top:30px;font-size:20px;font-weight:700;color:#b91c1c', '⚠️ This cannot be undone');
    E.el(this.box, 'div', 'left:30px;top:66px;width:500px;font-size:16px;color:#6b7180;line-height:1.5', 'All your photos, messages and 4,382 unfinished side projects will be gone forever.');
    this.bomb = E.el(st, 'div', 'left:80px;top:300px;font-size:76px;z-index:10;transform-origin:50% 60%', '💣');
    this.fuseBg = E.el(st, 'div', 'left:150px;top:316px;width:400px;height:8px;border-radius:4px;background:#c9a36b;z-index:9');
    this.fuseBurnt = E.el(st, 'div', 'left:150px;top:316px;width:0;height:8px;border-radius:4px;background:#2b2118;z-index:9');
    this.spark = E.el(st, 'div', 'left:0;top:0;font-size:34px;z-index:11;opacity:0', '✨');
    this.btn = E.el(st, 'div', 'left:150px;top:340px;width:400px;height:66px;border-radius:16px;background:#ef4444;color:#fff;font-size:20px;font-weight:800;display:flex;align-items:center;justify-content:center;z-index:10;overflow:hidden',
      '<div class="abs" id="bfill" style="left:0;top:0;bottom:0;width:0;background:#b91c1c"></div><span style="position:relative">Hold to delete account</span>');
    this.smokes = [0, 1, 2].map(i => E.el(st, 'div', 'left:0;top:0;font-size:40px;opacity:0;z-index:12', '💨'));
    this.flash = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:radial-gradient(circle at 20% 55%,#fff,#ffd27a 40%,#ff6a00 70%);opacity:0;z-index:50');
    this.debris = E.burst(st, 40, 13, ['🔥', '💥', '💨', '⚡', '📷', '💬', '📁']);
    this.scorch = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:radial-gradient(circle at 25% 55%,#1b1b1b,#3a3a3a 35%,#6b6b6b 70%);opacity:0;z-index:40');
    this.result = E.el(st, 'div', 'left:0;top:200px;width:640px;text-align:center;z-index:60;opacity:0;color:#fff',
      '<div style="font-size:30px;font-weight:800">Account deleted 💀</div><div style="font-size:20px;margin-top:10px;opacity:.85">…just kidding. Your projects are safe 😅</div><div style="display:inline-block;margin-top:26px;padding:14px 26px;border-radius:14px;background:#fff;color:#111;font-weight:700;font-size:18px">↩ Undo</div>');
  },
  render(t) {
    const D = this.drags;
    let p = 0, holding = false;
    const rates = [.25, .38, .34];
    D.forEach((d, i) => { if (t >= d[0] && t <= d[1]) { p = Math.min(1, (t - d[0]) * rates[i] * (i === 2 ? 1 + E.seg(t, 9.6, 11) : 1)); holding = true; } });
    if (t > 11) p = 1;
    if (!holding && t < 11) { // after release, fuse regrows
      const last = D.filter(d => t > d[1]).pop();
      if (last) { const i = D.indexOf(last), pe = Math.min(1, (last[1] - last[0]) * rates[i]); p = pe * (1 - E.ease.out(E.seg(t, last[1] + .3, last[1] + 1))); }
    }
    this.fuseBurnt.style.width = (p * 400) + 'px';
    this.st.querySelector('#bfill').style.width = (p * 100) + '%';
    this.spark.style.opacity = holding ? 1 : 0;
    this.spark.style.transform = `translate(${150 + p * 400 - 17}px,${300 + Math.sin(t * 40) * 3}px) scale(${1 + Math.sin(t * 50) * .2}) rotate(${t * 400}deg)`;
    // smoke puffs on release
    [2.8, 6.6].forEach((r, i) => {
      const s = this.smokes[i], dt = t - r;
      const pe = Math.min(1, (D[i][1] - D[i][0]) * rates[i]);
      s.style.opacity = dt > 0 && dt < 1.2 ? 1 - dt / 1.2 : 0;
      s.style.transform = `translate(${150 + pe * 400 - 20}px,${290 - dt * 60}px) scale(${1 + dt})`;
    });
    // bomb nervous
    const armed = holding && p > .55;
    this.bomb.style.transform = `rotate(${armed ? Math.sin(t * 60) * 8 : 0}deg) scale(${1 + (armed ? Math.abs(Math.sin(t * 14)) * .15 : 0) + E.seg(t, 10.5, 11) * .5})`;
    this.bomb.style.filter = armed && (t * 8 % 1 < .5) ? 'brightness(1.8) drop-shadow(0 0 12px red)' : 'none';
    const lbl = this.btn.querySelector('span');
    lbl.textContent = t > 6.6 && t < 8 ? 'Phew. Try again? 😰' : holding ? (p > .8 ? 'NO GOING BACK 😱' : 'Keep holding…') : (t > 2.8 && t < 4.2 ? 'Scared? 😏' : 'Hold to delete account');
    this.btn.style.transform = `scale(${holding ? .97 : 1}) translateX(${armed ? Math.sin(t * 70) * 3 : 0}px)`;
    // explosion
    this.flash.style.opacity = E.bump(t, 10.95, .6);
    E.renderBurst(this.debris, t, 11.0, 120, 330, 700);
    this.scorch.style.opacity = E.seg(t, 11.1, 11.5) * .95;
    const sh = E.shake(t, 11, 1.0, 22, 55);
    this.box.style.transform = `translate(${sh}px,${sh * .6}px) rotate(${sh * .1}deg)`;
    this.btn.style.opacity = this.bomb.style.opacity = this.fuseBg.style.opacity = this.fuseBurnt.style.opacity = t > 11.05 ? 0 : 1;
    const ro = E.ease.back(E.seg(t, 12.8, 13.3));
    this.result.style.opacity = E.seg(t, 12.8, 13.1); this.result.style.transform = `scale(${.7 + .3 * ro})`;
  }
};
