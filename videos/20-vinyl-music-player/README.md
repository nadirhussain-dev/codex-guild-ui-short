# 20 · A Music Player You Can Scratch 🎧

A vinyl record player UI in pure CSS. Drop the needle, spin the record, scratch it like a DJ.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.record {
  background: repeating-radial-gradient(circle,
    #111 0 2px, #1c1c1c 2px 4px);
  border-radius: 50%;
  animation: spin 1.8s linear infinite paused;
}
.playing .record { animation-play-state: running; }
@keyframes spin { to { rotate: 1turn; } }
.arm { transform-origin: 85% 10%; rotate: -28deg;
  transition: rotate .8s cubic-bezier(.4,1.4,.6,1); }
.playing .arm { rotate: 0deg; }
.eq i { animation: eq .4s ease-in-out infinite alternate; }

let last;
record.addEventListener('pointermove', e => {
  if (!e.buttons) return;
  const a = Math.atan2(e.y - cy, e.x - cx);
  if (last != null) audio.playbackRate = 1 + (a - last) * 8;
  record.style.rotate = a + 'rad';           // scratch!
  last = a;
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
