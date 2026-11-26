# Codex Guild · UI Animation Shorts

Source code for the **Codex Guild** UI animation Shorts & Reels. These are 30 playful UI ideas built with plain HTML, CSS and JavaScript. You don't need any frameworks or a build step.

## How to run

```bash
git clone https://github.com/nadirhussain-dev/codex-guild-ui-short.git
cd codex-guild-ui-short/videos/05-paper-plane-submit
# open index.html in your browser, or serve the repo folder:
npx serve ../..
```

Add `?t=8` to the URL to freeze any animation at the 8-second mark.

## All 30 videos

| # | Video | Topic |
|---|-------|-------|
| 01 | [This Trash Can EATS Your Files 🗑️😳 (CSS + JS)](videos/01-trash-monster-delete) | `delete button animation` |
| 02 | [This Login Bear Covers Its Eyes 🐻🙈](videos/02-password-bear-login) | `login form animation` |
| 03 | [Dark Mode, But You Pull a Cord 💡 (Pull HARDER 😈)](videos/03-pull-cord-dark-mode) | `dark mode toggle` |
| 04 | [Don't Spam This Like Button ❤️💥](videos/04-exploding-like-button) | `like button animation` |
| 05 | [This Send Button Turns Into a Paper Plane ✈️](videos/05-paper-plane-submit) | `submit button animation` |
| 06 | [Hold to Delete… If You Dare 💣](videos/06-hold-to-delete-fuse) | `hold to delete button` |
| 07 | [I Made a Volume Slider That Launches 🚀](videos/07-rocket-volume-slider) | `volume slider` |
| 08 | [This Rating Slider Has Feelings 😡➡️😍](videos/08-emoji-rating-slider) | `rating slider` |
| 09 | [Downloads Should Look Like This ☕](videos/09-coffee-download-progress) | `progress bar` |
| 10 | [The Prettiest Day/Night Toggle Ever? 🌙](videos/10-day-night-toggle) | `toggle switch` |
| 11 | [The Most Satisfying To-Do List ✅](videos/11-todo-done-jar) | `todo list app` |
| 12 | [Wait For The 5th Item 🛒💨](videos/12-add-to-cart-runaway) | `add to cart animation` |
| 13 | [Pull to Refresh… But It's Fishing 🎣](videos/13-fishing-pull-to-refresh) | `pull to refresh` |
| 14 | [Try to Click This Button 😂](videos/14-runaway-submit-button) | `runaway button` |
| 15 | [This Tab Bar Is Made of Jelly 🫧](videos/15-gooey-tab-bar) | `tab bar animation` |
| 16 | [Ctrl+C, But You Can SEE It 📋](videos/16-copy-button-eats-text) | `copy button` |
| 17 | [This Input Judges Your Email 😤](videos/17-judging-email-input) | `form validation` |
| 18 | [Loading Screens Can Be Fun 🐍](videos/18-snake-loader) | `loading animation` |
| 19 | [Offline? Just Plug It In 🔌](videos/19-plug-in-online-toggle) | `online offline toggle` |
| 20 | [A Music Player You Can Scratch 🎧](videos/20-vinyl-music-player) | `music player` |
| 21 | [The Checkout Form Everyone Copies 💳](videos/21-3d-credit-card-form) | `credit card form` |
| 22 | [Slide to Unlock… The VAULT 🔐](videos/22-vault-slide-to-unlock) | `slide to unlock` |
| 23 | [When the Group Chat Won't Stop 🔔](videos/23-notification-bell-chaos) | `notification bell` |
| 24 | [The Most Satisfying Charging Animation ⚡](videos/24-liquid-battery-charging) | `battery animation` |
| 25 | [Send a Message… Watch It Fly 🎈](videos/25-birthday-balloon-chat) | `chat app animation` |
| 26 | [Better Than Facebook Reactions? 😂](videos/26-reaction-picker) | `reaction picker` |
| 27 | [The Cleanest OTP Input Ever 🔢](videos/27-otp-flip-input) | `otp input` |
| 28 | [Changing Themes Should Be Messy 🎨](videos/28-paint-bucket-theme) | `theme picker` |
| 29 | [Do NOT Press This Button ⚠️](videos/29-gravity-button) | `gravity effect` |
| 30 | [I Turned File Upload Into a Black Hole 🌀](videos/30-black-hole-upload) | `file upload` |

## How it works

Each video folder has:

- **`README.md`**: the code snippet shown in the video, explained
- **`index.html`**: the 9:16 stage with the demo on top and the code panel below
- **`scene.js`**: that video's animation, written as `render(t)`, a pure function of time

[`shared/engine.js`](shared/engine.js) holds the easing, keyframe, particle and confetti helpers that all 30 scenes use.

---
🔔 **Follow Codex Guild** for a new UI animation every day.
