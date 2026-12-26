# Validation strategy

**Nothing has been validated yet.** The app must not claim otherwise.

| Level | What it proves | Status |
| --- | --- | --- |
| 1. Code | Calculations and rules do what the specification says, on synthetic data | Not started |
| 2. Device | Rounding, timing and field layout on real iPhones | Not started |
| 3. Meaning | What an Analytics field represents, compared with Settings and EPREL | Not started |
| 4. Diagnosis | Agreement with independent battery diagnostics | Not started |

## Synthetic fixtures (level 1)

Named `synthetic-*`, with `"synthetic": true` inside: healthy-looking, conflicting capacities, missing fields,
cycle count decreasing, capacity increasing, identifiers differing, insufficient data, interrupted test, both file layouts.

## Real devices (levels 2 to 4)

Collect, with the owner's agreement and without serial numbers: original batteries with known history, known
replacements, several generations and iOS versions, and repeated reports from the same phone.
One iPhone can settle questions about layout and rounding. It cannot validate a diagnosis.

## Validation record

Algorithm and version · devices and iOS versions · reference measurement · expected and actual results ·
false positives and negatives with counts · limitations · date.

Report counts ("2 of 9"), not only percentages, while samples are small. Test on devices that were not used to
choose the thresholds, because results tested on the same cells can be overstated [B4].
