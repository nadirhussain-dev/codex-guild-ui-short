# 12 · Wait For The 5th Item 🛒💨

An add-to-cart animation where products fly into the cart… until it gets too full and drives away.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
function addToCart(btn) {
  const img = btn.closest('.card').querySelector('.img');
  const a = img.getBoundingClientRect();
  const b = cart.getBoundingClientRect();
  const clone = img.cloneNode(true);
  document.body.append(clone);
  clone.animate([
    { transform: `translate(${a.x}px,${a.y}px)` },
    { transform: `translate(${(a.x+b.x)/2}px,
        ${a.y-120}px) scale(.7) rotate(180deg)` },
    { transform: `translate(${b.x}px,${b.y}px)
        scale(.3) rotate(360deg)` }
  ], { duration: 700, easing: 'ease-in-out' })
  .onfinish = () => {
    clone.remove();
    badge.textContent = ++count;
    cart.animate([{ scale: 1.3 }, { scale: 1 }], 300);
    if (count >= 5) cart.classList.add('drive-away');
  };
}
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
