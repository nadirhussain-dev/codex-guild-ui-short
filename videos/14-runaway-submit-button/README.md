# 14 · Try to Click This Button 😂

A submit button that runs away from your cursor until the form is filled in.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.submit { transition: translate .25s cubic-bezier(.3,1.6,.5,1); }

const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 110;
document.addEventListener('pointermove', e => {
  if (form.checkValidity()) {                // calm down
    btn.style.translate = '0 0';
    btn.textContent = 'Submit ✓';
    return;
  }
  const r = btn.getBoundingClientRect();
  const c = { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  if (!near(c, e)) return;
  // jump away from the cursor, but stay inside the card
  const dx = c.x - e.x, dy = c.y - e.y;
  const len = Math.hypot(dx, dy) || 1;
  const x = clamp(r.x + dx / len * 180, 20, maxX);
  const y = clamp(r.y + dy / len * 120, 20, maxY);
  btn.style.translate = `${x - home.x}px ${y - home.y}px`;
  btn.textContent = taunts[Math.random() * taunts.length | 0];
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
