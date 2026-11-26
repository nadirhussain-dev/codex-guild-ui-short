// Vinyl record player
window.SCENE = {
  dur: 16,
  hook: 'A MUSIC PLAYER YOU CAN SCRATCH 🎧',
  title: 'VINYL PLAYER UI IN PURE CSS',
  outro: 'DJ MODE ON 🎚️ FOLLOW!',
  cursor: [[0, 520, 560], [1.2, 300, 520], [1.5, 300, 520], [2.6, 575, 340], [3.4, 575, 340], [4.2, 374, 353, 'out'], [6.0, 374, 353], [6.6, 230, 230], [6.9, 230, 230],
    [7.15, 260, 300], [7.4, 220, 250], [7.65, 265, 310], [7.9, 220, 250], [8.15, 265, 310], [8.4, 230, 240], [9.0, 300, 520], [9.6, 300, 520], [16, 300, 520]],
  clicks: [1.6, 9.7],
  drags: [[3.4, 4.2], [6.9, 8.4]],
  sfx: [[1.6, 'click'], [3.4, 'click'], [4.2, 'thud'], [4.5, 'blip'], [7.0, 'scratch'], [7.5, 'scratch'], [8.0, 'scratch'], [9.7, 'click'], [9.8, 'fanfare'], [10.2, 'sparkle']],
  code: `
.record {
  background: repeating-radial-gradient(circle,
    #111 0 2px, #1c1c1c 2px 4px);
  border-radius: 50%;
  animation: spin 1.8s linear infinite paused;
}
.playing .record { animation-play-state: running; }
@keyframes spin { to { rotate: 1turn; } }
.arm { transform-origin: 85% 10%; rotate: -28deg;
  transition: rotate .8s cubic-bezier(.4,1.4,.6,1); }
.playing .arm { rotate: 0deg; }
.eq i { animation: eq .4s ease-in-out infinite alternate; }

let last;
record.addEventListener('pointermove', e => {
  if (!e.buttons) return;
  const a = Math.atan2(e.y - cy, e.x - cx);
  if (last != null) audio.playbackRate = 1 + (a - last) * 8;
  record.style.rotate = a + 'rad';           // scratch!
  last = a;
});`,
  build(st) {
    this.st = st;
    E.header(st, 'Now playing', 'Lo-fi beats to debug to');
    this.deck = E.el(st, 'div', 'left:40px;top:100px;width:560px;height:330px;border-radius:24px;background:linear-gradient(135deg,#c89b6d,#8c5f3a);box-shadow:0 12px 30px rgba(0,0,0,.2)');
    let grooves = '';
    this.rec = E.el(st, 'div', 'left:80px;top:120px;width:290px;height:290px;border-radius:50%;background:repeating-radial-gradient(circle,#111 0 2px,#202020 2px 4px);box-shadow:0 6px 18px rgba(0,0,0,.4)',
      '<div class="abs" style="left:95px;top:95px;width:100px;height:100px;border-radius:50%;background:conic-gradient(#ff4d6d,#ffd60a,#4cc9f0,#c77dff,#ff4d6d)"></div><div class="abs" style="left:139px;top:139px;width:12px;height:12px;border-radius:50%;background:#eee"></div><div class="abs" style="left:40px;top:40px;width:210px;height:210px;border-radius:50%;background:linear-gradient(135deg,rgba(255,255,255,.12),transparent 50%)"></div>');
    this.arm = E.el(st, 'div', 'left:440px;top:120px;width:40px;height:250px;transform-origin:20px 20px;z-index:3',
      '<div class="abs" style="left:0;top:0;width:40px;height:40px;border-radius:50%;background:#d9dde5;border:4px solid #9aa1ad"></div><div class="abs" style="left:16px;top:20px;width:8px;height:200px;border-radius:4px;background:#d9dde5"></div><div class="abs" style="left:8px;top:210px;width:24px;height:40px;border-radius:6px;background:#2b2f38"></div>');
    this.eq = Array.from({ length: 9 }, (_, i) => E.el(st, 'div', `left:${490 + (i % 3) * 30}px;top:0;width:20px;height:10px;border-radius:4px;background:#fff;opacity:.85;z-index:2`));
    this.eq.forEach((e, i) => { e.style.left = (500 + i * 10) + 'px'; e.style.width = '7px'; });
    this.btn = E.el(st, 'div', 'left:250px;top:490px;width:140px;height:60px;border-radius:30px;background:#15171c;color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center', '▶');
    this.notes = Array.from({ length: 8 }, (_, i) => E.el(st, 'div', 'left:0;top:0;font-size:30px;opacity:0;z-index:4', ['🎵', '🎶'][i % 2]));
    this.label = E.el(st, 'div', 'left:0;top:445px;width:640px;text-align:center;font-weight:700;font-size:18px');
    this.flash = E.el(st, 'div', 'left:0;top:0;width:640px;height:600px;opacity:0;z-index:0;mix-blend-mode:multiply');
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    // arm: dragged onto record 3.4-4.2
    const armA = E.kf(t, [[0, -30], [3.4, -30], [4.2, 22, 'out']]);
    this.arm.style.transform = `rotate(${armA}deg)`;
    const playing = t > 4.2;
    const scratching = t >= 6.9 && t <= 8.4;
    let rot = 0;
    if (playing) rot = (t - 4.2) * 200;
    if (scratching) rot = (6.9 - 4.2) * 200 + Math.atan2(cy - 265, cx - 225) * 180 / Math.PI * 2;
    if (t > 8.4) rot = (t - 4.2 - 1.5) * 200 + 300;
    const hype = t > 9.7;
    if (hype) rot = (t - 4.2) * 200 + (t - 9.7) * 300;
    this.rec.style.transform = `rotate(${rot}deg) scale(${hype ? 1 + Math.abs(Math.sin(t * 6.5)) * .03 : 1})`;
    this.eq.forEach((e, i) => {
      const h = playing ? 20 + Math.abs(Math.sin(t * (6 + i) + i)) * (scratching ? 90 : hype ? 100 : 60) : 6;
      e.style.height = h + 'px'; e.style.top = (400 - h) + 'px';
    });
    this.notes.forEach((n, i) => {
      const life = ((t * .5 + i / 8) % 1);
      n.style.opacity = playing ? Math.sin(life * Math.PI) : 0;
      n.style.transform = `translate(${200 + Math.sin(i * 2.3) * 120 + Math.sin(t * 2 + i) * 20}px,${380 - life * 300}px) rotate(${Math.sin(t * 3 + i) * 20}deg)`;
    });
    this.btn.textContent = playing ? '❚❚' : '▶';
    this.btn.style.transform = `scale(${1 - E.bump(t, 1.55, .2) * .1 - E.bump(t, 9.65, .2) * .1})`;
    this.btn.style.background = hype ? '#ff2d55' : '#15171c';
    this.label.textContent = t < 1.6 ? '' : t < 3.4 ? 'Hmm, nothing? Drop the needle 👉' : scratching ? 'wikka-wikka 🎚️' : hype ? '🔥 BASS BOOSTED 🔥' : '♫ lofi_beats.mp3';
    if (t > 1.6 && t < 3.4) this.label.style.color = '#ef4444'; else this.label.style.color = '#15171c';
    this.flash.style.opacity = hype ? .35 : 0;
    this.flash.style.background = `hsl(${(t * 200) % 360},90%,70%)`;
    this.deck.style.transform = `translateY(${hype ? Math.sin(t * 13) * 3 : 0}px)`;
  }
};
