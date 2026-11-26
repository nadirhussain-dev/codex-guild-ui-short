// Input with a face (validation)
window.SCENE = {
  dur: 15,
  hook: 'THIS INPUT JUDGES YOUR EMAIL 😤',
  title: 'FORM VALIDATION WITH FEELINGS',
  outro: 'BE NICE TO YOUR INPUTS 🥹',
  cursor: [[0, 520, 560], [1.0, 260, 260], [15, 270, 270]],
  clicks: [1.2],
  sfx: [[1.2, 'click'], ...Array.from({ length: 8 }, (_, i) => [1.5 + i * .16, 'type']), [3.0, 'error'], [3.1, 'wobble'],
    ...Array.from({ length: 4 }, (_, i) => [5.0 + i * .12, 'type']), ...Array.from({ length: 10 }, (_, i) => [6.2 + i * .15, 'type']), [8.0, 'success'], [8.2, 'sparkle'], [9.5, 'error'], [11.0, 'bubble']],
  code: `
.field { --mood: 0; }      /* -1 angry · 0 meh · 1 happy */
.field .brow {
  rotate: calc(var(--mood) * -20deg);
  translate: 0 calc(var(--mood) * -3px);
}
.field.invalid { border-color: #ef4444;
  animation: no .5s cubic-bezier(.36,.07,.19,.97); }
@keyframes no {
  20%, 60% { rotate: -2deg; } 40%, 80% { rotate: 2deg; }
}
.field.valid { border-color: #22c55e; }
.field.valid .cheeks { opacity: 1; }

const isEmail = v => /^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(v);
input.addEventListener('input', () => {
  const v = input.value;
  const mood = !v ? 0 : isEmail(v) ? 1 : -1;
  field.style.setProperty('--mood', mood);
  field.classList.toggle('invalid', mood < 0);
  field.classList.toggle('valid', mood > 0);
  hint.textContent = hints[mood + 1];
});`,
  build(st) {
    E.header(st, 'Newsletter', 'Enter your email. The input is watching.');
    this.f = E.el(st, 'div', 'left:50px;top:220px;width:540px;height:84px;border-radius:20px;background:#fff;border:3px solid #dde1ea;transform-origin:50% 50%');
    this.tx = E.el(this.f, 'div', 'left:22px;top:26px;font-size:24px;color:#a0a6b4;white-space:nowrap', 'you@email.com');
    this.caret = E.el(this.f, 'div', 'left:22px;top:24px;width:2px;height:32px;background:#3b6cff');
    const face = this.face = E.el(this.f, 'div', 'left:420px;top:8px;width:110px;height:64px');
    this.eyes = [20, 66].map(x => { const e = E.el(face, 'div', `left:${x}px;top:22px;width:24px;height:24px;border-radius:50%;background:#15171c`); E.el(e, 'div', 'left:5px;top:4px;width:8px;height:8px;border-radius:50%;background:#fff'); return e; });
    this.brows = [[16, 1], [62, -1]].map(([x]) => E.el(face, 'div', `left:${x}px;top:8px;width:32px;height:6px;border-radius:3px;background:#15171c`));
    this.cheeks = [8, 82].map(x => E.el(face, 'div', `left:${x}px;top:46px;width:20px;height:10px;border-radius:50%;background:#ff8fab;opacity:0`));
    this.mouth = E.el(face, 'div', 'left:43px;top:48px;width:24px;height:10px;border:4px solid #15171c;border-top:none;border-radius:0 0 14px 14px');
    this.hint = E.el(st, 'div', 'left:56px;top:320px;font-size:19px;font-weight:600');
    this.btn = E.el(st, 'div', 'left:50px;top:400px;width:540px;height:64px;border-radius:18px;background:#c9ced8;color:#fff;font-size:20px;font-weight:800;display:flex;align-items:center;justify-content:center', 'Subscribe');
    this.hearts = E.burst(st, 16, 8, ['💚', '💖', '✨']);
  },
  render(t) {
    let v = '';
    if (t > 1.5) v = 'john@gma'.slice(0, Math.floor((t - 1.5) / .16) + 1);
    if (t > 5.0) v = 'john@gma'.slice(0, Math.max(4, 8 - Math.floor((t - 5.0) / .12) - 1));
    if (t > 6.2) v = 'john' + '@gmail.com'.slice(0, Math.floor((t - 6.2) / .15) + 1);
    if (t > 9.3 && t < 10.8) v = 'john@gmail.com' + ' 🤡'.slice(0, t > 9.5 ? 3 : 0);
    if (t >= 10.8) v = 'john@gmail.com';
    const valid = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
    let mood = !v ? 0 : valid ? 1 : (v.includes('@') ? -1 : 0);
    if (t > 1.5 && t < 3.0 && !valid) mood = -.3;
    this.tx.textContent = v || 'you@email.com'; this.tx.style.color = v ? '#15171c' : '#a0a6b4';
    this.caret.style.left = (23 + (v ? this.tx.offsetWidth : 0)) + 'px';
    this.caret.style.opacity = t * 2 % 1 < .6 ? 1 : 0;
    this.f.style.borderColor = mood < -.5 ? '#ef4444' : mood > .5 ? '#22c55e' : '#3b6cff';
    const no = E.shake(t, 3.0, .7, 4, 30) + E.shake(t, 9.5, .7, 4, 30);
    this.f.style.transform = `rotate(${no}deg) translateX(${no * 3}px)`;
    this.f.style.background = mood < -.5 ? '#fff5f5' : mood > .5 ? '#f3fff6' : '#fff';
    this.brows[0].style.transform = `rotate(${mood * -18}deg) translateY(${mood * -3}px)`;
    this.brows[1].style.transform = `rotate(${mood * 18}deg) translateY(${mood * -3}px)`;
    const look = Math.min(1, (v.length / 16)) * 6 - 3;
    this.eyes.forEach(e => e.style.transform = `translateX(${-4 + (mood > .5 ? 0 : -look)}px) scaleY(${(t % 3.1 < .12) ? .1 : mood > .5 ? .75 : 1})`);
    this.cheeks.forEach(c => c.style.opacity = mood > .5 ? 1 : 0);
    this.mouth.style.borderRadius = mood < -.5 ? '14px 14px 0 0' : '0 0 14px 14px';
    this.mouth.style.borderTop = mood < -.5 ? '4px solid #15171c' : 'none';
    this.mouth.style.borderBottom = mood < -.5 ? 'none' : '4px solid #15171c';
    this.mouth.style.width = (mood > .5 ? 30 : 24) + 'px'; this.mouth.style.height = (mood > .5 ? 14 : 10) + 'px';
    this.mouth.style.marginTop = mood < -.5 ? '4px' : '0';
    let h = 'Type your email 👀', hc = '#6b7180';
    if (mood < -.5) { h = v.includes('🤡') ? 'Excuse me?? Remove the clown 🤡😤' : 'That is NOT an email 😤'; hc = '#ef4444'; }
    else if (mood > .5) { h = 'Perfect. I love it 🥹'; hc = '#16a34a'; }
    else if (v) h = 'Hmm… keep going 🤨';
    this.hint.textContent = h; this.hint.style.color = hc;
    this.btn.style.background = mood > .5 ? '#16a34a' : '#c9ced8';
    E.renderBurst(this.hearts, t, 8.0, 520, 260, 400);
  }
};
