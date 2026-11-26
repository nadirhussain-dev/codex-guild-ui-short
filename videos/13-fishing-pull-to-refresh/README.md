# 13 · Pull to Refresh… But It's Fishing 🎣

Pull-to-refresh where you literally fish for new posts. First try: a boot. Second try: fresh posts.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.feed { transform: translateY(var(--pull, 0px)); }
.pond { height: var(--pull, 0px); overflow: hidden;
  background: linear-gradient(#bfe6ff, #3a8fd6); }
.line { height: calc(var(--pull) * .8); }
.bobber { animation: bob 1s ease-in-out infinite; }
@keyframes bob { 50% { translate: 0 6px; } }

let startY = 0;
feed.addEventListener('touchstart', e => startY = e.touches[0].y);
feed.addEventListener('touchmove', e => {
  const pull = Math.min(240, e.touches[0].y - startY);
  feed.style.setProperty('--pull', pull + 'px');
});
feed.addEventListener('touchend', async () => {
  pond.classList.add('fishing');
  const posts = await fetch('/api/feed?new').then(r => r.json());
  const catch_ = posts.length ? '🐟' : '👢';
  await reelIn(catch_);
  if (posts.length) prependPosts(posts);
  feed.style.setProperty('--pull', '0px');
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
