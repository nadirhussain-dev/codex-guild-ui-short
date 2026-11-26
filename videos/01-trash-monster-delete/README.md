# 01 · This Trash Can EATS Your Files 🗑️😳 (CSS + JS)

A delete button with a hungry trash monster that chews your files… and refuses to eat your homework.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.bin { position: relative; width: 200px; }
.bin .lid {
  transform-origin: 0% 100%;
  transition: transform .35s cubic-bezier(.3,1.6,.5,1);
}
/* open the mouth when a file is dragged near */
.bin.hungry .lid { transform: rotate(-38deg); }
.bin.chew { animation: chew .25s ease-in-out 3; }
@keyframes chew {
  50% { transform: scale(1.08, .9); }
}
.eye .pupil { transition: transform .1s linear; }

bin.addEventListener('dragover', e => {
  bin.classList.add('hungry');
  lookAt(e.clientX, e.clientY);
});
bin.addEventListener('drop', e => {
  const file = e.dataTransfer.files[0];
  if (file.name.includes('homework')) return spit(file);
  bin.classList.add('chew');
  deleteFile(file);
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
