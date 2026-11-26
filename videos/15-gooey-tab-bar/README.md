# 15 · This Tab Bar Is Made of Jelly 🫧

A gooey tab bar indicator made with a simple SVG blur + contrast filter trick.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
<svg width="0" height="0">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10"/>
    <feColorMatrix values="1 0 0 0 0  0 1 0 0 0
                           0 0 1 0 0  0 0 0 22 -9"/>
  </filter>
</svg>

.blobs { filter: url(#goo); }   /* blur + sharpen = goo */
.blob { position: absolute; width: 84px; aspect-ratio: 1;
  border-radius: 50%; background: #7c5cff; }
.blob.lead  { transition: left .35s cubic-bezier(.2,.9,.3,1); }
.blob.trail { transition: left .55s .1s ease-in-out; }

tabs.forEach((tab, i) => tab.onclick = () => {
  const x = tab.offsetLeft + tab.offsetWidth / 2 - 42;
  lead.style.left = trail.style.left = x + 'px';
  tabs.forEach(t => t.classList.toggle('active', t === tab));
  showPage(i);
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
