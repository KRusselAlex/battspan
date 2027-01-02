# Architecture

## Layers

| Layer | Folder | Rule |
| --- | --- | --- |
| Routes | `src/app/` | Expo Router screens. Compose components; no calculations. |
| Presentation | `src/components/`, `src/hooks/` | Reusable UI. |
| Business logic | `src/core/` | Plain TypeScript. Must not import React, React Native or Expo. |
| Integration and data | `src/services/` | The only place that calls Expo or iOS APIs. Returns `core` types. |

Dependencies point towards `core`. That keeps the logic testable on Ubuntu without a phone.
Folders for later phases are created when their first file is needed.

## Decisions

| # | Date | Decision | Reason |
| --- | --- | --- | --- |
| 1 | 2026-12-26 | Expo SDK 58, not 59 | App Store Expo Go was 58.0.9 and Expo Go runs one SDK version. SDK 59 was in beta. |
| 2 | 2026-12-26 | Routes in `src/app/` instead of `app/` | Default of the SDK 58 template; keeps all source under `src/`. |
| 3 | 2026-12-26 | `StyleSheet`, not NativeWind | Enough for the current UI, with no extra dependency. |
| 4 | 2026-12-26 | No backend | Data stays on the device; nothing planned so far needs a server. |
| 5 | 2026-12-26 | Unknown values are `null` and shown as "Not reported" | The app must never invent diagnostic data. |
| 6 | 2026-12-26 | Traceability is a core requirement | Every finding links to its evidence, calculation version and sources. See the [proposal](METHODOLOGY_PROPOSAL.md) (awaiting approval). |
| 7 | 2026-12-26 | Own typed dictionary (`src/i18n/`), no translation library | Two languages and fixed texts. A missing French key fails the type check. |
| 8 | 2026-12-26 | Settings in `expo-sqlite/kv-store` | SQLite is already planned. The web preview uses browser storage. |
| 9 | 2026-12-26 | Shared state in React context (`src/state/`), no state library | Three stored values. Revisit when reports exist. |
| 10 | 2026-12-26 | All storage keys in one typed list | "Delete all data" cannot miss a key. |
| 11 | 2026-12-26 | Battery readings in one SQLite table, everything else in key-value storage | Readings grow by one row a minute and are read by time range. A test stores only its start and end. |
| 12 | 2026-12-26 | Test results are recalculated from the readings, not stored | A corrected calculation then applies to old tests too. |
| 13 | 2026-12-26 | More than 3 minutes without a reading is a gap | Readings come every minute. Nothing is drawn or measured across a gap. |
| 14 | 2026-12-26 | Only a fixed list of battery fields is kept from an Analytics file, and the app's copy of the file is deleted | The files hold identifiers and app names. |
| 15 | 2026-12-26 | Fields are found by name, not by event name | Apple can rename the event; a field we do not know is ignored either way. |
| 16 | 2026-12-26 | The report is one plain data structure (`src/core/report/`), drawn by the screen and by the PDF page | They cannot disagree, and the content is tested without a phone. |
| 17 | 2026-12-26 | The temporary PDF is deleted after sharing | The user decides which copies exist. |
| 18 | 2026-12-26 | A kept report stores its finished text, in its language, not the data behind it | It can never change. The cost: it is not translated, and it still holds values after their file is removed. |
| 19 | 2026-12-26 | A test interrupted by a restart of the app ends at its last reading, and the user says why | iOS gives apps no sign of a shutdown. Asking is honest; guessing would create false warnings. |
| 20 | 2027-01-01 | The Video test uses a clip drawn by our own script and stored in the app | No copyright question, no internet, and the same load every time. Changing the clip would make older results incomparable. |
| 21 | 2027-01-02 | The Browsing test opens pages made by the app, which are blocked from loading anything | The app keeps its promise to contact no one, and the load never changes. The cost: Wi-Fi and mobile data use is not tested. |

To add a text: add it to `src/i18n/en.ts`, then to `fr.ts`. Never write text directly in a screen.

### When SDK 59 arrives

Expo announced that App Store Expo Go moves to SDK 59 in early January 2027. After
that, a phone with the updated Expo Go will not open this SDK 58 project. Upgrade then with:

```bash
npx expo install expo@^59.0.0 --fix
```

Then rerun the checks and the device checklist.
