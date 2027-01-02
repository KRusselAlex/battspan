# Testing

## Level 1: automated, on Ubuntu

```bash
npm run typecheck
npm run lint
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
- [ ] Monitoring: the level matches the status bar to within 5%. Switch recording on, wait 3 minutes: a line appears.
- [ ] Monitoring: lock the phone for 5 minutes. The chart shows a gap, not a line.
- [ ] Monitoring: plug in. The state changes to Charging.
- [ ] Tests: Start is offered only when unplugged and at 40% or more. The screen stays on during a test.
- [ ] Tests: switch to another app for 5 minutes and return. The test is still running and shows the time not observed.
- [ ] Tests: during a test, swipe Battspan away, wait 2 minutes and reopen it. The dashboard asks "Did your iPhone shut
      down?". The answer appears in the result and can be changed. Do not drain a battery on purpose to test this.
- [ ] Tests: Browsing scrolls a page by itself and opens a new one every 20 seconds, also in Airplane Mode.
- [ ] Tests: Video moves from the first second, repeats smoothly, and continues after switching to another app and back.
      Music from another app keeps playing.
- [ ] Tests: Graphics shows moving shapes and the heat warning. "End test early" reacts at once. Stay with the iPhone and
      end the test if it feels too hot to hold.
- [ ] Tests: Charging is offered only when charging and at 50% or less. It ends at 80%, when unplugged, or after three
      rises and 30 minutes, and shows a range.
- [ ] Tests: a full Mixed use test ends by itself after three timed drops and shows a range.
- [ ] Import: the iOS steps shown match the Settings app, and a file ending in `.ips.ca.synced` can be chosen.
- [ ] Import: the values equal those in the file, and Maximum capacity equals the figure in Settings.
- [ ] Dashboard: shows the iPhone's figure, our range and the difference, red from 10 points.
- [ ] Compare: with files from two days, the values and dates match both files.
- [ ] Report: "Save or share PDF" opens the share sheet with a name like `Battspan-2026-12-26.pdf`. Save it to Files and open it:
      all pages readable, nothing cut off, same values as the screen. Then export a second time, and cancel once.
- [ ] History: keep a report, remove its Analytics file, restart the app. The kept report is unchanged and exports as a PDF.
- [ ] Import: a file of another kind gives "No battery values found". Cancelling the picker changes nothing.
- [ ] Check online: every link opens.
- [ ] Buyer guide: ticks work, and the links open in the browser.
- [ ] Text stays readable with a large iOS text size.
- [ ] Switching between light and dark mode changes the colours.
- [ ] Editing text in `src/i18n/en.ts` updates the phone without a restart.

Record results here. A feature counts as working only after it has been seen working.

| Date | iPhone / iOS | Result |
| --- | --- | --- |
| 2026-12-26 | iPhone 13 Pro Max | App opened in Expo Go, reported by the owner. Checklist not recorded. Monitoring and tests not checked yet |
| 2026-12-26 | iPhone 13 Pro Max | Owner reports that everything works in Expo Go, after the report history was added. Items were not reported one by one, and no completed battery test has been confirmed |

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
