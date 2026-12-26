# Cycle count methodology

**Definition:** use adding up to 100% of the battery's capacity, normalised between 80% and 100% of original capacity [A1].

**Apple's design benchmarks, under ideal conditions**

| Models | Benchmark | Source |
| --- | --- | --- |
| iPhone 14 and earlier | 80% at 500 cycles | [A1, A2] |
| iPhone 15 | 80% at 1000 cycles | [A1, A2, A3] |
| Later than iPhone 15 | 80% at 1000 cycles | [A2] only: the other pages say "iPhone 15 models" |

Real results depend on use and charging [A1]. These are not lifetimes or pass/fail limits.

**Where the count comes from**

1. Settings > Battery > Battery Health, on iPhone 15 and later with iOS 17.4 or later [A2]. Entered by the user. Best source.
2. An Analytics field [D1, D2]. Undocumented.

**Allowed:** show the count and the benchmark side by side; check that it does not go down over time.

**Forbidden:** converting cycles into health, for example `100 - cycles/500 × 20`. Ageing is non-linear [B1],
and also depends on temperature, charging rate and depth of discharge [B3].

A low count with low health, or the reverse, is described as "worth checking", not as an anomaly.
