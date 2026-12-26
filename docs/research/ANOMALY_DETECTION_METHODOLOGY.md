# Anomaly detection methodology

An anomaly is an observation the evidence does not explain. **It is never proof of manipulation.**

## Two kinds of rule

- **Logical rules** detect something that should not happen, such as a cycle count going down. They need no
  statistical threshold and can be enabled first.
- **Threshold rules** need to know how large a normal difference is. We have no data for that, so they stay
  **disabled as anomalies**. The app shows the difference without judging it.

| ID | Rule | Kind | Inputs | Trigger | Severity | Innocent explanations | Next step | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AN-1 | Cycle count decreased | Logical | Same field, same device, two dated reports | New < old | Medium | Battery replaced, wrong date order, reports from two phones, field changed with iOS | Check dates and repair history | Built, version 1 |
| AN-2 | Battery identifier changed | Logical | Same identifier field, two reports | Values differ | Medium | Legitimate replacement, field format changed | Ask about repairs; check Settings | Waits for a confirmed field |
| AN-3 | Reported unexpected shutdown | Logical | User confirmation | Confirmed | Medium; high if repeated | Low charge, cold, or age [A1]; software | Note charge and temperature; contact service if repeated | First version |
| AN-4 | Percentage jump in a test | Logical | Two consecutive readings, no gap, unplugged | Falls by 2 steps or more (10 points) | Low; medium if repeated | Recalibration, delayed reading, heavy load | Repeat the test | After device check of rounding |
| AN-5 | Capacity increased between reports | Threshold | CALC-D | Not set | - | Recalibration, replacement, iOS update, normal variation | Import more reports | Shown, not judged |
| AN-6 | Apple health and ratio disagree | Threshold | CALC-B, user value | Not set | - | Different definitions, recalibration [A1], wrong reference | Verify reference | Shown, not judged |
| AN-7 | Capacity fields disagree | Threshold | CALC-C | Not set | - | Fields may mean different things [D1, D2] | None yet | Shown, not judged |

Severity is our assumption (class S) and describes how soon to act, not how likely fraud is.

**Exception, by the owner's decision (2026-12-26):** the difference between the shown and the estimated capacity (CALC-J)
is coloured by size before validation. It is not an anomaly: the screen gives the limits as our choice, and says that a
difference proves nothing by itself. Revisit when we have files from known batteries.

## Wording

Use "does not match", "worth checking", "one possible explanation is". Do not use "fake", "fraud",
"manipulated" or "tampered" for a result. Always show at least one innocent explanation.

## Enabling a threshold rule

It needs a [validation record](VALIDATION_STRATEGY.md) showing the normal spread on known batteries and the
resulting false-positive rate, plus a new rule version.
