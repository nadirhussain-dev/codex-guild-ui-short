# 09 · Downloads Should Look Like This ☕

A download progress bar that brews a cup of coffee. Stuck at 99%? Tap the cup.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.cup { position: relative; overflow: hidden; }
.coffee {
  position: absolute; inset: auto 0 0;
  height: calc(var(--p) * 1%);
  background: linear-gradient(#a0612b, #5b3112);
  transition: height .3s ease;
}
.coffee::before {            /* the wave on top */
  content: ""; position: absolute; top: -12px;
  width: 200%; height: 24px;
  background: radial-gradient(circle at 25% 100%,
    transparent 12px, #a0612b 13px) 0 0 / 50px 24px;
  animation: wave 1.2s linear infinite;
}
@keyframes wave { to { translate: -50px 0; } }
.cup.done .steam { opacity: 1; animation: rise 2s infinite; }

for await (const chunk of download(url)) {
  cup.style.setProperty('--p', chunk.percent);
}
cup.classList.add('done');
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
