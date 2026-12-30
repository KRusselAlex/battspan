# Calculation registry

Status: CALC-D, E, I, J and K are implemented; the rest is specification. Each is a pure function in `src/core/`
with this ID, a version, and tests. When a calculation changes, raise its version here and in `METHODS` in
[`create-report.ts`](../../src/core/report/create-report.ts), which reports print.

| ID | Name | Formula | Result kind | Unit | Possible with an iPhone app? | Status |
| --- | --- | --- | --- | --- | --- | --- |
| CALC-A | Measured SOH | `Q_measured / Q_reference × 100` | Measurement | % | **No**: needs laboratory conditions [B3] | Registered, disabled |
| CALC-B | Analytics capacity ratio | `Q_field / Q_reference × 100` | Proxy | % | Yes, with an imported file | First version; exploratory unless the reference is verified |
| CALC-C | Capacity field difference | `\|Q_1 - Q_2\| / Q_2 × 100` | Comparison | % | Yes, but its meaning is unresolved | Display only |
| CALC-D | Change between reports | `V_new - V_old` | Comparison | unit of the field | Yes, with two files | Built, version 1, display only: [`compare.ts`](../../src/core/analytics/compare.ts) |
| CALC-E | Observed discharge in a test | `5 × (n - 1) / (t_n - t_1)` | Estimate | points/h | Yes, after a device check | Built, version 1: [`level-rate.ts`](../../src/core/battery/level-rate.ts) |
| CALC-F | Observed charging | As CALC-E, while charging | Estimate | points/h | Yes, after a device check | Built, version 1: [`level-rate.ts`](../../src/core/battery/level-rate.ts) |
| CALC-G | Data quality | [Rules](../research/CONFIDENCE_AND_DATA_QUALITY.md) | Category | - | Yes | First version |
| CALC-H | Apple health vs ratio | `H_apple - CALC-B` | Comparison | points | Yes | First version, display only |
| CALC-I | Capacity compared with its highest | `last_value_NominalChargeCapacity / last_value_NCCMax × 100` | Comparison | % | Yes, with an imported file | Built, version 1, display only: [`saved-reports.ts`](../../src/core/analytics/saved-reports.ts) |
| CALC-J | Difference between shown and estimated capacity | `round(CALC-I) - last_value_MaximumCapacityPercent` | Comparison | points | Yes, with an imported file | Built, version 1, coloured by size |
| CALC-K | Range of the estimate | `min(I, I_raw) / 1.05` to `max(I, I_raw) / 0.95` | Estimate | % | Yes, with an imported file | Built, version 1 |
| - | Remaining time | - | - | - | **Rejected**: Apple advises against it [A6] | Not planned |
| - | Health from cycles | - | - | - | **Rejected**: ageing is not linear [B1] | Never |

## Input rules

- **B, C, D:** values finite and above 0, same unit. A result is shown even above 100%, with a note; it is never clipped.
- **B:** show the field name. Use one field per ratio; never choose the field that gives the nicer number.
- **C:** `Q_2` is `NominalChargeCapacity`. Fixing the denominator avoids two different answers.
- **D:** same key, same device, dates in order. If iOS changed between reports, say so.
- **H:** keep the sign, so the user sees which is higher. In percentage points, not percent.
- **I:** both values from the same file. Never clipped, never called battery health: the meaning of both
  fields is inferred from one real file.
- **J:** amber from 5 points, red from 10, only when the iPhone shows *more* than the estimate. These limits are class S:
  chosen, not validated. The screen says so, and says that a difference proves nothing by itself.
- **K:** `I_raw` is CALC-I with `last_value_AppleRawMaxCapacity`. The 5% is class S: the highest recorded capacity may differ
  from the original one. It is not a statistical confidence interval.
- **E, F:** `n` = number of 5-point changes seen, `t_1` and `t_n` = times of the first and last. Requires `n ≥ 2`,
  no gap and no change of charging state. The step size is an input, not a constant, because older iOS versions may differ.
- **F:** only below 80%, because iPhones charge more slowly above it [A14]. A test starts at 50% or less and needs three
  changes and 30 minutes between the first and last, or 80%. The 50% and 30 minutes are class S: with a fast charger, three
  changes alone would give a very wide range.

## Error in CALC-E and CALC-F

With `e` the timing error of one change (assumed 1 minute, from the notification limit [A6]; to be measured):

`lowest = Δ / (T + 2e)`   `highest = Δ / (T - 2e)`

Requires `T > 2e`. This covers timing only, not errors in iOS's own estimate of the level.
The app shows the range rounded outwards to 0.5 points/h. A change of Low Power Mode also interrupts the measurement.

**Synthetic example.** Changes at 10:00, 11:00 and 12:00: `n = 3`, `Δ = 10 points`, `T = 2 h`.
Result 5.0 points/h, range 4.9 to 5.1. Reading only the start and end levels would give 2.5 to 7.5.

## Synthetic example for CALC-B

Field `NominalChargeCapacity` = 4100 mAh, reference 4823 mAh (A3526, verified [C1]):
`4100 / 4823 × 100 = 85.0%`. Confidence: Low, because the field's meaning is class D.

## Record kept for each definition

ID, version, name, description, formula, inputs and units, evidence classes accepted, assumptions, validation
rules, limitations, source IDs, result kind.
