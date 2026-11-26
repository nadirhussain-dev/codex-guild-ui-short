# 02 · This Login Bear Covers Its Eyes 🐻🙈

A login form with a shy bear that looks away when you type your password, peeks when you click 'show', and celebrates when you log in.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.bear .paw {
  transform: translateY(120px);
  transition: transform .4s cubic-bezier(.5,1.8,.5,1);
}
/* password focused -> cover the eyes */
.form:has(#pass:focus) .paw { transform: none; }
/* "show password" -> peek with one paw */
.form:has(#pass[type=text]) .paw.left {
  transform: translate(-18px, 46px) rotate(-20deg);
}
.bear .pupil {
  transform: translateX(var(--look, 0px));
}

email.addEventListener('input', e => {
  const pct = e.target.value.length / 24;
  bear.style.setProperty('--look', pct * 14 - 7 + 'px');
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  const ok = await login(email.value, pass.value);
  bear.classList.add(ok ? 'happy' : 'nope');
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
