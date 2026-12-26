# Research and methodology proposal

**Status: awaiting approval. No diagnostic engine code has been written.** Version 1.0, 2026-12-26.

## Promise

We do not ask users to trust a diagnosis blindly. Every result shows its evidence, calculation, limits and sources.

## What checking the sources changed

| The brief said | What we found | Decision |
| --- | --- | --- |
| Quick test of 30–60 minutes | iOS rounds the level to 5% steps [A7]. A short light test may see no change | A test is complete after enough changes, not after a set time |
| Example: 80% to 70% in 2 h = 5 points/h | With rounding, 2.5 to 7.5 | Time the changes, and show a range |
| `MaximumFCC` is a capacity field | Two sources give opposite meanings [D1, D2] | Excluded until resolved |
| Compare raw and nominal capacity to find anomalies | Meanings unknown; the only example has raw above nominal [D1] | Shown, not judged |
| Use a verified design capacity | Found for some recent models in the EU registry [C1]. **Not found for iPhone 13 Pro Max** | Its ratio is labelled exploratory |
| Possible remaining-time projection | Apple advises against it [A6] | Rejected |
| 1000 cycles for iPhone 15 and later | One Apple page says so [A2]; two say iPhone 15 only [A1, A3] | Cite A2 for later models |
| Cycle count from Analytics | iPhone 15 and later also show it in Settings [A2] | Ask the user for it: a better source |
| Compare Apple health with Analytics to find manipulation | Both may repeat the same altered battery data [D3, D4] | Agreement is never called "verified"; tests, parts history and inspection count as separate evidence |

## What is possible

| With public iOS data and user input | Needs an Analytics file | Needs validation first | Not possible in an app |
| --- | --- | --- | --- |
| Apple health and cycles entered by the user; test observations (E, F); shutdown reports; data quality (G) | Capacity ratio (B); differences (C, H); history (D) | Thresholds for AN-5 to AN-7; High confidence; meaning of every Analytics field | Measured SOH (A); mAh; voltage, current, temperature; proof of manipulation |

## Architecture review

The current structure fits. `src/core/` holds pure logic and `src/services/` holds platform access.

| Addition | Where |
| --- | --- |
| Models | `src/core/models/` |
| Calculations | `src/core/calculations/` |
| Anomaly rules, confidence | `src/core/diagnostics/` |
| Sources, methods, field dictionary, as typed data | `src/core/knowledge/` |
| Tests that every citation exists and every finding is traceable | `tests/core/` |

No backend and no machine learning.

## First version of the engine

**In:** CALC-B, D, G, H · AN-1, AN-3 · confidence rules · traceability. AN-2 waits for a confirmed identifier field.
**Later:** CALC-E, F and AN-4 (after a device check) · AN-5 to AN-7 (after validation).

## Order of work

1. Finish Phase 1: see the app on the iPhone.
2. Phase 2: interface, including "Why am I seeing this?" and the Research & Methodology section.
3. Check battery-level rounding on the iPhone. Small, and it decides the test design.
4. Examine one real Analytics file, privately, to confirm the layout and fields.
5. Phase 3: engine, then Phase 4: parser.

Steps 3 and 4 move ahead of their original phases because the design depends on them.

## Decisions to approve

1. **Tests end after enough 5% changes**, and durations are only expectations.
2. **"Needs further investigation" replaces "Suspicious".**
3. **Differences without a validated threshold are shown but not judged.** Early versions will flag less.
4. **The research library and learning centre are one section.**

## Details

Research: [science](research/BATTERY_SCIENCE.md) · [SOH](research/BATTERY_SOH_METHODOLOGY.md) ·
[Analytics](research/IPHONE_BATTERY_ANALYTICS.md) · [iOS limits](research/IOS_BATTERY_API_LIMITATIONS.md) ·
[capacity](research/CAPACITY_ESTIMATION.md) · [cycles](research/CYCLE_COUNT_METHODOLOGY.md) ·
[anomalies](research/ANOMALY_DETECTION_METHODOLOGY.md) · [tests](research/BATTERY_TEST_PROTOCOLS.md) ·
[confidence](research/CONFIDENCE_AND_DATA_QUALITY.md) · [validation](research/VALIDATION_STRATEGY.md) ·
[non-claims](research/LIMITATIONS_AND_NON_CLAIMS.md) · [sources](research/REFERENCES.md)

Technical: [fields](technical/FIELD_DICTIONARY.md) · [calculations](technical/CALCULATION_REGISTRY.md) ·
[data model](technical/DATA_MODEL.md)

Product: [report](product/DIAGNOSTIC_REPORT_SPECIFICATION.md) · [reading experience](product/RESEARCH_READING_EXPERIENCE.md)
