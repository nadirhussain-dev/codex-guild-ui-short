# 11 · The Most Satisfying To-Do List ✅

Every task you check off drops into a 'done jar'. Fill the jar, finish the day.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.task.done .label {
  background: linear-gradient(currentColor 0 0)
    left 55% / var(--strike, 0%) 3px no-repeat;
  transition: --strike .3s ease;
}
.task.done { animation: shrink .2s .35s forwards; }
@keyframes shrink { to { scale: 0; height: 0; } }
.ball { offset-path: var(--arc); offset-rotate: 0deg;
  animation: toJar .5s ease-in forwards; }
@keyframes toJar { to { offset-distance: 100%; } }

checkbox.addEventListener('change', e => {
  const task = e.target.closest('.task');
  task.classList.add('done');
  const ball = makeBall(task.dataset.emoji);
  const a = task.getBoundingClientRect();
  const b = jar.getBoundingClientRect();
  ball.style.setProperty('--arc', `path("M${a.x},${a.y}
    Q${(a.x+b.x)/2},${a.y-160} ${b.x},${b.y}")`);
  if (jar.children.length === 5) jar.classList.add('full');
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
