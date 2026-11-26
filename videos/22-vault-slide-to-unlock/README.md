# 22 · Slide to Unlock… The VAULT 🔐

A slide-to-unlock control with a real key, a padlock and a vault door that swings open.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.slider { --x: 0px; }
.slider .key { translate: var(--x) 0; }
.slider .track-fill { width: calc(var(--x) + 60px); }
.slider.unlocked .key {
  animation: turn .5s ease-in-out forwards;
}
@keyframes turn { to { rotate: 90deg; } }
.lock.open .shackle { translate: 0 -24px;
  transition: translate .3s cubic-bezier(.3,2,.5,1); }
.vault.open .door { rotate: y -110deg; transform-origin: left; }

let dragging = false;
key.onpointerdown = () => dragging = true;
onpointermove = e => {
  if (!dragging) return;
  const x = clamp(e.x - startX, 0, max);
  slider.style.setProperty('--x', x + 'px');
};
onpointerup = () => {
  dragging = false;
  const x = parseFloat(getComputedStyle(slider).getPropertyValue('--x'));
  if (x < max) return springBack();        // not far enough
  slider.classList.add('unlocked');
  lock.classList.add('open');
  setTimeout(() => vault.classList.add('open'), 900);
};
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
