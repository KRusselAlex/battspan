# Roadmap

One phase at a time. The app must stay runnable after each.
Tasks and their status are in [GitHub Issues](https://github.com/KRusselAlex/battspan/issues).

| Phase | Scope | Done when | Status |
| --- | --- | --- | --- |
| 1. Setup | Expo, TypeScript, Router, first screen | App seen running on the iPhone | Done: opened in Expo Go. Checklist results still to record |
| 2. UI foundation | Tabs, dashboard, empty states, buyer guide, About, English and French | Navigation tested on the iPhone | In progress: see below |
| 3. Diagnostic engine | Models, calculations, anomalies, confidence | Automated tests pass | Not started |
| 4. Analytics parser | Import and parse `.ips` / `.analytics` | A real report imports correctly | Done: works on the iPhone, reported by the owner |
| 5. Monitoring | Battery observations with recorded gaps | Real observations stored | Works on the iPhone, reported by the owner. Still to measure: rounding of the level |
| 6. Controlled tests | Test sessions, interruption recovery | A session completes on the iPhone | In progress: Mixed use, Idle and Charging built. A completed test still to confirm |
| 7. Reports | History, comparison, PDF export | A PDF is exported and shared | Done: report, PDF and history work on the iPhone, reported by the owner |
| 8. Native integration | Swift modules, only if needed | Development build tested | Not started |
| 9. Refinement | Performance, accessibility, privacy, release | Compliance checklist complete | Not started |

## Phase 2 detail

Built from the 42-screen design: the five tabs in their empty state, Language, Privacy, Disclaimer, About, the introduction,
battery tips, "Check online", reported health and "Delete all data".
Added to the design: the buyer guide and French.

The screens of the design are built, except those listed under each phase.

## Phase 7 detail

The report is made from the present data each time it is opened. A report kept in the history, or exported as a PDF,
does not change. Not built: choosing what the PDF includes. The status "Needs further investigation"
replaces the design's "Suspicious", and confidence is never above low before validation.

## Phase 4 detail

Only the layout seen in a real file is read: one JSON object per line. The other layout described by source D2 is not
supported, because we have no example of it. The estimate on the dashboard is a range from the
file's own values, not a measurement.

## Phases 5 and 6 detail

Built before Phases 3 and 4 because the owner asked for a test first. Only the calculation it needs (CALC-E) exists.

- A test ends after three timed level drops, at 20%, or when plugged in. The design's Quick, Standard and Extended
  lengths are not used: a fixed time can end before the level has moved.
- After a pause the test continues, and measuring starts again after the gap. If the app had to start from zero more
  than a minute after the last reading, the test ends there and the app asks whether the iPhone shut down.
- Not built: temperature state, brightness and network records, and the
  video, browsing and graphics tests. Video needs a player and a bundled clip. Browsing would make the app contact
  websites, so it needs a decision and a new privacy text first.

Changes from the design: the introduction says what *an app* can do, not what this version does; "Delete all data" lists
only what is really stored and returns to the introduction; Save sits above the keyboard; the health scale grows below 70%.

Differences to settle in the design: "Suspicious" status, "Medium" confidence, test length by time only, and "4,352 mAh"
as design capacity. The [methodology proposal](METHODOLOGY_PROPOSAL.md) changes all four.

## Future: user guide

Planned, not started. A step-by-step guide in English and French, for people with no technical knowledge. Each part is
written when its feature works, so the guide never describes something the app cannot do.

| Part | Written after |
| --- | --- |
| Buying a used iPhone: using the checks with the seller present | Phase 2 |
| Finding and importing an Analytics file | Phase 4 |
| Monitoring: what the app can and cannot see | Phase 5 |
| Running a battery test, and what to do if it is interrupted | Phase 6 |
| Reading a report: ranges, confidence and missing data | Phase 7 |
| Common questions and privacy | Phase 9 |

To decide: where it lives (in the app, on the web, or both). Replace the README screenshots with iPhone ones after the
first test on a real device.
