# iOS battery API limitations

| Fact | Source | Consequence |
| --- | --- | --- |
| Level ranges from 0.0 to 1.0, and is -1.0 if unknown | [A4] | Treat -1 as missing, never as a level |
| Since iOS 17 the level is **rounded to the closest multiple of 0.05** | [A7] | A reading of 80% means about 77.5–82.5% |
| Change notifications come at most once per minute | [A6] | Timing is accurate to about a minute at best |
| Apple advises **not to calculate drain rate or time remaining**, because drain varies with activity | [A6] | No live rate and no time-remaining prediction |
| States: unknown, unplugged, charging, full | [A5] | No watts, amperes or volts |
| Apps are typically suspended in the background | [A8] | Observations will have gaps |
| Processing tasks run only when the device is idle, and stop when it is used | [A9] | Background readings do not represent normal use |
| Background scheduling is inexact; iOS often ignores short intervals | [E2] | No promised frequency |
| Low Power Mode pauses discretionary and background activity | [A10] | Record it with every session |

`expo-battery` documents an iOS event when the level drops 1% or more [E1]. This does not match Apple's
0.05 rounding [A7]. We follow Apple and will check on a device.

## Error caused by rounding

Each reading can be off by 2.5 points, so **a difference between two readings can be off by up to 5 points**.

| Example | Naive result | Honest result |
| --- | --- | --- |
| 80% to 70% in 2 h | 5 points/h | 2.5 to 7.5 points/h |
| 80% to 75% in 30 min | 10 points/h | 0 to 20 points/h: not usable |

The better method times the moments when the reading **changes**. Each change happens at a known boundary
(for example 77.5%), so the change between two of them is known and the remaining error is mostly timing.
See the [test protocols](BATTERY_TEST_PROTOCOLS.md).

## To verify on a device

- Does the level really move in 5% steps on the iOS version in use?
- Does the reading change close to the .5 boundary, both when charging and discharging?
- How late do notifications arrive in the foreground?
