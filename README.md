<img src="assets/icon.png" width="120" alt="Five-Minute Curiosity logo">

# Five-Minute Curiosity

A liquid-glass quiz app for Android, built with Expo / React Native.

**Full app made by Purva Panchal. Creative idea by Shlok Vaghela.**

## Screenshots
Browser previews of the app; a phone may look slightly different.

<p>
  <img src="screenshots/opening.png" width="190" alt="Opening screen">
  <img src="screenshots/home.png" width="190" alt="Home">
  <img src="screenshots/topics.png" width="190" alt="Topics">
  <img src="screenshots/quiz.png" width="190" alt="Quiz">
  <img src="screenshots/results.png" width="190" alt="Results">
  <img src="screenshots/themes.png" width="190" alt="Themes and glass controls">
</p>

### Themes
<p>
  <img src="screenshots/theme-cartoon.png" width="190" alt="Cartoon Sky">
  <img src="screenshots/theme-ocean.png" width="190" alt="Ocean">
  <img src="screenshots/theme-sunset.png" width="190" alt="Sunset">
  <img src="screenshots/theme-galaxy.png" width="190" alt="Galaxy">
  <img src="screenshots/theme-candy.png" width="190" alt="Candy">
</p>

## Features
- Five-minute timed quizzes with explanations and an answer review
- 11 offline categories, including Mind Riddles, Mythology and Cartoons, plus a Daily Quiz that stays the same all day
- Free AI with no API key: a quiz on any topic, and an Ask AI chat
- Streaks, accuracy and best scores
- English, ગુજરાતી, हिन्दी, Español and Français
- 6 themes: Night Glass (standard), Cartoon Sky, Ocean, Sunset, Galaxy and Candy
- Sound effects, a light-bulb logo and an opening animation
- Swarasync-style liquid glass: Glass Blur, Tint and Refraction controls and a floating glass bar
- Light on low-end phones: still scenery, no live blur below Android 12, ARM-only APK

## Download
Get `Five-Minute-Curiosity-….apk` from the [latest release](https://github.com/purvapanchal95-boop/Five-minutes-curiosity-quiz/releases/latest)
and install it on Android 7 or newer. It is signed with the debug key: fine for personal use, not for the Play Store.
Every push to `main` builds and publishes a new release.

## Free AI
No key or account. `src/ai.js` asks public services in turn: [OVHcloud AI Endpoints](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started)
(anonymous use is limited to 2 requests a minute per IP and per model), then [LLM7](https://llm7.io) and Pollinations as backups.
These services can change or stop without notice; offline quizzes keep working.
Topics and chat messages are sent to them, so do not type personal details.

## Develop
```bash
npm install
npm test
npx expo start
```
Offline quizzes are in English. Other languages use AI, with the English quiz as a fallback.
