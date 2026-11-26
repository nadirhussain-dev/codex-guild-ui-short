// 3D credit card form
window.SCENE = {
  dur: 18,
  hook: 'THE CHECKOUT FORM EVERYONE COPIES 💳',
  title: 'LIVE 3D CREDIT CARD PREVIEW',
  outro: 'PAYMENT SUCCESSFUL 💸 FOLLOW',
  cursor: [[0, 520, 570], [1.0, 200, 368], [4.6, 200, 368], [4.9, 200, 436], [6.8, 200, 436], [7.1, 420, 436], [8.6, 420, 436], [9.0, 540, 436], [10.6, 540, 436], [11.2, 320, 520], [18, 330, 540]],
  clicks: [1.1, 5.0, 7.2, 9.1, 11.4],
  code: `
.card { transform-style: preserve-3d;
  transition: transform .6s cubic-bezier(.4,.2,.2,1); }
.card .front, .card .back { backface-visibility: hidden; }
.card .back { transform: rotateY(180deg); }
.card.flipped { transform: rotateY(180deg); }
.brand { scale: 0; transition: scale .4s cubic-bezier(.3,1.8,.5,1); }
.brand.show { scale: 1; }

const brands = { 4: 'VISA', 5: 'MASTERCARD', 3: 'AMEX' };
number.addEventListener('input', e => {
  const v = e.target.value.replace(/\\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  preview.num.textContent = v.padEnd(16, '#')
    .replace(/(.{4})/g, '$1 ');
  brand.textContent = brands[v[0]] ?? '';
  brand.classList.toggle('show', !!brands[v[0]]);
});
cvv.addEventListener('focus', () => card.classList.add('flipped'));
cvv.addEventListener('blur',  () => card.classList.remove('flipped'));`,
  build(st) {
    const typ = (t0, n, g) => Array.from({ length: n }, (_, i) => [t0 + i * g, 'type']);
    this.sfx = [[1.1, 'click'], ...typ(1.3, 16, .17), [1.6, 'sparkle'], [5.0, 'click'], ...typ(5.2, 9, .16), [7.2, 'click'], ...typ(7.4, 4, .2),
      [9.1, 'click'], [9.15, 'whoosh'], ...typ(9.5, 3, .25), [11.4, 'click'], [11.5, 'whoosh'], [12.4, 'coin'], [12.6, 'success']];
    E.header(st, 'Checkout', 'Total: $49.00');
    this.scene3d = E.el(st, 'div', 'left:150px;top:90px;width:340px;height:210px;perspective:900px;z-index:5');
    this.card = E.el(this.scene3d, 'div', 'left:0;top:0;width:340px;height:210px;transform-style:preserve-3d');
    const face = 'left:0;top:0;width:340px;height:210px;border-radius:18px;backface-visibility:hidden;color:#fff;overflow:hidden';
    this.front = E.el(this.card, 'div', face + ';background:linear-gradient(135deg,#1e3c72,#2a5298 50%,#6a11cb)');
    E.el(this.front, 'div', 'left:24px;top:26px;width:46px;height:34px;border-radius:7px;background:linear-gradient(135deg,#ffe08a,#c9a227)');
    this.brand = E.el(this.front, 'div', 'right:22px;top:20px;font-size:30px;font-weight:900;font-style:italic;letter-spacing:1px;opacity:0', 'VISA');
    this.num = E.el(this.front, 'div', 'left:24px;top:96px;font-family:"JetBrains Mono",monospace;font-size:24px;letter-spacing:2px;white-space:pre', '#### #### #### ####');
    this.name = E.el(this.front, 'div', 'left:24px;top:160px;font-size:15px;font-weight:600;letter-spacing:1px', 'FULL NAME');
    this.exp = E.el(this.front, 'div', 'right:24px;top:160px;font-size:15px;font-weight:600', 'MM/YY');
    this.shine = E.el(this.front, 'div', 'left:-200px;top:0;width:120px;height:210px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg)');
    this.back = E.el(this.card, 'div', face + ';background:linear-gradient(135deg,#2a5298,#1e3c72);transform:rotateY(180deg)');
    E.el(this.back, 'div', 'left:0;top:30px;width:340px;height:44px;background:#111');
    E.el(this.back, 'div', 'left:24px;top:100px;width:220px;height:40px;background:#e9ecf2;border-radius:4px');
    this.cvv = E.el(this.back, 'div', 'left:254px;top:100px;width:62px;height:40px;border-radius:4px;background:#fff;color:#111;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center', '');
    const inp = (x, y, w, ph) => { const b = E.el(st, 'div', `left:${x}px;top:${y}px;width:${w}px;height:52px;border-radius:12px;background:#fff;border:2px solid #dde1ea`); const tx = E.el(b, 'div', 'left:14px;top:14px;font-size:17px;color:#a0a6b4;white-space:nowrap', ph); return { b, tx, ph }; };
    this.fNum = inp(60, 342, 520, 'Card number'); this.fName = inp(60, 410, 290, 'Name on card'); this.fExp = inp(362, 410, 110, 'MM/YY'); this.fCvv = inp(484, 410, 96, 'CVV');
    this.pay = E.el(st, 'div', 'left:60px;top:490px;width:520px;height:58px;border-radius:14px;background:#15171c;color:#fff;font-weight:800;font-size:19px;display:flex;align-items:center;justify-content:center', 'Pay $49.00');
    this.slot = E.el(st, 'div', 'left:130px;top:72px;width:380px;height:14px;border-radius:7px;background:#15171c;opacity:0;z-index:6');
    this.conf = E.confetti(st, 60, 21);
  },
  render(t) {
    const ty = (s, t0, g) => t > t0 ? s.slice(0, Math.floor((t - t0) / g) + 1) : '';
    const n = ty('4242424242424242', 1.3, .17), nm = ty('ALI KHAN', 5.2, .16).toUpperCase(), ex = ty('0928', 7.4, .2), cv = ty('123', 9.5, .25);
    const fmtN = n.padEnd(16, '#').replace(/(.{4})/g, '$1 ').trim();
    this.num.textContent = fmtN;
    this.name.textContent = nm || 'FULL NAME';
    this.exp.textContent = ex ? (ex.slice(0, 2) + (ex.length > 2 ? '/' + ex.slice(2) : '')) : 'MM/YY';
    this.cvv.textContent = cv;
    const bp = E.ease.back(E.seg(t, 1.5, 1.9));
    this.brand.style.opacity = bp; this.brand.style.transform = `scale(${bp}) rotate(${(1 - bp) * -30}deg)`;
    this.fNum.tx.textContent = n ? n.replace(/(.{4})/g, '$1 ').trim() : this.fNum.ph;
    this.fName.tx.textContent = nm ? nm.replace(/\B\w/g, c => c.toLowerCase()) : this.fName.ph;
    this.fExp.tx.textContent = ex ? this.exp.textContent : this.fExp.ph;
    this.fCvv.tx.textContent = cv ? '•'.repeat(cv.length) : this.fCvv.ph;
    [[this.fNum, n, 1.1, 5.0], [this.fName, nm, 5.0, 7.2], [this.fExp, ex, 7.2, 9.1], [this.fCvv, cv, 9.1, 11.4]].forEach(([f, v, a, b]) => {
      f.tx.style.color = v ? '#15171c' : '#a0a6b4'; f.b.style.borderColor = t > a && t < b ? '#3b6cff' : '#dde1ea';
    });
    // flip for CVV
    const flip = E.ease.inOut(E.seg(t, 9.1, 9.6)) * (1 - E.ease.inOut(E.seg(t, 10.8, 11.3)));
    const tilt = Math.sin(t * 1.2) * 6;
    // pay: card slides up into slot
    const pay = E.ease.in(E.seg(t, 11.6, 12.4));
    this.slot.style.opacity = E.seg(t, 11.4, 11.6) * (1 - E.seg(t, 12.6, 13));
    this.card.style.transform = `translateY(${-pay * 240}px) rotateY(${flip * 180 + tilt * (1 - pay)}deg) rotateX(${tilt * .5}deg)`;
    this.scene3d.style.clipPath = t > 11.5 ? 'inset(-10px -40px 0 -40px)' : 'none';
    this.scene3d.style.overflow = 'visible';
    if (t > 11.5) this.scene3d.style.clipPath = `polygon(-50px ${-10 + 0}px, 400px -10px, 400px 400px, -50px 400px)`;
    this.shine.style.transform = `translateX(${((t * 160) % 900)}px) skewX(-20deg)`;
    const done = t > 12.5;
    this.pay.textContent = done ? 'Paid ✓' : t > 11.4 ? 'Processing…' : 'Pay $49.00';
    this.pay.style.background = done ? '#16a34a' : '#15171c';
    E.renderConfetti(this.conf, t, 12.5);
  }
};
