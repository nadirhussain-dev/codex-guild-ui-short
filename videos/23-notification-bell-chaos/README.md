# 23 · When the Group Chat Won't Stop 🔔

A notification bell that rings faster with every message, until it breaks free. Mute fixes everything.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.bell { transform-origin: 50% 8%; }
.bell.ring {
  animation: ring var(--speed, .7s) ease-in-out;
}
@keyframes ring {
  10% { rotate: 25deg; } 30% { rotate: -22deg; }
  50% { rotate: 14deg; } 70% { rotate: -8deg; }
  90% { rotate: 3deg; }
}
.badge { scale: 0; transition: scale .2s cubic-bezier(.3,2,.5,1); }
.badge.show { scale: 1; }
.bell.muted { rotate: 90deg; filter: grayscale(1); }

let count = 0;
socket.on('message', () => {
  count++;
  badge.textContent = count > 99 ? '99+' : count;
  badge.classList.add('show');
  // the more messages, the faster it rings
  bell.style.setProperty('--speed', Math.max(.08, .7 - count * .02) + 's');
  bell.classList.remove('ring'); void bell.offsetWidth;
  bell.classList.add('ring');
});
muteBtn.onclick = () => bell.classList.add('muted');
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
