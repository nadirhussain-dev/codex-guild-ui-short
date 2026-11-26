// Add to cart arc + runaway cart
window.SCENE = {
  dur: 16,
  hook: 'WAIT FOR THE 5TH ITEM 🛒',
  title: 'ADD-TO-CART ANIMATION (WITH A TWIST)',
  outro: 'CART LEFT WITHOUT YOU 🛒💨',
  cursor: [[0, 520, 560], [1.0, 118, 520], [2.8, 118, 520], [3.2, 320, 520], [4.8, 320, 520], [5.2, 522, 520], [6.8, 522, 520], [7.2, 118, 520], [8.8, 118, 520], [9.2, 320, 520], [16, 330, 540]],
  clicks: [1.3, 3.4, 5.4, 7.4, 9.5],
  code: `
function addToCart(btn) {
  const img = btn.closest('.card').querySelector('.img');
  const a = img.getBoundingClientRect();
  const b = cart.getBoundingClientRect();
  const clone = img.cloneNode(true);
  document.body.append(clone);
  clone.animate([
    { transform: \`translate(\${a.x}px,\${a.y}px)\` },
    { transform: \`translate(\${(a.x+b.x)/2}px,
        \${a.y-120}px) scale(.7) rotate(180deg)\` },
    { transform: \`translate(\${b.x}px,\${b.y}px)
        scale(.3) rotate(360deg)\` }
  ], { duration: 700, easing: 'ease-in-out' })
  .onfinish = () => {
    clone.remove();
    badge.textContent = ++count;
    cart.animate([{ scale: 1.3 }, { scale: 1 }], 300);
    if (count >= 5) cart.classList.add('drive-away');
  };
}`,
  build(st) {
    this.sfx = this.clicks.flatMap((c, i) => [[c, 'click'], [c + .05, 'whoosh'], [c + .7, i < 4 ? 'coin' : 'boom']]).concat([[10.8, 'wobble'], [11.2, 'whoosh'], [13.4, 'thud'], [13.6, 'success']]);
    E.el(st, 'div', 'left:28px;top:24px;font-weight:700;font-size:26px', 'Shop');
    E.el(st, 'div', 'left:28px;top:58px;font-size:15px;color:#6b7180', 'Free shipping over $50');
    this.cart = E.el(st, 'div', 'left:540px;top:16px;width:70px;height:70px;font-size:48px;display:flex;align-items:center;justify-content:center;z-index:20', '🛒');
    this.badge = E.el(st, 'div', 'left:592px;top:14px;min-width:28px;height:28px;padding:0 6px;border-radius:14px;background:#ef4444;color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;z-index:21;opacity:0', '0');
    this.prods = [['👟', 'Sneakers', '$89', '#ffe0e0'], ['🎧', 'Headphones', '$129', '#e0ecff'], ['⌚', 'Watch', '$199', '#e6ffe8']].map((p, i) => {
      const c = E.el(st, 'div', `left:${28 + i * 202}px;top:110px;width:182px;height:450px;border-radius:18px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.06)`);
      E.el(c, 'div', `left:12px;top:12px;width:158px;height:200px;border-radius:14px;background:${p[3]};display:flex;align-items:center;justify-content:center;font-size:90px`, p[0]);
      E.el(c, 'div', 'left:14px;top:228px;font-weight:700;font-size:18px', p[1]);
      E.el(c, 'div', 'left:14px;top:256px;font-size:16px;color:#6b7180', '★★★★★');
      E.el(c, 'div', 'left:14px;top:290px;font-weight:800;font-size:24px', p[2]);
      const b = E.el(c, 'div', 'left:14px;top:384px;width:154px;height:50px;border-radius:12px;background:#15171c;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:16px', 'Add to cart');
      return { c, b, e: p[0] };
    });
    this.fly = this.clicks.map((c, i) => E.el(st, 'div', 'left:0;top:0;font-size:60px;opacity:0;z-index:30', this.prods[[0, 1, 2, 0, 1][i]].e));
    this.dust = E.burst(st, 16, 77, ['💨', '💨', '✨']);
    this.toast = E.toast(st);
  },
  render(t) {
    const C = this.clicks;
    const order = [0, 1, 2, 0, 1];
    let n = 0;
    C.forEach((c, i) => {
      const f = this.fly[i], p = this.prods[order[i]];
      const pr = E.seg(t, c, c + .7);
      const sx = 28 + order[i] * 202 + 60, sy = 170;
      const x = E.lerp(sx, 545, E.ease.inOut(pr)), y = E.lerp(sy, 20, pr) - Math.sin(pr * Math.PI) * 110;
      f.style.opacity = t > c && pr < 1 ? 1 : 0;
      f.style.transform = `translate(${x}px,${y}px) scale(${1 - pr * .65}) rotate(${pr * 360}deg)`;
      if (pr >= 1) n++;
    });
    this.prods.forEach((p, i) => {
      const recent = C.some((c, k) => order[k] === i && t > c && t < c + 1.2);
      p.b.textContent = recent ? 'Added ✓' : 'Add to cart';
      p.b.style.background = recent ? '#16a34a' : '#15171c';
      p.b.style.transform = `scale(${1 - C.reduce((a, c, k) => a + (order[k] === i ? E.bump(t, c - .05, .2) : 0), 0) * .08})`;
    });
    this.badge.style.opacity = n > 0 ? 1 : 0;
    this.badge.textContent = n;
    const lastHit = C.map(c => c + .7).filter(c => t > c).pop() || -9;
    this.badge.style.transform = `scale(${1 + E.bump(t, lastHit, .3) * .5})`;
    // 5th item: cart overloads and drives away, then returns
    let cx = 0, cy = 0, rot = 0, cs = 1;
    cs += E.bump(t, lastHit, .3) * .3;
    if (t > 10.2) {
      cs = 1 + E.seg(t, 10.2, 10.8) * .2; rot = Math.sin(t * 50) * 6 * E.seg(t, 10.2, 10.8);
      const go = E.ease.in(E.seg(t, 11.0, 11.8));
      cx = -go * 700; cy = go * 0; rot += go * -15;
      if (t > 12.6) { const back = E.ease.out(E.seg(t, 12.6, 13.4)); cx = 700 * (1 - back); rot = 0; }
    }
    this.cart.style.transform = `translate(${cx}px,${cy}px) rotate(${rot}deg) scale(${cs}) scaleX(${t > 11 && t < 12.6 ? 1 : t > 12.6 && t < 13.4 ? -1 : 1})`;
    this.badge.style.marginLeft = cx + 'px';
    E.renderBurst(this.dust, t, 11.0, 560, 50, 300);
    let msg = '';
    if (t > 10.3 && t < 11.0) msg = 'Cart is too full 😵';
    if (t >= 11.0 && t < 12.6) msg = 'Cart drove away 🛒💨';
    if (t >= 13.4) msg = 'Cart is back. Checkout? 💳';
    E.showToast(this.toast, t, 10.3, 15.9, msg);
  }
};
