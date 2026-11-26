// Copy button that swallows text
window.SCENE = {
  dur: 15,
  hook: 'CTRL+C BUT YOU CAN SEE IT 📋',
  title: 'A COPY BUTTON THAT EATS TEXT',
  outro: 'COPY THIS IDEA 😉 FOLLOW',
  cursor: [[0, 520, 560], [1.2, 540, 132], [7.0, 540, 132], [7.6, 320, 400], [15, 320, 400]],
  clicks: [1.5, 7.7],
  sfx: [[1.5, 'click'], ...Array.from({ length: 14 }, (_, i) => [1.7 + i * .12, 'tick']), [3.6, 'chomp'], [4.0, 'burp'], [4.3, 'ding'],
    [7.7, 'click'], ...Array.from({ length: 14 }, (_, i) => [7.9 + i * .1, 'blip']), [9.8, 'success']],
  code: `
async function copyWithStyle(block) {
  const text = block.innerText;
  await navigator.clipboard.writeText(text);
  const chars = splitIntoSpans(block);       // one span per char
  const target = clipIcon.getBoundingClientRect();
  chars.forEach((span, i) => {
    const r = span.getBoundingClientRect();
    span.animate([
      { transform: 'none' },
      { transform: \`translate(\${target.x - r.x}px,
          \${target.y - r.y}px) scale(0) rotate(270deg)\` }
    ], { duration: 600, delay: i * 8,
         easing: 'cubic-bezier(.6,-0.3,.7,0)',
         fill: 'forwards' });
  });
  clipIcon.classList.add('gulp');
  toast('Copied! 📋');
}
pasteBox.addEventListener('paste', e => sprayChars(e));`,
  build(st) {
    E.header(st, 'snippet.js', 'Click copy. Watch closely.');
    this.block = E.el(st, 'div', 'left:30px;top:110px;width:580px;height:170px;border-radius:16px;background:#1d1e22;z-index:1');
    this.clip = E.el(st, 'div', 'left:508px;top:100px;width:66px;height:66px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;font-size:36px;z-index:10', '📋');
    this.line = ['const vibe = "immaculate";', 'console.log(vibe);', '// it just works ✨'];
    this.chars = [];
    const r = E.rng(3);
    this.line.forEach((ln, li) => [...ln].forEach((ch, ci) => {
      const e = E.el(st, 'div', `left:0;top:0;font-family:'JetBrains Mono',monospace;font-size:21px;color:${li === 2 ? '#6c7280' : ['#ff7ab2', '#d6d8de', '#a5e88b'][ci % 3 === 0 && li === 0 ? 0 : ci > 13 && li === 0 ? 2 : 1]};z-index:5;white-space:pre`, ch);
      this.chars.push({ e, x: 56 + ci * 12.7, y: 140 + li * 40, d: r() * .4, k: this.chars.length });
    }));
    this.paste = E.el(st, 'div', 'left:30px;top:330px;width:580px;height:170px;border-radius:16px;border:3px dashed #c9ced8;background:#fff;z-index:1');
    this.ph = E.el(this.paste, 'div', 'left:0;top:68px;width:574px;text-align:center;color:#a0a6b4;font-size:18px', 'Click to paste');
    this.toast = E.toast(st);
  },
  render(t) {
    const N = this.chars.length;
    this.chars.forEach(c => {
      const t0 = 1.7 + c.k / N * 1.6;
      const p = E.seg(t, t0, t0 + .5);
      const back = E.seg(t, 7.9 + c.k / N * 1.5, 8.4 + c.k / N * 1.5);
      let x = c.x, y = c.y, s = 1, r = 0, o = 1;
      if (t < 7.9 + c.k / N * 1.5) {
        if (p > 0) { x = E.lerp(c.x, 530, E.ease.in(p)); y = E.lerp(c.y, 122, E.ease.in(p)) - Math.sin(p * Math.PI) * 40; s = 1 - p * .9; r = p * 270; o = p >= 1 ? 0 : 1; }
      } else { // spray into paste box
        const q = E.ease.out(back);
        x = E.lerp(530, c.x, q); y = E.lerp(122, c.y + 220, q) - Math.sin(q * Math.PI) * 60; s = .1 + .9 * q; r = (1 - q) * -270; o = 1;
      }
      c.e.style.opacity = o;
      c.e.style.filter = t >= 7.9 + c.k / N * 1.5 ? 'brightness(.35) saturate(2)' : 'none';
      c.e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    });
    const gulp = t > 1.7 && t < 3.6 ? 1 + Math.abs(Math.sin(t * 18)) * .12 : 1;
    this.clip.style.transform = `scale(${gulp + E.bump(t, 3.6, .4) * .35}) rotate(${E.shake(t, 3.6, .5, 10)}deg)`;
    this.clip.textContent = t > 3.6 && t < 7.6 ? '😋' : t > 7.8 && t < 9.6 ? '🤮' : '📋';
    this.ph.style.opacity = t < 7.8 ? 1 : 0;
    this.paste.style.borderColor = t > 9.6 ? '#16a34a' : t > 7.7 ? '#3b6cff' : '#c9ced8';
    this.paste.style.background = t > 9.6 ? '#f0fff4' : '#fff';
    if (t < 7.6) E.showToast(this.toast, t, 4.0, 7.4, 'Copied! 📋 (it was delicious)');
    else E.showToast(this.toast, t, 9.8, 14.8, 'Pasted ✅ 64 characters');
  }
};
