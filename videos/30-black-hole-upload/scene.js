// Black hole upload
window.SCENE = {
  dur: 17,
  hook: 'I TURNED UPLOAD INTO A BLACK HOLE 🌀',
  title: 'DRAG & DROP… INTO A BLACK HOLE',
  outro: 'PART 2? COMMENT "YES" 👇',
  cursor: [[0, 520, 570], [1.0, 120, 160], [1.3, 120, 160], [2.8, 330, 330], [3.3, 120, 250], [3.6, 120, 250], [5.1, 330, 330], [5.6, 120, 340], [5.9, 120, 340], [7.4, 330, 330], [8.4, 560, 560], [17, 560, 560]],
  drags: [[1.3, 2.8], [3.6, 5.1], [5.9, 7.4]],
  sfx: [[0.3, 'charge'], [1.3, 'click'], [2.8, 'whoosh'], [3.3, 'zap'], [3.6, 'click'], [5.1, 'whoosh'], [5.6, 'zap'], [5.9, 'click'], [7.4, 'whoosh'], [7.9, 'zap'], [8.6, 'boom'], [9.2, 'ding'], [9.4, 'success']],
  code: `
.dropzone.active {
  background: conic-gradient(from var(--spin),
    #000 0 10%, #3b0a6e, #000 30%, #6a11cb, #000 60%,
    #2575fc, #000 90%);
  border-radius: 50%;
  animation: spin 1.2s linear infinite;
  box-shadow: 0 0 60px #6a11cb, inset 0 0 40px #000;
}
@property --spin { syntax: '<angle>';
  inherits: false; initial-value: 0deg; }
@keyframes spin { to { --spin: 360deg; } }
.file.sucked {   /* spaghettification 🍝 */
  animation: suck .6s cubic-bezier(.6,0,.9,.4) forwards;
}
@keyframes suck {
  to { translate: var(--dx) var(--dy);
       scale: .05 2.4; rotate: 540deg; opacity: 0; }
}

zone.addEventListener('drop', async e => {
  for (const f of e.dataTransfer.files) {
    fileEl(f).classList.add('sucked');
    await upload(f);
  }
});`,
  build(st) {
    this.st = st;
    this.bg = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:radial-gradient(circle at 50% 55%,#1a0b3a,#06040f 70%);opacity:0;z-index:0');
    const r = E.rng(30);
    this.stars = Array.from({ length: 50 }, () => E.el(st, 'div', `left:${r() * 640}px;top:${r() * 600}px;width:2px;height:2px;border-radius:50%;background:#fff;opacity:0;z-index:1`));
    this.h = E.el(st, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px;z-index:5', 'Upload');
    this.sub = E.el(st, 'div', 'left:28px;top:58px;font-size:15px;color:#6b7180;z-index:5', 'Drop files into the void');
    this.hole = E.el(st, 'div', 'left:230px;top:230px;width:200px;height:200px;border-radius:50%;z-index:3');
    this.ring = E.el(st, 'div', 'left:210px;top:210px;width:240px;height:240px;border-radius:50%;z-index:2;opacity:0');
    this.files = [['vacation.jpg', '🏖️'], ['taxes_2026.xlsx', '📊'], ['song.mp3', '🎵']].map((f, i) => E.el(st, 'div', 'left:0;top:0;width:200px;height:56px;border-radius:14px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.15);z-index:6;transform-origin:50% 50%',
      `<div class="abs" style="left:10px;top:10px;font-size:28px">${f[1]}</div><div class="abs" style="left:52px;top:17px;font-weight:600;font-size:15px">${f[0]}</div>`));
    this.cloud = E.el(st, 'div', 'left:0;top:270px;width:640px;text-align:center;font-size:110px;z-index:7;opacity:0', '☁️');
    this.done = E.el(st, 'div', 'left:0;top:420px;width:640px;text-align:center;font-weight:800;font-size:22px;z-index:7;opacity:0;color:#fff', '3 files uploaded to the cloud');
    this.flash = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;background:#fff;opacity:0;z-index:30');
    this.parts = E.burst(st, 30, 30, ['✨', '⭐', '💫']);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    const dark = E.seg(t, 0.2, 1.0) * (1 - E.seg(t, 8.6, 9.2));
    this.bg.style.opacity = dark;
    this.stars.forEach((s, i) => { s.style.opacity = dark * (.3 + .7 * Math.abs(Math.sin(t * 2 + i))); });
    this.h.style.color = dark > .5 ? '#fff' : '#15171c';
    this.sub.style.color = dark > .5 ? '#b7a9ff' : '#6b7180';
    const grow = E.ease.back(E.seg(t, 0.2, 1.0)) * (1 - E.ease.in(E.seg(t, 8.2, 8.6)));
    const anyDrag = this.drags.some(d => t >= d[0] && t <= d[1]);
    const hungry = anyDrag ? 1.15 : 1;
    this.hole.style.background = `conic-gradient(from ${t * 300}deg,#000 0 10%,#3b0a6e,#000 30%,#6a11cb,#000 60%,#2575fc,#000 90%)`;
    this.hole.style.boxShadow = '0 0 60px #6a11cb, inset 0 0 40px #000';
    this.hole.style.transform = `scale(${grow * hungry * (1 + Math.sin(t * 6) * .02)})`;
    const done = this.drags.filter(d => t > d[1] + .5).length;
    this.ring.style.opacity = grow > .1 ? 1 : 0;
    this.ring.style.background = `conic-gradient(#22d3ee ${done / 3 * 360}deg, rgba(255,255,255,.1) 0)`;
    this.ring.style.webkitMask = 'radial-gradient(circle, transparent 112px, #000 113px)';
    this.ring.style.transform = `scale(${grow})`;
    this.files.forEach((f, i) => {
      const d = this.drags[i];
      let x = 30, y = 130 + i * 90, rot = 0, sx = 1, sy = 1, o = 1;
      if (t >= d[0] && t <= d[1]) { x = cx - 100; y = cy - 28; rot = Math.sin(t * 8) * 4;
        const dist = Math.hypot(cx - 330, cy - 330); const pull = E.clamp(1 - dist / 260); sx = 1 - pull * .3; sy = 1 + pull * .2; rot += pull * 40; }
      else if (t > d[1]) {
        const p = E.seg(t, d[1], d[1] + .5);
        x = E.lerp(230, 230, p); y = E.lerp(302, 302, p);
        rot = 20 + p * 540; sx = 1 - p * .95; sy = 1 + p * 1.6; o = 1 - E.seg(t, d[1] + .35, d[1] + .5);
      }
      f.style.opacity = o;
      f.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg) scale(${sx},${sy})`;
    });
    this.flash.style.opacity = E.bump(t, 8.5, .5) * .9;
    E.renderBurst(this.parts, t, 8.6, 320, 330, 200);
    const cp = E.ease.back(E.seg(t, 8.8, 9.3));
    this.cloud.style.opacity = E.seg(t, 8.8, 9.0);
    this.cloud.style.transform = `scale(${cp}) translateY(${Math.sin(t * 2) * 6}px)`;
    this.done.style.opacity = E.seg(t, 9.2, 9.5);
    this.done.style.color = '#15171c';
    this.done.innerHTML = '3 files uploaded to the cloud ✅';
    this.sub.textContent = t > 9.2 ? 'All done. The void was hungry.' : 'Drop files into the void';
  }
};
