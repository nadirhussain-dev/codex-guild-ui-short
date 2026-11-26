# 28 · Changing Themes Should Be Messy 🎨

A theme color picker where a paint bucket pours the new color over the whole app.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.paint {
  position: fixed; inset: 0;
  background: var(--color);
  clip-path: circle(0 at 50% 0);
  transition: clip-path 1s cubic-bezier(.6,0,.3,1);
}
.paint.pour { clip-path: circle(150% at 50% 10%); }
.bucket { rotate: 0deg; transition: rotate .2s; }
.bucket.tip { rotate: 120deg; }
.stream { height: 0; transition: height .2s ease-in; }
.bucket.tip + .stream { height: 100vh; }

swatches.forEach(sw => sw.onclick = async () => {
  bucket.classList.add('tip');
  const layer = Object.assign(document.createElement('div'),
    { className: 'paint' });
  layer.style.setProperty('--color', sw.dataset.color);
  document.body.prepend(layer);
  requestAnimationFrame(() => layer.classList.add('pour'));
  await wait(1000);
  document.documentElement.style
    .setProperty('--accent', sw.dataset.color);
  bucket.classList.remove('tip');
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
