# 18 · Loading Screens Can Be Fun 🐍

A loader where a snake eats the progress dots… and the Cancel button.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.track { offset-path: path("M0 0 H468 V60 H0 V120
  H468 V180 H0"); }
.snake .seg {
  offset-path: inherit;
  offset-distance: calc(var(--p) * 1% - var(--i) * 2%);
  transition: offset-distance .2s linear;
}
.dot.eaten { scale: 0; transition: scale .15s; }

const segs = [];
function grow() {
  const s = document.createElement('i');
  s.className = 'seg';
  s.style.setProperty('--i', segs.length);
  snake.append(s); segs.push(s);
}
xhr.upload.onprogress = e => {
  const p = e.loaded / e.total * 100;
  snake.style.setProperty('--p', p);
  dots.forEach((d, i) => {
    if (i / dots.length * 100 < p && !d.classList
      .contains('eaten')) { d.classList.add('eaten'); grow(); }
  });
};
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
