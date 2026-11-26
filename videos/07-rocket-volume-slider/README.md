# 07 · I Made a Volume Slider That Launches 🚀

A vertical volume slider with a rocket thumb. Push it to 100 and it blasts off… then parachutes back.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
input[type=range].rocket {
  writing-mode: vertical-lr; direction: rtl;
  appearance: none; height: 360px;
}
.rocket::-webkit-slider-thumb {
  appearance: none; width: 56px; height: 56px;
  background: url(rocket.svg) center / contain;
}
.flame { height: calc(var(--v) * 1.2px);
  filter: hue-rotate(calc(var(--v) * -0.4deg)); }

slider.addEventListener('input', e => {
  const v = +e.target.value;
  wrap.style.setProperty('--v', v);
  audio.volume = v / 100;
  if (v === 100) launch();
});
function launch() {
  wrap.classList.add('liftoff');      // fly away
  setTimeout(() => wrap.classList
    .replace('liftoff', 'parachute'), 3000);
}
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
