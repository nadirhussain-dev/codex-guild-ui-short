# 30 · I Turned File Upload Into a Black Hole 🌀

A drag-and-drop file upload that becomes a black hole and spaghettifies your files into the cloud.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.dropzone.active {
  background: conic-gradient(from var(--spin),
    #000 0 10%, #3b0a6e, #000 30%, #6a11cb, #000 60%,
    #2575fc, #000 90%);
  border-radius: 50%;
  animation: spin 1.2s linear infinite;
  box-shadow: 0 0 60px #6a11cb, inset 0 0 40px #000;
}
@property --spin { syntax: '<angle>';
  inherits: false; initial-value: 0deg; }
@keyframes spin { to { --spin: 360deg; } }
.file.sucked {   /* spaghettification 🍝 */
  animation: suck .6s cubic-bezier(.6,0,.9,.4) forwards;
}
@keyframes suck {
  to { translate: var(--dx) var(--dy);
       scale: .05 2.4; rotate: 540deg; opacity: 0; }
}

zone.addEventListener('drop', async e => {
  for (const f of e.dataTransfer.files) {
    fileEl(f).classList.add('sucked');
    await upload(f);
  }
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
