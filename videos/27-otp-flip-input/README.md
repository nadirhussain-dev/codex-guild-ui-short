# 27 · The Cleanest OTP Input Ever 🔢

A one-time code input with flip digits, a shake on wrong codes and a green wave when verified.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.otp input {
  width: 76px; height: 96px; font-size: 48px;
  text-align: center; border-radius: 16px;
  caret-color: transparent;
}
.otp input.filled { animation: flip .3s ease-out; }
@keyframes flip { from { transform: rotateX(-90deg); } }
.otp.error input { border-color: #ef4444;
  animation: shake .5s; }
.otp.ok input { border-color: #22c55e;
  animation: hop .3s calc(var(--i) * 80ms); }

inputs.forEach((inp, i) => {
  inp.style.setProperty('--i', i);
  inp.addEventListener('input', async () => {
    inp.classList.add('filled');
    inputs[i + 1]?.focus();
    const code = inputs.map(x => x.value).join('');
    if (code.length < 6) return;
    const ok = await verify(code);
    otp.classList.add(ok ? 'ok' : 'error');
    if (!ok) setTimeout(reset, 1200);
  });
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
