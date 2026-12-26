# Testing

## Level 1: automated, on Ubuntu

```bash
npm run typecheck
npm test
```

## Level 2: Expo Go on the iPhone

Follow the [README](../README.md#run-it-on-an-iphone), then check:

- [ ] The app opens without a red error screen.
- [ ] All five tabs open.
- [ ] Settings > About: device and iOS version match the iPhone, and "Running in" says "Expo Go".
- [ ] The app starts in French if the iPhone is in French, otherwise in English.
- [ ] Settings > Language: the choice applies at once and is kept after closing the app.
- [ ] First launch: three introduction pages, then the home screen. They do not return after a restart.
- [ ] Reported health: the number keyboard does not hide Save. The figure is still there after a restart.
- [ ] Delete all data: the introduction returns and the figure is gone, also after a restart.
- [ ] Check online: every link opens.
- [ ] Buyer guide: ticks work, and the links open in the browser.
- [ ] Text stays readable with a large iOS text size.
- [ ] Switching between light and dark mode changes the colours.
- [ ] Editing text in `src/i18n/en.ts` updates the phone without a restart.

Record results here. A feature counts as working only after it has been seen working.

| Date | iPhone / iOS | Result |
| --- | --- | --- |
| - | - | Not tested on a device yet |

## Level 3: development build

Not needed before Phase 8 (see [iOS limitations](IOS_LIMITATIONS.md)).

## Troubleshooting

- **Expo Go asks to sign in, or refuses the project:** use the same account in Expo Go and in `npx expo login`.
- **"Incompatible SDK":** Expo Go was updated past SDK 58. See [Architecture](ARCHITECTURE.md#when-sdk-59-arrives).
- **Phone cannot reach the computer:** check both are on the same Wi-Fi (not a guest network), and that iOS Settings > Privacy & Security > Local Network allows Expo Go.
- **The QR code shows a 172.x address:** that is a Docker network. Start with the Wi-Fi address instead:

  ```bash
  REACT_NATIVE_PACKAGER_HOSTNAME=$(ip route get 1.1.1.1 | grep -oP 'src \K\S+') npx expo start
  ```

- **Still blocked:** `npx expo start --tunnel`. This routes development traffic through an outside service.
