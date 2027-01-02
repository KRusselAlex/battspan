# Changelog

Notable changes to this project. Format based on [Keep a Changelog](https://keepachangelog.com/).
Add an entry under "Unreleased" in the same commit as the change it describes.

## [Unreleased]

### Added

- Battery test "Browsing": six web pages from the app itself, opened and scrolled in turn. No website is contacted.
- `react-native-webview`.
- Battery test "Video": a silent 1080p clip from the app, repeated. The clip is drawn by `scripts/make-test-clip.py`.
- `expo-video`.
- Battery test "Graphics": a constant heavy load of drawing and calculation, with a heat warning.
- Battery test "Charging": how fast the charger fills the battery below 80%, as a range (CALC-F, version 1).
- "Did your iPhone shut down?": asked when the app was closed or the iPhone was off during a battery test. A reported
  shutdown (AN-3) appears in the report, which then says "Needs attention".
- Report history: keep a report exactly as it was, open it later, export it again or remove it.
- Reports list the version of each calculation.
- Battery report: status, confidence, evidence, changes, tests, limits, next steps and the calculation with its numbers.
  It can be saved or shared as a PDF, made on the phone.
- `expo-print` and `expo-sharing`.
- Dashboard: the capacity the iPhone shows, our estimate as a range, and the difference in amber (5 points) or red (10).
- Compare two Analytics files: every change, days between, iOS changes, and a notice if the cycle count went down (AN-1).
- Analytics import: reads the battery values from a file the user chooses, on the phone, and shows each with its original
  field name. Compares the capacity with the highest recorded (CALC-I, version 1), without judging it.
- `expo-document-picker` and `expo-file-system`.
- Monitoring: records the battery level while the app is open, with a chart of today and every gap shown.
- Battery tests "Mixed use" and "Idle": they end by themselves and give the drain as a range
  (CALC-E, version 1).
- `expo-battery` and `expo-keep-awake`. Readings are stored on the phone and removed by "Delete all data".
- Introduction, battery tips, "Check online", reported battery health and "Delete all data" screens.
- Research: layout and field names confirmed on one real Analytics file. Its contents stay private.
- Contact email in About, the README and the draft privacy policy.
- README screenshots in English and French, from the browser preview.
- Roadmap: plan for a user guide.
- Battspan is open source under the MIT licence. About links to the source code.
- Five tabs built from the design, showing honest empty states.
- Buyer guide for used iPhones: two rules, six checks, reasons not to buy, the app's limits, and sources.
- English and French, following the iPhone's language or chosen in Settings.
- About page with author and GitHub link; Privacy and Disclaimer screens.
- Research: altered battery data can also mislead Analytics files and this app.
- Expo SDK 58 project with TypeScript (strict) and Expo Router.
- Light and dark mode.
- Unit tests for language choice, translations and device information.
- Architecture, iOS limitations, testing and roadmap documents.
- Draft privacy policy, draft disclaimer and compliance checklist.
- Git ignore rules that keep real iPhone Analytics files out of the repository.
- Methodology proposal, source registry, research documents, field dictionary, calculation registry, data model
  and report specification. Awaiting approval; no engine code yet.

### Changed

- Tasks are tracked in GitHub Issues. This replaces the Jira backlog file.
- The app is now called **Battspan** (was "Battery Diagnostic"), with its own logo, app icons (light, dark, tinted)
  and launch screen.
- The GitHub repository is now `battspan`. The README explains the project and its name.
- iOS limitations: 5% rounding confirmed by Apple's release notes; corrected the Expo Go background-task entry.

### Removed

- Expo template demo screens, components, images and unused packages.
