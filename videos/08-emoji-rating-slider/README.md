# 08 · This Rating Slider Has Feelings 😡➡️😍

A feedback slider with a live face that morphs from furious to in love as you drag.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.face { --v: 50; }   /* 0 = furious, 100 = in love */
.face .mouth {
  d: path("M60 120 Q100 calc(...) 140 120");
}
.face .brow.l { rotate: calc((50 - var(--v)) * .5deg); }
.face .brow.r { rotate: calc((var(--v) - 50) * .5deg); }
.card { background: hsl(calc(var(--v) * 1.2) 90% 85%); }

const labels = ['Furious','Meh','Okay','Good','In love'];
range.addEventListener('input', () => {
  const v = +range.value;
  face.style.setProperty('--v', v);
  // morph the smile with a quadratic curve
  const y = 100 + (v - 50) * 0.8;
  mouth.setAttribute('d', `M60 120 Q100 ${y} 140 120`);
  label.textContent = labels[Math.min(4, v / 20 | 0)];
  face.classList.toggle('hearts', v > 95);
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
