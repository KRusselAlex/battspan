# Capacity estimation

## Methods in the literature

[B1] groups methods into direct measurement, analysis-based, SOC-based and data-driven. The physical ones
need current, voltage or temperature. iOS gives apps none of these, so **the app cannot estimate mAh itself**.
It can only relate a reported mAh value to a reference.

Percentage readings alone must never be turned into mAh.

## Reference capacity

A ratio is only as good as its denominator.

| Level | Reference | Treatment |
| --- | --- | --- |
| Verified | Rated capacity in the EU registry for that exact model number [C1] | Can support a finding |
| Unverified | Teardown, reseller or community figure | Shown as "Exploratory"; cannot trigger an anomaly |
| None | - | Ratio not calculated |

Verified so far (declared by Apple, read 2026-12-26): model **A3526: 4823 mAh**, model **A3409: 4005 mAh**.

**Open question, iPhone 13 Pro Max:** we have found no Apple-declared figure. EU sheets of this type cover
recently marketed models. Until a verified figure is found, its ratio is exploratory.

Rated capacity is also not the same as the "typical" capacity often used in marketing. Never mix the two.

## Machine learning

Not used. Published results can be overstated when tested on the same cells or in limited conditions, and
uncertainty is often uncalibrated [B4]. We have no labelled dataset.
