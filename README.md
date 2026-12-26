# Battspan

**Battery + span:** how long something lasts, and the distance between two marks. An evidence-based iPhone battery analysis app, built with React Native, Expo and TypeScript.

> Don't just trust the battery percentage. Test the battery.

**Status: early development.** The app has its main screens, a buyer guide for used iPhones, and English and
French. It cannot analyse a battery yet. See the [roadmap](docs/ROADMAP.md) and [changelog](CHANGELOG.md).

## Requirements

- Node.js 24 (developed with 24.11) and npm
- An iPhone with **Expo Go** from the App Store
- A free Expo account: Expo Go on iOS needs the same account signed in on the phone and in the terminal

## Run it on an iPhone

```bash
npm install
npx expo login
npx expo start
```

1. Put the iPhone and the computer on the same Wi-Fi network.
2. Open Expo Go and sign in with the same Expo account.
3. Scan the terminal's QR code with the iPhone Camera and open the link.
4. If iOS asks to let Expo Go find devices on the local network, allow it.

If the phone cannot connect, see [Testing](docs/TESTING.md#troubleshooting).

## Checks

```bash
npm run typecheck
npm test
```

## Icons

All icons are drawn by one script, which needs Python with Pillow:

```bash
python3 scripts/generate-icons.py
```

## Documentation

| Document | Content |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Layers, folders, technical decisions |
| [iOS limitations](docs/IOS_LIMITATIONS.md) | What iOS does not allow |
| [Testing](docs/TESTING.md) | Test levels, device checklist, troubleshooting |
| [Methodology proposal](docs/METHODOLOGY_PROPOSAL.md) | How results will be produced and explained, with sources |
| [Roadmap](docs/ROADMAP.md) | The nine phases |
| [Legal](docs/legal/README.md) | Draft privacy policy, draft disclaimer, compliance checklist |
| [Changelog](CHANGELOG.md) | Every notable change |

## Licence

No licence has been chosen, so no permission to reuse this code is granted.
See [third-party notices](THIRD_PARTY_NOTICES.md) for the template's licence.
