<img src="assets/brand/readme-logo.png" alt="Battspan logo: a battery with a green band between two gaps" width="96">

# Battspan

**Don't just trust the battery percentage. Test the battery.**

Battspan is an iPhone app that helps people judge a battery on evidence, not on one number. It is for:

- **People buying a used iPhone**, who need to know what to check before they pay.
- **iPhone owners** whose battery seems worse than the percentage says.

## Screenshots

| Home | Buyer guide | About |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-en.png" alt="Home screen in English, warning used-iPhone buyers" width="240"> | <img src="docs/screenshots/buyer-guide-en.png" alt="Buyer guide in English: two rules and the first checks" width="240"> | <img src="docs/screenshots/about-en.png" alt="About page in English with the logo, author and source code" width="240"> |
| <img src="docs/screenshots/home-fr.png" alt="Home screen in French" width="240"> | <img src="docs/screenshots/buyer-guide-fr.png" alt="Buyer guide in French" width="240"> | <img src="docs/screenshots/about-fr.png" alt="About page in French" width="240"> |

Taken in the browser preview, not on an iPhone. The app may look slightly different there.

## Why it exists

The battery percentage in iPhone Settings is only one figure, and repair tools are reported to be able to change it.
A seller may not know, or may not say, what happened to a phone. Battspan's answer is to compare several kinds of
evidence, show where each value comes from, and say clearly what cannot be known.

It never claims to prove that a battery is genuine or that someone cheated. If a battery's own data was altered,
any app that reads it can be misled, including this one.

## The name

**Battspan = battery + span.** A span is how long something lasts, and also the distance between two marks. The app is
about both: how a battery ages, and answers given as a range instead of a falsely exact number.

The logo says the same. The outline is a battery, the two gaps are marks on a scale, and the green band between them
is the span. It is a range, not a charge level, so it never touches the ends.

## Status: early development

| Works now | Planned |
| --- | --- |
| Buyer guide: two rules, six checks, reasons not to buy, sources | Trends over several Analytics files |
| Five battery tests (Mixed use, Idle, Video, Graphics, Charging), monitoring while the app is open, import and comparison of Analytics files | Compare values and point out what does not match |
| Introduction, battery tips, Apple links, reported health, delete all data | A browsing test, if it can respect privacy |
| A report with the evidence, calculations and limits, as a PDF or in a history. English and French | References inside the report |

**The app cannot judge a battery yet.** A test shows how fast it drained, not whether that is normal. It works on an iPhone 13 Pro
Max in Expo Go, but its estimates have not been validated on batteries whose condition is known. See the [roadmap](docs/ROADMAP.md), [tasks](https://github.com/KRusselAlex/battspan/issues) and [changelog](CHANGELOG.md).

Built with React Native, Expo and TypeScript. Data stays on the phone: there is no account and no server.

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
npm run lint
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

## Author and contact

Created by [Kouawou Alex-Russel](https://github.com/KRusselAlex).

**Contact:** [alex-russel.kouawou@epitech.eu](mailto:alex-russel.kouawou@epitech.eu). For a bug or an idea, please
[open an issue](https://github.com/KRusselAlex/battspan/issues). Use email for anything private, such as a security
problem. Please do not send iPhone Analytics files: they can contain personal data.

Battspan is independent, and not affiliated with or endorsed by Apple Inc. iPhone is a trademark of Apple Inc.

## Contributing

Issues and pull requests are welcome. Please:

- run `npm run typecheck`, `npm run lint` and `npm test` first;
- add every text in both English and French;
- give a source for any claim about batteries or iOS, listed in the [source registry](docs/research/REFERENCES.md);
- **never upload a real iPhone Analytics file**, in code or in an issue: it can contain personal data;
- never add instructions or links for altering battery data.

## Licence

Battspan is open source under the [MIT licence](LICENSE). See also the [third-party notices](THIRD_PARTY_NOTICES.md).
