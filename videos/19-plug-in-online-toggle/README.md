# 19 · Offline? Just Plug It In 🔌

A connection toggle that's a real plug. Drag it into the socket to go online.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.app { filter: grayscale(1) brightness(.6);
  transition: filter .5s; }
.app.online { filter: none; }
.socket.zap::after {          /* the spark */
  content: "⚡"; position: absolute;
  animation: spark .4s steps(4) 2;
}
.bars i { height: 0; transition: height .3s; }
.online .bars i { height: var(--h); }
.online .bars i:nth-child(2) { transition-delay: .1s; }
.online .bars i:nth-child(3) { transition-delay: .2s; }

plug.addEventListener('dragend', e => {
  const s = socket.getBoundingClientRect();
  const hit = Math.abs(e.x - s.x) < 30
           && Math.abs(e.y - s.y - s.height / 2) < 20;
  if (!hit) return plug.animate(bounceBack, 400);
  socket.classList.add('zap');
  app.classList.add('online');
  navigator.onLine && syncEverything();
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
