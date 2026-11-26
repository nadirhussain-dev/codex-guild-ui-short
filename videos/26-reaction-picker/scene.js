// Reaction picker
window.SCENE = {
  dur: 15,
  hook: 'BETTER THAN FACEBOOK REACTIONS? 😂',
  title: 'REACTION PICKER WITH SPRING PHYSICS',
  outro: 'REACT TO THIS VIDEO 👇',
  cursor: [[0, 520, 570], [1.0, 110, 520], [1.8, 110, 520], [2.3, 92, 420], [2.7, 160, 410], [3.1, 228, 420], [3.5, 296, 410], [3.9, 364, 420], [4.3, 432, 410], [4.8, 228, 412], [5.3, 228, 412],
    [6.6, 110, 520], [7.4, 110, 520], [8.0, 296, 412], [8.6, 296, 412], [9.4, 450, 560], [15, 450, 560]],
  clicks: [5.3, 8.6],
  code: `
.reactions { scale: 0; transform-origin: 15% 100%;
  transition: scale .3s cubic-bezier(.3,1.7,.5,1); }
.like:hover + .reactions, .reactions:hover { scale: 1; }
.reactions button {
  translate: 0 40px; opacity: 0;
  transition: translate .45s cubic-bezier(.3,2,.4,1),
              scale .2s ease;
  transition-delay: calc(var(--i) * 50ms);
}
.reactions:hover button { translate: 0; opacity: 1; }
.reactions button:hover { scale: 1.6; translate: 0 -24px; }
.reactions button::after {            /* tooltip */
  content: attr(data-name); opacity: 0;
}
.reactions button:hover::after { opacity: 1; }

reactions.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  flyTo(btn.textContent, post);         // arc into the post
  like.textContent = btn.textContent + ' ' + btn.dataset.name;
});`,
  build(st) {
    this.sfx = [[1.4, 'click'], [1.6, 'spring'], ...[2.3, 2.7, 3.1, 3.5, 3.9, 4.3, 4.8].map(x => [x, 'blip']), [5.3, 'click'], [5.4, 'whoosh'], [5.9, 'pop'], [7.0, 'spring'], [8.6, 'click'], [8.7, 'whoosh'], [9.2, 'pop'], [9.4, 'sparkle']];
    this.card = E.el(st, 'div', 'left:40px;top:24px;width:560px;height:550px;border-radius:20px;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.07)');
    E.el(this.card, 'div', 'left:20px;top:18px;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#a1c4fd,#c2e9fb)');
    E.el(this.card, 'div', 'left:76px;top:20px;font-weight:700;font-size:17px', 'dev.memes');
    E.el(this.card, 'div', 'left:76px;top:42px;font-size:14px;color:#8a90a0', 'Just now');
    E.el(this.card, 'div', 'left:20px;top:80px;width:520px;height:290px;border-radius:16px;background:#15171c;color:#fff;padding:30px;font-size:26px;line-height:1.5;font-family:"JetBrains Mono",monospace',
      '<span style="color:#ff7ab2">if</span> (works) {<br>&nbsp;&nbsp;<span style="color:#6c7280">// don\'t touch it</span><br>}<br><br><span style="color:#a5e88b">// it works on my machine 🤷</span>');
    this.reacts = E.el(this.card, 'div', 'left:20px;top:384px;font-size:18px;color:#6b7180', '👍❤️ 1.2K');
    this.like = E.el(this.card, 'div', 'left:20px;top:470px;width:150px;height:52px;border-radius:14px;background:#f1f2f6;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;gap:8px', '👍 Like');
    this.tray = E.el(st, 'div', 'left:50px;top:378px;width:460px;height:72px;border-radius:36px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.18);transform-origin:15% 100%;z-index:10;opacity:0');
    this.emo = ['👍', '❤️', '😂', '😮', '😢', '😡'].map((e, i) => E.el(st, 'div', `left:${70 + i * 68}px;top:384px;width:60px;height:60px;font-size:46px;text-align:center;line-height:60px;z-index:11;transform-origin:50% 100%;opacity:0`, e));
    this.tip = E.el(st, 'div', 'left:0;top:330px;padding:4px 10px;border-radius:10px;background:#15171c;color:#fff;font-size:14px;font-weight:700;opacity:0;z-index:12;white-space:nowrap');
    this.fly = E.el(st, 'div', 'left:0;top:0;font-size:60px;opacity:0;z-index:13');
    this.burst = E.burst(st, 16, 26, ['😂', '🤣', '✨']);
    this.burst2 = E.burst(st, 16, 27, ['😮', '✨', '💫']);
  },
  render(t) {
    const [cx, cy] = E.cur(t);
    const open = (t > 1.4 && t < 5.3) || (t > 7.0 && t < 8.6);
    const o0 = t < 6 ? 1.4 : 7.0, o1 = t < 6 ? 5.3 : 8.6;
    const op = E.ease.back(E.seg(t, o0, o0 + .3)) * (1 - E.seg(t, o1, o1 + .2));
    this.tray.style.opacity = open || (t > o1 && t < o1 + .2) ? Math.min(1, op * 1.5) : 0;
    this.tray.style.transform = `scale(${Math.max(0, op)})`;
    const names = ['Like', 'Love', 'Haha', 'Wow', 'Sad', 'Angry'];
    let hov = -1;
    this.emo.forEach((e, i) => {
      const ap = E.ease.elastic(E.seg(t, o0 + .05 + i * .05, o0 + .6 + i * .05)) * (1 - E.seg(t, o1, o1 + .15));
      const ex = 70 + i * 68 + 30;
      const near = open && Math.abs(cx - ex) < 34 && cy < 450 ? 1 : 0;
      if (near) hov = i;
      e.style.opacity = open || (t > o1 && t < o1 + .15) ? 1 : 0;
      const wig = i === 2 ? Math.sin(t * 20) * 6 : i === 5 ? Math.sin(t * 40) * 3 : 0;
      e.style.transform = `translateY(${(1 - ap) * 40 - near * 26}px) scale(${Math.max(0, ap) * (1 + near * .6)}) rotate(${near ? wig : 0}deg)`;
    });
    this.tip.style.opacity = hov >= 0 ? 1 : 0;
    if (hov >= 0) { this.tip.textContent = names[hov]; this.tip.style.transform = `translateX(${70 + hov * 68 + 30 - this.tip.offsetWidth / 2}px)`; }
    // fly chosen reaction to the post
    const fl = (t0, emoji, b) => {
      const p = E.seg(t, t0, t0 + .6);
      if (t < t0 || t > t0 + 1.2) return false;
      const x = E.lerp(cx - 30, 120, E.ease.inOut(p)), y = E.lerp(cy - 50, 200, p) - Math.sin(p * Math.PI) * 120;
      this.fly.textContent = emoji; this.fly.style.opacity = 1 - E.seg(t, t0 + .9, t0 + 1.2);
      this.fly.style.transform = `translate(${x}px,${y}px) scale(${1 + Math.sin(p * Math.PI) * .8 + (p >= 1 ? E.bump(t, t0 + .6, .3) * .6 : 0)}) rotate(${p * 360}deg)`;
      return true;
    };
    if (!fl(5.3, '😂') && !fl(8.6, '😮')) this.fly.style.opacity = 0;
    E.renderBurst(this.burst, t, 5.9, 150, 230, 300);
    E.renderBurst(this.burst2, t, 9.2, 150, 230, 300);
    const cur = t > 8.6 ? '😮 Wow' : t > 5.3 ? '😂 Haha' : '👍 Like';
    this.like.textContent = cur;
    this.like.style.color = t > 5.3 ? '#f59e0b' : '#15171c';
    this.like.style.transform = `scale(${1 + E.bump(t, 5.9, .3) * .15 + E.bump(t, 9.2, .3) * .15})`;
    this.reacts.textContent = t > 8.6 ? '😮😂👍❤️ 1.2K' : t > 5.9 ? '😂👍❤️ 1.2K' : '👍❤️ 1.2K';
  }
};
