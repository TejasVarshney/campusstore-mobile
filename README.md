# CampusStore

CampusStore is a mobile home screen for browsing campus essentials. Assignment 1 introduces the North Campus storefront with a welcome message, an editable search field, and a “Shop by Category” introduction.

## Run on a phone or emulator

Use Node.js 22.13 or later and Expo Go for SDK 58.

```sh
npm ci
npm start
```

Scan the QR code on a phone connected to the same network. On Android, scan from Expo Go. On iOS, use the Camera app. With an Android emulator running, press `a` in the Expo terminal.

## Demo checklist

- Open Home and look for the CampusStore name, North Campus location, and welcome message.
- Tap **Search the store** and type `notebooks`. The uncontrolled `TextInput` keeps the text you enter.
- Check that **Shop by Category** and its introduction are readable. Try a small screen or larger system text and scroll to the end of the introduction.

Verified in Android Expo Go at 320 × 568, including text entry and scrolling with the system font size set to 150%.

## Source and checks

`src/app/index.tsx` contains the Home screen and its `StyleSheet`. `src/app/_layout.tsx` renders the current Expo Router route.

```sh
npm run lint
npm run typecheck
```

Submission tag `assignment-1`.
