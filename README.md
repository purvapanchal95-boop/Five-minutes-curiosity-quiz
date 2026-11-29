# Five-Minute Curiosity

A quiz app (Expo / React Native) with 5-minute timed quizzes, daily streaks, answer explanations, and AI-generated quizzes on any topic using the free Gemini API.

## Liquid glass controller
The floating glass bar at the bottom has: 🏠 close panel, 🎛️ pick which categories to keep, an **AI** switch (on = AI quizzes, off = offline samples), and 🎲 a random quiz from your kept categories.

## Run it
```bash
npm install
npx expo start      # scan the QR code with the Expo Go app
```

## Free AI
Get a free key at https://aistudio.google.com/apikey, open the app, tap the 🔥 badge, paste the key, and save. The key stays on your phone and is never committed to Git. The model name is set in `src/ai.js`.

## Get an APK (free, no Expo account)
1. Push this folder to a GitHub repo (branch `main`).
2. Open the **Actions** tab, then **Build APK**, then **Run workflow** (it also runs on every push).
3. When it finishes, download `five-minute-curiosity-apk` from the run's Artifacts, unzip it, and install `app-release.apk` on your Android phone.

To build locally instead: `npx expo prebuild --platform android && cd android && ./gradlew assembleRelease`.

## Notes
- The APK is signed with the default debug key, fine for personal use, not for the Play Store.
- Replace the emoji with your own 3D illustrations in `src/data.js` and `App.js`.
