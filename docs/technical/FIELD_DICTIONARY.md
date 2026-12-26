# Analytics field dictionary

Version 0.2. Fields marked O1 were seen in one real file (one iPhone, iOS 27). **One file is not validation.**
Sources: [registry](../research/REFERENCES.md).

"Tested models" and "iOS versions" are **none** for every row, because neither community source states them. O1 adds one iPhone on iOS 27.

| Key | Type | Unit | Interpretation | Source | Confidence | Used in calculations? |
| --- | --- | --- | --- | --- | --- | --- |
| `last_value_CycleCount` | number | cycles | Cycle count | D1 | Low | Yes: AN-1 |
| `com.apple.ioreport.BatteryCycleCount` | unknown | cycles | Cycle count | D2 | Low | Yes: AN-1 |
| `last_value_NominalChargeCapacity` | number | mAh (assumed) | Capacity the phone is willing to charge to | D1 | Low | Exploratory: CALC-B, C, D |
| `com.apple.power.battery.NominalChargeCapacity` | unknown | mAh (assumed) | Current capacity | D2 | Low | Exploratory: CALC-B, C, D |
| `last_value_AppleRawMaxCapacity` | number | mAh | Measured full capacity now | D1 | Low | Exploratory: CALC-B, C, D |
| `last_value_MaximumFCC` | number | mAh (assumed) | Current full capacity | D1 | **Conflict** | No |
| `com.apple.power.battery.MaximumFCC` | unknown | mAh (assumed) | Capacity when new | D2 | **Conflict** | No |
| `last_value_DesignCapacity` | number | mAh (assumed) | Design capacity; often absent | D1 | Low | No: display only |
| Battery identifiers | - | - | No key confirmed | - | None | No |

## Observed in a real file (O1)

All in the event `BatteryConfigValueHistogramFinal_V2`, under `message`, unless stated.

| Key | Reading | Basis | Used in calculations? |
| --- | --- | --- | --- |
| `last_value_MaximumCapacityPercent` | The percentage iOS shows | Equals `maximumCapacityPercent` in the event `BHUI_NCC_iOSwatchOS`. Still to compare with Settings | Proposed: comparison with capacity |
| `last_value_NominalChargeCapacity` | Current nominal capacity, mAh | Equals `last_value_NCCMin`, as expected of a value that falls with age | Exploratory |
| `last_value_NCCMax`, `last_value_NCCMin` | Highest and lowest nominal capacity recorded | Names, and the row above | Proposed: a baseline that needs no design capacity |
| `last_value_AppleRawMaxCapacity` | Current raw capacity, mAh | Close to the nominal value | Exploratory |
| `last_value_MaximumFCC`, `last_value_MinimumFCC` | Highest and lowest full capacity recorded | They come as a pair, and current values lie between them. This contradicts "current" (D1) and "when new" (D2) | No, until a second file agrees |
| `last_value_CycleCount` | Cycle count | Name | Yes: AN-1 |
| `last_value_BatterySerialChanged` | Unknown | - | No: display only |

`last_value_DesignCapacity` was absent. So was the iPhone model: it must come from the device or the user.
The same event appears twice, with a different `BatteryPackID` and the same capacities. Count it once.

## Rules

- Never merge two keys into one, even when the names look alike.
- Store the exact key. Do not rename it in the database.
- An unknown key goes to "unrecognised", never into a calculation.
- Changing an interpretation requires a source, a new dictionary version, and a changelog entry.
