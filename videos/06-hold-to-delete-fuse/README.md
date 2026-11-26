# 06 · Hold to Delete… If You Dare 💣

A hold-to-delete button with a burning fuse. Let go early and it fizzles out. Hold too long… BOOM.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.danger { --p: 0; position: relative; }
.fuse {
  background: linear-gradient(90deg,
    #3a2a1a calc(var(--p) * 100%), #c9a36b 0);
}
.spark { left: calc(var(--p) * 100%); }
.danger.armed .bomb { animation: blink .15s infinite; }

let p = 0, raf;
function burn() {
  p = Math.min(1, p + 0.004);
  btn.style.setProperty('--p', p);
  btn.classList.toggle('armed', p > .8);
  if (p === 1) return explode();
  raf = requestAnimationFrame(burn);
}
btn.addEventListener('pointerdown', burn);
btn.addEventListener('pointerup', () => {
  cancelAnimationFrame(raf);
  puffSmoke(); p = 0;              // fuse goes out
  btn.style.setProperty('--p', 0);
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
