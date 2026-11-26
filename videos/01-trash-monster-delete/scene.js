// Trash Monster delete
window.SCENE = {
  dur: 20,
  hook: 'THIS TRASH CAN IS ALIVE 😳',
  title: 'DELETE BUTTON… BUT IT EATS 🗑️',
  outro: 'IT HAS STANDARDS 😤 FOLLOW!',
  cursor: [[0, 520, 560], [1.0, 150, 180], [1.4, 150, 180], [2.9, 455, 230], [3.3, 455, 230],
    [4.3, 150, 270], [4.7, 150, 270], [6.2, 460, 230], [6.6, 470, 240],
    [7.8, 150, 360], [8.2, 150, 360], [10.0, 455, 230], [10.6, 460, 235], [12, 600, 420], [20, 600, 420]],
  drags: [[1.4, 2.9], [4.7, 6.2], [8.2, 10.0]],
  sfx: [[1.4, 'click'], [2.95, 'whoosh'], [3.3, 'chomp'], [3.9, 'burp'], [4.7, 'click'], [6.25, 'whoosh'], [6.6, 'chomp'],
    [8.2, 'click'], [10.05, 'whoosh'], [10.4, 'chomp'], [12.0, 'error'], [13.2, 'spit'], [14.0, 'thud'], [15, 'success']],
  code: `
.bin { position: relative; width: 200px; }
.bin .lid {
  transform-origin: 0% 100%;
  transition: transform .35s cubic-bezier(.3,1.6,.5,1);
}
/* open the mouth when a file is dragged near */
.bin.hungry .lid { transform: rotate(-38deg); }
.bin.chew { animation: chew .25s ease-in-out 3; }
@keyframes chew {
  50% { transform: scale(1.08, .9); }
}
.eye .pupil { transition: transform .1s linear; }

bin.addEventListener('dragover', e => {
  bin.classList.add('hungry');
  lookAt(e.clientX, e.clientY);
});
bin.addEventListener('drop', e => {
  const file = e.dataTransfer.files[0];
  if (file.name.includes('homework')) return spit(file);
  bin.classList.add('chew');
  deleteFile(file);
});`,
  build(st) {
    this.pill = E.header(st, 'Delete files', 'Drag files to the bin. It’s hungry.', 'Deleted 0');
    const files = [['old_memes.zip', '#8b5cf6', 'ZIP', '12 MB'], ['spam_offer.eml', '#f59e0b', 'EML', '84 KB'], ['homework_final.pdf', '#ef4444', 'PDF', '2.4 MB']];
    this.files = files.map((f, i) => {
      const e = E.el(st, 'div', `left:0;top:0;width:230px;height:66px;background:#fff;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.08);z-index:${20 - i}`,
        `<div class="abs" style="left:12px;top:11px;width:44px;height:44px;border-radius:10px;background:${f[1]};color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">${f[2]}</div>
         <div class="abs" style="left:68px;top:13px;font-weight:600;font-size:16px">${f[0]}</div><div class="abs" style="left:68px;top:36px;font-size:13px;color:#8a90a0">${f[3]}</div>`);
      return e;
    });
    // monster bin
    const b = this.bin = E.el(st, 'div', 'left:360px;top:300px;width:200px;height:230px;transform-origin:50% 100%;z-index:10');
    this.body = E.el(b, 'div', 'left:0;top:20px;width:200px;height:210px;border-radius:14px 14px 30px 30px;background:linear-gradient(90deg,#9aa3b5,#c7cdd9 45%,#a3abbc)');
    for (let i = 0; i < 4; i++) E.el(b, 'div', `left:${34 + i * 38}px;top:110px;width:10px;height:100px;border-radius:5px;background:rgba(0,0,0,.12)`);
    this.green = E.el(b, 'div', 'left:0;top:20px;width:200px;height:210px;border-radius:14px 14px 30px 30px;background:#4ade80;mix-blend-mode:multiply;opacity:0');
    this.mouth = E.el(b, 'div', 'left:10px;top:14px;width:180px;height:26px;border-radius:50%;background:#2a1d24');
    this.eyes = [0, 1].map(i => {
      const e = E.el(b, 'div', `left:${46 + i * 70}px;top:52px;width:42px;height:42px;border-radius:50%;background:#fff;border:3px solid #545b6b;overflow:hidden`);
      const p = E.el(e, 'div', 'left:11px;top:11px;width:16px;height:16px;border-radius:50%;background:#111');
      const lidE = E.el(e, 'div', 'left:-3px;top:-3px;width:42px;height:0;background:#7c8596');
      return { e, p, lidE };
    });
    this.lid = E.el(st, 'div', 'left:348px;top:286px;width:224px;height:34px;border-radius:12px 12px 6px 6px;background:linear-gradient(#b6bdcb,#8d96a8);transform-origin:6px 34px;z-index:12',
      '<div class="abs" style="left:82px;top:-14px;width:60px;height:18px;border:6px solid #8d96a8;border-bottom:none;border-radius:12px 12px 0 0"></div>');
    this.bubble = E.el(st, 'div', 'left:420px;top:180px;padding:10px 16px;background:#fff;border-radius:16px;font-weight:700;font-size:19px;box-shadow:0 6px 18px rgba(0,0,0,.12);opacity:0;z-index:40;white-space:nowrap');
    this.toast = E.toast(st);
  },
  render(t) {
    const home = i => [36, 130 + i * 92];
    const drags = this.drags;
    const [cx, cy] = E.cur(t);
    let near = 0;
    const swallowT = [3.05, 6.35, 10.15];
    this.files.forEach((f, i) => {
      let [x, y] = home(i), s = 1, o = 1, r = 0;
      const d = drags[i];
      if (t >= d[0] && t <= d[1]) { x = cx - 115; y = cy - 33; r = Math.sin(t * 8) * 3; s = 1.05;
        near = Math.max(near, E.clamp(1 - Math.hypot(cx - 460, cy - 260) / 260)); }
      else if (t > d[1]) {
        const p = E.seg(t, d[1], swallowT[i]);
        x = E.lerp(cx - 115, 345, p); y = E.lerp(230 - 33, 300, E.ease.in(p)); s = 1 - .7 * p; o = 1 - E.seg(t, swallowT[i] - .05, swallowT[i]);
        if (i === 2 && t > 13.2) { // spit back
          const q = E.seg(t, 13.2, 14.0);
          x = E.lerp(345, home(2)[0], q); y = E.lerp(290, home(2)[1], q) - Math.sin(q * Math.PI) * 220; s = .3 + .7 * q; o = 1; r = q * 360 + E.shake(t, 14, .5, 6);
          if (t > 14) { x = home(2)[0]; y = home(2)[1]; r = E.shake(t, 14, .5, 8); s = 1; }
          f.style.background = t > 13.3 ? '#fff4f4' : '#fff';
        }
      }
      E.tf(f, x, y, s, r, o);
    });
    // lid opening
    let open = near * 40;
    const chew = (t0) => t > t0 && t < t0 + 1 ? Math.abs(Math.sin((t - t0) * 18)) * 18 * (1 - (t - t0)) : 0;
    open = Math.max(open, E.bump(t, 2.9, .3) * 45, E.bump(t, 6.2, .3) * 45, E.bump(t, 10.0, .3) * 45);
    open += chew(3.2) + chew(6.5) + chew(10.3);
    if (t > 13.0 && t < 13.6) open = Math.max(open, E.bump(t, 13.0, .6) * 60);
    this.lid.style.transform = `rotate(${-open}deg)`;
    // body squash / sick
    const sq = (E.bump(t, 3.2, .8) + E.bump(t, 6.5, .8) + E.bump(t, 10.3, .8)) * Math.sin(t * 25) * .05;
    const sick = E.seg(t, 11.4, 12.0) * (1 - E.seg(t, 13.4, 14.2));
    const sh = E.shake(t, 12.0, 1.2, 8, 40);
    this.bin.style.transform = `translateX(${sh}px) scale(${1 + sq},${1 - sq}) scaleY(${1 + E.bump(t, 13, .5) * .12})`;
    this.lid.style.marginLeft = sh + 'px';
    this.green.style.opacity = sick * .85;
    this.mouth.style.height = (26 + open * .5) + 'px';
    // eyes look at target
    let tx = cx, ty = cy;
    if (t > 13.2 && t < 14.5) { const p = E.seg(t, 13.2, 14); tx = E.lerp(400, 150, p); ty = 300 - Math.sin(p * Math.PI) * 200; }
    this.eyes.forEach((ey, i) => {
      const ex = 360 + 46 + i * 70 + 21, eyy = 300 + 52 + 21;
      const a = Math.atan2(ty - eyy, tx - ex), dist = Math.min(10, Math.hypot(tx - ex, ty - eyy) / 20);
      const wide = 1 + near * .35 + sick * .2;
      ey.p.style.transform = `translate(${Math.cos(a) * dist}px,${Math.sin(a) * dist}px) scale(${wide})`;
      const blink = (t % 3.7 < .14 ? 1 : 0) + (t > 3.4 && t < 4.0 ? .5 : 0);
      ey.lidE.style.height = (blink * 42) + 'px';
      ey.e.style.transform = `scale(${1 + near * .15})`;
    });
    // counter
    const n = (t > 3.1) + (t > 6.4) + (t > 10.2 && t < 13.2);
    this.pill.textContent = 'Deleted ' + n;
    // bubbles
    let bt = '', bo = 0;
    if (t > 3.8 && t < 5.0) { bt = '*burp* 😋'; bo = E.ease.back(E.seg(t, 3.8, 4.1)) * (1 - E.seg(t, 4.7, 5)); }
    else if (t > 6.9 && t < 8.0) { bt = 'More!! 🤤'; bo = E.ease.back(E.seg(t, 6.9, 7.2)) * (1 - E.seg(t, 7.7, 8)); }
    else if (t > 11.6 && t < 13.1) { bt = 'Wait… homework?? 🤢'; bo = E.ease.back(E.seg(t, 11.6, 11.9)) * (1 - E.seg(t, 12.8, 13.1)); }
    else if (t > 13.3 && t < 17.5) { bt = 'NOT THIS ONE 😤'; bo = E.ease.back(E.seg(t, 13.3, 13.6)) * (1 - E.seg(t, 17.2, 17.5)); }
    this.bubble.innerHTML = bt; this.bubble.style.opacity = bo; this.bubble.style.transform = `scale(${.5 + .5 * bo})`;
    E.showToast(this.toast, t, 14.6, 19.6, 'homework_final.pdf is safe ✅');
  }
};
