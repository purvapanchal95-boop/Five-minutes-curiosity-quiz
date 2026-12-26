<img src="assets/icon.png" width="120" alt="Five-Minute Curiosity logo">

# Five-Minute Curiosity

A liquid-glass quiz app for Android, built with Expo / React Native.

**Full app made by Purva Panchal. Creative idea by Shlok Vaghela.**

## Features
- Five-minute timed quizzes with explanations and an answer review
- 8 offline categories, plus a Daily Quiz that stays the same all day
- Free AI with no API key: a quiz on any topic, and an Ask AI chat
- Streaks, accuracy and best scores
- English, ગુજરાતી, हिन्दी, Español and Français
- Bright, original cartoon theme with Quizzy the owl, a light-bulb logo and an opening animation
- Swarasync-style liquid glass: Glass Blur, Tint and Refraction controls and a floating glass bar
- Light on low-end phones: still scenery, live blur off until you turn it on (Settings > Appearance), ARM-only APK

## Get the APK
Open the **Actions** tab, choose the latest **Build APK** run, download `five-minute-curiosity-apk`,
unzip it and install `app-release.apk`. It is signed with the debug key: fine for personal use, not for the Play Store.

## Free AI
No key or account. `src/ai.js` asks public services in turn: [OVHcloud AI Endpoints](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started)
(anonymous use is limited to 2 requests a minute per IP and per model), then [LLM7](https://llm7.io) as a backup.
These services can change or stop without notice; offline quizzes keep working.
Topics and chat messages are sent to them, so do not type personal details.

## Develop
```bash
npm install
npm test
npx expo start
```
Offline quizzes are in English. Other languages use AI, with the English quiz as a fallback.
