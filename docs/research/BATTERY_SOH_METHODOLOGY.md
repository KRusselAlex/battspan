# State of health methodology

## Definition

`SOH = current maximum capacity / initial (or nominal) capacity × 100` [B1, B3]

Measuring the numerator needs a standardised test: controlled temperature, a full low-current
charge and discharge, and repetition [B3]. An iPhone app cannot do this. **The app therefore never
reports a measured SOH.** The calculation is registered as CALC-A and disabled.

## What the app reports instead

| Name shown | Meaning | Kind |
| --- | --- | --- |
| Health reported by Apple | Typed in by the user from Settings | User-provided |
| Analytics capacity ratio | One named Analytics field ÷ reference capacity | Proxy |

They stay on separate lines and are never averaged. "SOH" is not used as the label of either.

## Limits of Apple's figure

- It describes capacity relative to new [A1]. Apple does not publish how it is calculated in the pages we read.
- A new battery can show slightly less than 100% [A1].
- Apple has corrected inaccurate estimates on iPhone 11 models by recalibration [A1].
- If the battery cannot be verified, the information might not be accurate [A1].

So a disagreement with Apple's figure does not show which value is wrong.
