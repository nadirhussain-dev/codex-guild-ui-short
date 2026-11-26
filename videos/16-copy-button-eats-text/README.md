# 16 · Ctrl+C, But You Can SEE It 📋

A copy-to-clipboard button that swallows the text letter by letter, then sprays it back out when you paste.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
async function copyWithStyle(block) {
  const text = block.innerText;
  await navigator.clipboard.writeText(text);
  const chars = splitIntoSpans(block);       // one span per char
  const target = clipIcon.getBoundingClientRect();
  chars.forEach((span, i) => {
    const r = span.getBoundingClientRect();
    span.animate([
      { transform: 'none' },
      { transform: `translate(${target.x - r.x}px,
          ${target.y - r.y}px) scale(0) rotate(270deg)` }
    ], { duration: 600, delay: i * 8,
         easing: 'cubic-bezier(.6,-0.3,.7,0)',
         fill: 'forwards' });
  });
  clipIcon.classList.add('gulp');
  toast('Copied! 📋');
}
pasteBox.addEventListener('paste', e => sprayChars(e));
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
