# 24 · The Most Satisfying Charging Animation ⚡

A liquid battery that fills with waves and bubbles. Unplug it and… well, you know.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.battery { --level: 0; position: relative; overflow: hidden; }
.liquid {
  position: absolute; inset: auto 0 0;
  height: calc(var(--level) * 1%);
  background: hsl(calc(var(--level) * 1.2) 80% 50%);
  transition: height .4s ease, background .4s;
}
.liquid::before {
  content: ""; position: absolute; top: -18px; left: -50%;
  width: 200%; aspect-ratio: 1;
  border-radius: 42%;
  background: inherit;
  animation: slosh 3s linear infinite;
}
@keyframes slosh { to { rotate: 360deg; } }

const battery = await navigator.getBattery();
const update = () => {
  el.style.setProperty('--level', battery.level * 100);
  el.classList.toggle('charging', battery.charging);
};
battery.onlevelchange = battery.onchargingchange = update;
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
