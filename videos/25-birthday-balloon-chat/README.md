# 25 · Send a Message… Watch It Fly 🎈

A chat app where 'Happy Birthday' messages turn into balloons and float away.

▶️ **Run it:** open [`index.html`](index.html) in your browser. It plays the same animation as the Short, on a loop.

## The core idea (the code from the video)

```js
.msg { animation: in .35s cubic-bezier(.3,1.6,.5,1); }
@keyframes in { from { scale: .6; translate: 0 40px; } }
.msg.balloon {
  animation: floatAway 4s cubic-bezier(.5,0,.8,.6) forwards;
}
@keyframes floatAway {
  30%  { translate: 20px -120px; rotate: -6deg; }
  60%  { translate: -20px -300px; rotate: 6deg; }
  100% { translate: 10px -900px; rotate: 0deg; }
}
.balloon .strings { stroke: #8a8f9c; fill: none; }

const party = /birthday|congrats|🎂|🎉/i;
form.addEventListener('submit', e => {
  e.preventDefault();
  const msg = addMessage(input.value, 'me');
  if (party.test(input.value)) {
    msg.append(makeBalloons(10));
    msg.classList.add('balloon');
    confetti({ particleCount: 120 });
  }
  input.value = '';
});
```

## Files

- `index.html`: the stage (the same layout as the video)
- `scene.js`: this video's animation (it gets its timing from [`shared/engine.js`](../../shared/engine.js))

---
Made by **Codex Guild**. A new UI animation every day. Follow on YouTube & Facebook 🔔
