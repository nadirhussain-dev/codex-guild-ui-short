# 10 · The Prettiest Day/Night Toggle Ever? 🌙

A day/night toggle switch with a full sky inside: the sun sets, the moon rises, stars appear.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.toggle { --night: 0; width: 320px; height: 140px;
  border-radius: 70px; overflow: hidden;
  background: linear-gradient(
    color-mix(in srgb, #0b1640 calc(var(--night)*100%), #7cc7ff),
    color-mix(in srgb, #3a2c6e calc(var(--night)*100%), #c9ecff));
  transition: --night .8s ease;
}
@property --night { syntax: '<number>';
  inherits: true; initial-value: 0; }
.sun  { translate: calc(var(--night) * 180px)
               calc(var(--night) * 140px); }
.moon { translate: 0 calc((1 - var(--night)) * 160px); }
.stars { opacity: var(--night); }
.toggle.night { --night: 1; }

toggle.onclick = () => {
  toggle.classList.toggle('night');
  document.body.classList.toggle('dark');
};
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
