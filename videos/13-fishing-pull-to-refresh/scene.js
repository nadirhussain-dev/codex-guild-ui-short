// Fishing pull-to-refresh
window.SCENE = {
  dur: 18,
  hook: 'PULL TO REFRESH… BUT FISHING 🎣',
  title: 'PULL-TO-REFRESH THAT CATCHES POSTS',
  outro: 'FRESH CATCH 🐟 FOLLOW FOR MORE',
  cursor: [[0, 520, 560], [1.0, 320, 160], [1.3, 320, 160], [2.6, 320, 400, 'out'], [3.4, 470, 420], [8.0, 470, 420], [8.6, 320, 160], [8.9, 320, 160], [10.2, 320, 420, 'out'], [11.0, 470, 440], [18, 470, 440]],
  drags: [[1.3, 2.6], [8.9, 10.2]],
  sfx: [[1.3, 'click'], [2.65, 'whoosh'], [3.1, 'splash'], [4.6, 'wobble'], [5.4, 'rise'], [6.3, 'thud'], [9.0, 'click'], [10.25, 'whoosh'], [10.7, 'splash'], [12.0, 'wobble'], [12.8, 'rise'], [13.6, 'splash'], [13.8, 'success']],
  code: `
.feed { transform: translateY(var(--pull, 0px)); }
.pond { height: var(--pull, 0px); overflow: hidden;
  background: linear-gradient(#bfe6ff, #3a8fd6); }
.line { height: calc(var(--pull) * .8); }
.bobber { animation: bob 1s ease-in-out infinite; }
@keyframes bob { 50% { translate: 0 6px; } }

let startY = 0;
feed.addEventListener('touchstart', e => startY = e.touches[0].y);
feed.addEventListener('touchmove', e => {
  const pull = Math.min(240, e.touches[0].y - startY);
  feed.style.setProperty('--pull', pull + 'px');
});
feed.addEventListener('touchend', async () => {
  pond.classList.add('fishing');
  const posts = await fetch('/api/feed?new').then(r => r.json());
  const catch_ = posts.length ? '🐟' : '👢';
  await reelIn(catch_);
  if (posts.length) prependPosts(posts);
  feed.style.setProperty('--pull', '0px');
});`,
  build(st) {
    this.pond = E.el(st, 'div', 'left:0;top:0;width:640px;height:0;overflow:hidden;background:linear-gradient(#cfeaff,#3a8fd6);z-index:1');
    this.waves = E.svg(this.pond, 1280, 20, '<path d="M0 10 Q20 0 40 10 T80 10 T120 10 T160 10 T200 10 T240 10 T280 10 T320 10 T360 10 T400 10 T440 10 T480 10 T520 10 T560 10 T600 10 T640 10 T680 10 T720 10 T760 10 T800 10 T840 10 T880 10 T920 10 T960 10 T1000 10 T1040 10 T1080 10 T1120 10 T1160 10 T1200 10 T1240 10 T1280 10" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>', 'left:0;top:60px');
    this.line = E.el(st, 'div', 'left:319px;top:0;width:2px;height:0;background:#333;z-index:3');
    this.bob = E.el(st, 'div', 'left:0;top:0;width:22px;height:30px;border-radius:11px;background:linear-gradient(#ff3b30 50%,#fff 50%);z-index:4;opacity:0');
    this.catchEl = E.el(st, 'div', 'left:0;top:0;font-size:56px;z-index:5;opacity:0');
    this.feed = E.el(st, 'div', 'left:0;top:0;width:640px;height:900px;background:#f3f4f7;z-index:2');
    E.el(this.feed, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px', 'Feed');
    this.status = E.el(this.feed, 'div', 'left:28px;top:58px;font-size:15px;color:#6b7180', 'Pull down to refresh');
    this.posts = E.el(this.feed, 'div', 'left:0;top:96px;width:640px;height:800px');
    const post = (y, emoji, name, txt, col) => {
      const p = E.el(this.posts, 'div', `left:28px;top:${y}px;width:584px;height:116px;border-radius:16px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.05)`);
      E.el(p, 'div', `left:16px;top:16px;width:48px;height:48px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:26px`, emoji);
      E.el(p, 'div', 'left:78px;top:18px;font-weight:700;font-size:17px', name);
      E.el(p, 'div', 'left:78px;top:44px;width:480px;font-size:16px;color:#4a5060;line-height:1.4', txt);
      return p;
    };
    this.old = [post(0, '🐱', 'cat_facts', 'Cats sleep 16 hours a day. Goals.', '#ffe4c4'), post(130, '🍕', 'pizza_daily', 'Pineapple on pizza: yes or no?', '#ffe0e0'), post(260, '🌵', 'plant_mom', 'My cactus is thriving (it\'s plastic).', '#e0ffe4')];
    this.fresh = post(-130, '🐟', 'fresh_catch', 'Just caught 3 new posts! 🎣', '#cfeaff');
    this.fresh.style.opacity = 0;
    this.toast = E.toast(st);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    const D = this.drags;
    let pull = 0;
    const attempt = (d, endT, success) => {
      // pull while dragging, hold open while fishing, close after
      if (t >= d[0] && t <= d[1]) return Math.max(0, (cy - 160) * .75);
      if (t > d[1] && t < endT) return 180;
      if (t >= endT && t < endT + .5) return 180 * (1 - E.ease.out(E.seg(t, endT, endT + .5)));
      return -1;
    };
    let a = attempt(D[0], 6.6, false), b = attempt(D[1], 14.0, true), phase = 0;
    if (a >= 0) { pull = a; phase = 1; } else if (b >= 0) { pull = b; phase = 2; }
    this.feed.style.transform = `translateY(${pull}px)`;
    this.pond.style.height = pull + 'px';
    this.waves.style.transform = `translateX(${-(t * 40) % 80}px)`;
    // line + bobber
    let lineLen = 0, catchY = 0, catchO = 0, emoji = '';
    if (phase) {
      const d = D[phase - 1], t0 = d[1];
      const drop = E.ease.out(E.seg(t, t0 + .1, t0 + .5));
      const bite = phase === 1 ? 4.4 : 11.8, reel = phase === 1 ? 5.4 : 12.8, land = phase === 1 ? 6.3 : 13.6;
      lineLen = 50 + drop * 80;
      const nib = t > bite && t < reel ? Math.abs(Math.sin((t - bite) * 14)) * 14 : 0;
      lineLen += nib;
      const rp = E.ease.in(E.seg(t, reel, land));
      lineLen *= (1 - rp);
      this.bob.style.opacity = t > t0 && t < land ? 1 : 0;
      this.bob.style.transform = `translate(309px,${lineLen - 14 + Math.sin(t * 4) * 3}px)`;
      emoji = phase === 1 ? '👢' : '🐟';
      catchO = t > reel - .2 && t < land + .5 ? 1 : 0;
      catchY = lineLen + 10;
      this.catchEl.style.transform = `translate(${292}px,${catchY}px) rotate(${Math.sin(t * 20) * (phase === 2 ? 25 : 5)}deg)`;
    } else this.bob.style.opacity = 0;
    this.line.style.height = lineLen + 'px';
    this.catchEl.textContent = emoji; this.catchEl.style.opacity = catchO;
    this.status.textContent = phase === 0 ? (t > 13 ? 'Updated just now ✨' : 'Pull down to refresh') : (pull < 160 && t < D[phase - 1][1]) ? 'Pull more…' : 'Fishing for new posts… 🎣';
    // fresh post
    const fp = E.ease.back(E.seg(t, 14.0, 14.6));
    this.fresh.style.opacity = E.seg(t, 14.0, 14.2);
    this.fresh.style.transform = `translateY(${E.lerp(0, 130, fp)}px) scale(${.8 + .2 * fp})`;
    this.old.forEach(o => o.style.transform = `translateY(${fp * 130}px)`);
    let msg = t < 8 ? 'Caught a boot. No new posts 👢' : '3 new posts 🐟';
    E.showToast(this.toast, t, t < 8 ? 6.3 : 13.8, t < 8 ? 8.3 : 17.8, msg);
  }
};
