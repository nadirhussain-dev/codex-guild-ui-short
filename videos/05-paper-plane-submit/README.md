# 05 · This Send Button Turns Into a Paper Plane ✈️

A submit button that folds into a paper plane, does a loop-de-loop and lands in a mailbox. Try sending it empty first 😅

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.send.fold {
  animation: fold .35s ease-in forwards;
}
@keyframes fold {
  to { clip-path: polygon(0 50%,100% 0,100% 100%); }
}
.plane { offset-path: path("M0,0 C120,-180 320,-60
  260,40 C200,140 60,40 180,-80 S520,-120 600,40");
  offset-rotate: auto;
  animation: fly 3s cubic-bezier(.5,0,.3,1) forwards;
}
@keyframes fly { to { offset-distance: 100%; } }

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!msg.value.trim()) return crash(plane);
  send.classList.add('fold');
  send.addEventListener('animationend', () => {
    plane.hidden = false;
    plane.onanimationend = () => mailbox.raiseFlag();
  }, { once: true });
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
