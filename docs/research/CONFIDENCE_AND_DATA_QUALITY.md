# Confidence and data quality

Four separate things, never merged:

| Term | Question |
| --- | --- |
| Condition | What does the evidence suggest about the battery? |
| Completeness | Which expected evidence is present? |
| Data quality | Is each value valid, dated and from a known source? |
| Confidence | How far can this conclusion be relied on? |

## Data quality of one value

- **Good:** valid, dated, unit known, meaning supported by class A, C or a class O record.
- **Limited:** valid, but the meaning, unit or date rests on class D or S.
- **Unusable:** missing, malformed or impossible. Never used in a calculation.

## Confidence of one finding

Apply in order. The first match wins. These rules are assumptions (class S) until validated.

1. **Not assessable:** a required input is missing or unusable.
2. **Low:** any input is "limited", or independent sources conflict.
3. **Moderate:** all inputs are "good", from one source or one date.
4. **High:** all inputs are "good" and at least two independent sources agree, **and** the method has a
   validation record for this model and iOS version.

Two values from the same Analytics file are not independent. Nor are the Settings screen and an Analytics file:
both may repeat what the battery reports, which can be altered [D3]. More readings of the same kind do not raise confidence.

**Consequence:** no finding can be High before validation, and anything that depends on an undocumented Analytics
field starts at Low. That is intended. No percentage is shown for confidence.
