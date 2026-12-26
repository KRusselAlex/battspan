# iPhone Analytics files

**Apple publishes no specification of these fields that we could find.** Everything here is class D
until we confirm it on real files.

## Obtaining a file

Settings > Privacy & Security > Analytics & Improvements > Analytics Data. Names mentioned by the
community: `log-aggregated-YYYY-MM-DD-*.ips` [D1, D2] and, more recently, `Analytics-*.ips` [D1].
A file is said to appear the day after analytics is enabled [D1].

## What the two community sources disagree on

| Question | D1 | D2 |
| --- | --- | --- |
| Key style | `last_value_CycleCount` | `com.apple.ioreport.BatteryCycleCount` |
| Layout | Key and value in one JSON line | Value on the line after the key |
| `MaximumFCC` | Same family as the **current** measured capacity | Capacity **when new** |
| `NominalChargeCapacity` | What the phone is willing to charge to | Current capacity |

The `MaximumFCC` conflict matters most. Using it as the numerator under D1's reading or the
denominator under D2's gives opposite conclusions. It is excluded from every calculation until resolved.

D1's example also has a raw capacity (2891) above the nominal one (2716), without explanation.
A difference between them is therefore not a warning sign.

## Parser requirements

- Support both layouts and keep the original key, text and line position.
- Keep unknown battery keys for investigation, outside calculations.
- Record iOS version, device model and file date with every value.
- Discard everything not related to the battery. Files may contain identifiers and app usage.

## How we will resolve the meanings

1. Import several files from one iPhone over some weeks and compare with its Settings screen.
2. Repeat on an iPhone 15 or later, where Settings shows the cycle count [A2], to check that field directly.
3. Repeat on a model with a rated capacity in EPREL [C1].
4. Record each result as class O with the model, iOS version and dates.
