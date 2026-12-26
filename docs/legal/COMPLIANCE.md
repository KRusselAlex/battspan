# Compliance checklist

Working notes, not legal advice. Check the current text of each rule before submitting:
[App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/).

## Rules that shape the product

| Topic | What it means here | Phase |
| --- | --- | --- |
| Public APIs only (2.5.1) | No private battery APIs. | All |
| Background modes (2.5.4) | Use them only for their intended purpose. Never fake audio or location to stay awake. | 5 |
| Accurate claims (2.3) | Never advertise guaranteed detection or continuous monitoring. | 9 |
| Privacy (5.1) | Privacy policy in the app and on the store page; collect the minimum. | 9 |
| Apple trademarks (5.2) | No Apple logo or look-alike icon. Use "iPhone" only to describe compatibility, not as the app's name. | 9 |

## Data protection

- [ ] Identify the countries where the app will be offered and the laws that apply (GDPR for people in the EU).
- [ ] Keep imported Analytics data on the device, and store only battery fields.
- [ ] Never commit a real Analytics file. Anonymise fixtures: remove serial numbers, identifiers, names and app usage.
- [ ] Provide "delete all my data".
- [ ] For a second-hand iPhone, get the owner's agreement before importing its Analytics.

## Buyer guide

- [ ] Lawyer check of the wording about sellers and altered batteries, in both languages.
- [ ] Recheck every Apple step and French label when a new iOS version ships.
- [ ] Never explain how to alter battery data, and never link to a tool that does.

## Before TestFlight or the App Store

- [ ] Legal review of the privacy policy and disclaimer; complete all [bracketed] fields.
- [ ] Apple Developer Program membership in the correct legal name.
- [ ] App Store privacy details and privacy manifest match what the app does.
- [ ] Answer the export-compliance (encryption) question.
- [x] Replace the Expo placeholder icon and splash image.
- [ ] Professional trademark search for "Battspan" (EUIPO, INPI, USPTO and other target countries). First look on
      2026-12-26: no App Store app in the US or France, no web result, `battspan.com` not registered. This is not a
      trademark clearance.
- [ ] Choose a source-code licence, or keep the code proprietary.
- [ ] Review dependency licences and show required notices in the app.
