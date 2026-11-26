# 04 · Don't Spam This Like Button ❤️💥

A like button that grows every time you click… until it explodes.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.like svg path { fill: none; stroke: currentColor; }
.like.on svg path { fill: #ff2d55; stroke: #ff2d55; }
.like.on { animation: pop .25s cubic-bezier(.3,2,.6,1); }
@keyframes pop { 50% { transform: scale(1.35); } }
.like.charging {
  animation: rumble .05s infinite;
  filter: drop-shadow(0 0 24px #ff2d55);
}

let clicks = 0, timer;
like.addEventListener('click', () => {
  clicks++;
  like.classList.add('on');
  like.style.scale = 1 + clicks * .1;
  burst(like, ['❤️', '💖', '💕']);
  clearTimeout(timer);
  timer = setTimeout(() => clicks = 0, 600);
  if (clicks > 15) {
    like.classList.add('charging');
    setTimeout(() => explode(like, 60), 1500);
  }
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
