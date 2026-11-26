# 29 · Do NOT Press This Button ⚠️

A website where one button turns on gravity and everything falls. Thank goodness for Undo.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
/* Gravity button: every element becomes a falling body */
const bodies = [...document.querySelectorAll('.page > *')]
  .map(el => ({ el, y: 0, vy: 0, r: 0,
    vr: (Math.random() - .5) * 8,
    floor: innerHeight - el.getBoundingClientRect().bottom }));

danger.onclick = () => requestAnimationFrame(step);

function step() {
  for (const b of bodies) {
    b.vy += 0.9;                       // gravity
    b.y += b.vy; b.r += b.vr;
    if (b.y > b.floor) {               // bounce
      b.y = b.floor; b.vy *= -0.35; b.vr *= .6;
    }
    b.el.style.transform =
      `translateY(${b.y}px) rotate(${b.r}deg)`;
  }
  if (!undone) requestAnimationFrame(step);
}
undo.onclick = () => {
  undone = true;
  bodies.forEach(b => b.el.animate(
    [{ transform: b.el.style.transform }, { transform: 'none' }],
    { duration: 900, easing: 'ease-in-out', fill: 'forwards' }));
};
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
