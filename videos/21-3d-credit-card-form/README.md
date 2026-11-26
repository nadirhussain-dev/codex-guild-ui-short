# 21 · The Checkout Form Everyone Copies 💳

A credit card form with a live 3D card preview that flips when you type the CVV.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.card { transform-style: preserve-3d;
  transition: transform .6s cubic-bezier(.4,.2,.2,1); }
.card .front, .card .back { backface-visibility: hidden; }
.card .back { transform: rotateY(180deg); }
.card.flipped { transform: rotateY(180deg); }
.brand { scale: 0; transition: scale .4s cubic-bezier(.3,1.8,.5,1); }
.brand.show { scale: 1; }

const brands = { 4: 'VISA', 5: 'MASTERCARD', 3: 'AMEX' };
number.addEventListener('input', e => {
  const v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  preview.num.textContent = v.padEnd(16, '#')
    .replace(/(.{4})/g, '$1 ');
  brand.textContent = brands[v[0]] ?? '';
  brand.classList.toggle('show', !!brands[v[0]]);
});
cvv.addEventListener('focus', () => card.classList.add('flipped'));
cvv.addEventListener('blur',  () => card.classList.remove('flipped'));
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
