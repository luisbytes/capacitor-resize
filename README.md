# Minimal reproduction

This repository contains a minimal reproduction for the Comment https://github.com/ionic-team/capacitor/pull/8180#issuecomment-3513831731.

Quick summary
- The `capacitor.config.ts` file was modified to set the `resizeOnFullScreen` flag to `true`.

Environment used for testing
- macOS (development)
- Ionic / Capacitor (this project)
- Android Emulator 15 (API 35) in Android Studio
- Android WebView version ~141 (the emulator image for that SDK usually includes it)

Steps to reproduce
1. Install project dependencies (this repo uses pnpm; if you use npm or yarn adapt the commands):

```bash
pnpm install
```

2. Run the app on the emulator:

```bash
ionic cap run android
```

3. Open the app on the emulator

4. Open the Android keyboard (tap on the input field)

5. On the Android keyboard, tap on the "Emoji"

6. Observe that the WebView not resizes correctly and part of the content is hidden behind the keyboard
