# 03 · Dark Mode, But You Pull a Cord 💡 (Pull HARDER 😈)

A dark mode switch you control with a pull cord. Pull it too hard and you unlock disco mode.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.cord {
  height: var(--len, 160px);
  transition: height .6s cubic-bezier(.3,2.2,.5,1);
}
.cord:active { --len: 240px; transition: none; }
body { transition: background .4s, color .4s; }
body.dark { background: #111318; color: #e8eaf0; }

let pulls = 0, start = 0;
cord.addEventListener('pointerdown', e => start = e.y);
cord.addEventListener('pointerup', e => {
  const force = e.y - start;
  if (force > 300) return disco();      // pull HARD
  document.body.classList.toggle('dark');
});
function disco() {
  document.body.classList.add('disco');
  ball.animate([{ top: '-120px' }, { top: '40px' }],
    { duration: 800, easing: 'ease-out' });
}
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
