# 17 · This Input Judges Your Email 😤

An email input with a face. Type a wrong email and it gets angry. Get it right and it blushes.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.field { --mood: 0; }      /* -1 angry · 0 meh · 1 happy */
.field .brow {
  rotate: calc(var(--mood) * -20deg);
  translate: 0 calc(var(--mood) * -3px);
}
.field.invalid { border-color: #ef4444;
  animation: no .5s cubic-bezier(.36,.07,.19,.97); }
@keyframes no {
  20%, 60% { rotate: -2deg; } 40%, 80% { rotate: 2deg; }
}
.field.valid { border-color: #22c55e; }
.field.valid .cheeks { opacity: 1; }

const isEmail = v => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
input.addEventListener('input', () => {
  const v = input.value;
  const mood = !v ? 0 : isEmail(v) ? 1 : -1;
  field.style.setProperty('--mood', mood);
  field.classList.toggle('invalid', mood < 0);
  field.classList.toggle('valid', mood > 0);
  hint.textContent = hints[mood + 1];
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
