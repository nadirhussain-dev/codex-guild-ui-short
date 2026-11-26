# 26 · Better Than Facebook Reactions? 😂

An emoji reaction picker with spring physics: reactions pop out, grow on hover and fly into the post.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.reactions { scale: 0; transform-origin: 15% 100%;
  transition: scale .3s cubic-bezier(.3,1.7,.5,1); }
.like:hover + .reactions, .reactions:hover { scale: 1; }
.reactions button {
  translate: 0 40px; opacity: 0;
  transition: translate .45s cubic-bezier(.3,2,.4,1),
              scale .2s ease;
  transition-delay: calc(var(--i) * 50ms);
}
.reactions:hover button { translate: 0; opacity: 1; }
.reactions button:hover { scale: 1.6; translate: 0 -24px; }
.reactions button::after {            /* tooltip */
  content: attr(data-name); opacity: 0;
}
.reactions button:hover::after { opacity: 1; }

reactions.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  flyTo(btn.textContent, post);         // arc into the post
  like.textContent = btn.textContent + ' ' + btn.dataset.name;
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
